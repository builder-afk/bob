"use client";

import { useShallow } from "zustand/react/shallow";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "@/lib/motion";
import {
  Star, MapPin, Shield, Clock, Package,
  CheckCircle2, ShoppingCart, TrendingUp, 
  Building2, ChevronRight, Info,
  Share2, Heart, Sparkles, Store,
} from "lucide-react";
import {
  PRODUCTS, SUPPLIERS, SUPPLIER_PRODUCTS, CATEGORIES,
  PRICE_INTELLIGENCE, formatINR, getSupplierTypeLabel,
} from "@/lib/procurement/data";
import { useProcurementStore } from "@/store/useProcurementStore";
import type { SupplierProduct } from "@/lib/procurement/types";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params?.id as string;

  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  }, [productId]);

  const supplierList = useMemo(() => {
    return SUPPLIER_PRODUCTS.filter((sp) => sp.product.id === product.id)
      .map((sp) => {
        const supplierInfo = SUPPLIERS.find((s) => s.id === sp.supplier.id) || sp.supplier;
        return { ...sp, supplier: supplierInfo };
      })
      .sort((a, b) => a.price - b.price);
  }, [product.id]);

  const priceIntel = useMemo(() => {
    return PRICE_INTELLIGENCE.find((pi) =>
      pi.material.toLowerCase().includes(product.subcategory.toLowerCase()) ||
      product.name.toLowerCase().includes(pi.material.toLowerCase())
    ) || {
      material: product.name,
      currentPrice: supplierList[0]?.price || 380,
      unit: product.unit,
      weekChange: -1.2,
      change30d: -1.2,
      change90d: 0.5,
      history: [],
      trend: "falling" as const,
      forecast: "Prices currently favorable. Expected to remain stable over the next 14 days.",
      range: { low: 360, high: 410 },
    };
  }, [product, supplierList]);

  // Selected supplier & quantity state
  const [selectedSupplierProduct, setSelectedSupplierProduct] = useState<SupplierProduct | null>(
    supplierList[0] || null
  );
  const [quantity, setQuantity] = useState<number>(
    supplierList[0]?.minOrderQty || 10
  );
  const [procurementTab, setProcurementTab] = useState<"all" | "local" | "distributor" | "homerun">("all");
  const [addedToast, setAddedToast] = useState(false);

  const { addToCart, deliveryLocation } = useProcurementStore(
    useShallow((s) => ({ addToCart: s.addToCart, deliveryLocation: s.deliveryLocation })),
  );

  // Filtered suppliers based on tab
  const filteredSuppliers = useMemo(() => {
    if (procurementTab === "local") {
      return supplierList.filter((sp) => sp.supplier.type === "local_shop");
    }
    if (procurementTab === "distributor") {
      return supplierList.filter((sp) => sp.supplier.type === "dealer" || (sp.supplier.type as string) === "distributor" || sp.supplier.type === "wholesaler");
    }
    if (procurementTab === "homerun") {
      return supplierList.filter((sp) => sp.supplier.type === "manufacturer" || sp.supplier.verified);
    }
    return supplierList;
  }, [supplierList, procurementTab]);

  // Calculate Landed Cost
  const landedCalculation = useMemo(() => {
    const sp = selectedSupplierProduct || supplierList[0];
    if (!sp) return { base: 0, transport: 0, gst: 0, unloading: 0, total: 0, perUnit: 0, gstRate: 18 };

    const base = sp.price * quantity;
    const distanceKm = sp.supplier.distance || 8;
    // Transportation: ₹45/km with minimum ₹350
    const transport = Math.max(350, Math.round(distanceKm * 48));
    // GST @ 18% or 28% for cement
    const gstRate = product.category === "cement" ? 0.28 : 0.18;
    const gst = Math.round(base * gstRate);
    // Unloading charges: ₹4 per unit or ₹150 base
    const unloading = Math.max(150, Math.round(quantity * 4));
    const total = base + transport + gst + unloading;
    const perUnit = Math.round(total / (quantity || 1));

    return { base, transport, gst, unloading, total, perUnit, gstRate: gstRate * 100 };
  }, [selectedSupplierProduct, supplierList, quantity, product.category]);

  const handleAddToCart = () => {
    const sp = selectedSupplierProduct || supplierList[0];
    if (!sp) return;

    addToCart({
      productId: product.id,
      productName: product.name,
      supplierId: sp.supplier.id,
      supplierName: sp.supplier.name,
      supplierType: sp.supplier.type,
      quantity,
      unitPrice: sp.price,
      unit: product.unit,
      deliveryEta: sp.deliveryEta,
    });

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const categoryInfo = CATEGORIES.find((c) => c.id === product.category);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      {/* Top Breadcrumb */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#0a0a0a]/60">
            <Link href="/procurement-marketplace" className="hover:text-[#F26522] transition-colors">
              Marketplace
            </Link>
            <ChevronRight size={12} className="text-black/20" />
            <Link href="/procurement-marketplace/discover" className="hover:text-[#F26522] transition-colors">
              Products
            </Link>
            <ChevronRight size={12} className="text-black/20" />
            <span className="text-[#0a0a0a]/40 capitalize">{product.category}</span>
            <ChevronRight size={12} className="text-black/20" />
            <span className="text-[#0a0a0a] font-medium truncate max-w-[200px]">{product.name}</span>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-xs text-[#0a0a0a]/60 hover:text-[#0a0a0a]">
              <Share2 size={13} />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button className="flex items-center gap-1.5 text-xs text-[#0a0a0a]/60 hover:text-[#F26522]">
              <Heart size={13} />
              <span className="hidden sm:inline">Save</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ── Left Column: Product Info & Compare Matrix (7 cols) ── */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Product Summary Card */}
            <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-full sm:w-44 h-44 rounded-2xl bg-gradient-to-br from-[#F26522]/10 via-amber-50 to-orange-100 flex items-center justify-center shrink-0 border border-black/[0.04]">
                  <span className="text-6xl">{categoryInfo?.icon || "🧱"}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F26522]/10 text-[#F26522] text-[11px] font-semibold uppercase tracking-wider">
                      {product.brand}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/60 text-[11px] font-medium">
                      {product.subcategory}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-[#0a0a0a] tracking-tight mb-2">
                    {product.name}
                  </h1>

                  <p className="text-xs text-[#0a0a0a]/60 leading-relaxed mb-4">
                    {product.description || "High-grade industrial construction material certified for commercial, residential and civil engineering structures."}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs pt-3 border-t border-black/[0.06]">
                    <div className="flex items-center gap-1.5 text-[#0a0a0a]">
                      <Star size={14} className="text-amber-500 fill-amber-500" />
                      <span className="font-semibold">{product.rating}</span>
                      <span className="text-black/40">({product.reviewsCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                      <Shield size={14} />
                      <span>ISI & BIS Quality Certified</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#0a0a0a]/60">
                      <Package size={14} />
                      <span>{supplierList.length} verified suppliers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="mt-6 pt-6 border-t border-black/[0.06]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/40 mb-3">
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.entries(product.specifications || {}).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-black/[0.02] border border-black/[0.04]">
                      <p className="text-[10px] text-[#0a0a0a]/40 capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
                      <p className="text-xs font-semibold text-[#0a0a0a] mt-0.5 truncate">{val}</p>
                    </div>
                  ))}
                  <div className="p-3 rounded-xl bg-black/[0.02] border border-black/[0.04]">
                    <p className="text-[10px] text-[#0a0a0a]/40">Packaging Unit</p>
                    <p className="text-xs font-semibold text-[#0a0a0a] mt-0.5 capitalize">1 {product.unit}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── 3 CORE PROCUREMENT OPTIONS ── */}
            <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-base font-bold text-[#0a0a0a]">Compare Buying Options</h2>
                  <p className="text-xs text-[#0a0a0a]/50">Choose between local shops, authorized dealers, or HomeRun managed delivery</p>
                </div>
                <div className="flex items-center gap-1 p-1 bg-black/[0.04] rounded-xl self-start sm:self-auto">
                  {[
                    { id: "all", label: "All (Best)" },
                    { id: "local", label: "Nearby Shops" },
                    { id: "distributor", label: "Wholesalers" },
                    { id: "homerun", label: "HomeRun Direct" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setProcurementTab(tab.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        procurementTab === tab.id
                          ? "bg-white text-[#0a0a0a] shadow-sm font-semibold"
                          : "text-[#0a0a0a]/60 hover:text-[#0a0a0a]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Supplier Options List */}
              <div className="space-y-3">
                {filteredSuppliers.map((sp) => {
                  const isSelected = selectedSupplierProduct?.supplier.id === sp.supplier.id;
                  const isHomeRun = sp.supplier.type === "manufacturer" || sp.supplier.verified;
                  const isLocal = sp.supplier.type === "local_shop";

                  return (
                    <div
                      key={sp.supplier.id}
                      onClick={() => {
                        setSelectedSupplierProduct(sp);
                        if (quantity < sp.minOrderQty) {
                          setQuantity(sp.minOrderQty);
                        }
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#F26522] bg-[#F26522]/[0.02] shadow-md ring-1 ring-[#F26522]/30"
                          : "border-black/[0.06] hover:border-black/20 bg-white"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isLocal ? "bg-amber-100 text-amber-800" : isHomeRun ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                          }`}>
                            {isLocal ? <Store size={18} /> : isHomeRun ? <Sparkles size={18} /> : <Building2 size={18} />}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-[#0a0a0a] hover:text-[#F26522] transition-colors">
                                {sp.supplier.name}
                              </h4>
                              {sp.supplier.verified && (
                                <CheckCircle2 size={14} className="text-[#F26522]" />
                              )}
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/60 font-medium capitalize">
                                {getSupplierTypeLabel(sp.supplier.type)}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-1 text-[11px] text-[#0a0a0a]/50">
                              <span className="flex items-center gap-1">
                                <MapPin size={11} className="text-[#F26522]" />
                                {sp.supplier.distance ? `${sp.supplier.distance} km away` : (sp.supplier.location?.city || sp.supplier.city)}
                              </span>
                              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                                <Clock size={11} />
                                {sp.deliveryEta}
                              </span>
                              <span className="flex items-center gap-1">
                                <Star size={11} className="text-amber-500 fill-amber-500" />
                                {sp.supplier.rating} ({sp.supplier.reviewCount || sp.supplier.reviewsCount || 0})
                              </span>
                              <span>MOQ: {sp.minOrderQty} {product.unit}s</span>
                            </div>
                          </div>
                        </div>

                        {/* Price & Selection */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-black/[0.04]">
                          <div>
                            <div className="flex items-baseline gap-1.5 sm:justify-end">
                              <span className="text-xl font-bold text-[#0a0a0a]">{formatINR(sp.price)}</span>
                              <span className="text-[11px] text-[#0a0a0a]/40">/{product.unit}</span>
                            </div>
                            {sp.mrp && sp.mrp > sp.price && (
                              <p className="text-[10px] text-[#0a0a0a]/40 line-through sm:text-right">
                                MRP {formatINR(sp.mrp)}
                              </p>
                            )}
                          </div>

                          <div className="mt-2">
                            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-md transition-all ${
                              isSelected
                                ? "bg-[#F26522] text-white"
                                : "bg-black/[0.05] text-[#0a0a0a]/70"
                            }`}>
                              {isSelected ? "Selected" : "Select Option"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredSuppliers.length === 0 && (
                <div className="p-8 text-center text-xs text-[#0a0a0a]/50">
                  No suppliers found under this filter for your selected delivery zone.
                </div>
              )}
            </div>

            {/* AI Price Intelligence Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-white via-white to-amber-50/30 border border-black/[0.06] shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={16} className="text-[#F26522]" />
                <h3 className="text-sm font-bold text-[#0a0a0a]">AI Price Intelligence & Market Trend</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                  <p className="text-[10px] text-[#0a0a0a]/40">Current Market Median</p>
                  <p className="text-lg font-bold text-[#0a0a0a] mt-0.5">{formatINR(priceIntel.currentPrice)}</p>
                  <p className="text-[10px] text-emerald-600 mt-0.5">{priceIntel.weekChange ?? priceIntel.change30d ?? -1.2}% past 7 days</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                  <p className="text-[10px] text-[#0a0a0a]/40">30-Day Range</p>
                  <p className="text-lg font-bold text-[#0a0a0a] mt-0.5">
                    {formatINR(priceIntel.range?.low ?? Math.round(priceIntel.currentPrice * 0.94))} - {formatINR(priceIntel.range?.high ?? Math.round(priceIntel.currentPrice * 1.06))}
                  </p>
                  <p className="text-[10px] text-[#0a0a0a]/40 mt-0.5">Regional benchmark</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                  <p className="text-[10px] text-[#0a0a0a]/40">Procurement Advice</p>
                  <p className="text-xs font-bold text-emerald-700 mt-1 capitalize flex items-center gap-1">
                    <CheckCircle2 size={12} /> Buy Now (Favorable)
                  </p>
                  <p className="text-[10px] text-[#0a0a0a]/40 mt-0.5">Prices at 30-day low</p>
                </div>
              </div>

              <p className="text-xs text-[#0a0a0a]/70 leading-relaxed p-3 rounded-xl bg-[#F26522]/5 border border-[#F26522]/10">
                <span className="font-semibold text-[#F26522]">Price insight:</span> {priceIntel.forecast}
              </p>
            </div>
          </div>

          {/* ── Right Column: Landed Cost Calculator & Instant Procurement (5 cols) ── */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Sticky Procurement Order Box */}
            <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-lg sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F26522]">Landed Cost Calculator</span>
                  <h3 className="text-lg font-bold text-[#0a0a0a]">Order Fulfillment</h3>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#0a0a0a]/50">
                  <MapPin size={12} className="text-[#F26522]" />
                  <span className="truncate max-w-[120px]">{deliveryLocation}</span>
                </div>
              </div>

              {/* Selected Supplier Highlight */}
              {selectedSupplierProduct && (
                <div className="mt-4 p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                  <p className="text-[10px] text-[#0a0a0a]/40 uppercase tracking-wider font-semibold">Selected Supplier</p>
                  <div className="flex items-center justify-between mt-1">
                    <div>
                      <p className="text-xs font-bold text-[#0a0a0a]">{selectedSupplierProduct.supplier.name}</p>
                      <p className="text-[11px] text-[#0a0a0a]/50">
                        {getSupplierTypeLabel(selectedSupplierProduct.supplier.type)} · {selectedSupplierProduct.deliveryEta}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#0a0a0a]">{formatINR(selectedSupplierProduct.price)}</p>
                      <p className="text-[10px] text-[#0a0a0a]/40">/{product.unit}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-[#0a0a0a]">Procurement Quantity</label>
                  <span className="text-[11px] text-[#0a0a0a]/50">
                    MOQ: {selectedSupplierProduct?.minOrderQty || 1} {product.unit}s
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 flex items-center border border-black/10 rounded-2xl px-3 py-2 bg-black/[0.01]">
                    <input
                      type="number"
                      min={selectedSupplierProduct?.minOrderQty || 1}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full text-base font-bold text-[#0a0a0a] bg-transparent outline-none"
                    />
                    <span className="text-xs font-medium text-[#0a0a0a]/40 uppercase ml-2">{product.unit}s</span>
                  </div>

                  {/* Quick Preset Buttons */}
                  <div className="flex gap-1.5">
                    {[25, 50, 100, 250].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setQuantity(preset)}
                        className={`px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
                          quantity === preset
                            ? "bg-[#F26522] text-white"
                            : "bg-black/[0.04] text-[#0a0a0a]/70 hover:bg-black/[0.08]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Landed Cost Breakdown */}
              <div className="mt-6 space-y-2.5 pt-5 border-t border-black/[0.06] text-xs">
                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>Material Base Cost ({quantity} × {formatINR(selectedSupplierProduct?.price || 0)})</span>
                  <span className="font-medium text-[#0a0a0a]">{formatINR(landedCalculation.base)}</span>
                </div>
                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span className="flex items-center gap-1">
                    Logistics & Transport
                    <Info size={11} className="text-black/30" />
                  </span>
                  <span className="font-medium text-[#0a0a0a]">{formatINR(landedCalculation.transport)}</span>
                </div>
                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>GST ({landedCalculation.gstRate}%)</span>
                  <span className="font-medium text-[#0a0a0a]">{formatINR(landedCalculation.gst)}</span>
                </div>
                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>Site Unloading Labor</span>
                  <span className="font-medium text-[#0a0a0a]">{formatINR(landedCalculation.unloading)}</span>
                </div>

                <div className="pt-3 border-t border-black/[0.08] flex items-baseline justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#0a0a0a]">Total Landed Cost</p>
                    <p className="text-[10px] text-[#0a0a0a]/40">Delivered & unloaded at site</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-[#F26522] tracking-tight">{formatINR(landedCalculation.total)}</p>
                    <p className="text-[10px] text-[#0a0a0a]/50">~{formatINR(landedCalculation.perUnit)} / {product.unit} effective</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-3.5 px-4 rounded-2xl bg-[#F26522] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#e05a1a] shadow-lg shadow-[#F26522]/20 transition-all active:scale-[0.99]"
                >
                  <ShoppingCart size={16} />
                  Add to Procurement Cart
                </button>

                <Link
                  href={`/procurement-marketplace/rfq?product=${product.id}&quantity=${quantity}`}
                  className="w-full py-3 px-4 rounded-2xl bg-[#0a0a0a] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#0a0a0a]/80 transition-all text-center"
                >
                  Request Bulk Quote (RFQ)
                </Link>
              </div>
            </div>

            {/* HomeRun Concierge Banner */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0a0a0a] to-[#221711] text-white shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-lg bg-[#F26522] flex items-center justify-center text-xs">
                  ⚡
                </div>
                <h4 className="text-sm font-bold">HomeRun Direct Procurement</h4>
              </div>
              <p className="text-xs text-white/70 leading-relaxed mb-4">
                Ordering for a multi-story building or residential township? Our dedicated procurement engineers manage supplier negotiations, sample testing, and timed site delivery.
              </p>
              <Link
                href="/procurement-marketplace/homerun"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26522] hover:underline"
              >
                Learn about HomeRun Managed Services
                <ChevronRight size={13} />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Added to Cart Notification Toast */}
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0a0a0a] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <CheckCircle2 size={18} className="text-[#10b981]" />
            <div className="text-xs">
              <p className="font-semibold">{quantity} {product.unit}s added to cart!</p>
              <p className="text-white/60">Supplier: {selectedSupplierProduct?.supplier.name}</p>
            </div>
            <Link
              href="/procurement-marketplace/cart"
              className="ml-3 px-3 py-1.5 bg-[#F26522] text-white text-[11px] font-semibold rounded-lg hover:bg-[#e05a1a]"
            >
              View Cart
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
