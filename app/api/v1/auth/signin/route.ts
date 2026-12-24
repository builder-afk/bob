import { NextResponse } from "next/server";
import { verifyPassword, hashPassword } from "@/lib/auth/password";
import { signAccessToken, signRefreshToken } from "@/lib/auth/jwt";
import { setAuthCookies } from "@/lib/auth/cookies";
import {
  findUserByEmail,
  isDatabaseConfigured,
  getOrCreateFallbackUser,
  formatUserProfile,
} from "@/lib/auth/userStore";
import { checkRateLimit, getClientIp, createRateLimitResponse } from "@/lib/security/rateLimiter";
import { SigninSchema } from "@/lib/validation/authSchemas";

export async function POST(req: Request) {
  try {
    // 1. IP Rate Limiting (5 login attempts / 60 seconds)
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(`login_${clientIp}`, { limit: 5, windowMs: 60000 });
    if (!rateCheck.allowed) {
      return createRateLimitResponse(rateCheck.resetSeconds);
    }

    // 2. Parse payload (JSON or Form URL encoded)
    let rawEmail = "";
    let rawPassword = "";

    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const json = await req.json().catch(() => ({}));
      rawEmail = json.email || json.username || "";
      rawPassword = json.password || "";
    } else {
      const text = await req.text();
      const params = new URLSearchParams(text);
      rawEmail = params.get("username") || params.get("email") || "";
      rawPassword = params.get("password") || "";
    }

    // 3. Schema Validation
    const validation = SigninSchema.safeParse({ email: rawEmail, password: rawPassword });
    if (!validation.success) {
      return NextResponse.json(
        { detail: "Invalid email format or missing credentials." },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    let user = await findUserByEmail(email);

    if (user) {
      // If user has no password set (e.g. seeded demo user in dev), set on first login
      if (!user.hashed_password) {
        if (process.env.NODE_ENV === "production") {
          return NextResponse.json(
            { detail: "Incorrect email or password" },
            { status: 401 }
          );
        }
        user.hashed_password = await hashPassword(password);
      } else {
        const isValid = await verifyPassword(password, user.hashed_password);
        if (!isValid) {
          if (!isDatabaseConfigured() && process.env.NODE_ENV !== "production") {
            user.hashed_password = await hashPassword(password);
          } else {
            return NextResponse.json(
              { detail: "Incorrect email or password" },
              { status: 401 }
            );
          }
        }
      }
    } else {
      // Local dev sandbox fallback only
      if (!isDatabaseConfigured() && process.env.NODE_ENV !== "production") {
        const hashedPassword = await hashPassword(password);
        user = getOrCreateFallbackUser(email, hashedPassword);
      } else {
        return NextResponse.json(
          { detail: "Incorrect email or password" },
          { status: 401 }
        );
      }
    }

    // 4. Token Generation
    const claims = {
      sub: String(user.id),
      id: user.id,
      email: user.email,
      role: user.role || "Architect",
      full_name: user.full_name,
      company: user.company,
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
    };

    const response = NextResponse.json({
      token_type: "bearer",
      expires_in: 900,
      user: userProfile,
    });

    // 5. Store Tokens Server-Side in HttpOnly Cookies
    return setAuthCookies(response, accessToken, refreshToken);
  } catch (error) {
    console.error("Signin error:", error instanceof Error ? error.message : "Internal error");
    return NextResponse.json(
      { detail: "Unable to sign in. Please try again." },
      { status: 401 }
    );
  }
}
