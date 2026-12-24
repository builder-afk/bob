import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAccessToken, verifyRefreshToken } from "./lib/auth/jwt";
import { AUTH_COOKIE_NAMES } from "./lib/auth/cookies";
import { ADMIN_ONLY_ROUTES } from "./lib/auth/permissions";

// Routes that require full registered account (guests cannot access)
const STRICT_AUTH_ROUTES = [
  "/dashboard/billing",
  "/dashboard/team",
  "/dashboard/settings",
  "/dashboard/projects/new",
];

// Routes where authentication or guest session is required
const PROTECTED_PREFIXES = ["/dashboard"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if current route is protected
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  // Read tokens from httpOnly cookies
  const accessToken = request.cookies.get(AUTH_COOKIE_NAMES.ACCESS)?.value;
  const refreshToken = request.cookies.get(AUTH_COOKIE_NAMES.REFRESH)?.value;

  let claims = null;

  if (accessToken) {
    claims = await verifyAccessToken(accessToken);
  }

  // Fallback to refresh token if access token is missing or expired
  if (!claims && refreshToken) {
    const refreshClaims = await verifyRefreshToken(refreshToken);
    if (refreshClaims) {
      claims = {
        ...refreshClaims,
        type: "access" as const,
      };
    }
  }

  // 1. If no valid claims, redirect unauthenticated users to login
  if (!claims || !claims.sub) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Role-Based Access Control (RBAC): Admin Route Protection
  const isAdminRoute = ADMIN_ONLY_ROUTES.some((route) => pathname.startsWith(route));
  if (isAdminRoute) {
    const userRole = String(claims.role || "");
    if (userRole !== "Admin") {
      const dashboardUrl = new URL("/dashboard", request.url);
      dashboardUrl.searchParams.set("error", "unauthorized_role");
      return NextResponse.redirect(dashboardUrl);
    }
  }

  // 3. If guest user tries to access strict routes, prompt upgrade
  const isGuest = claims.is_guest === true || String(claims.sub).startsWith("guest_");
  const isStrictRoute = STRICT_AUTH_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isGuest && isStrictRoute) {
    const signupUrl = new URL("/auth/signup", request.url);
    signupUrl.searchParams.set("reason", "guest_upgrade");
    signupUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(signupUrl);
  }

  // 4. Inject identity headers into the request for downstream handlers
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-id", String(claims.id ?? claims.sub));
  requestHeaders.set("x-user-email", String(claims.email ?? ""));
  requestHeaders.set("x-user-role", String(claims.role ?? "user"));
  requestHeaders.set("x-user-is-guest", isGuest ? "true" : "false");

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

// Support default export as well
export default proxy;

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     * - public folder files
     * - api routes (handled independently)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
