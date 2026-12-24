"use client";

import { motion } from "@/lib/motion";
import { useInView } from "@/lib/hooks/useInView";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Minus,
  Home,
  TrendingUp,
  Briefcase,
  ShoppingBag,
  Building2,
  ArrowUpRight,
  Sparkles,
  Star,
  Zap,
  ChevronDown,
  ChevronUp,
  Box,
  Camera,
  Ruler,
  Wand2,
  Globe,
  Image as ImageIcon,
  MessageCircle,
  FileSpreadsheet,
  GitCompare,
  ArrowRight,
  Clock,
  Search,
} from "lucide-react";
import ProjectScopeModal from "@/components/landing/ProjectScopeModal";
import { WHATSAPP } from "@/lib/constants";

/* ──────────────────────────────────────────
   DATA — Main Service Tiers (No exact numeric prices)
   ────────────────────────────────────────── */
const plans = [
  {
    id: "essential",
    name: "Essential 3D & Staging",
    emoji: "🟢",
    subtitle: "For Boutique Builders, Architects & Realtors",
    category: "staging",
    scopeBadge: "DELIVERABLE SCOPE",
    scopeTitle: "Per Project / Deliverable",
    scopeDescription: "Tailored per property or single-tower phase",
    turnaround: "3–5 Days Turnaround",
    deliverableFormat: "Web 3D + 4K Renders",
    icon: Home,
    color: "#10b981",
    borderColor: "rgba(16, 185, 129, 0.35)",
    glowColor: "rgba(16, 185, 129, 0.08)",
    features: [
      { name: "Web-Based 3D Property Walkthrough & Dollhouse Viewer", included: true, highlight: true },
      { name: "Interactive 2D & 3D Architectural Floor Plans with Dimensions", included: true },
      { name: "Photorealistic AI Virtual Staging (up to 5 key rooms)", included: true, highlight: true },
      { name: "Multi-Style Interior Presets (Modern Luxury, Japandi, Indian Classic)", included: true },
      { name: "Interactive Before/After Staging Comparison Slider", included: true },
      { name: "Single-Property Showcase Microsite with Custom Domain", included: true },
      { name: "WhatsApp Direct Lead Capture & Instant Inquiry Inbox", included: true },
      { name: "Preliminary AI Quantity Summary (Basic cement, steel, brick summary)", included: true },
      { name: "Mobile & Tablet AR-Ready Viewing Links", included: true },
      { name: "High-Resolution Visual Export Pack for Brochures & Hoardings", included: true },
      { name: "Analytics Dashboard (Views, Hotspot Clicks & Lead Flow)", included: true },
      { name: "Standard Email & WhatsApp Support", included: true },
    ],
    buttonText: "Request Project Scope",
    buttonType: "outline",
    popular: false,
  },
  {
    id: "agency",
    name: "Commercial & Marketing Agency",
    emoji: "🟣",
    subtitle: "Complete Commercial QS & Full-Funnel Marketing Partner",
    category: "turnkey",
    scopeBadge: "DEDICATED QS & MARKETING TEAM",
    scopeTitle: "Turnkey Agency Retainer",
    scopeDescription: "Dedicated commercial QS engineering + marketing campaigns",
    turnaround: "Dedicated Team On-Call",
    deliverableFormat: "Full Commercial & Ad Ops",
    icon: Briefcase,
    color: "#8b5cf6",
    borderColor: "rgba(139, 92, 246, 0.45)",
    glowColor: "rgba(139, 92, 246, 0.10)",
    features: [
      { name: "Everything in Essential 3D & Staging", included: true, highlight: true },
      { name: "Dedicated Quantity Surveyor & Estimating Team for Project QA", included: true, highlight: true },
      { name: "Automated Tender Packaging & Subcontractor RFQ Generation", included: true, highlight: true },
      { name: "Contractor Bid Comparison & Normalization Matrix (Outlier detection)", included: true, highlight: true },
      { name: "Direct Landed Material Procurement Intelligence (Tata, JSW, UltraTech mill rates)", included: true, highlight: true },
      { name: "DGCA-Licensed 4K Drone Aerial Shoots & Site Progress Videography", included: true },
      { name: "Architectural 8K CGI Renders (Day, Dusk & Night elevations)", included: true },
      { name: "End-to-End Digital Marketing Campaigns (Google Ads, Meta & LinkedIn)", included: true },
      { name: "High-Converting Landing Pages & Sales Funnel Engineering", included: true },
      { name: "Interactive Touchscreen Sales Gallery App for Developer Site Offices", included: true },
      { name: "Dedicated Account Director & 24/7 SLA Commercial Support", included: true },
    ],
    buttonText: "Contact Commercial Team",
    buttonType: "outline",
    popular: false,
  },
];

