import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth/password";
import {
  findUserByEmail,
  createUser,
  formatUserProfile,
} from "@/lib/auth/userStore";
import { signAccessToken, signRefreshToken } from "@/lib/auth/jwt";
import { setAuthCookies } from "@/lib/auth/cookies";
import { checkRateLimit, getClientIp, createRateLimitResponse } from "@/lib/security/rateLimiter";
import { SignupSchema } from "@/lib/validation/authSchemas";

export async function POST(req: Request) {
  try {
    // 1. IP Rate Limiting (5 signups / 60 seconds)
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(`signup_${clientIp}`, { limit: 5, windowMs: 60000 });
    if (!rateCheck.allowed) {
      return createRateLimitResponse(rateCheck.resetSeconds);
    }

    // 2. Schema Validation
    const rawBody = await req.json().catch(() => ({}));
    const validation = SignupSchema.safeParse(rawBody);

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      const firstErrorMessage =
        Object.values(fieldErrors)[0]?.[0] || "Invalid registration data";
      return NextResponse.json(
        { detail: firstErrorMessage, errors: fieldErrors },
        { status: 422 }
      );
    }

    const { email, password, full_name, company, role } = validation.data;

    const existingUser = await findUserByEmail(email);

    if (existingUser && existingUser.hashed_password) {
      return NextResponse.json(
        { detail: "An account with this email address already exists." },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const user = await createUser({
      email,
      hashed_password: hashedPassword,
      full_name: full_name || null,
      company: company || null,
      role: role || "Architect",
    });

    const userProfile = {
      ...formatUserProfile(user),
      is_guest: false,
    };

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

    const response = NextResponse.json(
      {
        token_type: "bearer",
        expires_in: 900,
        user: userProfile,
      },
      { status: 201 }
    );

    // Tokens stored server-side in httpOnly cookies
    return setAuthCookies(response, accessToken, refreshToken);
  } catch (error) {
    console.error("Signup error:", error instanceof Error ? error.message : "Internal error");
    return NextResponse.json(
      { detail: "Failed to create account. Please try again." },
      { status: 400 }
    );
  }
}
