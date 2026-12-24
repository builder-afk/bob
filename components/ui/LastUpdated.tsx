"use client";

import { Calendar, CheckCircle2 } from "lucide-react";

interface LastUpdatedProps {
  date: string; // ISO format e.g. "2026-10-02"
  label?: string;
  author?: string;
  authorOrAuditor?: string;
  className?: string;
}

export default function LastUpdated({
  date,
  label = "Last updated",
  author,
  authorOrAuditor,
  className = "",
}: LastUpdatedProps) {
  const verifiedBy = author || authorOrAuditor || "Builder's Central Technical & Compliance Team";
  // Format readable date
  const parsedDate = new Date(date);
  const formatted = !isNaN(parsedDate.getTime())
    ? parsedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : date;

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs text-slate-700 font-sans ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
        <span>{label}:</span>
        <time dateTime={date} className="font-semibold text-slate-900">
          {formatted}
        </time>
      </div>

      {verifiedBy && (
        <div className="hidden sm:flex items-center gap-1 border-l border-slate-200 pl-2.5 text-[11px] text-slate-600">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span>Verified by {verifiedBy}</span>
        </div>
      )}
    </div>
  );
}