/* ──────────────────────────────────────────
   DATA — Special Models: Marketplace & Enterprise
   ────────────────────────────────────────── */
const specialPlans = [
  {
    id: "marketplace",
    name: "Procurement & Contractor Marketplace",
    emoji: "🟡",
    subtitle: "Direct Primary Materials & Vetted EPC Contractors",
    scopeBadge: "Success-Based · Escrow Protected",
    tagline: "Zero Upfront Retainers: Milestone-Linked Escrow Protection",
    icon: ShoppingBag,
    color: "#eab308",
    borderColor: "rgba(234, 179, 8, 0.35)",
    glowColor: "rgba(234, 179, 8, 0.08)",
    features: [
      "Direct Mill Steel Dispatch (Tata Tiscon, JSW Steel, Jindal Panther)",
      "Factory Bulk Cement Supply (UltraTech, Ambuja, ACC, Dalmia)",
      "Vetted EPC Contractor & Specialist Subcontractor Directory",
      "Milestone-Based Escrow Fund Protection & Transparent Release",
      "Mill Test Certificate (MTC) & Material Quality Verification",
      "Real-Time Landed Cost Tracking (Ex-mill + Freight + GST + Unloading)",
      "Automated Bid Matching & Subcontractor RFP Invitations",
      "On-Site Material Inspection & Dispute Resolution Support",
    ],
    platformFee: [
      "Zero Monthly Platform Subscription Fee",
      "1.5% Escrow Transaction Fee on Verified Material Orders OR Success Commission on Awarded Contracts",
    ],
    note: "Designed for builders seeking direct factory pricing without upfront lock-in.",
    buttonText: "Access Marketplace",
  },
  {
    id: "enterprise",
    name: "Enterprise Developer Infrastructure",
    emoji: "⚫",
    subtitle: "For Large Developers, EPC Conglomerates & Infrastructure Firms",
    scopeBadge: "Custom Enterprise SLA",
    tagline: "Custom Enterprise SLA: Multi-Project Infrastructure",
    icon: Building2,
    color: "#f5f5f5",
    borderColor: "rgba(255, 255, 255, 0.2)",
    glowColor: "rgba(255, 255, 255, 0.05)",
    features: [
      "Unlimited Multi-Project Portfolios, High-Rise Towers & Townships",
      "Custom BIM, CAD & Drawing API Ingestion Pipeline",
      "SAP / Oracle ERP / Salesforce Bidirectional Integration",
      "Centralized Construction Cost Intelligence & Material Escalation Index",
      "White-Label Developer Portals & Sales Office Interactive Kiosks",
      "Multi-Division & Multi-Office Role-Based Access Control (RBAC)",
      "Custom City Cost Catalogs & Internal Schedule of Rates (SOR)",
      "Custom 3D Furniture & Finish Catalog for Virtual Staging",
      "Dedicated Senior Cost Engineer & Key Account Manager",
      "Enterprise SLA with 99.9% Uptime Guarantee",
      "Private Cloud / On-Premise Secure Deployment Options",
      "Quarterly Executive Strategy & Benchmarking Reviews",
    ],
    buttonText: "Contact Enterprise Team",
  },
];

