"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles, Bell,
  ChevronRight, ArrowUpRight,
  ArrowDownRight} from "lucide-react";
import { PRICE_INTELLIGENCE, formatINR } from "@/lib/procurement/data";

export default function PriceIntelligencePage() {
  const [timeRange, setTimeRange] = useState<"7D" | "30D" | "90D" | "1Y">("30D");
  const [alertSubscribed, setAlertSubscribed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                AI Construction Material Price Intelligence
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                Live Regional Index
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Real-time regional commodity benchmarks, 30-day volatility indices, and AI-driven procurement forecasts.
            </p>
          </div>

          <button
            onClick={() => {
              setAlertSubscribed(true);
              setTimeout(() => setAlertSubscribed(false), 3000);
            }}
            className="px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-[#F26522] transition-colors flex items-center gap-2 self-start sm:self-auto"
          >
            <Bell size={14} />
            {alertSubscribed ? "Alerts Activated!" : "Set Price Drop Alerts"}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* ── AI Executive Market Forecast Banner ── */}
        <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#1c140d] to-[#2b1910] text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-[#F26522] flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F26522]">
                  Market Intelligence Advisory
                </span>
              </div>
              <h2 className="text-xl font-bold">Optimal Procurement Window: Favorable Cement & Aggregate Rates</h2>
              <p className="text-xs text-white/70 max-w-2xl mt-1 leading-relaxed">
                OPC 53 Cement is down 1.8% over the past 14 days due to local plant dispatch surges. Steel TMT rebar has stabilized around ₹66,500/ton, but mill input costs suggest a 3-4% hike next month. Recommendation: Lock in structural packages now.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/10 self-start md:self-auto">
              {(["7D", "30D", "90D", "1Y"] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    timeRange === range
                      ? "bg-[#F26522] text-white shadow-sm"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Commodity Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRICE_INTELLIGENCE.map((item, idx) => {
            const isRising = (item.change30d ?? 0) > 0;

            return (
              <motion.div
                key={item.material}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#0a0a0a]">{item.material}</span>
                    <span className={`flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      isRising
                        ? "bg-rose-50 text-rose-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}>
                      {isRising ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                      {Math.abs(item.change30d ?? item.weekChange ?? 1.2)}% ({timeRange})
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-black text-[#0a0a0a] tracking-tight">{formatINR(item.currentPrice)}</span>
                    <span className="text-xs text-[#0a0a0a]/50">/ {item.unit}</span>
                  </div>

                  {/* Range Bar */}
                  <div className="mb-4 p-3 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                    <div className="flex justify-between text-[10px] text-[#0a0a0a]/40 font-semibold mb-1">
                      <span>{timeRange} Low: {formatINR(item.range?.low ?? Math.round(item.currentPrice * 0.94))}</span>
                      <span>{timeRange} High: {formatINR(item.range?.high ?? Math.round(item.currentPrice * 1.06))}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-black/[0.06] relative overflow-hidden">
                      <div
                        className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-emerald-500 to-[#F26522]"
                        style={{
                          left: "20%",
                          right: isRising ? "15%" : "40%",
                        }}
                      />
                    </div>
                  </div>

                  {/* AI Forecast */}
                  <div className="p-3 rounded-2xl bg-[#F26522]/5 border border-[#F26522]/10 mb-4 text-xs text-[#0a0a0a]/70">
                    <p className="font-semibold text-[#F26522] mb-0.5 flex items-center gap-1">
                      <Sparkles size={12} /> AI Forecast:
                    </p>
                    <p className="text-[11px] leading-relaxed">
                      {typeof item.forecast === "string" ? item.forecast : typeof item.forecast === "number" ? `Projected next month rate: ${formatINR(item.forecast)}` : "Supply chain stability expected across regional distribution yards."}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                  <span className="text-xs text-[#0a0a0a]/40 font-medium">Updated 2h ago</span>
                  <Link
                    href={`/procurement-marketplace/discover?q=${encodeURIComponent(item.material)}`}
                    className="text-xs font-bold text-[#F26522] hover:underline flex items-center gap-1"
                  >
                    Compare Live Suppliers
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
