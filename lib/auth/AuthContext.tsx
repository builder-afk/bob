"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import {
  AuthUser,
  getCurrentUser,
  login as apiLogin,
  signup as apiSignup,
  loginWithGoogle as apiGoogleLogin,
  startGuestSession as apiGuestSession,
  refreshToken as apiRefreshToken,
  logout as apiLogout,
} from "@/lib/api/auth";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  signup: (data: Record<string, string | undefined>) => Promise<void>;
  loginWithGoogle: (payload: {
    credential?: string;
    code?: string;
    demo?: boolean;
    email?: string;
    name?: string;
  }) => Promise<void>;
  continueAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const refreshTimerRef = useRef<NodeJS.Timeout | null>(null);

  const setupRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current) {
      clearInterval(refreshTimerRef.current);
    }
    // Refresh access token every 12 minutes (token expires in 15m)
    refreshTimerRef.current = setInterval(async () => {
      try {
        const result = await apiRefreshToken();
        if (result.user) {
          setUser(result.user);
        }
      } catch (err) {
        console.warn("[Auth] Background token refresh skipped:", err);
      }
    }, 12 * 60 * 1000);
  }, []);

  const initAuth = useCallback(async () => {
    try {
      setIsLoading(true);
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      if (currentUser) setupRefreshTimer();
    } catch {
      // User is not logged in / no valid token
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [setupRefreshTimer]);

  useEffect(() => {
    initAuth();

    return () => {
      if (refreshTimerRef.current) {
        clearInterval(refreshTimerRef.current);
      }
    };
  }, [initAuth]);

  const login = async (data: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      const res = await apiLogin(data);
      setUser(res.user);
      setupRefreshTimer();
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: Record<string, string | undefined>) => {
    setIsLoading(true);
    try {
      const res = await apiSignup(data);
      setUser(res.user);
      setupRefreshTimer();
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (payload: {
    credential?: string;
    code?: string;
    demo?: boolean;
    email?: string;
    name?: string;
  }) => {
    setIsLoading(true);
    try {
      const res = await apiGoogleLogin(payload);
      setUser(res.user);
      setupRefreshTimer();
    } finally {
      setIsLoading(false);
    }
  };

  const continueAsGuest = async () => {
    setIsLoading(true);
    try {
      const res = await apiGuestSession();
      setUser(res.user);
      setupRefreshTimer();
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      if (refreshTimerRef.current) {
        clearInterval(refreshTimerRef.current);
      }
      await apiLogout();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const refresh = async () => {
    try {
      const res = await apiRefreshToken();
      setUser(res.user);
      setupRefreshTimer();
    } catch {
      setUser(null);
    }
  };

  const isGuest = !!user?.is_guest;
  const isAuthenticated = !!user && !isGuest;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isGuest,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        continueAsGuest,
        logout,
        refresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