/* ──────────────────────────────────────────
   DATA — Add-on Modular Services (Scope-Based)
   ────────────────────────────────────────── */
const addOnServices = [
  {
    id: "addon_boq_takeoff",
    name: "Drawing-to-BOQ Takeoff",
    icon: FileSpreadsheet,
    color: "#F26522",
    scopeBadge: "Per Drawing Set",
    details: [
      "100+ PDF Drawing Sheets converted in minutes",
      "CPWD DSR 2023 Itemized Quantity Extraction",
      "Cement, Steel, Bricks, MEP & Labour breakdown",
      "Export to Excel, CSV and ERP-ready formats",
    ],
  },
  {
    id: "addon_revision_diff",
    name: "Drawing Revision Semantic Diff",
    icon: GitCompare,
    color: "#06b6d4",
    scopeBadge: "Per Revision Set",
    details: [
      "Automated R1 → R10 Drawing Comparison",
      "Highlights added, deleted & modified elements",
      "Instant quantity variance & cost impact delta",
      "Comprehensive structural revision audit report",
    ],
  },
  {
    id: "addon_ai_staging_pack",
    name: "AI Virtual Staging Studio",
    icon: Wand2,
    color: "#8b5cf6",
    scopeBadge: "Per Room / Suite",
    details: [
      "Photorealistic 4K Furnished Renders",
      "6+ Designer Styles (Modern Luxe, Japandi, Indian)",
      "Interactive Furniture Swap & Decor Sourcing",
      "Rapid 24-Hour Delivery with Revisions",
    ],
  },
  {
    id: "addon_3d_showcase",
    name: "Premium 3D Property Showcase",
    icon: Box,
    color: "#10b981",
    scopeBadge: "Per Property",
    details: [
      "Interactive 3D Walkthrough & Dollhouse View",
      "Web Viewer with Embed Code & QR Code",
      "Mobile, Tablet & VR Headset Compatible",
      "High-speed CDN Hosting Included for 1 Year",
    ],
  },
  {
    id: "addon_virtual_tour_360",
    name: "360° Ultra-HDR Virtual Tour",
    icon: Globe,
    color: "#0ea5e9",
    scopeBadge: "Per Property",
    details: [
      "Up to 15 Ultra-HDR 360° Panoramas",
      "Interactive Info Hotspots & Radar Maps",
      "Audio Narration & Ambient Soundtracks",
      "Mobile & Tablet Touch-Optimized Navigation",
    ],
  },
  {
    id: "addon_interactive_floorplan",
    name: "2D/3D Interactive Floor Plan",
    icon: Ruler,
    color: "#f59e0b",
    scopeBadge: "Per Floor Plan",
    details: [
      "2D Schematic & 3D Isometric Views",
      "Precision Dimension & Area Annotations",
      "Interactive Click-to-View Room Photos",
      "High-Res Vector SVG & Printable PDF",
    ],
  },
  {
    id: "addon_drone_shoot",
    name: "DGCA 4K Drone Aerial Shoot",
    icon: Camera,
    color: "#ec4899",
    scopeBadge: "Per Site Visit",
    details: [
      "Licensed DGCA Pilot On-Site (Half/Full Day)",
      "4K 60fps Stabilized Cinematic Aerial Footage",
      "15+ High-Res Edited Aerial Stills",
      "60-Second Color-Graded Marketing Reel",
    ],
  },
  {
    id: "addon_architectural_cgi",
    name: "Architectural 8K CGI Visuals",
    icon: ImageIcon,
    color: "#14b8a6",
    scopeBadge: "Per Perspective",
    details: [
      "Day, Dusk & Night Exterior Elevations",
      "Hyper-Realistic Materials, Glass & Lighting",
      "8K Resolution for Hoardings & Brochures",
      "Complete Source 3D Scene Files Included",
    ],
  },
];

