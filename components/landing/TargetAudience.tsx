"use client";

// Home page section: who the network is for. Picking a group shows a drawing sheet,
// the project stages where that group comes in, and what it gets.

import { useState } from "react";
import NearImage from "@/components/ui/NearImage";
import Link from "next/link";
import { ArrowRight, Plus, Target } from "lucide-react";

const STAGES = ["Feasibility", "Design", "Quantities", "Tender", "Build"];

interface Audience {
  id: string;
  name: string;
  summary: string;
  /** Drawing sheet shown while this group is picked. */
  sheet: string;
  sheetAlt: string;
  /** First and last stage (index into STAGES) where this group comes in. */
  stages: [number, number];
  benefits: { title: string; description: string }[];
  cta: string;
}

const AUDIENCES: Audience[] = [
  {
    id: "contractors",
    name: "Contractors and builders",
    summary: "Meet developers while a project is still being planned, before it goes to public tender.",
    sheet: "/house4/transform-1.webp",
    sheetAlt: "Front elevation drawing of a two-storey house",
    stages: [0, 0],
    benefits: [
      { title: "Proof of delivery", description: "Verified square footage and completion certificates on your profile." },
      { title: "Direct enquiries", description: "Requests for quotes from developers before tenders open." },
      { title: "3D bids", description: "Walkthroughs of your past work, sent with your bid." },
    ],
    cta: "Claim your contractor profile",
  },
  {
    id: "architects",
    name: "Architects and designers",
    summary: "Be considered while developers weigh up massing and unit yields, not when fees are all that's left to compare.",
    sheet: "/house2/transform-3.webp",
    sheetAlt: "Drawing sheet with elevations, floor plans and sections of a courtyard house",
    stages: [0, 1],
    benefits: [
      { title: "Early discovery", description: "Seen while developers calculate a project's density." },
      { title: "3D portfolio", description: "Model tours in place of flat PDF decks." },
      { title: "Larger commissions", description: "Direct access to developers planning multi-unit projects." },
    ],
    cta: "List your studio",
  },
  {
    id: "suppliers",
    name: "Suppliers and brands",
    summary: "Reach estimators and engineers while the bill of quantities is being put together.",
    sheet: "/house2/transform-4.webp",
    sheetAlt: "Drawing sheet with elevations, brick samples and material details of a courtyard house",
    stages: [2, 2],
    benefits: [
      { title: "In the takeoff", description: "Your cement, steel and MEP products in active estimates." },
      { title: "Demand by city", description: "Material trends across 8 Indian metros." },
      { title: "Bulk orders", description: "Requests from licensed contractors with approved site plans." },
    ],
    cta: "Register your catalogue",
  },
  {
    id: "owners",
    name: "Owners and developers",
    summary: "Compare licensed contractors, architects and supplier rates in one place, and have a team ready before tender.",
    sheet: "/house3/transform-1.webp",
    sheetAlt: "Front elevation drawing of a stone and timber house, with its other sides below",
    stages: [0, 2],
    benefits: [
      { title: "Delivery history", description: "3D captures of each team's completed projects." },
      { title: "Cost benchmarks", description: "Contractor estimates checked against CPWD rates." },
      { title: "No broker markup", description: "Your requests go straight to verified teams." },
    ],
    cta: "Find your project team",
  },
];

export default function TargetAudience() {
  const [picked, setPicked] = useState(AUDIENCES[0]);
  const [first, last] = picked.stages;

  return (
    <section
      id="ecosystem"
      aria-labelledby="audience-heading"
      className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:gap-14"
    >
      {/* ── Copy and the four groups ── */}
      <div className="lg:order-last">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
            <Target className="h-3 w-3" /> Stakeholder Network
          </span>
          <h2
            id="audience-heading"
            className="mt-5 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl"
          >
            Direct access to <span className="whitespace-nowrap">pre-construction</span> decisions.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
            Meet the people behind a project while it is still being budgeted and specified.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-md border-t border-gray-200 lg:mx-0">
          {AUDIENCES.map((audience) => {
            const active = audience === picked;
            return (
              <div key={audience.id} className="border-b border-gray-200">
                <h3>
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={`audience-${audience.id}`}
                    onClick={() => setPicked(audience)}
                    className={`flex w-full items-center justify-between gap-4 py-3.5 text-left text-[15px] font-semibold transition-colors ${
                      active ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {audience.name}
                    <Plus className={`h-4 w-4 shrink-0 transition-opacity duration-300 ${active ? "opacity-0" : ""}`} />
                  </button>
                </h3>
                <div
                  id={`audience-${audience.id}`}
                  inert={!active}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                    active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-pretty text-[14px] leading-relaxed text-gray-600">{audience.summary}</p>
                    <Link
                      href={`/niche/${audience.id}`}
                      className="mb-5 mt-3 inline-flex items-center gap-2 text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 transition-colors hover:text-[#F26522]"
                    >
                      {audience.cta} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Drawing sheet, project stages and benefits ── */}
      <div className="min-w-0">
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_60px_-35px_rgba(60,40,20,0.45)] sm:rounded-3xl">
          {AUDIENCES.map((audience) => (
            <NearImage
              key={audience.id}
              src={audience.sheet}
              alt={audience === picked ? audience.sheetAlt : ""}
              sizes="(min-width: 1024px) 800px, 100vw"
              className={`object-cover transition-opacity duration-500 ${audience === picked ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>

        <ol aria-label="Project stages" className="mt-7 grid grid-cols-5 gap-1.5 sm:gap-2">
          {STAGES.map((stage, index) => {
            const active = index >= first && index <= last;
            return (
              <li key={stage} aria-current={active ? "step" : undefined}>
                <span className={`block h-1.5 rounded-full transition-colors duration-500 ${active ? "bg-[#F26522]" : "bg-gray-200"}`} />
                <span className={`mt-2.5 block text-[12px] font-semibold sm:text-[14px] ${active ? "text-gray-900" : "text-gray-600"}`}>
                  {stage}
                </span>
                {index === first && <span className="block whitespace-nowrap text-[12px] text-[#C2410C] sm:text-[13px]">You come in here</span>}
              </li>
            );
          })}
        </ol>

        <dl className="mt-7 grid gap-5 border-t border-gray-200 pt-6 sm:min-h-[120px] sm:grid-cols-3 sm:gap-6">
          {picked.benefits.map(({ title, description }) => (
            <div key={title}>
              <dt className="text-[14px] font-semibold text-gray-900">{title}</dt>
              <dd className="mt-1 text-pretty text-[14px] leading-relaxed text-gray-600">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
