"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check, Shield } from "lucide-react";

export default function CookieConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("houseverse_cookie_consent");
      if (!consent) {
        // Show after a slight delay so it doesn't jarringly block initial render
        const timer = setTimeout(() => setShowBanner(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage blocked
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem("houseverse_cookie_consent", "all");
    } catch {}
    setShowBanner(false);
  };

  const handleDeclineNonEssential = () => {
    try {
      localStorage.setItem("houseverse_cookie_consent", "essential");
    } catch {}
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and Privacy Consent"
      className="cookie-banner fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-white border border-black/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300 text-slate-800"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-slate-900">
              We value your privacy
            </h3>
            <button
              type="button"
              onClick={handleDeclineNonEssential}
              className="text-slate-400 hover:text-slate-600 p-1"
              aria-label="Dismiss cookie notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            We use strictly necessary technical session cookies to ensure secure authentication. Read our{" "}
            <Link
              href="/cookies"
              className="text-[#F26522] underline hover:text-[#d45115] transition-colors"
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-[#F26522] underline hover:text-[#d45115] transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 py-2 px-3 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Accept All</span>
            </button>

            <button
              type="button"
              onClick={handleDeclineNonEssential}
              className="flex-1 py-2 px-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Essential Only</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
