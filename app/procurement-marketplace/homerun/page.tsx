"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap, CheckCircle2} from "lucide-react";

export default function HomeRunPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    projectName: "3BHK Villa — Whitefield",
    contactPerson: "Kunal Verma",
    phone: "+91 98450 12345",
    siteLocation: "Whitefield, Bangalore",
    materialsNeeded: "500 Bags OPC 53 Cement, 8 Tons Fe550D TMT, 600 CFT M-Sand",
    targetDate: "Within 48 Hours",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#F26522] flex items-center justify-center text-white text-xs font-black">
                ⚡
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                HomeRun Managed Direct Procurement
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-xs font-semibold">
                Concierge Service
              </span>
            </div>
            <p className="text-xs text-[#0a0a0a]/50 mt-0.5">
              Turnkey procurement management for builders, architects & homeowners. We manage 100% of vendor sourcing, quality testing & site drop-offs.
            </p>
          </div>

          <Link
            href="/procurement-marketplace/discover"
            className="px-4 py-2 rounded-xl bg-black/[0.04] text-xs font-bold text-[#0a0a0a] hover:bg-black/[0.08] transition-colors self-start sm:self-auto"
          >
            Self-Serve Catalog
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Hero Section */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0a0a0a] via-[#1b120a] to-[#2b170e] text-white shadow-2xl relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26522]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-wider">
              Zero Phone Calls · Zero Vendor Hassles
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-4 mb-3 leading-tight">
              Tell us what you need. <br />
              <span className="text-[#F26522]">HomeRun handles the rest.</span>
            </h2>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Instead of calling ten different suppliers and coordinating separate delivery trucks, our dedicated procurement engineers manage supplier negotiations, sample testing, computerized weigh slips, and synchronized site unloading.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#F26522]" />
                <span>Single Consolidated GST Bill</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#F26522]" />
                <span>NABL Quality Lab Reports</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#F26522]" />
                <span>Dedicated Site Delivery Lead</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars of HomeRun */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl mb-4">
              🧪
            </div>
            <h3 className="text-base font-bold text-[#0a0a0a] mb-1">Guaranteed Quality Inspection</h3>
            <p className="text-xs text-[#0a0a0a]/60 leading-relaxed">
              Every steel batch comes with a primary mill test certificate and 3rd-party tensile ductility verification. Cement is checked for fresh manufacture date (&lt;30 days old).
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-4">
              ⚖️
            </div>
            <h3 className="text-base font-bold text-[#0a0a0a] mb-1">Calibrated Weighbridge Accuracy</h3>
            <p className="text-xs text-[#0a0a0a]/60 leading-relaxed">
              Never pay for missing sand or aggregate volume. Computerized weighbridge slips with vehicle timestamps are attached to your invoice for total peace of mind.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-black/[0.06] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl mb-4">
              🏗️
            </div>
            <h3 className="text-base font-bold text-[#0a0a0a] mb-1">Site Unloading & Labor Included</h3>
            <p className="text-xs text-[#0a0a0a]/60 leading-relaxed">
              No need to scramble for local unloading labor. HomeRun arranges trained handling crews and crane unloading for heavy steel rebar bundles directly inside your site compound.
            </p>
          </div>
        </div>

        {/* Concierge Request Form */}
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white border border-black/[0.06] shadow-xl">
          {!submitted ? (
            <div>
              <div className="text-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F26522]">Concierge Request</span>
                <h3 className="text-xl font-bold text-[#0a0a0a] mt-1">Request HomeRun Managed Procurement</h3>
                <p className="text-xs text-[#0a0a0a]/50 mt-1">
                  A senior procurement surveyor will contact you within 30 minutes with a comprehensive quote.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#0a0a0a] block mb-1">Contact Name</label>
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#0a0a0a] block mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#0a0a0a] block mb-1">Project Name</label>
                    <input
                      type="text"
                      required
                      value={formData.projectName}
                      onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#0a0a0a] block mb-1">Site Location & City</label>
                    <input
                      type="text"
                      required
                      value={formData.siteLocation}
                      onChange={(e) => setFormData({ ...formData, siteLocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#0a0a0a] block mb-1">Required Materials & Quantities</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.materialsNeeded}
                    onChange={(e) => setFormData({ ...formData, materialsNeeded: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-xs font-bold shadow-md shadow-[#F26522]/20 transition-all flex items-center justify-center gap-2"
                >
                  <Zap size={14} />
                  Submit for HomeRun Procurement Quote
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0a0a0a] mb-1">Concierge Request Received!</h3>
              <p className="text-xs text-[#0a0a0a]/60 max-w-sm mx-auto mb-6">
                Your dedicated HomeRun procurement officer has been assigned. You will receive an optimized multi-vendor quotation on WhatsApp and email shortly.
              </p>
              <Link
                href="/procurement-marketplace/discover"
                className="px-6 py-2.5 rounded-xl bg-[#0a0a0a] text-white text-xs font-bold"
              >
                Return to Marketplace
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
