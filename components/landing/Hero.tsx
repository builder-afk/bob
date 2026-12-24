"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Soft Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#F26522]/10 to-transparent blur-[80px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-gray-300/30 to-transparent blur-[60px]" />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-gray-200/90 shadow-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#A85338]" />
          <span className="text-[11px] font-mono font-bold tracking-widest text-gray-700 uppercase">
            PROPERTY MARKETING INFRASTRUCTURE & COST ENGINE
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-gray-900 font-heading italic leading-[1.08] tracking-[-0.03em] text-[clamp(2.75rem,6.5vw,5.5rem)] max-w-[960px] mx-auto"
        >
          Sell units faster. Eliminate estimate overruns.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-[16px] sm:text-[18px] text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Turn architectural plans into photorealistic 3D tours and city-calibrated material estimates. Commercial builders use our platform to close buyers 40% faster and protect gross margins before groundbreaking.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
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
        </motion.div>

        {/* Platform Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 lg:mt-24 w-full max-w-4xl mx-auto border-t border-gray-200/80 pt-8"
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
        </motion.div>

      </div>
    </section>
  );
}