/* ──────────────────────────────────────────
   DATA — Digital Marketing, AI Visibility & CRM Growth Suites
   (Explicitly Mentioned Separately - All 36 Services)
   ────────────────────────────────────────── */
const marketingAndCrmSuites = [
  {
    id: "ai_search_suite",
    name: "AI Search, GEO & Reddit Authority",
    badge: "AI SEARCH & DISCOVERY",
    scope: "Monthly Growth Scope",
    icon: Search,
    color: "#3b82f6",
    description:
      "Dominate generative AI search engines, ChatGPT, Perplexity, Google, and high-trust Reddit real estate communities.",
    services: [
      "AI Generated SEO Descriptions",
      "SEO + AEO + GEO Optimization",
      "Google Business Optimization",
      "AI Citation Strategy",
      "Reddit Authority Accounts",
      "Reddit Community Marketing",
      "AI Tracking Prompts",
      "Priority Listing",
    ],
  },
  {
    id: "crm_pipeline_suite",
    name: "Builder CRM, Pipeline & Sales Operations",
    badge: "SALES & CONVERSION CRM",
    scope: "Operations Scope",
    icon: TrendingUp,
    color: "#10b981",
    description:
      "Transform digital property impressions into scheduled site visits, verified buyer quotes, and closed sales.",
    services: [
      "Advanced CRM",
      "Lead Source Tracking",
      "Pipeline Management",
      "Site Visit Scheduling",
      "Team Members",
      "Quote Comparison",
      "Builder Verification Badge",
      "Monthly Strategy Call",
      "Lead Qualification",
      "CRM Automation",
    ],
  },
  {
    id: "content_social_suite",
    name: "Content, Brand & Social Media Management",
    badge: "BRAND & SOCIAL MEDIA",
    scope: "Creative Retainer",
    icon: MessageCircle,
    color: "#ec4899",
    description:
      "End-to-end creative production, professional copywriting, and multichannel social media growth for developers.",
    services: [
      "Conversion Optimization",
      "Professional Copywriting",
      "Unlimited AI Content",
      "Instagram Management",
      "LinkedIn Management",
      "Facebook Management",
      "YouTube SEO",
      "Short-form Video Strategy",
      "Drone Shoot Planning",
      "Property Shoot Coordination",
      "Monthly Campaigns",
    ],
  },
  {
    id: "performance_ads_suite",
    name: "Paid Performance Ads & Funnel Design",
    badge: "PAID MEDIA & FUNNELS",
    scope: "Performance Agency",
    icon: Zap,
    color: "#8b5cf6",
    description:
      "High-intent buyer acquisition via Google Ads, Meta campaigns, and automated WhatsApp & email nurture workflows.",
    services: [
      "Paid Ads Management",
      "Google Ads",
      "Meta Ads",
      "Remarketing",
      "Email Campaigns",
      "WhatsApp Campaigns",
      "Sales Funnel Design",
    ],
  },
];

