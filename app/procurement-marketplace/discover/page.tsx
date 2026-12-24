"use client";

import { useState, useMemo } from "react";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "@/lib/motion";
import {
  Search, SlidersHorizontal, Grid3X3, List, MapPin,
  Package, X, ChevronRight, Clock,
  ArrowUpDown,
} from "lucide-react";
import { PRODUCTS, SUPPLIER_PRODUCTS, CATEGORIES, formatINR, getAvailabilityColor } from "@/lib/procurement/data";
import { useProcurementStore } from "@/store/useProcurementStore";
import type { ProductCategory } from "@/lib/procurement/types";


const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "delivery", label: "Fastest Delivery" },
  { value: "distance", label: "Nearest Supplier" },
];

export default function DiscoverPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as ProductCategory | null;
  const initialQuery = searchParams.get("q") || "";

  const [search, setSearch] = useState(initialQuery);
  const settledSearch = useDebouncedValue(search);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(initialCategory);
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const deliveryLocation = useProcurementStore((s) => s.deliveryLocation);

  // Build product data with best supplier info
  const productData = useMemo(() => {
    return PRODUCTS.map((product) => {
      const suppliers = SUPPLIER_PRODUCTS.filter((sp) => sp.product.id === product.id);
      const cheapest = suppliers.sort((a, b) => a.price - b.price)[0];
      return {
        product,
        suppliers,
        cheapest,
        supplierCount: suppliers.length,
        bestPrice: cheapest?.price || product.variants[0].price,
        bestDelivery: suppliers.sort((a, b) => {
          const etaOrder = (eta: string) => eta.includes("min") ? 1 : eta.includes("hr") ? 2 : eta.includes("Today") ? 3 : eta.includes("Tomorrow") ? 4 : 5;
          return etaOrder(a.deliveryEta) - etaOrder(b.deliveryEta);
        })[0]?.deliveryEta || "N/A",
      };
    });
  }, []);

  // Filter & sort
  const filtered = useMemo(() => {
    let result = productData;

    if (settledSearch) {
      const q = settledSearch.toLowerCase();
      result = result.filter(
        (d) =>
          d.product.name.toLowerCase().includes(q) ||
          d.product.brand.toLowerCase().includes(q) ||
          d.product.category.includes(q) ||
          d.product.subcategory.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter((d) => d.product.category === selectedCategory);
    }

    if (selectedBrands.length > 0) {
      result = result.filter((d) => selectedBrands.includes(d.product.brand));
    }

    // Sort
    switch (sortBy) {
      case "price_low":
        result = [...result].sort((a, b) => a.bestPrice - b.bestPrice);
        break;
      case "price_high":
        result = [...result].sort((a, b) => b.bestPrice - a.bestPrice);
        break;
      case "rating":
        result = [...result].sort((a, b) => (b.cheapest?.supplier.rating || 0) - (a.cheapest?.supplier.rating || 0));
        break;
    }

    return result;
  }, [productData, settledSearch, selectedCategory, selectedBrands, sortBy]);

  const allBrands = [...new Set(PRODUCTS.map((p) => p.brand))];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          {/* Search + Controls */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search materials, brands, categories..."
                className="w-full h-10 pl-9 pr-4 rounded-xl bg-black/[0.04] text-sm placeholder:text-black/30 border-none outline-none focus:ring-2 focus:ring-[#F26522]/20 transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X size={14} className="text-black/30" />
                </button>
              )}
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`h-10 px-4 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                filtersOpen ? "border-[#F26522] text-[#F26522] bg-[#F26522]/5" : "border-black/[0.08] text-[#0a0a0a]/60 hover:border-black/15"
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>

            {/* Sort */}
            <div className="relative hidden sm:block">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 pl-3 pr-8 rounded-xl border border-black/[0.08] text-xs bg-white appearance-none cursor-pointer hover:border-black/15 transition-colors"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ArrowUpDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 pointer-events-none" />
            </div>

            {/* View toggle */}
            <div className="hidden sm:flex h-10 rounded-xl border border-black/[0.08] overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 flex items-center justify-center transition-colors ${viewMode === "grid" ? "bg-[#0a0a0a] text-white" : "text-black/40 hover:bg-black/5"}`}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 flex items-center justify-center transition-colors ${viewMode === "list" ? "bg-[#0a0a0a] text-white" : "text-black/40 hover:bg-black/5"}`}
              >
                <List size={14} />
              </button>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`shrink-0 h-8 px-4 rounded-full text-xs font-medium transition-all ${
                !selectedCategory ? "bg-[#0a0a0a] text-white" : "bg-black/[0.04] text-[#0a0a0a]/60 hover:bg-black/[0.08]"
              }`}
            >
              All Materials
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                className={`shrink-0 h-8 px-4 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                  selectedCategory === cat.id ? "bg-[#F26522] text-white" : "bg-black/[0.04] text-[#0a0a0a]/60 hover:bg-black/[0.08]"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters */}
          {filtersOpen && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block w-64 shrink-0"
            >
              <div className="p-5 rounded-2xl bg-white border border-black/[0.06] sticky top-40">
                <h3 className="text-sm font-semibold text-[#0a0a0a] mb-4">Filters</h3>

                {/* Brand Filter */}
                <div className="mb-6">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#0a0a0a]/40 mb-3">Brand</h4>
                  <div className="space-y-2">
                    {allBrands.map((brand) => (
                      <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={(e) => {
                            setSelectedBrands(
                              e.target.checked
                                ? [...selectedBrands, brand]
                                : selectedBrands.filter((b) => b !== brand)
                            );
                          }}
                          className="w-4 h-4 rounded border-black/20 text-[#F26522] focus:ring-[#F26522]/20"
                        />
                        <span className="text-xs text-[#0a0a0a]/60 group-hover:text-[#0a0a0a] transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-6">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#0a0a0a]/40 mb-3">Availability</h4>
                  <div className="space-y-2">
                    {["In Stock", "Limited Stock"].map((label) => (
                      <label key={label} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-black/20 text-[#F26522]" />
                        <span className="text-xs text-[#0a0a0a]/60">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { setSelectedBrands([]); }}
                  className="w-full py-2 text-xs font-medium text-[#F26522] hover:bg-[#F26522]/5 rounded-lg transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.aside>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-[#0a0a0a]/40">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
                {selectedCategory && ` in ${CATEGORIES.find((c) => c.id === selectedCategory)?.name}`}
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-[#0a0a0a]/30">
                <MapPin size={10} />
                Prices for {deliveryLocation}
              </div>
            </div>

            <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}>
              {filtered.map(({ product, cheapest, supplierCount }, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.4 }}
                >
                  {viewMode === "grid" ? (
                    /* Grid Card */
                    <Link
                      href={`/procurement-marketplace/products/${product.id}`}
                      className="group block p-5 rounded-2xl bg-white border border-black/[0.06] hover:border-[#F26522]/15 hover:shadow-lg transition-all h-full"
                    >
                      <div className="w-full h-28 rounded-xl bg-gradient-to-br from-black/[0.03] to-black/[0.06] flex items-center justify-center mb-4 group-hover:from-[#F26522]/5 group-hover:to-[#F26522]/10 transition-all">
                        <span className="text-4xl">{CATEGORIES.find((c) => c.id === product.category)?.icon || "📦"}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-[#F26522] uppercase tracking-wider">{product.brand}</span>
                      <h3 className="text-sm font-semibold text-[#0a0a0a] mt-1 mb-1 line-clamp-2 group-hover:text-[#F26522] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-[#0a0a0a]/40 mb-3">{product.subcategory}</p>

                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-lg font-bold text-[#0a0a0a]">{formatINR(cheapest?.price || product.variants[0].price)}</span>
                        <span className="text-[11px] text-[#0a0a0a]/40">/ {product.unit}</span>
                        {cheapest?.mrp && cheapest.mrp > cheapest.price && (
                          <span className="text-[11px] text-[#0a0a0a]/30 line-through">{formatINR(cheapest.mrp)}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-black/[0.04]">
                        <div className="flex items-center gap-3 text-[10px] text-[#0a0a0a]/40">
                          <span className="flex items-center gap-1"><Package size={10} />{supplierCount} suppliers</span>
                          {cheapest && <span className="flex items-center gap-1"><Clock size={10} />{cheapest.deliveryEta}</span>}
                        </div>
                        {cheapest && (
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: getAvailabilityColor(cheapest.availability) }} />
                        )}
                      </div>
                    </Link>
                  ) : (
                    /* List Card */
                    <Link
                      href={`/procurement-marketplace/products/${product.id}`}
                      className="group flex items-center gap-5 p-4 rounded-2xl bg-white border border-black/[0.06] hover:border-[#F26522]/15 hover:shadow-lg transition-all"
                    >
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-black/[0.03] to-black/[0.06] flex items-center justify-center shrink-0 group-hover:from-[#F26522]/5 group-hover:to-[#F26522]/10 transition-all">
                        <span className="text-3xl">{CATEGORIES.find((c) => c.id === product.category)?.icon || "📦"}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-semibold text-[#F26522] uppercase tracking-wider">{product.brand}</span>
                        <h3 className="text-sm font-semibold text-[#0a0a0a] group-hover:text-[#F26522] transition-colors">{product.name}</h3>
                        <p className="text-[11px] text-[#0a0a0a]/40">{product.subcategory} · {supplierCount} suppliers</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-lg font-bold text-[#0a0a0a]">{formatINR(cheapest?.price || product.variants[0].price)}</p>
                        <p className="text-[11px] text-[#0a0a0a]/40">/ {product.unit}</p>
                        {cheapest && <p className="text-[10px] text-[#10b981] mt-1">{cheapest.deliveryEta}</p>}
                      </div>
                      <ChevronRight size={16} className="text-black/20 shrink-0" />
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <Package size={48} className="text-black/10 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#0a0a0a]/60 mb-2">No products found</h3>
                <p className="text-sm text-[#0a0a0a]/40">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
