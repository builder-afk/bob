import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

import FeaturedProfessionals from "@/components/landing/FeaturedProfessionals";
import ActiveDevelopments from "@/components/landing/ActiveDevelopments";
import VirtualStagingShowcase from "@/components/landing/VirtualStagingShowcase";
import PropertyShowcase from "@/components/landing/PropertyShowcase";
import FlythroughShowcase from "@/components/landing/FlythroughShowcase";
import TargetAudience from "@/components/landing/TargetAudience";
import IndustryDirectory from "@/components/landing/IndustryDirectory";
import FAQ from "@/components/landing/FAQ";

export default function BuildersPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-body">
      <Navbar />
      {/* Hero Header */}
      <div className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24">
        {/* Soft Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#F26522]/10 to-transparent blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-gray-300/30 to-transparent blur-[60px]" />
        </div>
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
          style={{
            backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        {/* Isometric room drawing (scripts/iso-room): framing the text, faded behind it */}
        <div
          aria-hidden
          className="absolute inset-0 z-0 overflow-hidden mix-blend-multiply pointer-events-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 580px 85% at 50% 62%, rgb(0 0 0 / 0.1) 58%, rgb(0 0 0 / 0.75) 100%), linear-gradient(to top, transparent, #000 22%)",
            maskComposite: "intersect",
          }}
        >
          <picture>
            <source media="(min-width: 1024px)" srcSet="/hero/isometric-room.svg" />
            {/* eslint-disable-next-line @next/next/no-img-element -- a drawing, already made for each screen size */}
            <img
              src="/hero/isometric-room-small.avif"
              alt=""
              fetchPriority="high"
              className="absolute left-1/2 top-1/2 w-[1150px] max-w-none -translate-x-1/2 -translate-y-1/2 lg:w-[1500px]"
            />
          </picture>
        </div>
        <div className="relative z-10 section-container flex flex-col items-center text-center">
          <div
            className="hero-rise inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-gray-200/90 shadow-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#A85338]" />
            <span className="text-[11px] font-mono font-bold tracking-widest text-gray-700 uppercase">
              PROPERTY MARKETING INFRASTRUCTURE & COST ENGINE
            </span>
          </div>
          <div className="hero-rise">
            <h1 className="font-heading italic text-6xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-[-0.03em] text-gray-900 mb-6 max-w-4xl mx-auto">
              Sell units faster. Eliminate estimate overruns.
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
              Turn architectural plans into photorealistic 3D tours and city-calibrated material estimates. Commercial builders use our platform to close buyers 40% faster and protect gross margins before groundbreaking.
            </p>
          </div>
          {/* CTAs */}
          <div
            className="hero-rise flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/scope-request"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-[14px] bg-[#1E2320] text-white shadow-sm hover:bg-black transition-all duration-200"
            >
              <span>Request a Project Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/virtual-staging"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[14px] bg-white text-gray-800 border border-gray-200/90 shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
            >
              <span>Inspect 3D Virtual Staging</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </Link>
          </div>

          {/* Platform Pillars */}
          <div
            className="hero-rise w-full max-w-4xl mx-auto border-t border-gray-200/80 pt-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              <div className="border-r-0 md:border-r border-gray-200/70 pr-4">
                <h4 className="text-[15px] font-semibold text-gray-900 mb-1">48-Hour Turnaround</h4>
                <p className="text-[12px] text-gray-500 font-medium">
                  Complete 4K virtual tours delivered in 2 days.
                </p>
              </div>
              <div className="border-r-0 md:border-r border-gray-200/70 pr-4">
                <h4 className="text-[15px] font-semibold text-gray-900 mb-1">Zero Physical Staging</h4>
                <p className="text-[12px] text-gray-500 font-medium">
                  Save ₹2.5L+ per unit on model apartments.
                </p>
              </div>
              <div className="border-r-0 md:border-r border-gray-200/70 pr-4">
                <h4 className="text-[15px] font-semibold text-gray-900 mb-1">Live City Spot Rates</h4>
                <p className="text-[12px] text-gray-500 font-medium">
                  Steel, cement, and labour across 8 metros.
                </p>
              </div>
              <div className="pr-4">
                <h4 className="text-[15px] font-semibold text-gray-900 mb-1">Verified Buyer Leads</h4>
                <p className="text-[12px] text-gray-500 font-medium">
                  Pre-qualified inquiries with explicit budget intent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-container pb-24">
        {/* ─── FEATURED PROFESSIONALS ─── */}
        <FeaturedProfessionals />

        {/* ─── ACTIVE DEVELOPMENTS ─── */}
        <ActiveDevelopments />

        {/* ─── PROPERTY SHOWCASE: PHOTOS → REEL ─── */}
        <PropertyShowcase />

        {/* ─── VIRTUAL STAGING: ONE ROOM, BEFORE AND AFTER ─── */}
        <VirtualStagingShowcase />

        {/* ─── 4K FLYTHROUGHS: STILL PHOTOS → VIDEO ─── */}
        <FlythroughShowcase />

        {/* ─── TARGET AUDIENCE & ECOSYSTEM SHOWCASE ─── */}
        <TargetAudience />

        {/* ─── VERIFIED INDUSTRY DIRECTORY ─── */}
        <IndustryDirectory />
      </div>
      <FAQ />
    </div>
  );
}