/* ──────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────── */
export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({});
  const [selectedScopeFilter, setSelectedScopeFilter] = useState<string>("all");
  const [selectedMarketingFilter, setSelectedMarketingFilter] = useState<string>("all");

  // Custom Scope Request Modal State
  const [isScopeModalOpen, setIsScopeModalOpen] = useState(false);
  const [scopeModalPlanName, setScopeModalPlanName] = useState("Essential 3D & Staging");

  const handleOpenScopeModal = (planName: string = "Essential 3D & Staging") => {
    setScopeModalPlanName(planName);
    setIsScopeModalOpen(true);
  };

  const toggleExpand = (id: string) => {
    setExpandedPlans((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const INITIAL_FEATURES_SHOWN = 7;

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative bg-transparent pt-16 sm:pt-20 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 overflow-hidden font-sans"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* ═══════════════════════════════════
           SECTION HEADER
           ═══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2c1b12]/80 border border-[#50372b] text-[12px] font-semibold tracking-wide text-[#c1a18c] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#F26522]" />
            Builder&apos;s Central Services & Engagement Scopes
          </div>

          <h2 className="text-gray-900 font-heading italic leading-[1.12] tracking-[-0.02em] text-[clamp(2rem,5vw,3.5rem)] mb-4 max-w-[920px] mx-auto">
            Invest in precision, not guesswork.
          </h2>

          <p className="text-[16px] sm:text-[18px] text-gray-500 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            From drawings to cost intelligence, 3D staging, and primary procurement. Every service is structured around transparent, deliverable-based scopes. No lock-in subscriptions.
          </p>

          {/* Service Pillar Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-[#2c1b12]/80 border border-[#50372b]/80 max-w-2xl mx-auto">
            {[
              { id: "all", label: "All Solutions" },
              { id: "staging", label: "3D Virtual Staging & Tours" },
              { id: "turnkey", label: "Procurement & Agency" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedScopeFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedScopeFilter === tab.id
                    ? "bg-[#F26522] text-white shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Link to Dedicated Scope Explorer Page */}
          <div className="mt-5 flex items-center justify-center">
            <Link
              href="/scope-request"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#2c1b12] hover:bg-[#F26522] border border-[#50372b] hover:border-[#F26522] text-[#fdf8f5] text-xs font-semibold tracking-wide transition-all shadow-sm group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F26522] group-hover:text-white transition-colors" />
              <span>Configure exact deliverables, city rates & drawings on the Dedicated Scope Explorer Page</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* ═══════════════════════════════════
           MAIN PRICING / SERVICE CARDS
           ═══════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[900px] mx-auto items-start">
          {plans.map((plan, index) => {
            const isHovered = hoveredPlan === plan.name;
            const isFeatured = plan.popular;
            const isDimmed =
              selectedScopeFilter !== "all" && plan.category !== selectedScopeFilter;

            const isExpanded = expandedPlans[plan.id];
            const visibleFeatures = isExpanded
              ? plan.features
              : plan.features.slice(0, INITIAL_FEATURES_SHOWN);
            const hasMore = plan.features.length > INITIAL_FEATURES_SHOWN;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: isDimmed ? 0.45 : 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredPlan(plan.name)}
                onMouseLeave={() => setHoveredPlan(null)}
                className={`relative rounded-3xl p-8 sm:p-10 flex flex-col transition-all duration-300 ${
                  isFeatured
                    ? "bg-[#2c1b12] border-2 shadow-[0_0_40px_rgba(242,101,34,0.18)]"
                    : "bg-[#2c1b12] border border-neutral-800/60 shadow-lg"
                }`}
                style={{
                  borderColor: isFeatured ? plan.borderColor : undefined,
                  transform: isHovered && !isDimmed ? "translateY(-4px)" : "translateY(0)",
                }}
              >
                {/* Popular Badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                    <div className="px-4 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white bg-[#F26522] shadow-[0_4px_12px_rgba(242,101,34,0.4)] flex items-center gap-1.5">
                      <Star className="w-3 h-3" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="mb-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: plan.glowColor,
                          border: `1px solid ${plan.borderColor}`,
                        }}
                      >
                        <plan.icon
                          className="w-4.5 h-4.5"
                          style={{ color: plan.color }}
                        />
                      </div>
                      <h3 className="text-[20px] sm:text-[22px] font-semibold text-white tracking-tight">
                        {plan.name}
                      </h3>
                    </div>
                    <p className="text-[14px] text-neutral-400 font-medium leading-snug">
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Service Scope Descriptor (No exact price) */}
                  <div className="mb-6 pb-5 border-b border-white/10">
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide mb-2"
                      style={{
                        background: plan.glowColor,
                        color: plan.color,
                        border: `1px solid ${plan.borderColor}`,
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{plan.scopeBadge}</span>
                    </div>

                    <div className="text-[24px] sm:text-[26px] font-bold text-white tracking-tight leading-tight">
                      {plan.scopeTitle}
                    </div>

                    <p className="text-[13px] text-neutral-400 mt-1 leading-snug">
                      {plan.scopeDescription}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#fdf8f5] flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-[#F26522]" />
                        {plan.turnaround}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-neutral-300">
                        {plan.deliverableFormat}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="flex-1 mb-6">
                    <div className="text-[11px] font-bold tracking-widest uppercase text-[#c1a18c] mb-4">
                      WHAT&apos;S INCLUDED
                    </div>
                    <ul className="space-y-3">
                      {visibleFeatures.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="mt-[2px] shrink-0">
                            {feature.included ? (
                              <Check
                                className="w-[16px] h-[16px]"
                                style={{
                                  color: feature.highlight ? plan.color : "#10b981",
                                }}
                              />
                            ) : (
                              <Minus className="w-[16px] h-[16px] text-[#785340]" />
                            )}
                          </div>

                          <span
                            className={`text-[13px] leading-snug ${
                              feature.included
                                ? feature.highlight
                                  ? "text-white font-semibold"
                                  : "text-[#fdf8f5]"
                                : "text-[#936850]"
                            }`}
                          >
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Show More / Less */}
                    {hasMore && (
                      <button
                        onClick={() => toggleExpand(plan.id)}
                        className="mt-4 flex items-center gap-1.5 text-[12px] font-semibold tracking-wide transition-colors hover:text-white cursor-pointer"
                        style={{ color: plan.color }}
                      >
                        {isExpanded ? (
                          <>
                            Show less <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            +{plan.features.length - INITIAL_FEATURES_SHOWN} more capabilities{" "}
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleOpenScopeModal(plan.name)}
                    className={`w-full py-3.5 rounded-xl font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-300 group cursor-pointer ${
                      plan.buttonType === "filled"
                        ? "bg-[#F26522] hover:bg-[#e05a1a] text-white shadow-[0_4px_14px_rgba(242,101,34,0.3)] hover:scale-[1.01]"
                        : "bg-[#50372b]/20 border border-[#50372b] hover:border-[#785340] hover:bg-[#50372b]/40 text-[#fdf8f5] hover:scale-[1.01]"
                    }`}
                  >
                    <span>{plan.buttonText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ═══════════════════════════════════
           SPECIAL PLANS — Marketplace Plus & Enterprise
           ═══════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[1200px] mx-auto mt-8">
          {specialPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.35 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative rounded-3xl p-8 sm:p-10 bg-[#2c1b12] border border-neutral-800/60 shadow-lg flex flex-col"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: plan.glowColor,
                        border: `1px solid ${plan.borderColor}`,
                      }}
                    >
                      <plan.icon
                        className="w-4.5 h-4.5"
                        style={{ color: plan.color }}
                      />
                    </div>
                    <div>
                      <h3 className="text-[20px] sm:text-[22px] font-semibold text-white tracking-tight">
                        {plan.emoji} {plan.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[14px] text-neutral-400 font-medium">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Tagline / Scope Highlight */}
                <div
                  className="mb-6 px-4 py-3 rounded-xl border"
                  style={{
                    background: plan.glowColor,
                    borderColor: plan.borderColor,
                  }}
                >
                  <p
                    className="text-[14px] font-semibold leading-snug"
                    style={{ color: plan.color }}
                  >
                    {plan.tagline}
                  </p>
                </div>

                {/* Features */}
                <div className="flex-1 mb-6">
                  <div className="text-[11px] font-bold tracking-widest uppercase text-[#c1a18c] mb-4">
                    {plan.id === "marketplace" ? "MARKETPLACE SCOPE" : "KEY ENTERPRISE CAPABILITIES"}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check
                          className="w-[15px] h-[15px] mt-[2px] shrink-0"
                          style={{ color: plan.color }}
                        />
                        <span className="text-[13px] text-[#fdf8f5] leading-snug">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Platform fee (Marketplace only) */}
                  {plan.id === "marketplace" && (
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <div className="text-[11px] font-bold tracking-widest uppercase text-[#c1a18c] mb-2.5">
                        TRANSACTION & ESCROW MODEL
                      </div>
                      <ul className="space-y-2">
                        {plan.platformFee?.map((fee, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Zap className="w-[15px] h-[15px] mt-[2px] shrink-0 text-yellow-400" />
                            <span className="text-[13px] text-[#fdf8f5] leading-snug font-medium">
                              {fee}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {plan.note && (
                        <p className="mt-3 text-[12px] text-neutral-400 italic">
                          {plan.note}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* CTA */}
                <button
                  onClick={() => handleOpenScopeModal(plan.name)}
                  className="w-full py-3.5 rounded-xl font-semibold text-[14px] flex items-center justify-center gap-2 transition-all duration-300 group bg-[#50372b]/20 border border-[#50372b] hover:border-[#785340] hover:bg-[#50372b]/40 text-[#fdf8f5] cursor-pointer hover:scale-[1.01]"
                >
                  <span>{plan.buttonText}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ═══════════════════════════════════
           MODULAR SPECIALIZED SERVICES (Scope-Based)
           ═══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-[1200px] mx-auto mt-20"
        >
          <div className="text-center mb-10">
            <h3 className="text-gray-900 font-heading italic leading-[1.12] tracking-[-0.02em] text-[clamp(1.5rem,3vw,2.5rem)] mb-3">
              Modular 3D & Estimation Services
            </h3>
            <p className="text-[15px] text-gray-500 max-w-xl mx-auto">
              Combine standalone AI quantity takeoff, 3D capture, virtual staging, and architectural visual modules to fit any project phase.
            </p>
          </div>

          {/* Standalone Service Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {addOnServices.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.55 + i * 0.05,
                }}
                className="group relative rounded-2xl p-5 bg-[#2c1b12] border border-neutral-800/60 hover:border-neutral-700/60 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${service.color}15`,
                        border: `1px solid ${service.color}30`,
                      }}
                    >
                      <service.icon
                        className="w-5 h-5"
                        style={{ color: service.color }}
                      />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                      {service.scopeBadge}
                    </span>
                  </div>

                  <h4 className="text-[15px] font-semibold text-white mb-2.5 leading-snug">
                    {service.name}
                  </h4>

                  {service.details && (
                    <ul className="space-y-2 mb-5">
                      {service.details.map((d, j) => (
                        <li
                          key={j}
                          className="text-[12px] text-neutral-300 flex items-start gap-2 leading-relaxed"
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                            style={{ background: service.color }}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  onClick={() => handleOpenScopeModal(service.name)}
                  className="w-full mt-2 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#F26522] hover:text-white border border-white/10 text-neutral-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request Service Scope</span>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ═══════════════════════════════════
           SEPARATELY MENTIONED GROWTH SERVICES
           (AI Visibility, SEO, CRM, Social & Paid Media - 36 Services)
           ═══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-[1200px] mx-auto mt-20"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3b82f6]/15 border border-[#3b82f6]/30 text-[11px] font-semibold text-[#60a5fa] mb-3">
              <Sparkles className="w-3 h-3 text-[#3b82f6]" />
              Dedicated Marketing & CRM Infrastructure
            </div>
            <h3 className="text-gray-900 font-heading italic leading-[1.12] tracking-[-0.02em] text-[clamp(1.6rem,3.5vw,2.6rem)] mb-3">
              Digital Marketing, AI Visibility & CRM Growth Suites
            </h3>
            <p className="text-[15px] text-gray-500 max-w-2xl mx-auto">
              Stand-alone growth modules to drive buyer discovery across AI search, build brand authority, automate CRM pipelines, and execute high-converting paid campaigns.
            </p>

            {/* Pillar filter */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {[
                { id: "all", label: "All 36 Growth Services" },
                { id: "ai_search_suite", label: "AI Search & Reddit" },
                { id: "crm_pipeline_suite", label: "CRM & Pipeline" },
                { id: "content_social_suite", label: "Brand & Social" },
                { id: "performance_ads_suite", label: "Paid Ads & Funnels" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setSelectedMarketingFilter(pill.id)}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedMarketingFilter === pill.id
                      ? "bg-[#F26522] text-white shadow-sm"
                      : "bg-[#2c1b12] text-neutral-400 border border-neutral-800/80 hover:text-white"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Specialized Growth Suites Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {marketingAndCrmSuites.map((suite, i) => {
              const isFiltered =
                selectedMarketingFilter !== "all" && suite.id !== selectedMarketingFilter;

              return (
                <motion.div
                  key={suite.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: isFiltered ? 0.35 : 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.65 + i * 0.06,
                  }}
                  className="relative rounded-2xl p-6 bg-[#2c1b12] border border-neutral-800/60 hover:border-neutral-700/60 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Accent Top Line */}
                  <div
                    className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full"
                    style={{ background: suite.color }}
                  />

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3 mt-1">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: `${suite.color}15`,
                          border: `1px solid ${suite.color}30`,
                        }}
                      >
                        <suite.icon
                          className="w-5 h-5"
                          style={{ color: suite.color }}
                        />
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#c1a18c]">
                        {suite.scope}
                      </span>
                    </div>

                    <div
                      className="text-[10px] font-mono font-semibold uppercase tracking-wider mb-1"
                      style={{ color: suite.color }}
                    >
                      {suite.badge}
                    </div>

                    <h4 className="text-[17px] font-semibold text-white mb-2 leading-snug">
                      {suite.name}
                    </h4>

                    <p className="text-[12px] text-neutral-400 mb-4 leading-relaxed">
                      {suite.description}
                    </p>

                    <div className="text-[10px] font-bold tracking-widest uppercase text-[#c1a18c] mb-3 flex items-center justify-between">
                      <span>SERVICES INCLUDED</span>
                      <span className="text-neutral-500 font-mono">({suite.services.length})</span>
                    </div>

                    {/* Services List with Checkmarks */}
                    <ul className="space-y-2 mb-6">
                      {suite.services.map((srv, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <Check
                            className="w-[14px] h-[14px] mt-[2px] shrink-0"
                            style={{ color: suite.color }}
                          />
                          <span className="text-[12px] text-[#fdf8f5] leading-snug font-medium">
                            {srv}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleOpenScopeModal(suite.name)}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#F26522] hover:text-white border border-white/10 text-neutral-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>+ Request Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ═══════════════════════════════════
           BOTTOM CONSULTATION CTA
           ═══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20 max-w-2xl mx-auto"
        >
          <div className="bg-[#2c1b12] rounded-3xl p-8 sm:p-10 border border-neutral-800/60 shadow-xl">
            <h3 className="text-[22px] font-semibold text-white mb-3">
              Need a customized project estimate, marketing retainer or tender scope?
            </h3>
            <p className="text-[14px] text-neutral-400 mb-6 leading-relaxed">
              Book a 15-minute scoping call with our senior quantity surveying, 3D visualization, and digital marketing leads. We&apos;ll assess your drawing package, property, or marketing goals and prepare a structured proposal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => handleOpenScopeModal("Custom Project Consultation")}
                className="px-6 py-3 rounded-xl font-semibold text-[14px] bg-[#F26522] hover:bg-[#e05a1a] text-white shadow-[0_4px_14px_rgba(242,101,34,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Request Tailored Scope</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <a
                href={WHATSAPP.getUrl("Hi Builder's Central, I'd like to request a tailored service scope for my construction project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-semibold text-[14px] bg-[#50372b]/20 border border-[#50372b] hover:border-[#785340] hover:bg-[#50372b]/40 text-[#fdf8f5] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tailored Scope & Proposal Modal */}
      <ProjectScopeModal
        isOpen={isScopeModalOpen}
        onClose={() => setIsScopeModalOpen(false)}
        initialPlanName={scopeModalPlanName}
      />
    </section>
  );
}
