"use client";

import React, { useState, useMemo } from "react";
import { motion } from "@/lib/motion";
import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import Navbar from "@/components/landing/Navbar";
import { CONTACT, WHATSAPP } from "@/lib/constants";
import InquiryError from "@/components/ui/InquiryError";
import { submitInquiry } from "@/lib/api/inquiry";
import {
  Sparkles,
  CheckCircle2,
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  MessageSquare,
  ShieldCheck,
  Check,
  ArrowRight,
  UploadCloud,
  FileText,
  X,
  Calculator,
  Wand2,
  Zap,
  ShoppingBag,
} from "lucide-react";

/* ──────────────────────────────────────────
   TYPES & PRESETS
   ────────────────────────────────────────── */

interface DeliverableItem {
  id: string;
  name: string;
  category: "estimation" | "staging" | "creative" | "marketing" | "procurement";
  format: string;
  turnaround: string;
  description: string;
  isPopular?: boolean;
}

const ALL_DELIVERABLES: DeliverableItem[] = [
  // Pillar 1: AI Estimation
  {
    id: "ai_takeoff",
    name: "AI Drawing Sheet Quantity Takeoff",
    category: "estimation",
    format: "PDF/CAD → Excel/CSV",
    turnaround: "24–48 Hours",
    description: "Automated structural and architectural quantity extraction from 100+ PDF drawing sheets.",
    isPopular: true,
  },
  {
    id: "cpwd_boq",
    name: "CPWD DSR 2023 Itemized BOQ",
    category: "estimation",
    format: "Official CPWD Excel Dossier",
    turnaround: "24–48 Hours",
    description: "Complete item-coded Bill of Quantities compliant with CPWD Schedule of Rates and analysis.",
    isPopular: true,
  },
  {
    id: "material_breakdown",
    name: "Primary Materials Breakdown (Cement, Steel, Bricks)",
    category: "estimation",
    format: "Detailed Material Schedule",
    turnaround: "24 Hours",
    description: "Exact metric tons of Fe 500D rebar steel, cement bags, AAC blocks, aggregate, and sand.",
  },
  {
    id: "mep_finishing_boq",
    name: "MEP & Finishing BOQ (Electrical, Plumbing, Flooring)",
    category: "estimation",
    format: "Sub-Trade Breakdown",
    turnaround: "48 Hours",
    description: "Conduit lengths, sanitaryware fixtures, vitrified tiles, internal plaster, and paint quantities.",
  },
  {
    id: "revision_diff",
    name: "Drawing Revision Semantic Diff (R1 → R10)",
    category: "estimation",
    format: "Visual Diff + Delta Sheet",
    turnaround: "12–24 Hours",
    description: "Side-by-side drawing comparison highlighting added, removed, and modified structural items.",
    isPopular: true,
  },
  {
    id: "city_parametric_cost",
    name: "Indian City Parametric Cost Benchmark",
    category: "estimation",
    format: "Regional Cost Index Report",
    turnaround: "24 Hours",
    description: "Calibrated labor mandays and landed material pricing for Kanpur, Gurugram, Bengaluru, Mumbai, Pune.",
  },
  {
    id: "tender_rfq",
    name: "Subcontractor Tender & Bid Comparison Matrix",
    category: "estimation",
    format: "RFP Pack + Normalization Table",
    turnaround: "3–4 Days",
    description: "Structured bid evaluation matrix to identify subcontractor deviations, outliers, and margin gaps.",
  },

  // Pillar 2: 3D Visualization & Virtual Staging
  {
    id: "virtual_staging_ai",
    name: "4K Photorealistic AI Virtual Staging",
    category: "staging",
    format: "Ultra-HD 4K Renders",
    turnaround: "24–48 Hours",
    description: "Digitally furnish vacant rooms with designer aesthetics (Modern Luxury, Japandi, Contemporary Indian).",
    isPopular: true,
  },
  {
    id: "multi_style_presets",
    name: "Multi-Style Interior Theme Switcher",
    category: "staging",
    format: "Interactive Web Viewer",
    turnaround: "2 Days",
    description: "Allows prospective home buyers to toggle between interior styles and furniture layouts live.",
  },
  {
    id: "before_after_slider",
    name: "Before/After Staging Comparison Slider",
    category: "staging",
    format: "Embeddable Web Component",
    turnaround: "24 Hours",
    description: "Interactive split slider comparing empty shell structures with luxury furnished interiors.",
  },
  {
    id: "web_3d_walkthrough",
    name: "Web-Based 3D Property Walkthrough & Dollhouse",
    category: "staging",
    format: "Matterport-Style Web URL",
    turnaround: "3–5 Days",
    description: "Full room-to-room navigable 3D environment with interactive hotspots and dollhouse view.",
    isPopular: true,
  },
  {
    id: "interactive_floor_plan",
    name: "2D Schematic & 3D Interactive Floor Plans",
    category: "staging",
    format: "Vector SVG + Printable PDF",
    turnaround: "2 Days",
    description: "Precision dimensional floor plans with clickable rooms, live area stats, and photo hotspots.",
  },
  {
    id: "project_microsite",
    name: "Custom Project Showcase Microsite",
    category: "staging",
    format: "Custom Branded Domain",
    turnaround: "3–5 Days",
    description: "Dedicated single-project web presentation with WhatsApp lead capture and downloadable brochures.",
  },

  // Pillar 3: Cinematic Content & Drone
  {
    id: "drone_shoot",
    name: "DGCA-Certified 4K Drone Aerial Shoot",
    category: "creative",
    format: "4K 60fps Raw + Edited Reel",
    turnaround: "3–5 Days On-Site",
    description: "Licensed drone pilot on-site capturing cinematic aerial views, neighborhood connectivity, and progress.",
    isPopular: true,
  },
  {
    id: "architectural_cgi",
    name: "Architectural 8K CGI Visuals (Day/Dusk/Night)",
    category: "creative",
    format: "8K Hoarding-Grade Renders",
    turnaround: "4–6 Days",
    description: "Hyper-realistic exterior and interior elevations with photorealistic lighting, foliage, and glass.",
  },
  {
    id: "sales_gallery_kiosk",
    name: "Interactive Touchscreen Sales Gallery App",
    category: "creative",
    format: "PWA / Windows / iPad App",
    turnaround: "5–7 Days",
    description: "Interactive showroom app for developer site sales offices and touch kiosks.",
  },

  // Pillar 4: Digital Marketing, AI Visibility & CRM Growth
  {
    id: "ai_seo_geo",
    name: "AI Generated SEO Descriptions & GEO Optimization",
    category: "marketing",
    format: "Monthly Retainer Scope",
    turnaround: "Ongoing / Monthly",
    description: "Generative Engine Optimization (GEO) & AEO so your properties appear in ChatGPT, Perplexity & Google AI.",
    isPopular: true,
  },
  {
    id: "reddit_authority",
    name: "Reddit Authority & Community Marketing",
    category: "marketing",
    format: "Community Campaigns",
    turnaround: "Monthly Campaigns",
    description: "Organic authority building, community discussions, and high-trust buyer recommendations on Reddit.",
  },
  {
    id: "social_media_mgmt",
    name: "Social Media Creative & Management (IG, LinkedIn, FB)",
    category: "marketing",
    format: "Monthly Editorial Calendar",
    turnaround: "Weekly Posts + Reels",
    description: "Professional architectural copywriting, short-form reels, and community engagement.",
  },
  {
    id: "paid_performance_ads",
    name: "Google Ads & Meta Performance Campaigns",
    category: "marketing",
    format: "Media Buying & Ad Ops",
    turnaround: "Weekly Optimization",
    description: "Targeted campaigns for high-net-worth property investors with lead qualification and conversion tracking.",
  },
  {
    id: "crm_pipeline_setup",
    name: "Builder CRM, Lead Pipeline & Site Visit Scheduling",
    category: "marketing",
    format: "CRM Platform & Automation",
    turnaround: "3 Days Setup",
    description: "Automated WhatsApp lead routing, lead source attribution, and seamless site visit scheduling.",
  },

  // Pillar 5: Procurement & Marketplace
  {
    id: "mill_steel_procurement",
    name: "Direct Primary Mill Steel Supply (Tata Tiscon / JSW)",
    category: "procurement",
    format: "Direct Mill Invoice + MTC",
    turnaround: "2–4 Days Dispatch",
    description: "Direct primary mill TMT rebar pricing with verified Mill Test Certificates and transport logistics.",
  },
  {
    id: "bulk_cement_supply",
    name: "Factory Bulk Cement Supply (UltraTech / Ambuja)",
    category: "procurement",
    format: "Factory Dispatch Direct",
    turnaround: "48 Hours Dispatch",
    description: "Direct plant pricing on OPC 53 and PPC grade cement bags with GST and freight compliance.",
  },
  {
    id: "vetted_epc_escrow",
    name: "Vetted EPC Contractor Bidding & Escrow Protection",
    category: "procurement",
    format: "Escrow Agreement",
    turnaround: "Milestone-Linked",
    description: "Connect with verified general and specialist contractors with milestone-linked escrow payment security.",
  },
];

