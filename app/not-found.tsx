"use client";

import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { Home, Package, Sparkles, Building2, Search } from "lucide-react";
import Navbar from "@/components/landing/Navbar";

export default function NotFound() {
  const handleOpenSearch = () => {
    window.dispatchEvent(new CustomEvent("open-search-modal"));
  };

  return (
    <div className="min-h-screen bg-[#faf5f0] text-[#171717] font-sans selection:bg-[#F26522]/20 flex flex-col justify-between">
      <Navbar />

      <main id="main-content" className="flex-1 flex items-center justify-center px-4 sm:px-6 py-32 sm:py-40">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#50372b]/15 text-xs font-mono font-bold uppercase tracking-widest text-[#F26522] shadow-xs">
            <span>ERROR 404 · PAGE NOT FOUND</span>
          </div>

          {/* Large Hero Title */}
          <div className="space-y-3">
            <h1 className="font-heading italic text-6xl sm:text-8xl tracking-tight leading-none text-[#171717]">
              Lost in the <span className="text-[#F26522]">Blueprint</span>?
            </h1>
            <p className="text-sm sm:text-base text-[#50372b]/75 max-w-lg mx-auto leading-relaxed">
              The blueprint, virtual walkthrough, or architectural document you were looking for doesn&apos;t exist or may have been moved to another quadrant.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <HomeLink
              className="px-6 py-3 rounded-full bg-[#171717] text-white hover:bg-[#F26522] text-xs font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </HomeLink>

            <button
              type="button"
              onClick={handleOpenSearch}
              className="px-6 py-3 rounded-full bg-white border border-[#50372b]/15 text-[#171717] hover:border-[#F26522] text-xs font-semibold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#F26522]" />
              <span>Search Site (Cmd+K)</span>
            </button>
          </div>

          {/* Recommended Destinations Grid */}
          <div className="pt-8 border-t border-[#50372b]/10 text-left">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 block mb-4 text-center">
              Popular Destinations
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                href="/procurement-marketplace"
                className="p-4 rounded-2xl bg-white border border-[#50372b]/10 hover:border-[#F26522] transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#F26522]/10 text-[#F26522] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Package className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-slate-900">Material Marketplace</h2>
                <p className="text-[11px] text-slate-500 mt-1">Compare building materials</p>
              </Link>

              <Link
                href="/virtual-staging"
                className="p-4 rounded-2xl bg-white border border-[#50372b]/10 hover:border-[#F26522] transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-slate-900">Virtual Staging 3D</h2>
                <p className="text-[11px] text-slate-500 mt-1">Furnish empty spaces</p>
              </Link>

              <Link
                href="/builders"
                className="p-4 rounded-2xl bg-white border border-[#50372b]/10 hover:border-[#F26522] transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Building2 className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-slate-900">Builders & Pros</h2>
                <p className="text-[11px] text-slate-500 mt-1">Marketing infrastructure</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
