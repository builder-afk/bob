"use client";

import { useShallow } from "zustand/react/shallow";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Building2, ShoppingCart, 
  MapPin} from "lucide-react";
import { useProcurementStore } from "@/store/useProcurementStore";
import { formatINR } from "@/lib/procurement/data";

interface BOQItem {
  id: string;
  category: string;
  name: string;
  quantity: number;
  unit: string;
  unitRate: number;
  stage: "structure" | "masonry" | "finishing";
  specs: string;
  supplierType: "manufacturer" | "distributor" | "local_shop";
}

export default function ProjectsPage() {
  const router = useRouter();
  const { activeProject, addToCart } = useProcurementStore(
    useShallow((s) => ({ activeProject: s.activeProject, addToCart: s.addToCart })),
  );

  const [selectedStage, setSelectedStage] = useState<"all" | "structure" | "masonry" | "finishing">("structure");
  const [, setProcuredSuccess] = useState(false);

  // Project specs
  const [projectArea, setProjectArea] = useState<number>(2400);
  const [projectType] = useState<string>("3BHK Villa");
  const [floors, setFloors] = useState<number>(2);

  // AI-calculated BOQ based on area & civil engineering coefficients
  const boqItems: BOQItem[] = useMemo(() => {
    const cementBags = Math.round(projectArea * 0.45);
    const steelTons = parseFloat(((projectArea * 3.8) / 1000).toFixed(1));
    const mSandCft = Math.round(projectArea * 1.6);
    const aggCft = Math.round(projectArea * 1.25);
    const aacBlocks = Math.round(projectArea * 2.8);
    const bindingWireKg = Math.round(steelTons * 12);

    return [
      {
        id: "boq-1",
        category: "Structural",
        name: "UltraTech OPC 53 Grade Cement",
        quantity: cementBags,
        unit: "bag",
        unitRate: 380,
        stage: "structure",
        specs: "Grade 53, BIS IS 12269 certified",
        supplierType: "distributor",
      },
      {
        id: "boq-2",
        category: "Structural",
        name: "Tata Tiscon Fe550D TMT Steel Rebar (8mm-25mm)",
        quantity: steelTons,
        unit: "ton",
        unitRate: 66500,
        stage: "structure",
        specs: "Primary Mill, Fe550D Super Ductile",
        supplierType: "manufacturer",
      },
      {
        id: "boq-3",
        category: "Structural",
        name: "M-Sand (Graded Manufactured Sand)",
        quantity: mSandCft,
        unit: "cft",
        unitRate: 42,
        stage: "structure",
        specs: "Zone II washed aggregate sand",
        supplierType: "local_shop",
      },
      {
        id: "boq-4",
        category: "Structural",
        name: "Coarse Blue Metal Aggregate (20mm)",
        quantity: aggCft,
        unit: "cft",
        unitRate: 38,
        stage: "structure",
        specs: "Machine crushed granite 20mm",
        supplierType: "local_shop",
      },
      {
        id: "boq-5",
        category: "Structural",
        name: "GI Binding Wire (18 Gauge)",
        quantity: bindingWireKg,
        unit: "kg",
        unitRate: 85,
        stage: "structure",
        specs: "Soft annealed for rebar tying",
        supplierType: "local_shop",
      },
      {
        id: "boq-6",
        category: "Masonry",
        name: "Ultratech Aerocon AAC Blocks (600x200x150mm)",
        quantity: aacBlocks,
        unit: "block",
        unitRate: 62,
        stage: "masonry",
        specs: "Autoclaved Aerated Concrete",
        supplierType: "distributor",
      },
      {
        id: "boq-7",
        category: "Masonry",
        name: "PPC Portland Pozzolana Cement for Masonry",
        quantity: Math.round(projectArea * 0.2),
        unit: "bag",
        unitRate: 350,
        stage: "masonry",
        specs: "Flyash blended hydraulic cement",
        supplierType: "distributor",
      },
      {
        id: "boq-8",
        category: "Finishing",
        name: "Asian Paints Apex Ultima Exterior Emulsion",
        quantity: Math.round(projectArea * 0.15),
        unit: "ltr",
        unitRate: 340,
        stage: "finishing",
        specs: "Weather-proof silicon additive",
        supplierType: "local_shop",
      },
      {
        id: "boq-9",
        category: "Finishing",
        name: "Kajaria 600x600mm Glazed Vitrified Tiles",
        quantity: Math.round(projectArea * 0.8),
        unit: "sq ft",
        unitRate: 75,
        stage: "finishing",
        specs: "Nano polish porcelain tiles",
        supplierType: "distributor",
      },
    ];
  }, [projectArea]);

  const filteredItems = useMemo(() => {
    if (selectedStage === "all") return boqItems;
    return boqItems.filter((i) => i.stage === selectedStage);
  }, [boqItems, selectedStage]);

  const totalBOQEstimate = useMemo(() => {
    return filteredItems.reduce((acc, item) => acc + item.quantity * item.unitRate, 0);
  }, [filteredItems]);

  const handleProcureStage = () => {
    filteredItems.forEach((item) => {
      addToCart({
        productId: item.id,
        productName: item.name,
        supplierId: item.supplierType === "local_shop" ? "sup-004" : item.supplierType === "manufacturer" ? "sup-002" : "sup-001",
        supplierName: item.supplierType === "local_shop" ? "Kaveri Aggregates & Local Depot" : item.supplierType === "manufacturer" ? "Tata Steel Direct Yard" : "Sri Balaji Building Materials",
        supplierType: item.supplierType,
        quantity: item.quantity,
        unitPrice: item.unitRate,
        unit: item.unit,
        deliveryEta: item.supplierType === "local_shop" ? "Today 4 PM" : "Tomorrow 9 AM",
      });
    });

    setProcuredSuccess(true);
    setTimeout(() => {
      router.push("/procurement-marketplace/cart");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Header */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                Project Bill of Quantities (BOQ)
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                AI Survey Active
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Automated quantity surveying calculations mapped straight to verified local suppliers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleProcureStage}
              className="px-5 py-2.5 rounded-xl bg-[#F26522] text-white text-xs font-bold hover:bg-[#e05a1a] shadow-md shadow-[#F26522]/20 flex items-center gap-2 transition-all"
            >
              <ShoppingCart size={15} />
              Procure Selected Stage ({formatINR(totalBOQEstimate)})
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Project Selector & Config Bar */}
        <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F26522] to-amber-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-[#F26522]/20">
                <Building2 size={24} />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#F26522] tracking-wider">Active Construction Project</span>
                <h2 className="text-lg font-bold text-[#0a0a0a]">{activeProject?.name || "3BHK Villa — Whitefield"}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#0a0a0a]/50 mt-1">
                  <span className="flex items-center gap-1"><MapPin size={11} className="text-[#F26522]" /> Whitefield, Bangalore</span>
                  <span>·</span>
                  <span>{projectType}</span>
                  <span>·</span>
                  <span>G+{floors} Floors</span>
                  <span>·</span>
                  <span>{projectArea} sq ft Built-up</span>
                </div>
              </div>
            </div>

            {/* Quick Adjustment Controls */}
            <div className="flex items-center gap-3 p-2 bg-black/[0.02] rounded-2xl border border-black/[0.04] self-start md:self-auto">
              <div>
                <label className="text-[10px] text-[#0a0a0a]/40 font-semibold block px-2">Built-up Area (sq ft)</label>
                <input
                  type="number"
                  value={projectArea}
                  onChange={(e) => setProjectArea(Math.max(500, parseInt(e.target.value) || 500))}
                  className="w-28 px-2 py-1 text-sm font-bold text-[#0a0a0a] bg-transparent outline-none"
                />
              </div>
              <div className="h-8 w-px bg-black/10" />
              <div>
                <label className="text-[10px] text-[#0a0a0a]/40 font-semibold block px-2">Floors</label>
                <select
                  value={floors}
                  onChange={(e) => setFloors(parseInt(e.target.value))}
                  className="px-2 py-1 text-xs font-bold text-[#0a0a0a] bg-transparent outline-none"
                >
                  <option value={1}>G Floor Only</option>
                  <option value={2}>G+1 Floor</option>
                  <option value={3}>G+2 Floors</option>
                  <option value={4}>G+3 Floors</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Stage Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: "structure", label: "Stage 1: RCC Structure & Framing", count: "5 materials" },
            { id: "masonry", label: "Stage 2: Masonry & AAC Blocks", count: "2 materials" },
            { id: "finishing", label: "Stage 3: Plastering & Tiles", count: "2 materials" },
            { id: "all", label: "All Project Materials", count: `${boqItems.length} materials` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStage(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                selectedStage === tab.id
                  ? "bg-[#0a0a0a] text-white shadow-sm"
                  : "bg-white text-[#0a0a0a]/70 hover:bg-black/[0.04] border border-black/[0.06]"
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${selectedStage === tab.id ? "bg-white/20 text-white" : "bg-black/[0.05] text-[#0a0a0a]/50"}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* BOQ Items Table */}
        <div className="rounded-3xl bg-white border border-black/[0.06] shadow-sm overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-black/[0.02] border-b border-black/[0.06] text-[#0a0a0a]/40 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3.5 px-6">Material Description</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">AI Quantity</th>
                  <th className="py-3.5 px-4">Market Rate</th>
                  <th className="py-3.5 px-4">Est. Cost</th>
                  <th className="py-3.5 px-4">Optimal Source</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-black/[0.01] transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-bold text-[#0a0a0a]">{item.name}</div>
                      <div className="text-[11px] text-[#0a0a0a]/40">{item.specs}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#0a0a0a]/70 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-[#0a0a0a]">
                      {item.quantity} {item.unit}s
                    </td>
                    <td className="py-4 px-4 text-[#0a0a0a]/70 font-medium">
                      {formatINR(item.unitRate)} / {item.unit}
                    </td>
                    <td className="py-4 px-4 font-bold text-[#F26522]">
                      {formatINR(item.quantity * item.unitRate)}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                        item.supplierType === "manufacturer"
                          ? "bg-purple-100 text-purple-800"
                          : item.supplierType === "distributor"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-amber-100 text-amber-800"
                      }`}>
                        {item.supplierType === "manufacturer" ? "Direct Mill Yard" : item.supplierType === "distributor" ? "Authorized Dealer" : "Local Depot"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          addToCart({
                            productId: item.id,
                            productName: item.name,
                            supplierId: item.supplierType === "local_shop" ? "sup-004" : "sup-001",
                            supplierName: item.supplierType === "local_shop" ? "Kaveri Aggregates" : "Sri Balaji Building Materials",
                            supplierType: item.supplierType,
                            quantity: item.quantity,
                            unitPrice: item.unitRate,
                            unit: item.unit,
                            deliveryEta: "Tomorrow 9 AM",
                          });
                          router.push("/procurement-marketplace/cart");
                        }}
                        className="px-3 py-1.5 rounded-lg bg-black/[0.04] hover:bg-[#F26522] hover:text-white font-semibold transition-all text-[11px]"
                      >
                        Procure Item
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Summary Footer */}
          <div className="p-4 px-6 bg-black/[0.02] border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#0a0a0a]/60">
              Showing <span className="font-bold text-[#0a0a0a]">{filteredItems.length}</span> material lines for <span className="font-bold capitalize">{selectedStage}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[10px] text-[#0a0a0a]/40 uppercase font-semibold">Stage Estimate</span>
                <p className="text-lg font-black text-[#F26522]">{formatINR(totalBOQEstimate)}</p>
              </div>
              <button
                onClick={handleProcureStage}
                className="px-5 py-2.5 rounded-xl bg-[#F26522] text-white text-xs font-bold hover:bg-[#e05a1a] shadow-sm transition-all"
              >
                1-Click Stage Procurement
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
