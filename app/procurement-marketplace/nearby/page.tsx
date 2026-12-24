"use client";

import { useState, useMemo } from "react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import Link from "next/link";
import { motion } from "@/lib/motion";
import {
  MapPin, Store, Navigation, Phone, MessageSquare, Clock,
  Star, Search, 
  Package} from "lucide-react";
import { SUPPLIERS, getSupplierTypeLabel } from "@/lib/procurement/data";
import { useProcurementStore } from "@/store/useProcurementStore";

export default function NearbyShopsPage() {
  const deliveryLocation = useProcurementStore((s) => s.deliveryLocation);
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [shopCategory, setShopCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const settledSearch = useDebouncedValue(searchQuery);

  // Filter local shops & building material dealers within radius
  const nearbyShops = useMemo(() => {
    return SUPPLIERS.filter((s) => {
      const dist = s.distance || 5;
      const isNearby = dist <= maxDistance;
      const matchesSearch = s.name.toLowerCase().includes(settledSearch.toLowerCase()) ||
        s.categories.some((c) => c.toLowerCase().includes(settledSearch.toLowerCase()));
      const matchesCategory = shopCategory === "all" || s.categories.includes(shopCategory);
      return isNearby && matchesSearch && matchesCategory;
    }).sort((a, b) => (a.distance || 0) - (b.distance || 0));
  }, [maxDistance, settledSearch, shopCategory]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Nearby Hardware & Building Material Shops
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                Fast Dispatch (2-4 hrs)
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Locally verified depot & retail shops within immediate vicinity of <span className="font-semibold text-[#0a0a0a]">{deliveryLocation}</span>.
            </p>
          </div>

          {/* Radius Selector */}
          <div className="flex items-center gap-1.5 p-1 bg-black/[0.04] rounded-2xl self-start md:self-auto">
            <span className="text-[11px] font-semibold text-[#0a0a0a]/50 px-2">Radius:</span>
            {[2, 5, 10, 20].map((dist) => (
              <button
                key={dist}
                onClick={() => setMaxDistance(dist)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  maxDistance === dist
                    ? "bg-[#F26522] text-white shadow-sm"
                    : "text-[#0a0a0a]/60 hover:text-[#0a0a0a]"
                }`}
              >
                {dist} km
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* ── Interactive Map Simulation View ── */}
        <div className="mb-8 rounded-3xl bg-gradient-to-br from-slate-900 via-neutral-900 to-stone-900 text-white p-6 shadow-xl relative overflow-hidden border border-black/10">
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#F26522]">Live Site Radar</span>
              <h2 className="text-lg font-bold mt-0.5">Radar View · Active Project Site: Whitefield Zone</h2>
              <p className="text-xs text-white/60 max-w-lg mt-1">
                Pinpointing {nearbyShops.length} verified hardware depots within a {maxDistance}km radius. Ideal for immediate concrete pours, replacement pipes, and urgent site refills.
              </p>
            </div>

            {/* Radar Simulation Indicator */}
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 px-4 rounded-2xl border border-white/10 self-start md:self-auto">
              <div className="relative w-3.5 h-3.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                <span className="relative block w-3.5 h-3.5 rounded-full bg-emerald-500" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-white">Live Availability Mode</p>
                <p className="text-[10px] text-white/50">Average local dispatch: 45 mins</p>
              </div>
            </div>
          </div>

          {/* Visual Mini Map Radar Layout */}
          <div className="mt-6 p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-around gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#F26522] border-2 border-white flex items-center justify-center text-[8px] font-black">
                ★
              </div>
              <span className="font-semibold text-white/90">Your Construction Site</span>
            </div>
            {nearbyShops.slice(0, 3).map((shop) => (
              <div key={shop.id} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-400 border border-black/40" />
                <span className="text-white/70">{shop.name} ({shop.distance} km)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-96">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40" />
            <input
              type="text"
              placeholder="Search shops or materials (cement, pipes, sand)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-2xl bg-white border border-black/10 text-xs outline-none focus:ring-2 focus:ring-[#F26522]/20"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
            {[
              { id: "all", label: "All Categories" },
              { id: "cement", label: "Cement & Sand" },
              { id: "steel", label: "Steel & Binding Wire" },
              { id: "plumbing", label: "Pipes & Fittings" },
              { id: "electrical", label: "Wires & Conduits" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setShopCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  shopCategory === cat.id
                    ? "bg-[#0a0a0a] text-white"
                    : "bg-white border border-black/10 text-[#0a0a0a]/60 hover:bg-black/[0.03]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Shops Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nearbyShops.map((shop) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Shop Badge & Distance */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider">
                    {getSupplierTypeLabel(shop.type)}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#F26522] bg-[#F26522]/10 px-2.5 py-0.5 rounded-full">
                    <Navigation size={11} />
                    <span>{shop.distance} km away</span>
                  </div>
                </div>

                {/* Shop Name & Rating */}
                <h3 className="text-base font-bold text-[#0a0a0a] tracking-tight mb-1">
                  {shop.name}
                </h3>
                <p className="text-xs text-[#0a0a0a]/50 mb-3 flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#F26522]" />
                  {shop.location.address}, {shop.location.city}
                </p>

                <div className="flex items-center gap-3 text-xs text-[#0a0a0a]/70 mb-4 pb-3 border-b border-black/[0.06]">
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-amber-500 fill-amber-500" />
                    <span className="font-bold text-[#0a0a0a]">{shop.rating}</span>
                    <span className="text-black/30">({shop.reviewCount})</span>
                  </div>
                  <span>·</span>
                  <div className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <Clock size={12} />
                    <span>Instant Dispatch (Today)</span>
                  </div>
                </div>

                {/* Ready Stock Highlights */}
                <div className="mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a0a0a]/40 mb-2">
                    In-Stock Construction Inventory:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {shop.categories.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-md bg-black/[0.03] text-[#0a0a0a]/70 text-[11px] font-medium capitalize">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Communication & Buy Actions */}
              <div className="pt-4 border-t border-black/[0.06] space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${shop.phone}`}
                    className="py-2.5 px-3 rounded-xl border border-black/10 text-xs font-bold text-[#0a0a0a] hover:bg-black/[0.04] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Phone size={13} />
                    Call Shop
                  </a>
                  <a
                    href={`https://wa.me/${shop.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={13} />
                    WhatsApp
                  </a>
                </div>

                <Link
                  href={`/procurement-marketplace/discover?supplier=${shop.id}`}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#0a0a0a] hover:bg-[#F26522] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <Package size={13} />
                  Browse Shop Catalog
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Onboarding Callout for Local Shop Owners */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-600/10 border border-orange-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F26522] text-white flex items-center justify-center shrink-0">
              <Store size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0a0a0a]">Are you a local hardware or building material shop owner?</h3>
              <p className="text-xs text-[#0a0a0a]/60 mt-1 max-w-xl">
                List your store on the Material Marketplace to receive direct purchase orders and RFQs from active construction sites in your neighbourhood. Zero listing fee for the first 3 months.
              </p>
            </div>
          </div>
          <Link
            href="/procurement-marketplace/supplier-portal"
            className="px-6 py-3 rounded-xl bg-[#0a0a0a] text-white text-xs font-bold hover:bg-[#F26522] transition-all shrink-0"
          >
            List Your Shop Now
          </Link>
        </div>

      </div>
    </div>
  );
}
