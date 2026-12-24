"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { LenisProvider } from "@/components/ui/LenisProvider";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

/* ─── Defer non-critical floating UI (not needed for first paint) ─── */
const ScrollToTopButton = dynamic(() => import("@/components/ui/ScrollToTopButton"), { ssr: false });
const FloatingContactHub = dynamic(() => import("@/components/ui/FloatingContactHub"), { ssr: false });
const CookieConsentBanner = dynamic(() => import("@/components/ui/CookieConsentBanner"), { ssr: false });
const FullSiteSearchModal = dynamic(() => import("@/components/ui/FullSiteSearchModal"), { ssr: false });

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleOpenSearch = () => setIsSearchOpen(true);
    window.addEventListener("open-search-modal", handleOpenSearch);
    return () => window.removeEventListener("open-search-modal", handleOpenSearch);
  }, []);

  return (
    <AuthProvider>
      <LenisProvider>
        {/* Scroll progress bar at top of viewport */}
        <ScrollProgressBar />

        {/* Main App Content */}
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </div>

        {/* Floating UI Enhancements (deferred to client mount) */}
        {isMounted && (
          <React.Suspense fallback={null}>
            <ScrollToTopButton />
            <FloatingContactHub />
            <CookieConsentBanner />
            <FullSiteSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
          </React.Suspense>
        )}
      </LenisProvider>
    </AuthProvider>
  );
}