const PRESETS = [
  {
    id: "estimation_core",
    name: "Commercial Takeoff Pack",
    icon: Calculator,
    color: "#F26522",
    description: "Full AI quantity takeoff, CPWD DSR BOQ, revision diff, and city parametric costing.",
    deliverableIds: ["ai_takeoff", "cpwd_boq", "material_breakdown", "revision_diff", "city_parametric_cost"],
  },
  {
    id: "staging_marketing",
    name: "3D Virtual Staging & Visuals Pack",
    icon: Wand2,
    color: "#8b5cf6",
    description: "4K photorealistic staging, 3D property walkthrough, interactive floor plan, and microsite.",
    deliverableIds: ["virtual_staging_ai", "multi_style_presets", "before_after_slider", "web_3d_walkthrough", "interactive_floor_plan", "project_microsite"],
  },
  {
    id: "turnkey_developer",
    name: "Turnkey Developer Launch Suite",
    icon: Zap,
    color: "#06b6d4",
    description: "Drone shoots, architectural CGI visuals, performance ads, and CRM pipeline automation.",
    deliverableIds: ["drone_shoot", "architectural_cgi", "ai_seo_geo", "paid_performance_ads", "crm_pipeline_setup"],
  },
  {
    id: "procurement_direct",
    name: "Materials & Contractor Escrow Pack",
    icon: ShoppingBag,
    color: "#eab308",
    description: "Direct mill steel, bulk cement dispatch, and verified EPC contractor bidding.",
    deliverableIds: ["material_breakdown", "mill_steel_procurement", "bulk_cement_supply", "vetted_epc_escrow"],
  },
];

