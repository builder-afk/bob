"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { LenisProvider } from "@/components/ui/LenisProvider";
import { onIdle } from "@/lib/hooks/onIdle";
import CookieConsentBanner from "@/components/ui/CookieConsentBanner";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

/* ─── Defer non-critical floating UI (not needed for first paint) ─── */
const ScrollToTopButton = dynamic(() => import("@/components/ui/ScrollToTopButton"), { ssr: false });
const FloatingContactHub = dynamic(() => import("@/components/ui/FloatingContactHub"), { ssr: false });
const FullSiteSearchModal = dynamic(() => import("@/components/ui/FullSiteSearchModal"), { ssr: false });

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchUsed, setSearchUsed] = useState(false);
  const [isIdle, setIsIdle] = useState(false);

  // The floating extras load once the page itself is ready.
  useEffect(() => onIdle(() => setIsIdle(true)), []);

  // Search loads the first time it is opened, by its button or by Cmd/Ctrl+K.
  useEffect(() => {
    const openSearch = () => {
      setSearchUsed(true);
      setIsSearchOpen(true);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        if (isSearchOpen) setIsSearchOpen(false);
        else openSearch();
      }
    };
    window.addEventListener("open-search-modal", openSearch);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-search-modal", openSearch);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSearchOpen]);

  return (
    <AuthProvider>
      <LenisProvider>
        {/* Scroll progress bar at top of viewport */}
        <ScrollProgressBar />

        {/* Main App Content */}
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </div>

        <CookieConsentBanner />

        {/* Floating UI Enhancements */}
        {isIdle && (
          <React.Suspense fallback={null}>
            <ScrollToTopButton />
            <FloatingContactHub />
          </React.Suspense>
        )}
        {searchUsed && <FullSiteSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />}
      </LenisProvider>
    </AuthProvider>
  );
}

