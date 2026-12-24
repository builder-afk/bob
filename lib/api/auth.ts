const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1";

export interface AuthUser {
  id: number | string;
  email: string;
  full_name?: string | null;
  company?: string | null;
  role?: string | null;
  is_guest?: boolean;
  picture?: string | null;
  permissions?: Record<string, boolean>;
}

export interface AuthResponse {
  token_type?: string;
  expires_in?: number;
  user: AuthUser;
  // Tokens are kept server-side in httpOnly cookies.
  // Optional for backward compatibility, but never stored client-side in localStorage.
  access_token?: string;
  refresh_token?: string;
}

/**
 * Clean up any legacy localStorage tokens from older sessions
 */
function cleanupLegacyStorage(): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("houseverse_token");
      localStorage.removeItem("houseverse_refresh_token");
    } catch {
      // Storage access blocked or not available
    }
  }
}

export async function signup(data: Record<string, string | undefined>): Promise<AuthResponse> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: "same-origin",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to create account");
  }

  return response.json();
}

export async function login(data: { email: string; password: string }): Promise<AuthResponse> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: "same-origin",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "Invalid email or password");
  }

  return response.json();
}

export async function loginWithGoogle(payload: {
  credential?: string;
  code?: string;
  redirect_uri?: string;
  demo?: boolean;
  email?: string;
  name?: string;
}): Promise<AuthResponse> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "Google authentication failed");
  }

  return response.json();
}

export async function startGuestSession(): Promise<AuthResponse> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/guest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "Failed to start guest session");
  }

  return response.json();
}

export async function refreshToken(): Promise<AuthResponse> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
  });

  if (!response.ok) {
    throw new Error("Session expired. Please log in again.");
  }

  return response.json();
}

export async function logout(): Promise<void> {
  cleanupLegacyStorage();

  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      credentials: "same-origin",
    });
  } catch (err) {
    console.warn("Logout fetch failed:", err);
  }
}

/** Null when nobody is signed in. */
export async function getCurrentUser(): Promise<AuthUser | null> {
  cleanupLegacyStorage();

  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    // Pages show themselves without waiting for this, so it lets their pictures and fonts go first.
    priority: "low",
    credentials: "same-origin",
  });

  if (!response.ok) {
    // If access token expired, attempt seamless refresh using ambient httpOnly cookie
    if (response.status === 401) {
      try {
        const refreshed = await refreshToken();
        if (refreshed.user) return refreshed.user;
      } catch {
        throw new Error("Invalid session");
      }
    }
    throw new Error("Invalid token");
  }

  return response.json();
}

/**
 * Fetch wrapper that attaches credentials: "same-origin" and handles transparent refresh on 401
 */
export async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const mergedOptions: RequestInit = {
    ...options,
    credentials: options.credentials || "same-origin",
  };

  let response = await fetch(url, mergedOptions);

  if (response.status === 401) {
    try {
      await refreshToken();
      response = await fetch(url, mergedOptions);
    } catch {
      return response;
    }
  }

  return response;
}
