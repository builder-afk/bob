"use client";

import { useState, useMemo } from "react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import Link from "next/link";
import { motion } from "@/lib/motion";
import {
  Search, Star, MapPin, CheckCircle2,
  Building2} from "lucide-react";
import { SUPPLIERS, getSupplierTypeLabel } from "@/lib/procurement/data";

export default function SuppliersPage() {
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const settledSearch = useDebouncedValue(searchQuery);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filteredSuppliers = useMemo(() => {
    return SUPPLIERS.filter((s) => {
      const matchesType = selectedType === "all" || s.type === selectedType;
      const city = s.location?.city || s.city || "";
      const matchesSearch = s.name.toLowerCase().includes(settledSearch.toLowerCase()) ||
        city.toLowerCase().includes(settledSearch.toLowerCase()) ||
        s.categories.some((c) => c.toLowerCase().includes(settledSearch.toLowerCase()));
      const matchesVerified = !verifiedOnly || s.verified;
      return matchesType && matchesSearch && matchesVerified;
    });
  }, [selectedType, settledSearch, verifiedOnly]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Verified Supplier Network
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                {SUPPLIERS.length} Registered Hubs
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Direct connection with primary manufacturers, authorized wholesale distributors & neighborhood hardware depots.
            </p>
          </div>

          <Link
            href="/procurement-marketplace/supplier-portal"
            className="px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-[#F26522] transition-colors self-start md:self-auto flex items-center gap-2"
          >
            <Building2 size={14} />
            Register as Supplier
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40" />
            <input
              type="text"
              placeholder="Search by supplier name, city, or material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-2xl bg-white border border-black/10 text-xs outline-none focus:ring-2 focus:ring-[#F26522]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {[
              { id: "all", label: "All Tiers" },
              { id: "manufacturer", label: "Manufacturers" },
              { id: "distributor", label: "Authorized Distributors" },
              { id: "wholesaler", label: "Wholesalers" },
              { id: "local_shop", label: "Local Hardware Shops" },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedType === type.id
                    ? "bg-[#F26522] text-white shadow-sm"
                    : "bg-white border border-black/10 text-[#0a0a0a]/70 hover:bg-black/[0.03]"
                }`}
              >
                {type.label}
              </button>
            ))}

            <button
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                verifiedOnly
                  ? "bg-emerald-600 text-white"
                  : "bg-white border border-black/10 text-[#0a0a0a]/70 hover:bg-black/[0.03]"
              }`}
            >
              <CheckCircle2 size={13} />
              GST Verified Only
            </button>
          </div>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuppliers.map((supplier) => (
            <motion.div
              key={supplier.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm hover:shadow-md hover:border-[#F26522]/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-black/[0.03] border border-black/[0.06] flex items-center justify-center text-xl shrink-0">
                    {supplier.type === "manufacturer" ? "🏭" : (supplier.type === "dealer" || (supplier.type as string) === "distributor") ? "🏢" : "🏪"}
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/70 text-[10px] font-bold uppercase tracking-wider">
                      {getSupplierTypeLabel(supplier.type)}
                    </span>
                    {supplier.verified && (
                      <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                        <CheckCircle2 size={11} /> GST Verified
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#0a0a0a] tracking-tight mb-1">
                  {supplier.name}
                </h3>

                <p className="text-xs text-[#0a0a0a]/50 mb-4 flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#F26522]" />
                  {supplier.location?.address || supplier.address}, {supplier.location?.city || supplier.city}
                  {supplier.distance && <span className="font-semibold text-[#0a0a0a]/70">({supplier.distance} km away)</span>}
                </p>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-black/[0.02] border border-black/[0.04] mb-4 text-center">
                  <div>
                    <p className="text-[10px] text-[#0a0a0a]/40 font-semibold">Rating</p>
                    <p className="text-xs font-bold text-[#0a0a0a] flex items-center justify-center gap-1 mt-0.5">
                      <Star size={11} className="text-amber-500 fill-amber-500" />
                      {supplier.rating}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#0a0a0a]/40 font-semibold">Reviews</p>
                    <p className="text-xs font-bold text-[#0a0a0a] mt-0.5">{supplier.reviewCount || supplier.reviewsCount || 0}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#0a0a0a]/40 font-semibold">Fleet Radius</p>
                    <p className="text-xs font-bold text-emerald-600 mt-0.5">35 km</p>
                  </div>
                </div>

                {/* Material Specialties */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0a0a0a]/40 mb-2">
                    Materials Supplied:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {supplier.categories.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-md bg-black/[0.04] text-[#0a0a0a]/70 text-[11px] font-medium capitalize">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 mt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <Link
                  href={`/procurement-marketplace/suppliers/${supplier.id}`}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-black/[0.04] hover:bg-[#F26522] hover:text-white text-xs font-bold transition-all text-center"
                >
                  View Profile & Rates
                </Link>

                <Link
                  href={`/procurement-marketplace/rfq?supplier=${supplier.id}`}
                  className="py-2.5 px-3 rounded-xl bg-[#0a0a0a] text-white hover:bg-black/80 text-xs font-bold transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
