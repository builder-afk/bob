"use client";

import { useShallow } from "zustand/react/shallow";
import { useMemo } from "react";
import Link from "next/link";
import {
  ShoppingCart, Trash2, Plus, Minus, ArrowRight, Zap,
  Sparkles, Building2, Store,
  CheckCircle2, 
  Info, DollarSign, Clock, Layers
} from "lucide-react";
import { useProcurementStore } from "@/store/useProcurementStore";
import {
  formatINR, 
  getSupplierTypeLabel,
} from "@/lib/procurement/data";
import { cartTotals } from "@/lib/procurement/cart";
import type { ProcurementMode, CartItem } from "@/lib/procurement/types";

export default function CartPage() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, procurementMode, setProcurementMode, activeProject, deliveryLocation } = useProcurementStore(
    useShallow((s) => ({ cart: s.cart, addToCart: s.addToCart, removeFromCart: s.removeFromCart, updateQuantity: s.updateQuantity, clearCart: s.clearCart, procurementMode: s.procurementMode, setProcurementMode: s.setProcurementMode, activeProject: s.activeProject, deliveryLocation: s.deliveryLocation })),
  );

  // If cart is empty, provide quick starter items for testing
  const populateDemoCart = () => {
    clearCart();
    addToCart({
      productId: "prod-cement-01",
      productName: "UltraTech OPC 53 Grade Cement",
      supplierId: "sup-001",
      supplierName: "Sri Balaji Building Materials",
      supplierType: "distributor",
      quantity: 120,
      unitPrice: 380,
      unit: "bag",
      deliveryEta: "Tomorrow, 9:00 AM",
    });
    addToCart({
      productId: "prod-steel-01",
      productName: "Tata Tiscon 550D TMT Rebar (12mm)",
      supplierId: "sup-002",
      supplierName: "Mahalaxmi Steel Traders",
      supplierType: "wholesaler",
      quantity: 4,
      unitPrice: 66500,
      unit: "ton",
      deliveryEta: "2-3 Days",
    });
    addToCart({
      productId: "prod-sand-01",
      productName: "M-Sand (Manufactured Sand)",
      supplierId: "sup-004",
      supplierName: "Kaveri Aggregates & Sand Depot",
      supplierType: "local_shop",
      quantity: 400,
      unitPrice: 42,
      unit: "cft",
      deliveryEta: "Today, 4:00 PM",
    });
  };

  const isCartEmpty = cart.length === 0;

  // Group cart items by supplier
  const supplierGroups = useMemo(() => {
    const groups: { [supplierId: string]: { supplierName: string; supplierType: string; items: CartItem[] } } = {};
    cart.forEach((item) => {
      if (!groups[item.supplierId]) {
        groups[item.supplierId] = {
          supplierName: item.supplierName,
          supplierType: item.supplierType,
          items: [],
        };
      }
      groups[item.supplierId].items.push(item);
    });
    return Object.values(groups);
  }, [cart]);

  const { subtotal, transport: transportCost, unloading: unloadingCost, gst: gstCost, total: grandTotal } = cartTotals(cart, procurementMode);

  // Dynamic optimization effects based on procurement mode
  const optimizationStats = useMemo(() => {
    switch (procurementMode) {
      case "lowest_cost":
        return {
          eta: "2-4 Business Days",
          description: "Sourcing bulk items from primary mills & wholesale yards.",
          badge: "Bulk Rates",
        };
      case "fastest":
        return {
          eta: "Today 3:30 PM (Within 4 hrs)",
          description: "Routing through nearest local hardware and building material shops for emergency dispatch.",
          badge: "Hyper-Local Express",
        };
      case "single_supplier":
        return {
          eta: "Tomorrow by 11 AM",
          description: "Consolidated with 1 tier-1 distributor for a single GST invoice and combined truck drop.",
          badge: "Single Invoice & Truck",
        };
      case "split":
        return {
          eta: "Staggered: Sand Today, Steel Thursday",
          description: "Stage-wise delivery synchronized with your RCC slab casting schedule.",
          badge: "Phase-Synchronized",
        };
      case "balanced":
      default:
        return {
          eta: "Tomorrow Morning (9-11 AM)",
          description: "Antigravity AI optimum balance between local store responsiveness and wholesale discounts.",
          badge: "AI Recommended",
        };
    }
  }, [procurementMode]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Header */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Procurement Cart
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F26522]/10 text-[#F26522] text-xs font-semibold">
                {cart.length} materials
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Project: <span className="font-semibold text-[#0a0a0a]">{activeProject?.name || "3BHK Villa — Whitefield"}</span> · Delivery: <span className="text-[#0a0a0a] font-medium">{deliveryLocation}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isCartEmpty ? (
              <button
                onClick={populateDemoCart}
                className="px-4 py-2 rounded-xl bg-[#F26522] text-white text-xs font-semibold hover:bg-[#e05a1a] transition-all flex items-center gap-2 shadow-sm"
              >
                <Sparkles size={14} />
                Load Sample Project Cart
              </button>
            ) : (
              <button
                onClick={clearCart}
                className="px-3 py-1.5 rounded-xl border border-black/10 text-xs font-medium text-black/60 hover:text-rose-600 hover:border-rose-200 transition-colors"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* ── AI PROCUREMENT OPTIMIZER BAR (SECTION 10) ── */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#1a120b] to-[#24150d] text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26522]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#F26522] flex items-center justify-center">
                    <Zap size={16} className="text-white" />
                  </div>
                  <h2 className="text-base sm:text-lg font-bold">AI Procurement Optimizer</h2>
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/90 text-[10px] font-semibold tracking-wider uppercase">
                    {optimizationStats.badge}
                  </span>
                </div>
                <p className="text-xs text-white/60 mt-1 max-w-xl">
                  {optimizationStats.description}
                </p>
              </div>
            </div>

            {/* 5 Procurement Mode Switchers */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {[
                {
                  id: "balanced" as ProcurementMode,
                  label: "Balanced Value",
                  icon: Sparkles,
                  sub: "AI Recommended",
                  detail: "Optimal cost vs speed",
                },
                {
                  id: "lowest_cost" as ProcurementMode,
                  label: "Lowest Cost",
                  icon: DollarSign,
                  sub: "Bulk rates",
                  detail: "Direct mills & yards",
                },
                {
                  id: "fastest" as ProcurementMode,
                  label: "Fastest Delivery",
                  icon: Clock,
                  sub: "Same-Day express",
                  detail: "Local nearby shops",
                },
                {
                  id: "single_supplier" as ProcurementMode,
                  label: "Single Supplier",
                  icon: Building2,
                  sub: "One consolidated bill",
                  detail: "Single truck arrival",
                },
                {
                  id: "split" as ProcurementMode,
                  label: "Split Procurement",
                  icon: Layers,
                  sub: "Phase scheduled",
                  detail: "Staggered drop slots",
                },
              ].map((mode) => {
                const isActive = procurementMode === mode.id;
                const Icon = mode.icon;

                return (
                  <button
                    key={mode.id}
                    onClick={() => setProcurementMode(mode.id)}
                    className={`p-3.5 rounded-2xl text-left transition-all border ${
                      isActive
                        ? "bg-[#F26522] border-[#F26522] text-white shadow-lg shadow-[#F26522]/30 scale-[1.02]"
                        : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Icon size={16} className={isActive ? "text-white" : "text-[#F26522]"} />
                      {isActive && <CheckCircle2 size={13} className="text-white" />}
                    </div>
                    <p className="text-xs font-bold leading-tight">{mode.label}</p>
                    <p className={`text-[10px] mt-0.5 font-medium ${isActive ? "text-white/90" : "text-white/50"}`}>
                      {mode.sub}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Cart Content & Order Summary Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Grouped Items by Supplier (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {isCartEmpty ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-black/[0.06] shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-[#F26522]/10 text-[#F26522] flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart size={28} />
                </div>
                <h3 className="text-lg font-bold text-[#0a0a0a]">Your procurement cart is empty</h3>
                <p className="text-xs text-[#0a0a0a]/50 max-w-sm mx-auto mt-1 mb-6">
                  Add materials from the Discover catalog, or click below to populate sample materials for your villa project.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={populateDemoCart}
                    className="px-5 py-2.5 rounded-xl bg-[#F26522] text-white text-xs font-semibold hover:bg-[#e05a1a] shadow-md shadow-[#F26522]/20"
                  >
                    Load Sample Project Materials
                  </button>
                  <Link
                    href="/procurement-marketplace/discover"
                    className="px-5 py-2.5 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-[#0a0a0a]/80"
                  >
                    Browse Catalog
                  </Link>
                </div>
              </div>
            ) : (
              supplierGroups.map((group, gIdx) => (
                <div
                  key={group.items[0]?.supplierId || gIdx}
                  className="rounded-3xl bg-white border border-black/[0.06] shadow-sm overflow-hidden"
                >
                  {/* Supplier Header */}
                  <div className="p-4 px-6 bg-black/[0.02] border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-[#F26522]/10 text-[#F26522] flex items-center justify-center">
                        <Store size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-[#0a0a0a]">{group.supplierName}</h3>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/60 capitalize font-medium">
                            {getSupplierTypeLabel(group.supplierType)}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#0a0a0a]/40">
                          Estimated ETA: <span className="text-emerald-600 font-medium">{group.items[0]?.deliveryEta || "Tomorrow"}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-[#0a0a0a]/60 font-medium">
                      Supplier Subtotal: <span className="font-bold text-[#0a0a0a]">{formatINR(group.items.reduce((s, i) => s + i.total, 0))}</span>
                    </div>
                  </div>

                  {/* Items Table / List */}
                  <div className="divide-y divide-black/[0.04] p-2">
                    {group.items.map((item) => (
                      <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 flex-1 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-black/[0.03] flex items-center justify-center text-xl shrink-0">
                            📦
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold text-[#0a0a0a] truncate">{item.productName}</h4>
                            <p className="text-[11px] text-[#0a0a0a]/50">
                              {formatINR(item.unitPrice)} / {item.unit}
                            </p>
                          </div>
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0">
                          <div className="flex items-center border border-black/10 rounded-xl bg-white p-1">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  updateQuantity(item.id, item.quantity - (item.unit === "cft" ? 50 : 5));
                                }
                              }}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/5 text-[#0a0a0a]/60"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-16 text-center text-xs font-bold text-[#0a0a0a]">
                              {item.quantity} {item.unit}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + (item.unit === "cft" ? 50 : 5))}
                              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/5 text-[#0a0a0a]/60"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          {/* Line Total */}
                          <div className="text-right w-24">
                            <p className="text-sm font-bold text-[#0a0a0a]">{formatINR(item.total)}</p>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 rounded-lg hover:bg-rose-50 text-black/30 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}

            {/* Smart Project BOQ Link */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-200/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F26522] text-white flex items-center justify-center shrink-0">
                  <Building2 size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0a0a0a]">Connect with Project Bill of Quantities (BOQ)</h4>
                  <p className="text-[11px] text-[#0a0a0a]/60 mt-0.5">
                    Have architectural drawings or structural BOQ? Import directly to auto-populate materials.
                  </p>
                </div>
              </div>
              <Link
                href="/procurement-marketplace/projects"
                className="px-4 py-2 rounded-xl bg-white border border-black/10 text-xs font-bold text-[#0a0a0a] hover:bg-black/[0.02] shrink-0 text-center"
              >
                View Project BOQ
              </Link>
            </div>
          </div>

          {/* Right Column: Landed Cost & Checkout Box (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-lg sticky top-28">
              <h3 className="text-base font-bold text-[#0a0a0a] pb-4 border-b border-black/[0.06]">
                Order Landed Summary
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>Materials Subtotal</span>
                  <span className="font-semibold text-[#0a0a0a]">{formatINR(subtotal)}</span>
                </div>

                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span className="flex items-center gap-1">
                    Logistics & Fleet Transport
                    <Info size={11} className="text-black/30" />
                  </span>
                  <span className="font-semibold text-[#0a0a0a]">{formatINR(transportCost)}</span>
                </div>

                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>Site Unloading Labor</span>
                  <span className="font-semibold text-[#0a0a0a]">{formatINR(unloadingCost)}</span>
                </div>

                <div className="flex justify-between text-[#0a0a0a]/70">
                  <span>GST Taxes (18% Avg)</span>
                  <span className="font-semibold text-[#0a0a0a]">{formatINR(gstCost)}</span>
                </div>

                <div className="pt-4 border-t border-black/[0.08] flex items-baseline justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#0a0a0a]">Estimated Total</p>
                    <p className="text-[10px] text-[#0a0a0a]/40">Inc. all taxes & site delivery</p>
                  </div>
                  <p className="text-2xl font-black text-[#F26522] tracking-tight">
                    {formatINR(grandTotal)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <Link
                  href="/procurement-marketplace/checkout"
                  className={`w-full py-4 px-4 rounded-2xl bg-[#F26522] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#e05a1a] shadow-lg shadow-[#F26522]/20 transition-all ${
                    isCartEmpty ? "pointer-events-none opacity-50" : ""
                  }`}
                >
                  Continue to Order Request
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/procurement-marketplace/discover"
                  className="w-full py-2.5 px-4 rounded-xl border border-black/10 text-xs font-semibold text-[#0a0a0a] hover:bg-black/[0.03] transition-colors flex items-center justify-center gap-1"
                >
                  Add More Materials
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-6 pt-5 border-t border-black/[0.06] space-y-2 text-[11px] text-[#0a0a0a]/60">
                <p>No payment is taken online. We confirm stock, prices and delivery with you first.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
