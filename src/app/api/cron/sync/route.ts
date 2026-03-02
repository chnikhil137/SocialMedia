import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { decrypt } from "@/lib/encryption";
import { subDays, isSameDay } from "date-fns";

export async function GET(req: Request) {
    try {
        const defaultHeaders = {
            // Very basic security for chron jobs
            "Cache-Control": "no-store",
        };

        // Note: In production, verify chronological request comes from a trusted source (like Vercel Cron Secret)
        // if (req.headers.get("Authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
        //  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        // }

        const accounts = await prisma.instagramAccount.findMany();
        let updatedCount = 0;
        let failedCount = 0;

        for (const account of accounts) {
            try {
                const token = decrypt(account.accessTokenEncrypted);

                const profileRes = await fetch(`https://graph.instagram.com/me?fields=followers_count,media_count&access_token=${token}`);
                const profileData = await profileRes.json();

                if (profileData.error) {
                    throw new Error(profileData.error.message);
                }

                const followers = profileData.followers_count || 0;

                const mediaRes = await fetch(`https://graph.instagram.com/me/media?fields=id,timestamp,caption,media_type,like_count,comments_count,shares_count,saved_count,reach,impressions&access_token=${token}&limit=20`);
                const mediaData = await mediaRes.json();

                if (mediaData.error) {
                    throw new Error(mediaData.error.message);
                }

                let totalReach = 0;
                let totalEngagement = 0;

                // Process recent posts
                const posts = mediaData.data || [];
                for (const post of posts) {
                    const reach = post.reach || 0;
                    const impressions = post.impressions || 0;
                    const likes = post.like_count || 0;
                    const comments = post.comments_count || 0;
                    const saves = post.saved_count || 0;
                    const shares = post.shares_count || 0;

                    totalReach += reach;
                    totalEngagement += (likes + comments + saves + shares);

                    await prisma.post.upsert({
                        where: { igPostId: post.id },
                        update: {
                            reach,
                            impressions,
                            likes,
                            comments,
                            saves,
                            shares,
                        },
                        create: {
                            igPostId: post.id,
                            userId: account.userId,
                            date: new Date(post.timestamp),
                            caption: post.caption || "",
                            mediaType: post.mediaType || "IMAGE",
                            reach,
                            impressions,
                            likes,
                            comments,
                            saves,
                            shares,
                        }
                    });
                }

                // Calculate engagement percentage (Engagement / Followers) * 100
                const engagementRate = followers > 0 ? (totalEngagement / followers) * 100 : 0;

                await prisma.dailyAnalytics.upsert({
                    where: {
                        userId_date: {
                            userId: account.userId,
                            date: new Date(new Date().setHours(0, 0, 0, 0)), // Today at midnight
                        }
                    },
                    update: {
                        followers,
                        reach: totalReach,
                        engagement: engagementRate,
                    },
                    create: {
                        userId: account.userId,
                        date: new Date(new Date().setHours(0, 0, 0, 0)), // Today at midnight
                        followers,
                        reach: totalReach,
                        engagement: engagementRate,
                    }
                });

                updatedCount++;
            } catch (err) {
                console.error(`Failed to update account ${account.id}:`, err);
                failedCount++;
            }
        }

        return NextResponse.json(
            { message: `Cron sync completed. Updated: ${updatedCount}, Failed: ${failedCount}` },
            { status: 200, headers: defaultHeaders }
        );
    } catch (error) {
        console.error("Cron Error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
