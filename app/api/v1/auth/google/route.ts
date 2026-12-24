import { NextResponse } from "next/server";
import {
  verifyGoogleCredential,
  exchangeGoogleAuthCode,
} from "@/lib/auth/google";
import {
  findUserByEmail,
  createUser,
  getOrCreateFallbackUser,
  formatUserProfile,
  isDatabaseConfigured,
} from "@/lib/auth/userStore";
import { signAccessToken, signRefreshToken } from "@/lib/auth/jwt";
import { setAuthCookies } from "@/lib/auth/cookies";
import { hashPassword } from "@/lib/auth/password";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { credential, code, redirect_uri, demo, email: demoEmail, name: demoName } = body;

    let googleProfile = null;

    if (credential) {
      googleProfile = await verifyGoogleCredential(credential);
    } else if (code) {
      googleProfile = await exchangeGoogleAuthCode(
        code,
        redirect_uri || `${new URL(req.url).origin}/auth/login`
      );
    } else if (demo && process.env.NODE_ENV !== "production") {
      // For testing on your own computer only. It trusts whatever email it is given.
      const email = (demoEmail || "google.architect@houseverse.ai").toLowerCase();
      googleProfile = {
        sub: `google_mock_${Date.now()}`,
        email,
        name: demoName || "Google Architect",
        email_verified: true,
      };
    }

    if (!googleProfile?.email || !googleProfile.email_verified) {
      return NextResponse.json(
        { detail: "Invalid or expired Google OAuth credential" },
        { status: 400 }
      );
    }

    const email = googleProfile.email.toLowerCase().trim();
    let user = await findUserByEmail(email);

    if (!user) {
      // User doesn't exist yet - automatic signup with Google identity
      const dummyPassword = crypto.randomBytes(24).toString("hex");
      const hashedPassword = await hashPassword(dummyPassword);

      if (isDatabaseConfigured()) {
        try {
          user = await createUser({
            email,
            hashed_password: hashedPassword,
            full_name: googleProfile.name || email.split("@")[0],
            company: "Google Workspace",
            role: "Architect",
          });
        } catch (createErr) {
          console.warn("[Google Auth] Error persisting to DB, using fallback:", createErr);
          user = getOrCreateFallbackUser(email, hashedPassword);
        }
      } else {
        user = getOrCreateFallbackUser(email, hashedPassword);
      }
    }

    // Prepare claims
    const claims = {
      sub: String(user.id),
      id: user.id,
      email: user.email,
      role: user.role || "Architect",
      full_name: user.full_name || googleProfile.name || null,
      company: user.company || null,
      is_guest: false,
    };

    const accessToken = await signAccessToken(claims);
    const refreshToken = await signRefreshToken({
      sub: String(user.id),
      id: user.id,
      email: user.email,
      role: user.role || "Architect",
      is_guest: false,
    });

    const userProfile = {
      ...formatUserProfile(user),
      is_guest: false,
      picture: googleProfile.picture || null,
    };

    const response = NextResponse.json({
      access_token: accessToken,
      refresh_token: refreshToken,
      token_type: "bearer",
      expires_in: 900,
      user: userProfile,
    });

    return setAuthCookies(response, accessToken, refreshToken);
  } catch (error) {
    console.error("Google Auth error:", error);
    return NextResponse.json(
      { detail: "Failed to authenticate with Google. Please try again." },
      { status: 500 }
    );
  }
}
