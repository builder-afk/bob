import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_MAX_AGE_SECONDS,
  REFRESH_TOKEN_MAX_AGE_SECONDS,
} from "./jwt";

export const AUTH_COOKIE_NAMES = {
  ACCESS: "houseverse_access_token",
  REFRESH: "houseverse_refresh_token",
} as const;

const isProduction = process.env.NODE_ENV === "production";

/**
 * Sets both access and refresh token as httpOnly secure cookies on a NextResponse
 */
export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string
): NextResponse {
  response.cookies.set(AUTH_COOKIE_NAMES.ACCESS, accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_MAX_AGE_SECONDS,
  });

  response.cookies.set(AUTH_COOKIE_NAMES.REFRESH, refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_MAX_AGE_SECONDS,
  });

  return response;
}

/**
 * Updates just the access token cookie on a NextResponse
 */
export function setAccessTokenCookie(
  response: NextResponse,
  accessToken: string
): NextResponse {
  response.cookies.set(AUTH_COOKIE_NAMES.ACCESS, accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TOKEN_MAX_AGE_SECONDS,
  });

  return response;
}

/**
 * Clears both auth cookies on a NextResponse
 */
export function clearAuthCookies(response: NextResponse): NextResponse {
  response.cookies.set(AUTH_COOKIE_NAMES.ACCESS, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });

  response.cookies.set(AUTH_COOKIE_NAMES.REFRESH, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });

  return response;
}

/**
 * Reads access and refresh tokens from a standard Request or NextRequest.
 * Checks both Authorization header (Bearer ...) and Cookies.
 */
export function getTokensFromRequest(req: Request | NextRequest): {
  accessToken: string | null;
  refreshToken: string | null;
} {
  let accessToken: string | null = null;
  let refreshToken: string | null = null;

  // 1. Check Authorization header
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    accessToken = authHeader.substring(7).trim();
  }

  // 2. Check cookies
  if ("cookies" in req && typeof (req as NextRequest).cookies?.get === "function") {
    const nextReq = req as NextRequest;
    if (!accessToken) {
      accessToken = nextReq.cookies.get(AUTH_COOKIE_NAMES.ACCESS)?.value || null;
    }
    refreshToken = nextReq.cookies.get(AUTH_COOKIE_NAMES.REFRESH)?.value || null;
  } else {
    // Standard cookie header parsing
    const cookieHeader = req.headers.get("cookie") || "";
    const parsedCookies: Record<string, string> = {};
    cookieHeader.split(";").forEach((pair) => {
      const parts = pair.split("=");
      const key = parts[0]?.trim();
      const val = parts.slice(1).join("=").trim();
      if (key) parsedCookies[key] = decodeURIComponent(val);
    });

    if (!accessToken && parsedCookies[AUTH_COOKIE_NAMES.ACCESS]) {
      accessToken = parsedCookies[AUTH_COOKIE_NAMES.ACCESS];
    }
    if (parsedCookies[AUTH_COOKIE_NAMES.REFRESH]) {
      refreshToken = parsedCookies[AUTH_COOKIE_NAMES.REFRESH];
    }
  }

  return { accessToken, refreshToken };
}

/**
 * Reads tokens asynchronously using Next.js cookies() API (for server actions/server components)
 */
export async function getTokensFromServerCookies(): Promise<{
  accessToken: string | null;
  refreshToken: string | null;
}> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(AUTH_COOKIE_NAMES.ACCESS)?.value || null;
  const refreshToken = cookieStore.get(AUTH_COOKIE_NAMES.REFRESH)?.value || null;
  return { accessToken, refreshToken };
}
