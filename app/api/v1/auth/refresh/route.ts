import { NextResponse } from "next/server";
import {
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
} from "@/lib/auth/jwt";
import {
  setAuthCookies,
  clearAuthCookies,
  getTokensFromRequest,
} from "@/lib/auth/cookies";
import { findUserByEmail, formatUserProfile } from "@/lib/auth/userStore";
import { buildGuestProfile, isGuestId } from "@/lib/auth/guest";

export async function POST(req: Request) {
  try {
    // 1. Extract refresh token from Authorization / Cookies or JSON body
    let { refreshToken } = getTokensFromRequest(req);

    if (!refreshToken) {
      const body = await req.json().catch(() => ({}));
      refreshToken = body.refresh_token || null;
    }

    if (!refreshToken) {
      const response = NextResponse.json(
        { detail: "No refresh token provided" },
        { status: 401 }
      );
      return clearAuthCookies(response);
    }

    // 2. Validate refresh token
    const claims = await verifyRefreshToken(refreshToken);
    if (!claims || !claims.sub) {
      const response = NextResponse.json(
        { detail: "Invalid or expired refresh token" },
        { status: 401 }
      );
      return clearAuthCookies(response);
    }

    // 3. Handle Guest Session Refresh
    if (claims.is_guest || isGuestId(claims.sub)) {
      const guestId = String(claims.sub);
      const profile = buildGuestProfile(guestId);

      const newAccessToken = await signAccessToken({
        sub: profile.id,
        id: profile.id,
        email: profile.email,
        role: profile.role,
        full_name: profile.full_name,
        company: profile.company,
        is_guest: true,
      });

      const newRefreshToken = await signRefreshToken({
        sub: profile.id,
        id: profile.id,
        email: profile.email,
        role: profile.role,
        is_guest: true,
      });

      const response = NextResponse.json({
        access_token: newAccessToken,
        refresh_token: newRefreshToken,
        token_type: "bearer",
        expires_in: 900,
        user: profile,
      });

      return setAuthCookies(response, newAccessToken, newRefreshToken);
    }

    // 4. Handle Authenticated User Refresh
    const email = claims.email || claims.sub;
    const user = await findUserByEmail(email);

    if (!user || user.is_active === false) {
      const response = NextResponse.json(
        { detail: "User account not found or disabled" },
        { status: 401 }
      );
      return clearAuthCookies(response);
    }

    const newAccessToken = await signAccessToken({
      sub: String(user.id),
      id: user.id,
      email: user.email,
      role: user.role || "Architect",
      full_name: user.full_name,
      company: user.company,
      is_guest: false,
    });

    const newRefreshToken = await signRefreshToken({
      sub: String(user.id),
      id: user.id,
      email: user.email,
      role: user.role || "Architect",
      is_guest: false,
    });

    const userProfile = {
      ...formatUserProfile(user),
      is_guest: false,
    };

    const response = NextResponse.json({
      access_token: newAccessToken,
      refresh_token: newRefreshToken,
      token_type: "bearer",
      expires_in: 900,
      user: userProfile,
    });

    return setAuthCookies(response, newAccessToken, newRefreshToken);
  } catch (error) {
    console.error("Token refresh error:", error);
    const response = NextResponse.json(
      { detail: "Token refresh failed" },
      { status: 401 }
    );
    return clearAuthCookies(response);
  }
}
