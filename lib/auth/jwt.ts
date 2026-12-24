import { SignJWT, jwtVerify } from "jose";

export interface UserTokenClaims {
  sub: string;
  id: number | string;
  email: string;
  role: string;
  full_name?: string | null;
  company?: string | null;
  is_guest: boolean;
  type: "access" | "refresh";
  [key: string]: unknown;
}

export interface RefreshTokenClaims {
  sub: string;
  id: number | string;
  email: string;
  role: string;
  is_guest: boolean;
  type: "refresh";
  [key: string]: unknown;
}

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET_KEY || process.env.SESSION_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "FATAL SECURITY CONFIGURATION: JWT_SECRET_KEY environment variable is required in production."
      );
    }
    return new TextEncoder().encode("dev-only-secret-do-not-use-in-production-12345");
  }
  return new TextEncoder().encode(secret);
};

// Access token lifetime: 15 minutes (or env override)
export const ACCESS_TOKEN_EXPIRATION = "15m";
export const ACCESS_TOKEN_MAX_AGE_SECONDS = 15 * 60; // 900 seconds

// Refresh token lifetime: 7 days
export const REFRESH_TOKEN_EXPIRATION = "7d";
export const REFRESH_TOKEN_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 604,800 seconds

/**
 * Sign an Access Token (short-lived: 15 minutes)
 */
export async function signAccessToken(
  payload: Omit<UserTokenClaims, "type">
): Promise<string> {
  const iat = Math.floor(Date.now() / 1000);

  return new SignJWT({
    ...payload,
    type: "access",
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt(iat)
    .setNotBefore(iat)
    .setExpirationTime(ACCESS_TOKEN_EXPIRATION)
    .sign(getJwtSecretKey());
}

/**
 * Sign a Refresh Token (longer-lived: 7 days)
 */
export async function signRefreshToken(
  payload: Omit<RefreshTokenClaims, "type">
): Promise<string> {
  const iat = Math.floor(Date.now() / 1000);

  return new SignJWT({
    ...payload,
    type: "refresh",
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt(iat)
    .setNotBefore(iat)
    .setExpirationTime(REFRESH_TOKEN_EXPIRATION)
    .sign(getJwtSecretKey());
}

/**
 * Backward compatibility: sign token with 7 days expiration
 */
export async function signToken(payload: {
  sub: string;
  id?: number | string;
  email?: string;
  role?: string;
  full_name?: string | null;
  company?: string | null;
  is_guest?: boolean;
}): Promise<string> {
  return signAccessToken({
    sub: payload.sub,
    id: payload.id ?? payload.sub,
    email: payload.email ?? payload.sub,
    role: payload.role ?? "Architect",
    full_name: payload.full_name ?? null,
    company: payload.company ?? null,
    is_guest: payload.is_guest ?? false,
  });
}

/**
 * Verify any token signed with our JWT secret
 */
export async function verifyToken<T = UserTokenClaims>(token: string): Promise<T | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    return payload as unknown as T;
  } catch {
    return null;
  }
}

/**
 * Specifically verify an Access Token
 */
export async function verifyAccessToken(
  token: string
): Promise<UserTokenClaims | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (payload.type && payload.type !== "access") {
      return null;
    }
    return payload as unknown as UserTokenClaims;
  } catch {
    return null;
  }
}

/**
 * Specifically verify a Refresh Token
 */
export async function verifyRefreshToken(
  token: string
): Promise<RefreshTokenClaims | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (payload.type !== "refresh") {
      return null;
    }
    return payload as unknown as RefreshTokenClaims;
  } catch {
    return null;
  }
}

