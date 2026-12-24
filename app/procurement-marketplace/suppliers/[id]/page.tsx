"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Star, MapPin, CheckCircle2, Phone,
  ChevronRight, FileText} from "lucide-react";
import {
  SUPPLIERS, SUPPLIER_PRODUCTS, PRODUCTS, formatINR,
  getSupplierTypeLabel} from "@/lib/procurement/data";
import { useProcurementStore } from "@/store/useProcurementStore";

export default function SupplierProfilePage() {
  const params = useParams();
  const router = useRouter();
  const supplierId = params?.id as string;
  const addToCart = useProcurementStore((s) => s.addToCart);

  const supplier = useMemo(() => {
    return SUPPLIERS.find((s) => s.id === supplierId) || SUPPLIERS[0];
  }, [supplierId]);

  const supplierProducts = useMemo(() => {
    return SUPPLIER_PRODUCTS.filter((sp) => sp.supplier.id === supplier.id);
  }, [supplier.id]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Breadcrumb */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-[#0a0a0a]/60">
          <Link href="/procurement-marketplace" className="hover:text-[#F26522] transition-colors">
            Marketplace
          </Link>
          <ChevronRight size={12} className="text-black/20" />
          <Link href="/procurement-marketplace/suppliers" className="hover:text-[#F26522] transition-colors">
            Suppliers
          </Link>
          <ChevronRight size={12} className="text-black/20" />
          <span className="text-[#0a0a0a] font-medium truncate max-w-[200px]">{supplier.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Profile Header Card */}
        <div className="p-8 rounded-3xl bg-white border border-black/[0.06] shadow-sm mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F26522] to-amber-600 text-white flex items-center justify-center text-3xl shrink-0 shadow-md">
                {supplier.type === "manufacturer" ? "🏭" : (supplier.type === "dealer" || (supplier.type as string) === "distributor") ? "🏢" : "🏪"}
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <h1 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">{supplier.name}</h1>
                  {supplier.verified && (
                    <span className="flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100">
                      <CheckCircle2 size={13} /> Verified Supplier
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#0a0a0a]/60 flex items-center gap-1.5 mb-3">
                  <MapPin size={13} className="text-[#F26522]" />
                  {supplier.location?.address || supplier.address}, {supplier.location?.city || supplier.city}
                  {supplier.distance && <span className="font-semibold text-[#0a0a0a]">({supplier.distance} km from your site)</span>}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-500 fill-amber-500" />
                    <span className="font-bold text-[#0a0a0a]">{supplier.rating}</span>
                    <span className="text-black/40">({supplier.reviewCount || supplier.reviewsCount || 0} contractor reviews)</span>
                  </div>
                  <span>·</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/70 font-semibold uppercase text-[10px]">
                    {getSupplierTypeLabel(supplier.type)}
                  </span>
                  <span>·</span>
                  <span className="text-[#0a0a0a]/60">GST: 29AABCU9603R1ZM</span>
                </div>
              </div>
            </div>

            {/* Quick Contact & Quote Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${supplier.phone}`}
                className="px-4 py-2.5 rounded-xl border border-black/10 text-xs font-bold text-[#0a0a0a] hover:bg-black/[0.03] transition-colors flex items-center gap-1.5"
              >
                <Phone size={14} />
                Call Office
              </a>
              <Link
                href={`/procurement-marketplace/rfq?supplier=${supplier.id}`}
                className="px-5 py-2.5 rounded-xl bg-[#F26522] text-white text-xs font-bold hover:bg-[#e05a1a] shadow-md shadow-[#F26522]/20 transition-all flex items-center gap-1.5"
              >
                <FileText size={14} />
                Request Custom RFQ
              </Link>
            </div>
          </div>

          {/* Operational Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-black/[0.06]">
            <div className="p-3.5 rounded-2xl bg-black/[0.02]">
              <p className="text-[10px] text-[#0a0a0a]/40 font-semibold uppercase">On-Time Site Delivery</p>
              <p className="text-base font-bold text-emerald-600 mt-0.5">98.8% Track Record</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-black/[0.02]">
              <p className="text-[10px] text-[#0a0a0a]/40 font-semibold uppercase">Weight Slip Accuracy</p>
              <p className="text-base font-bold text-[#0a0a0a] mt-0.5">Computerized Weighbridge</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-black/[0.02]">
              <p className="text-[10px] text-[#0a0a0a]/40 font-semibold uppercase">Fleet Capability</p>
              <p className="text-base font-bold text-[#0a0a0a] mt-0.5">6-Wheel & 10-Wheel Trucks</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-black/[0.02]">
              <p className="text-[10px] text-[#0a0a0a]/40 font-semibold uppercase">Credit Terms</p>
              <p className="text-base font-bold text-[#0a0a0a] mt-0.5">Net 30 (Verified Builders)</p>
            </div>
          </div>
        </div>

        {/* Supplier Product Catalog */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0a0a0a]">Available Inventory & Real-Time Rates</h2>
              <p className="text-xs text-[#0a0a0a]/50">Material stocks dispatched directly from this supplier yard</p>
            </div>
            <span className="text-xs text-[#0a0a0a]/40 font-medium">
              {supplierProducts.length} materials listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supplierProducts.map((sp) => {
              const product = PRODUCTS.find((p) => p.id === sp.product.id) || sp.product;
              return (
                <div
                  key={sp.id || sp.product.id}
                  className="p-5 rounded-3xl bg-white border border-black/[0.06] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#0a0a0a]/40 mb-2">
                      <span className="text-[#F26522]">{product.brand}</span>
                      <span className="text-emerald-600 font-semibold">{sp.deliveryEta}</span>
                    </div>

                    <h3 className="text-sm font-bold text-[#0a0a0a] mb-1">{product.name}</h3>
                    <p className="text-xs text-[#0a0a0a]/50 mb-3">{product.subcategory}</p>

                    <div className="flex items-baseline gap-1.5 mb-4">
                      <span className="text-xl font-bold text-[#0a0a0a]">{formatINR(sp.price)}</span>
                      <span className="text-xs text-[#0a0a0a]/40">/{product.unit}</span>
                      {sp.mrp && sp.mrp > sp.price && (
                        <span className="text-xs text-[#0a0a0a]/30 line-through ml-2">{formatINR(sp.mrp)}</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#0a0a0a]/50">MOQ: {sp.minOrderQty} {product.unit}s</span>
                    <button
                      onClick={() => {
                        addToCart({
                          productId: product.id,
                          productName: product.name,
                          supplierId: supplier.id,
                          supplierName: supplier.name,
                          supplierType: supplier.type,
                          quantity: sp.minOrderQty,
                          unitPrice: sp.price,
                          unit: product.unit,
                          deliveryEta: sp.deliveryEta,
                        });
                        router.push("/procurement-marketplace/cart");
                      }}
                      className="px-4 py-2 rounded-xl bg-[#F26522] text-white text-xs font-bold hover:bg-[#e05a1a] shadow-sm transition-all"
                    >
                      Procure from Supplier
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
