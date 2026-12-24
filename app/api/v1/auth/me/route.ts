import { NextResponse } from "next/server";
import { verifyAccessToken, verifyRefreshToken } from "@/lib/auth/jwt";
import { getTokensFromRequest } from "@/lib/auth/cookies";
import {
  findUserByEmail,
  getOrCreateFallbackUser,
  formatUserProfile,
} from "@/lib/auth/userStore";
import { buildGuestProfile, isGuestId } from "@/lib/auth/guest";

export async function GET(req: Request) {
  try {
    const { accessToken, refreshToken } = getTokensFromRequest(req);

    if (!accessToken && !refreshToken) {
      // Most visitors are signed out. That is an answer, not an error worth a refresh attempt.
      return NextResponse.json(null);
    }

    // 1. Try verifying access token first
    let payload = accessToken ? await verifyAccessToken(accessToken) : null;

    // 2. If access token is expired/missing, check if valid refresh token is present
    if (!payload && refreshToken) {
      const refreshPayload = await verifyRefreshToken(refreshToken);
      if (refreshPayload) {
        // Can read user info from refresh payload
        payload = {
          ...refreshPayload,
          type: "access",
        };
      }
    }

    if (!payload || !payload.sub) {
      return NextResponse.json(
        { detail: "Invalid or expired token" },
        { status: 401 }
      );
    }

    // 3. Handle Guest User
    if (payload.is_guest || isGuestId(payload.sub)) {
      const guestProfile = buildGuestProfile(String(payload.sub));
      return NextResponse.json(guestProfile);
    }

    // 4. Handle Authenticated Registered User
    const email = payload.email || (payload.sub as string);
    let user = await findUserByEmail(email);

    if (!user) {
      user = getOrCreateFallbackUser(email);
    }

    return NextResponse.json({
      ...formatUserProfile(user),
      is_guest: false,
    });
  } catch (error) {
    console.error("Auth me error:", error);
    return NextResponse.json(
      { detail: "Not authenticated" },
      { status: 401 }
    );
  }
}