const CITIES = [
  { name: "Gurugram (Haryana PWD / CPWD)", tag: "Tier 1 NCR Hub", baseSteel: "₹54.50/kg", baseCement: "₹385/bag" },
  { name: "Kanpur (UP PWD / CPWD)", tag: "Central UP Industrial", baseSteel: "₹53.00/kg", baseCement: "₹370/bag" },
  { name: "Bengaluru (KPWD / CPWD)", tag: "South High-Tech Hub", baseSteel: "₹56.00/kg", baseCement: "₹410/bag" },
  { name: "Mumbai (MH PWD)", tag: "West Coastal Metro", baseSteel: "₹55.50/kg", baseCement: "₹420/bag" },
  { name: "Pune (MH PWD)", tag: "West Industrial Hub", baseSteel: "₹54.00/kg", baseCement: "₹395/bag" },
  { name: "Delhi NCR (CPWD DSR 2023)", tag: "Central Capital Benchmark", baseSteel: "₹54.00/kg", baseCement: "₹380/bag" },
  { name: "Hyderabad (TG PWD)", tag: "South Infrastructure Hub", baseSteel: "₹54.80/kg", baseCement: "₹390/bag" },
  { name: "Chennai (TN PWD)", tag: "South Coastal Metro", baseSteel: "₹55.20/kg", baseCement: "₹405/bag" },
  { name: "Other Indian City", tag: "Custom Regional Benchmark", baseSteel: "Market Landed Rate", baseCement: "Ex-Plant Rate" },
];

const TYPOLOGIES = [
  "Residential Apartments (Mid/High-Rise)",
  "Luxury Villas & Plotted Enclaves",
  "Commercial Complex / Office Park",
  "Township / Large Masterplan",
  "Industrial / Logistics Warehouse",
  "Mixed-Use Retail & Hospitality",
];

const DRAWING_STATUSES = [
  "GFC Architectural Drawings Ready (PDF)",
  "Structural & CAD Drawings Available (DWG/DXF)",
  "Full BIM Model Available (IFC/Revit)",
  "Preliminary Sketches / Floor Plan Images",
  "Site Under Construction (Need Drone/Scan)",
];

