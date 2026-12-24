"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import GuestPromptModal from "./GuestPromptModal";

interface AuthGuardProps {
  children: React.ReactNode;
  requireFullAuth?: boolean; // If true, guests are prompted to upgrade/sign in
  allowGuest?: boolean; // If false, guests are redirected
}

export default function AuthGuard({
  children,
  requireFullAuth = false,
  allowGuest = true,
}: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isGuest, isAuthenticated, isLoading } = useAuth();
  const [showGuestModal, setShowGuestModal] = useState(false);

  useEffect(() => {
    if (isLoading) return;

    // Unauthenticated (no session at all)
    if (!user) {
      router.push(`/auth/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    // Guest visiting full-auth-only page
    if (isGuest && (!allowGuest || requireFullAuth)) {
      setShowGuestModal(true);
    }
  }, [user, isGuest, isAuthenticated, isLoading, allowGuest, requireFullAuth, router, pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-space-black flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-4 border-electric border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs text-slate-400">Verifying session...</p>
      </div>
    );
  }

  // Not logged in yet, wait for redirect
  if (!user) {
    return null;
  }

  // If guest is blocked on a strict route and modal is dismissed
  if (isGuest && !allowGuest) {
    return (
      <>
        <GuestPromptModal
          isOpen={showGuestModal}
          onClose={() => {
            setShowGuestModal(false);
            router.push("/dashboard");
          }}
        />
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
          <div className="text-center max-w-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              Full Account Required
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              This section requires an authenticated builder or architect account.
            </p>
            <button
              onClick={() => setShowGuestModal(true)}
              className="btn-primary"
            >
              Sign Up or Upgrade
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {children}
      {isGuest && requireFullAuth && (
        <GuestPromptModal
          isOpen={showGuestModal}
          onClose={() => setShowGuestModal(false)}
        />
      )}
    </>
  );
}

