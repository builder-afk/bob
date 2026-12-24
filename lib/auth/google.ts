export interface GoogleUserPayload {
  sub: string;
  email: string;
  email_verified?: boolean;
  name: string;
  picture?: string;
}

/**
 * Verifies a Google ID Token or credential string.
 * Uses Google's official tokeninfo endpoint or development sandbox.
 */
export async function verifyGoogleCredential(
  credential: string
): Promise<GoogleUserPayload | null> {
  if (!credential) return null;

  // Development sandbox / test token support (Strictly blocked in production)
  if (
    process.env.NODE_ENV !== "production" &&
    (credential.startsWith("demo-google-token") || credential.startsWith("demo-google:"))
  ) {
    const customEmail = credential.includes(":")
      ? credential.split(":")[1]
      : "kunal.google.demo@houseverse.ai";
    return {
      sub: "google_demo_1092837465",
      email: customEmail,
      email_verified: true,
      name: "Google Demo User",
      picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    };
  }

  try {
    const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
      credential
    )}`;
    const response = await fetch(url, { method: "GET" });

    if (!response.ok) {
      console.warn("[Google Auth] tokeninfo validation rejected:", await response.text());
      return null;
    }

    const data = await response.json();

    // The token must have been made for this site. Without a client ID to compare with, a live site
    // has to refuse it: any other website's Google token would do otherwise.
    const clientId =
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
    if (!clientId || data.aud !== clientId) {
      console.warn("[Google Auth] Token aud mismatch:", data.aud, "expected:", clientId);
      // In development, log warning but accept if within test scope
      if (process.env.NODE_ENV === "production") {
        return null;
      }
    }

    if (!data.email) {
      return null;
    }

    return {
      sub: data.sub,
      email: data.email.toLowerCase(),
      email_verified: data.email_verified === "true" || data.email_verified === true,
      name: data.name || data.email.split("@")[0],
      picture: data.picture,
    };
  } catch (error) {
    console.error("[Google Auth] Error verifying Google credential:", error);
    return null;
  }
}

/**
 * Exchanges Google OAuth2 authorization code for tokens
 */
export async function exchangeGoogleAuthCode(
  code: string,
  redirectUri: string
): Promise<GoogleUserPayload | null> {
  const clientId =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.warn(
      "[Google Auth] Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET for code exchange"
    );
    return null;
  }

  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    });

    if (!response.ok) {
      console.error("[Google Auth] Code exchange failed:", await response.text());
      return null;
    }

    const data = await response.json();
    if (data.id_token) {
      return verifyGoogleCredential(data.id_token);
    }

    return null;
  } catch (error) {
    console.error("[Google Auth] Code exchange exception:", error);
    return null;
  }
}
