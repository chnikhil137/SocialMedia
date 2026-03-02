import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
    try {
        // Basic check for auth token before allowing OAuth
        const authHeader = req.headers.get("cookie");
        if (!authHeader || !authHeader.includes("token=")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const appId = process.env.INSTAGRAM_APP_ID;
        const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;

        if (!appId || !redirectUri) {
            return NextResponse.json(
                { error: "Instagram App ID or Redirect URI is missing" },
                { status: 500 }
            );
        }

        const instagramOAuthUrl = `https://api.instagram.com/oauth/authorize?client_id=${appId}&redirect_uri=${redirectUri}&scope=user_profile,user_media&response_type=code`;

        return NextResponse.redirect(instagramOAuthUrl);
    } catch (error) {
        console.error("Instagram OAuth init error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
