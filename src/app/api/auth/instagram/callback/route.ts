import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { encrypt } from "@/lib/encryption";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
    try {
        const url = new URL(req.url);
        const code = url.searchParams.get("code");

        if (!code) {
            return NextResponse.redirect(new URL("/dashboard?error=auth_failed", req.url));
        }

        // Get user from token
        const authHeader = req.headers.get("cookie");
        if (!authHeader || !authHeader.includes("token=")) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        const tokenCookie = authHeader.split(";").find(c => c.trim().startsWith("token="));
        const token = tokenCookie?.split("=")[1];

        if (!token) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret") as { userId: string };
        const userId = decoded.userId;

        const appId = process.env.INSTAGRAM_APP_ID;
        const appSecret = process.env.INSTAGRAM_APP_SECRET;
        const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;

        // Exchange short-lived token
        const shortLivedResponse = await fetch("https://api.instagram.com/oauth/access_token", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                client_id: appId || "",
                client_secret: appSecret || "",
                grant_type: "authorization_code",
                redirect_uri: redirectUri || "",
                code,
            }),
        });

        const shortLivedData = await shortLivedResponse.json();

        if (shortLivedData.error_message) {
            console.error("IG Auth Error:", shortLivedData.error_message);
            return NextResponse.redirect(new URL("/dashboard?error=ig_auth_failed", req.url));
        }

        const shortLivedToken = shortLivedData.access_token;
        const igUserId = shortLivedData.user_id?.toString() || shortLivedData.id?.toString();

        // Exchange for long-lived token
        const longLivedResponse = await fetch(`https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${appSecret}&access_token=${shortLivedToken}`);
        const longLivedData = await longLivedResponse.json();

        const longToken = longLivedData.access_token || shortLivedToken;
        const expiresIn = longLivedData.expires_in || 5184000; // default 60 days
        const expiresAt = new Date(Date.now() + expiresIn * 1000);

        // Get user profile
        const profileResponse = await fetch(`https://graph.instagram.com/me?fields=id,username&access_token=${longToken}`);
        const profileData = await profileResponse.json();

        // Encrypt token
        const encryptedToken = encrypt(longToken);

        // Upsert Instagram Account
        await prisma.instagramAccount.upsert({
            where: {
                id: igUserId, // Best effort, technically InstagramAccounts doesn't have an igUserId unique constraint right now without schema update, let's use combination
            },
            update: {
                username: profileData.username || "Instagram User",
                accessTokenEncrypted: encryptedToken,
                tokenExpiresAt: expiresAt,
                userId: userId,
            },
            create: {
                userId,
                igUserId: igUserId,
                username: profileData.username || "Instagram User",
                accessTokenEncrypted: encryptedToken,
                tokenExpiresAt: expiresAt,
            },
        }).catch(async (e) => {
            // if exact upsert fails due to missing unique constraint on igUserId, we must find First and update
            const existing = await prisma.instagramAccount.findFirst({
                where: { igUserId, userId }
            });
            if (existing) {
                await prisma.instagramAccount.update({
                    where: { id: existing.id },
                    data: {
                        username: profileData.username || "Instagram User",
                        accessTokenEncrypted: encryptedToken,
                        tokenExpiresAt: expiresAt,
                    }
                });
            } else {
                await prisma.instagramAccount.create({
                    data: {
                        userId,
                        igUserId,
                        username: profileData.username || "Instagram User",
                        accessTokenEncrypted: encryptedToken,
                        tokenExpiresAt: expiresAt,
                    }
                });
            }
        });

        return NextResponse.redirect(new URL("/dashboard?success=ig_connected", req.url));
    } catch (error) {
        console.error("Instagram OAuth callback error:", error);
        return NextResponse.redirect(new URL("/dashboard?error=internal_server_error", req.url));
    }
}
