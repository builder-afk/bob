import { NextResponse } from "next/server";
import { createGuestTokens } from "@/lib/auth/guest";
import { setAuthCookies } from "@/lib/auth/cookies";

export async function POST() {
  try {
    const { profile, accessToken, refreshToken } = await createGuestTokens();

    const response = NextResponse.json({
      access_token: accessToken,
      refresh_token: refreshToken,
      token_type: "bearer",
      expires_in: 900,
      user: profile,
    });

    return setAuthCookies(response, accessToken, refreshToken);
  } catch (error) {
    console.error("Guest session creation error:", error);
    return NextResponse.json(
      { detail: "Failed to initialize guest session. Please try again." },
      { status: 500 }
    );
  }
}
