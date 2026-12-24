"use client";

import { Loader2 } from "lucide-react";

export function Spinner({
  size = "md",
  label = "Loading content...",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-10 h-10",
  }[size];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 text-[#F26522] ${className}`}
    >
      <Loader2 className={`${sizeClasses} animate-spin`} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function SkeletonText({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div role="status" aria-label="Loading text..." className={`space-y-2.5 animate-pulse ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 bg-slate-200 rounded-md ${
            i === lines - 1 ? "w-3/5" : i === 0 ? "w-full" : "w-4/5"
          }`}
        />
      ))}
      <span className="sr-only">Loading content...</span>
    </div>
  );
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading card content..."
      className={`p-6 rounded-3xl bg-white border border-slate-200/80 animate-pulse space-y-4 ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-slate-200" />
      <div className="h-5 w-3/4 bg-slate-200 rounded-md" />
      <div className="space-y-2">
        <div className="h-3 w-full bg-slate-100 rounded" />
        <div className="h-3 w-5/6 bg-slate-100 rounded" />
      </div>
      <div className="pt-2 flex justify-between items-center">
        <div className="h-4 w-20 bg-slate-200 rounded" />
        <div className="h-8 w-24 bg-slate-200 rounded-full" />
      </div>
      <span className="sr-only">Loading card...</span>
    </div>
  );
}