export default function ScopeRequestPage() {
  // Configurator State
  const [projectName, setProjectName] = useState("");
  const [cityIndex, setCityIndex] = useState(0);
  const [typology, setTypology] = useState(TYPOLOGIES[0]);
  const [builtUpArea, setBuiltUpArea] = useState("25,000 sq.ft");
  const [drawingStatus, setDrawingStatus] = useState(DRAWING_STATUSES[0]);
  const [selectedDeliverableIds, setSelectedDeliverableIds] = useState<string[]>([
    "ai_takeoff",
    "cpwd_boq",
    "virtual_staging_ai",
    "web_3d_walkthrough",
  ]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [timelinePreference, setTimelinePreference] = useState("Standard (3–5 Days)");

  // Contact Details State
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [notes, setNotes] = useState("");
  const [enforceNDA, setEnforceNDA] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failure, setFailure] = useState<{ error: string; details: string } | null>(null);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  // Derived selected deliverables
  const selectedDeliverables = useMemo(() => {
    return ALL_DELIVERABLES.filter((d) => selectedDeliverableIds.includes(d.id));
  }, [selectedDeliverableIds]);

  const selectedCity = CITIES[cityIndex];

  const toggleDeliverable = (id: string) => {
    setSelectedDeliverableIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (presetDeliverables: string[]) => {
    setSelectedDeliverableIds(presetDeliverables);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const names = Array.from(e.target.files).map((f) => f.name);
      setUploadedFiles((prev) => [...prev, ...names]);
    }
  };

  const removeUploadedFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFailure(null);

    const message = [
      `Project: ${projectName}`,
      `City: ${selectedCity.name}`,
      `Type: ${typology}`,
      `Built-up area: ${builtUpArea}`,
      `Drawings: ${drawingStatus}`,
      `Deliverables: ${selectedDeliverables.map((d) => d.name).join(", ")}`,
      `Timeline: ${timelinePreference}`,
      `Two-way NDA: ${enforceNDA ? "Yes" : "No"}`,
      uploadedFiles.length > 0 && `Files the client will send: ${uploadedFiles.join(", ")}`,
      notes && `Notes: ${notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    const result = await submitInquiry({
      name: fullName,
      email,
      phone,
      company: companyName,
      service: "Project scope request",
      message,
      source: "Scope Explorer",
    });

    setIsSubmitting(false);
    if (result.ok) {
      setSubmittedReference(result.refNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setFailure({ error: result.error, details: `Hi Builder's Central, I'm ${fullName}. I'd like a project scope.\n\n${message}` });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf5f0] font-sans text-[#50372b]">
      <Navbar />

      {/* ═══ TOP HERO SECTION ═══ */}
      <section className="pt-32 sm:pt-40 lg:pt-44 pb-10 sm:pb-12 bg-gradient-to-b from-[#f3eae1] to-[#faf5f0] border-b border-[#50372b]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#50372b]/50 mb-4">
            <HomeLink className="hover:text-[#F26522] transition-colors">
              Builder&apos;s Central
            </HomeLink>
            <span>/</span>
            <Link href="/services" className="hover:text-[#F26522] transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#F26522] font-semibold">Scope Configurator & Explorer</span>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
            <div className="max-w-[840px]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2c1b12] border border-[#50372b] text-[12px] font-semibold text-[#fdf8f5] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#F26522]" />
                Interactive Scope Manifesto Builder
              </div>
              <h1 className="text-[#50372b] font-heading italic leading-[1.05] tracking-[-0.03em] text-[clamp(2.2rem,5.5vw,4rem)]">
                Explore & Configure Your <span className="text-[#F26522]">Project Scope.</span>
              </h1>
              <p className="text-[15px] sm:text-[17px] text-[#50372b]/70 leading-relaxed mt-4 max-w-[700px]">
                Transparent deliverable-based scopes for developers, contractors, and builders. Select your required AI takeoff, 3D visualization, marketing, or material procurement deliverables to see your customized scope manifesto in real-time.
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#50372b]/10 shadow-sm shrink-0">
              <div>
                <div className="text-xl font-bold text-[#50372b] font-mono">
                  {selectedDeliverables.length}
                </div>
                <div className="text-[11px] font-mono uppercase text-[#50372b]/50">
                  Deliverables Selected
                </div>
              </div>
              <div className="h-8 w-px bg-[#50372b]/10" />
              <div>
                <div className="text-xl font-bold text-[#F26522] font-mono">
                  24–48h
                </div>
                <div className="text-[11px] font-mono uppercase text-[#50372b]/50">
                  Takeoff Turnaround
                </div>
              </div>
            </div>
          </div>

          {/* Quick Presets Bar */}
          <div className="mt-8 pt-6 border-t border-[#50372b]/10 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#50372b]/60 shrink-0">
              Popular Presets:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => {
                const Icon = preset.icon;
                return (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset.deliverableIds)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white hover:bg-[#2c1b12] text-[#50372b] hover:text-white border border-[#50372b]/15 transition-all shadow-sm group cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#F26522] group-hover:scale-110 transition-transform" />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MAIN 2-COLUMN WORKSPACE ═══ */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        {!submittedReference ? (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* ═════════════════════════════════════
               LEFT COLUMN (8 Cols) — Configurator Steps
               ═════════════════════════════════════ */}
            <div className="lg:col-span-8 space-y-8">
              {/* STEP 1: Project Identity & Location */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#50372b]/10 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F26522] font-semibold mb-2">
                  <span>Step 01</span>
                  <span>•</span>
                  <span>Project Profile & Regional Benchmark</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#50372b] tracking-tight mb-5">
                  Define your development parameters
                </h3>

                <div className="space-y-4">
                  {/* Project Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                      Project / Development Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Grand Vista Heights Phase 2"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* Typology and City Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Typology */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Asset Typology
                      </label>
                      <select
                        value={typology}
                        onChange={(e) => setTypology(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] focus:outline-none focus:border-[#F26522] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        {TYPOLOGIES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* City / Schedule of Rates */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        City & Applicable Schedule (SOR)
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <select
                          value={cityIndex}
                          onChange={(e) => setCityIndex(Number(e.target.value))}
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] focus:outline-none focus:border-[#F26522] focus:bg-white transition-all cursor-pointer font-medium"
                        >
                          {CITIES.map((c, i) => (
                            <option key={c.name} value={i}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Built-up Area and Drawing Status */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Estimated Built-Up Area / Units
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 35,000 sq.ft or 48 Units"
                        value={builtUpArea}
                        onChange={(e) => setBuiltUpArea(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Current Drawing Stage
                      </label>
                      <select
                        value={drawingStatus}
                        onChange={(e) => setDrawingStatus(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] focus:outline-none focus:border-[#F26522] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        {DRAWING_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* City Benchmark Rate Badge */}
                  <div className="p-3.5 rounded-xl bg-[#f5ede4] border border-[#50372b]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                      <span className="font-semibold text-[#50372b]">
                        Active City Benchmark: {selectedCity.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-[#50372b]/70 font-mono">
                      <span>Steel: {selectedCity.baseSteel}</span>
                      <span>•</span>
                      <span>Cement: {selectedCity.baseCement}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* STEP 2: Deliverable Module Selection */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#50372b]/10 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F26522] font-semibold">
                    <span>Step 02</span>
                    <span>•</span>
                    <span>Select Deliverable Modules</span>
                  </div>
                  <div className="text-xs text-[#50372b]/60 font-mono">
                    {selectedDeliverables.length} of {ALL_DELIVERABLES.length} chosen
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-[#50372b] tracking-tight mb-4">
                  Select your required services & outputs
                </h3>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-[#50372b]/10">
                  {[
                    { id: "all", label: "All Deliverables" },
                    { id: "estimation", label: "Takeoff & BOQ" },
                    { id: "staging", label: "3D Virtual Staging" },
                    { id: "creative", label: "Drone & CGI Content" },
                    { id: "marketing", label: "Digital Marketing & CRM" },
                    { id: "procurement", label: "Materials & Escrow" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        categoryFilter === cat.id
                          ? "bg-[#2c1b12] text-white shadow-sm"
                          : "bg-[#faf5f0] text-[#50372b]/70 hover:text-[#50372b] border border-[#50372b]/10"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Deliverables Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {ALL_DELIVERABLES.filter(
                    (d) => categoryFilter === "all" || d.category === categoryFilter
                  ).map((item) => {
                    const isSelected = selectedDeliverableIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleDeliverable(item.id)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "bg-[#2c1b12] text-white border-[#F26522] shadow-md"
                            : "bg-[#faf5f0] text-[#50372b] border-[#50372b]/10 hover:border-[#50372b]/30"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h4 className="text-sm font-semibold leading-snug">
                              {item.name}
                            </h4>
                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                                isSelected
                                  ? "bg-[#F26522] border-[#F26522] text-white"
                                  : "border-[#50372b]/30 bg-white"
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                          </div>
                          <p
                            className={`text-xs leading-relaxed line-clamp-2 mb-3 ${
                              isSelected ? "text-neutral-300" : "text-[#50372b]/60"
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono pt-2.5 border-t border-white/10 mt-auto">
                          <span
                            className={`px-2 py-0.5 rounded ${
                              isSelected
                                ? "bg-white/10 text-neutral-300"
                                : "bg-white text-[#50372b]/70 border border-[#50372b]/10"
                            }`}
                          >
                            {item.format}
                          </span>
                          <span className={isSelected ? "text-[#F26522]" : "text-[#50372b]/50"}>
                            {item.turnaround}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STEP 3: Drawing / File Attachment & Timeline */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#50372b]/10 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F26522] font-semibold mb-2">
                  <span>Step 03</span>
                  <span>•</span>
                  <span>Drawings & Delivery Speed</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#50372b] tracking-tight mb-5">
                  Which drawings or floor plans do you have?
                </h3>

                {/* Upload Box */}
                <div className="p-6 rounded-2xl border-2 border-dashed border-[#50372b]/20 bg-[#faf5f0] text-center hover:border-[#F26522]/50 transition-colors mb-4">
                  <UploadCloud className="w-10 h-10 text-[#F26522] mx-auto mb-2" />
                  <div className="text-sm font-semibold text-[#50372b] mb-1">
                    List your CAD DWG, PDF blueprints, BIM IFC, or image floor plans
                  </div>
                  <p className="text-xs text-[#50372b]/60 max-w-md mx-auto mb-4">
                    Supports architectural plans, structural sheets, MEP layouts, or photos of empty rooms. We save the file names with your request; you send the files afterwards on WhatsApp or by email.
                  </p>
                  <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2c1b12] text-white text-xs font-semibold hover:bg-[#F26522] transition-colors cursor-pointer shadow-sm">
                    <span>Choose Files to List</span>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Uploaded File Chips */}
                {uploadedFiles.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {uploadedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#50372b]/20 text-xs text-[#50372b] font-mono shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#F26522]" />
                        <span className="truncate max-w-[200px]">{file}</span>
                        <button
                          type="button"
                          onClick={() => removeUploadedFile(idx)}
                          className="text-neutral-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Timeline Preferences */}
                <div className="pt-4 border-t border-[#50372b]/10">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-2">
                    Required Delivery Timeline
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "Urgent (24–48h)", label: "⚡ Fast-Track (24–48h)", desc: "Expedited AI quantity takeoff" },
                      { id: "Standard (3–5 Days)", label: "📅 Standard (3–5 Days)", desc: "Full 3D staging & CPWD BOQ" },
                      { id: "Milestone Linked", label: "🏗️ Milestone Phased", desc: "Linked to RERA construction stages" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTimelinePreference(t.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          timelinePreference === t.id
                            ? "bg-[#2c1b12] text-white border-[#F26522]"
                            : "bg-[#faf5f0] border-[#50372b]/10 text-[#50372b]"
                        }`}
                      >
                        <div className="text-xs font-semibold mb-0.5">{t.label}</div>
                        <div
                          className={`text-[11px] leading-tight ${
                            timelinePreference === t.id ? "text-neutral-400" : "text-[#50372b]/60"
                          }`}
                        >
                          {t.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* STEP 4: Developer & Contact Information */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#50372b]/10 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F26522] font-semibold mb-2">
                  <span>Step 04</span>
                  <span>•</span>
                  <span>Contact & Organization Authorization</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#50372b] tracking-tight mb-5">
                  Where should we send your Scope Manifesto?
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="text"
                          required
                          placeholder="Kunal Verma"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Company / Developer Brand
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="text"
                          placeholder="e.g. Acme Infra & Developers"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        WhatsApp / Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                        Work Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="email"
                          required
                          placeholder="kunal@builder.in"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#50372b]/70 mb-1.5">
                      Specific Notes, Structural Criteria, or Target Deadlines
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g., GFC drawings ready for Tower A & B, need preliminary BOQ by Friday for board tender review..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#faf5f0] border border-[#50372b]/15 text-sm text-[#50372b] placeholder-neutral-400 focus:outline-none focus:border-[#F26522] focus:bg-white transition-all resize-none font-medium"
                    />
                  </div>

                  {/* NDA Checkbox */}
                  <div
                    onClick={() => setEnforceNDA(!enforceNDA)}
                    className="p-3.5 rounded-xl border border-[#50372b]/15 bg-[#faf5f0] flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-[#10b981] shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-[#50372b]">
                          Two-Way Commercial NDA Protection
                        </div>
                        <div className="text-[11px] text-[#50372b]/60">
                          All architectural blueprints and tender estimates are protected under strict non-disclosure.
                        </div>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                        enforceNDA ? "bg-[#10b981] border-[#10b981] text-white" : "border-neutral-400 bg-white"
                      }`}
                    >
                      {enforceNDA && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═════════════════════════════════════
               RIGHT COLUMN (4 Cols) — Live Sticky Scope Summary
               ═════════════════════════════════════ */}
            <div className="lg:col-span-4 sticky top-28 space-y-6">
              <div className="bg-[#2c1b12] rounded-3xl p-6 sm:p-7 border border-[#50372b] text-white shadow-2xl">
                {/* Header */}
                <div className="pb-5 border-b border-white/10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wide bg-[#F26522]/20 border border-[#F26522]/40 text-[#F26522] mb-3">
                    <Sparkles className="w-3 h-3" />
                    Live Scope Manifesto
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight leading-tight">
                    {projectName || "Untitled Construction Project"}
                  </h3>
                  <div className="text-xs text-[#c1a18c] mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F26522]" />
                    <span>{selectedCity.name.split(" ")[0]}</span>
                    <span>•</span>
                    <span className="truncate">{typology.split(" ")[0]}</span>
                  </div>
                </div>

                {/* Selected Deliverables List */}
                <div className="py-5 border-b border-white/10">
                  <div className="flex items-center justify-between text-[11px] font-mono tracking-wider uppercase text-[#c1a18c] mb-3">
                    <span>Selected Deliverables</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-white">
                      {selectedDeliverables.length} Items
                    </span>
                  </div>

                  {selectedDeliverables.length > 0 ? (
                    <ul className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                      {selectedDeliverables.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start justify-between gap-2 text-xs bg-black/30 p-2.5 rounded-xl border border-white/5"
                        >
                          <div className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#10b981] mt-0.5 shrink-0" />
                            <div>
                              <div className="font-medium text-white leading-tight">
                                {item.name}
                              </div>
                              <div className="text-[10px] font-mono text-neutral-400 mt-0.5">
                                {item.format}
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-[#F26522] shrink-0">
                            {item.turnaround.split(" ")[0]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-xs text-neutral-400 italic py-4 text-center">
                      No deliverables selected yet. Choose from Step 2.
                    </div>
                  )}
                </div>

                {/* Schedule & Team Details */}
                <div className="py-4 border-b border-white/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Target Delivery:</span>
                    <span className="font-semibold text-white font-mono">{timelinePreference}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Standard Code:</span>
                    <span className="font-semibold text-white font-mono">CPWD DSR 2023 / IS 1200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Lead QS Assigned:</span>
                    <span className="font-semibold text-[#10b981]">Senior Estimating Squad</span>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-5 space-y-3">
                  {failure && <InquiryError {...failure} />}
                  <button
                    type="submit"
                    disabled={isSubmitting || selectedDeliverables.length === 0}
                    className="w-full py-3.5 rounded-xl font-semibold text-sm bg-[#F26522] hover:bg-[#e05a1a] text-white shadow-lg shadow-[#F26522]/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Compiling Scope Dossier...</span>
                    ) : (
                      <>
                        <span>Submit Scope Request</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={WHATSAPP.getUrl(
                      `Hi Builder's Central, I'm configuring a scope for ${projectName || "my development"} with ${selectedDeliverables.length} deliverables.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl font-medium text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Discuss Live on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Trust Badge Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#50372b]/10 text-xs text-[#50372b]/70 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#50372b]">
                  <ShieldCheck className="w-4 h-4 text-[#10b981]" />
                  <span>Enterprise Commercial Guarantee</span>
                </div>
                <p className="leading-relaxed text-[11px]">
                  All quantity outputs are cross-verified by licensed quantity surveyors using CPWD DSR 2023 specifications. 100% data confidentiality guaranteed.
                </p>
              </div>
            </div>
          </form>
        ) : (
          /* ═════════════════════════════════════
             SUBMISSION SUCCESS MANIFESTO
             ═════════════════════════════════════ */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#50372b]/10 shadow-xl text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#10b981]/20 border border-[#10b981]/40 flex items-center justify-center text-[#10b981] mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2c1b12] text-white text-xs font-mono mb-3">
              Reference: {submittedReference}
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading italic text-[#50372b] tracking-tight mb-2">
              Project Scope Manifesto Generated!
            </h2>

            <p className="text-sm text-[#50372b]/70 max-w-lg mx-auto leading-relaxed mb-8">
              Thank you, <span className="font-semibold text-[#50372b]">{fullName || "Builder Partner"}</span>. Our commercial quantity surveying and visualization leads for{" "}
              <span className="font-semibold text-[#F26522]">{selectedCity.name.split(" ")[0]}</span> have received your specification for{" "}
              <span className="font-semibold text-[#50372b]">{projectName || "your project"}</span>.
            </p>

            {/* Scope Dossier Card */}
            <div className="bg-[#faf5f0] border border-[#50372b]/10 rounded-2xl p-6 text-left mb-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#50372b]/10 gap-2">
                <div>
                  <div className="text-xs text-[#50372b]/50 font-mono">PROJECT NAME</div>
                  <div className="text-base font-bold text-[#50372b]">{projectName}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#50372b]/50 font-mono">LOCATION & SOR</div>
                  <div className="text-sm font-semibold text-[#50372b]">{selectedCity.name}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 text-xs">
                <div>
                  <span className="text-[#50372b]/50 block">Typology:</span>
                  <span className="font-medium text-[#50372b]">{typology.split(" ")[0]}</span>
                </div>
                <div>
                  <span className="text-[#50372b]/50 block">Built-Up Area:</span>
                  <span className="font-medium text-[#50372b]">{builtUpArea}</span>
                </div>
                <div>
                  <span className="text-[#50372b]/50 block">Timeline:</span>
                  <span className="font-medium text-[#10b981]">{timelinePreference}</span>
                </div>
                <div>
                  <span className="text-[#50372b]/50 block">Deliverables:</span>
                  <span className="font-medium text-[#F26522]">{selectedDeliverables.length} Items</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#50372b]/10">
                <div className="text-xs font-semibold text-[#50372b] mb-2 uppercase tracking-wide font-mono">
                  Scope Deliverables Included:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedDeliverables.map((item) => (
                    <span
                      key={item.id}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#50372b]/10 text-xs font-medium text-[#50372b]"
                    >
                      ✓ {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {uploadedFiles.length > 0 && (
              <p className="mx-auto mb-6 max-w-lg text-pretty text-sm leading-relaxed text-[#50372b]/70">
                Next, send us your {uploadedFiles.length === 1 ? "drawing" : `${uploadedFiles.length} drawings`} on WhatsApp or at{" "}
                <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Drawings for ${submittedReference}`)}`} className="font-semibold text-[#50372b] underline underline-offset-2">
                  {CONTACT.email}
                </a>
                . Files aren&apos;t uploaded with this form.
              </p>
            )}

            {/* Next Step CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={WHATSAPP.getUrl(
                  `Hi Builder's Central, I just generated Scope Manifesto ${submittedReference} for ${projectName} in ${selectedCity.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs bg-[#10b981] hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Chat with Scope Lead on WhatsApp
              </a>

              <button
                onClick={() => setSubmittedReference(null)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs bg-[#2c1b12] hover:bg-black text-white transition-colors"
              >
                Configure Another Scope
              </button>

              <Link
                href="/services"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs bg-white border border-[#50372b]/15 text-[#50372b] hover:bg-[#faf5f0] transition-colors"
              >
                Return to Services
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
