"use client";

import Link from "next/link";
import { Sparkles, X, ShieldCheck } from "lucide-react";
import GoogleAuthButton from "./GoogleAuthButton";

interface GuestPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export default function GuestPromptModal({
  isOpen,
  onClose,
  title = "Unlock Full Workspace Access",
  description = "You're currently exploring HouseVerse in Guest Mode. Create a free account or sign in with Google to save floor plans, generate custom AI takeoffs, and invite teammates.",
}: GuestPromptModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 text-amber-600">
          <Sparkles className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          {description}
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2.5 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Save unlimited floor plans and 3D walkthroughs</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Save staged rooms and projects to your account</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Real-time team collaboration and client links</span>
          </div>
        </div>

        <div className="space-y-3">
          <GoogleAuthButton
            mode="signup"
            onSuccess={onClose}
            redirectTo="/dashboard"
          />

          <Link
            href="/auth/signup"
            onClick={onClose}
            className="w-full block text-center py-3 rounded-xl bg-electric text-white text-sm font-semibold hover:bg-electric-light transition-all shadow-md"
          >
            Create Free Account with Email
          </Link>

          <button
            onClick={onClose}
            className="w-full text-center py-2 text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            Continue browsing as guest
          </button>
        </div>
      </div>
    </div>
  );
}
