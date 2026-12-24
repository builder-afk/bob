"use client";

import { useState } from "react";
import Link from "next/link";
import { Cookie, X, Check, Shield } from "lucide-react";

const KEY = "houseverse_cookie_consent";

/** Runs before the page is drawn, so that anyone who has answered never sees the notice flash by. */
const HIDE_IF_ANSWERED = `try{if(localStorage.getItem("${KEY}"))document.documentElement.dataset.cookieNotice="answered"}catch{}`;

/** Part of the page from the start, rather than something that pops up over it later. */
export default function CookieConsentBanner() {
  const [answered, setAnswered] = useState(false);

  const answer = (choice: "all" | "essential") => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // Storage is blocked, so the notice will be back on the next visit.
    }
    setAnswered(true);
  };

  if (answered) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HIDE_IF_ANSWERED }} />
      <div
        role="region"
        aria-label="Cookie and Privacy Consent"
        className="cookie-banner fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-white border border-black/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl text-slate-800"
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
                onClick={() => answer("essential")}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label="Dismiss cookie notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              We use strictly necessary technical session cookies to ensure secure authentication. Read our{" "}
              <Link
                prefetch={false}
                href="/cookies"
                className="text-[#F26522] underline hover:text-[#d45115] transition-colors"
              >
                Cookie Policy
              </Link>{" "}
              and{" "}
              <Link
                prefetch={false}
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
                onClick={() => answer("all")}
                className="flex-1 py-2 px-3 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Accept All</span>
              </button>

              <button
                type="button"
                onClick={() => answer("essential")}
                className="flex-1 py-2 px-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Essential Only</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
