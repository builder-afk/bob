"use client";

import Link from "next/link";
import {
  TrendingUp, 
  Building2} from "lucide-react";
import { formatINR } from "@/lib/procurement/data";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Procurement Analytics & Spend Intelligence
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F26522]/10 text-[#F26522] text-xs font-semibold">
                Fiscal Year 2026-27
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Comprehensive breakdown of construction project material spend and supplier performance.
            </p>
          </div>

          <Link
            href="/procurement-marketplace/projects"
            className="px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-[#F26522] transition-colors self-start sm:self-auto flex items-center gap-2"
          >
            <Building2 size={14} />
            Manage Active Projects
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <span className="text-[10px] text-[#0a0a0a]/40 uppercase font-semibold">Total Material Spend</span>
            <p className="text-2xl font-black text-[#0a0a0a] mt-1">{formatINR(1842000)}</p>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> Across 3 active sites
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <span className="text-[10px] text-[#0a0a0a]/40 uppercase font-semibold">Average Fleet Arrival</span>
            <p className="text-2xl font-black text-[#0a0a0a] mt-1">16.4 Hours</p>
            <p className="text-[11px] text-[#0a0a0a]/50 mt-1">
              98.2% on-schedule rate
            </p>
          </div>
        </div>

        {/* Category Spend Breakdown & Project Budget Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Category Share (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <h3 className="text-base font-bold text-[#0a0a0a] mb-1">Spend by Construction Discipline</h3>
            <p className="text-xs text-[#0a0a0a]/50 mb-6">Distribution across structural rebar, cement, masonry, and electrical</p>

            <div className="space-y-4">
              {[
                { name: "Structural (Steel TMT & Cement)", percent: 56, amount: 1031520, color: "bg-[#F26522]" },
                { name: "Masonry & Aggregates (M-Sand, AAC)", percent: 22, amount: 405240, color: "bg-amber-500" },
                { name: "Finishing (Tiles, Paints, False Ceiling)", percent: 14, amount: 257880, color: "bg-blue-500" },
                { name: "MEP (Pipes, Fittings & Wires)", percent: 8, amount: 147360, color: "bg-emerald-500" },
              ].map((cat) => (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#0a0a0a]">{cat.name}</span>
                    <span className="text-[#0a0a0a]/70">{formatINR(cat.amount)} ({cat.percent}%)</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-black/[0.04] overflow-hidden">
                    <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${cat.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Budget Progress (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <h3 className="text-base font-bold text-[#0a0a0a] mb-1">Active Projects Spend Tracking</h3>
            <p className="text-xs text-[#0a0a0a]/50 mb-6">BOQ Budget Allocated vs Material Procured</p>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>3BHK Villa — Whitefield</span>
                  <span className="text-emerald-600">On Budget</span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/10 my-2 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "68%" }} />
                </div>
                <div className="flex justify-between text-[11px] text-[#0a0a0a]/50">
                  <span>Spent: {formatINR(1240000)}</span>
                  <span>Budget: {formatINR(1820000)}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Indiranagar Commercial Plaza</span>
                  <span className="text-[#F26522]">Stage 1 (RCC)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/10 my-2 overflow-hidden">
                  <div className="h-full bg-[#F26522] rounded-full" style={{ width: "35%" }} />
                </div>
                <div className="flex justify-between text-[11px] text-[#0a0a0a]/50">
                  <span>Spent: {formatINR(602000)}</span>
                  <span>Budget: {formatINR(1700000)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
