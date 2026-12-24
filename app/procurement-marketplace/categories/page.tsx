"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight, 
  Search
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/procurement/data";

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Construction Material Categories
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F26522]/10 text-[#F26522] text-xs font-semibold">
                {CATEGORIES.length} Categories
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Comprehensive catalog of structural, finishing, MEP, and hardware materials with live market pricing.
            </p>
          </div>

          <Link
            href="/procurement-marketplace/discover"
            className="px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-[#F26522] transition-colors self-start md:self-auto flex items-center gap-2"
          >
            <Search size={14} />
            Search All Products
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const productCount = PRODUCTS.filter((p) => p.category === cat.id).length;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm hover:shadow-md hover:border-[#F26522]/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F26522]/10 via-amber-50 to-orange-100 flex items-center justify-center text-3xl border border-black/[0.04]">
                      {cat.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-[#0a0a0a]/40 bg-black/[0.03] px-3 py-1 rounded-full">
                      {productCount > 0 ? `${productCount} products` : "Available on RFQ"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#0a0a0a]/50 mb-4 leading-relaxed">
                    {cat.description || "High quality building materials tested for structural compliance and civil engineering standards."}
                  </p>

                  {/* Subcategories chips */}
                  {cat.subcategories && (
                    <div className="mb-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a0a0a]/40 mb-2">
                        Subcategories:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.subcategories.slice(0, 4).map((sub) => (
                          <span
                            key={sub}
                            className="px-2.5 py-1 rounded-lg bg-black/[0.02] border border-black/[0.04] text-[#0a0a0a]/70 text-[11px] font-medium"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F26522]">Compare Live Rates</span>
                  <Link
                    href={`/procurement-marketplace/discover?category=${cat.id}`}
                    className="w-8 h-8 rounded-xl bg-black/[0.04] hover:bg-[#F26522] hover:text-white flex items-center justify-center text-[#0a0a0a]/70 transition-all"
                  >
                    <ChevronRight size={16} />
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
