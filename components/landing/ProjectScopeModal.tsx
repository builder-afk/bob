"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP } from "@/lib/constants";
import InquiryError from "@/components/ui/InquiryError";
import { submitInquiry } from "@/lib/api/inquiry";
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  MessageSquare,
  ShieldCheck,
  Check,
} from "lucide-react";

export interface ProjectScopeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanName?: string;
  initialCategory?: string;
}

const SERVICE_OPTIONS = [
  "AI Quantity Takeoff & BOQ",
  "CPWD DSR 2023 City Cost Modeling",
  "Drawing Revision Semantic Diffing",
  "4K Photorealistic AI Virtual Staging",
  "Interactive 3D Property Walkthrough",
  "360° Virtual Tours & Floor Plans",
  "DGCA 4K Drone Aerial Shoot",
  "Architectural 8K CGI Elevations",
  "Primary Steel & Cement Procurement",
  "Full Turnkey Marketing & Sales Gallery",
];

const PROJECT_TYPES = [
  "Residential Apartments",
  "Luxury Villa / Plotted Dev",
  "High-Rise Tower (G+15+)",
  "Commercial / Office Park",
  "Township / Plotted Layout",
  "Industrial / Warehousing",
];

const CITIES = [
  "Gurugram",
  "Kanpur",
  "Bengaluru",
  "Mumbai",
  "Pune",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
  "Noida",
  "Other Indian City",
];

export default function ProjectScopeModal({
  isOpen,
  onClose,
  initialPlanName = "Essential 3D & Staging",
  initialCategory,
}: ProjectScopeModalProps) {
  const [projectName, setProjectName] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [city, setCity] = useState(CITIES[0]);
  const [projectArea, setProjectArea] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "AI Quantity Takeoff & BOQ",
    "4K Photorealistic AI Virtual Staging",
  ]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failure, setFailure] = useState<{ error: string; details: string } | null>(null);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFailure(null);

    const message = [
      `Project: ${projectName}`,
      `Plan: ${initialPlanName}`,
      `City: ${city}`,
      `Type: ${projectType}`,
      projectArea && `Size: ${projectArea}`,
      `Services: ${selectedServices.join(", ") || "None chosen"}`,
      notes && `Notes: ${notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    const result = await submitInquiry({
      name: fullName,
      email,
      phone,
      service: "Project scope request",
      message,
      source: "Pricing scope form",
    });

    setIsSubmitting(false);
    if (result.ok) setIsSubmitted(true);
    else setFailure({ error: result.error, details: `Hi Builder's Central, I'm ${fullName}. I'd like a project scope.\n\n${message}` });
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setFailure(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#22140d] border border-[#50372b] rounded-3xl p-6 sm:p-8 shadow-2xl z-10 text-[#fdf8f5] my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={handleResetAndClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {!isSubmitted ? (
            <div>
              {/* Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F26522]/15 border border-[#F26522]/30 text-[#F26522] text-xs font-semibold mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tailored Project Scope Request</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading italic text-white tracking-tight">
                  Request Scope for {initialPlanName}
                </h3>
                <p className="text-sm text-neutral-400 mt-1.5 leading-relaxed">
                  Tell us about your project or drawing set. Our commercial quantity surveying and 3D visualization team will deliver a structured deliverable scope & timeline.
                </p>
                <div className="mt-2.5">
                  <Link
                    href="/scope-request"
                    onClick={handleResetAndClose}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F26522] hover:text-[#e05a1a] transition-colors"
                  >
                    <span>Prefer an interactive full-screen configurator? Open Dedicated Scope Explorer Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Project Basics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-1.5">
                      Project Name / Title
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Green Valley Residences Phase 2"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-1.5">
                      Project Location / City
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white focus:outline-none focus:border-[#F26522] cursor-pointer"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c} className="bg-[#22140d]">
                            {c} (CPWD / Local SOR)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-1.5">
                      Asset / Typology
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white focus:outline-none focus:border-[#F26522] cursor-pointer"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#22140d]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-1.5">
                      Estimated Built-Up Area / Units
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 25,000 sq.ft or 36 Units"
                      value={projectArea}
                      onChange={(e) => setProjectArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522]"
                    />
                  </div>
                </div>

                {/* Services Needed */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-2">
                    Key Services Needed for This Scope
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SERVICE_OPTIONS.map((srv) => {
                      const isChecked = selectedServices.includes(srv);
                      return (
                        <button
                          type="button"
                          key={srv}
                          onClick={() => toggleService(srv)}
                          className={`px-3 py-2 rounded-xl text-xs font-medium text-left flex items-center justify-between border transition-all ${
                            isChecked
                              ? "bg-[#F26522]/15 border-[#F26522] text-white"
                              : "bg-black/30 border-[#50372b] text-neutral-400 hover:text-white"
                          }`}
                        >
                          <span className="truncate pr-2">{srv}</span>
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                              isChecked
                                ? "bg-[#F26522] border-[#F26522] text-white"
                                : "border-neutral-600"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="pt-2 border-t border-[#50372b]/60">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#c1a18c] mb-3">
                    Your Contact Information
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                        <input
                          type="tel"
                          required
                          placeholder="WhatsApp / Phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                        <input
                          type="email"
                          required
                          placeholder="Work Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-[#50372b] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Note */}
                <div>
                  <textarea
                    rows={2}
                    placeholder="Specific requirements or drawing stage (e.g. GFC drawing PDF ready, need BOQ within 48 hours)..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-[#50372b] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26522] resize-none"
                  />
                </div>

                {/* Trust line */}
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Strict NDA adherence · Commercial drawings kept confidential</span>
                </div>

                {failure && <InquiryError {...failure} />}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm bg-[#F26522] hover:bg-[#e05a1a] text-white shadow-lg shadow-[#F26522]/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Scope Request...</span>
                  ) : (
                    <>
                      <span>Submit Scope Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Success confirmation */
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Scope Request Received!
              </h3>
              <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed mb-6">
                Thank you, <span className="text-white font-semibold">{fullName || "Builder Partner"}</span>. Our commercial quantity surveying and 3D staging team for{" "}
                <span className="text-[#F26522] font-semibold">{city}</span> has received your inquiry for{" "}
                <span className="text-white font-semibold">{projectName || "your project"}</span>.
              </p>

              <div className="bg-black/30 border border-[#50372b] rounded-2xl p-4 text-left max-w-md w-full mb-6 text-xs text-neutral-300 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Selected Plan:</span>
                  <span className="text-white font-medium">{initialPlanName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">City / SOR:</span>
                  <span className="text-white font-medium">{city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Expected Response:</span>
                  <span className="text-green-400 font-medium">Within 2 business hours</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <a
                  href={WHATSAPP.getUrl(
                    `Hi Builder's Central, I just submitted a scope request for ${projectName || "my project"} in ${city}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl font-semibold text-xs bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Connect on WhatsApp Now
                </a>
                <button
                  onClick={handleResetAndClose}
                  className="px-6 py-3 rounded-xl font-semibold text-xs bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
