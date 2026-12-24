"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, FileText, Compass, Sparkles, Building2, ShieldCheck, HelpCircle } from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  category: "Solutions" | "Tools" | "Legal" | "Company";
  description: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const SEARCH_ITEMS: SearchItem[] = [
  {
    id: "virtual-staging",
    title: "Virtual Staging",
    category: "Solutions",
    description: "See empty rooms furnished in different styles, and shop furniture to match.",
    url: "/virtual-staging",
    icon: Sparkles,
  },
  {
    id: "room-visualizer",
    title: "Room & Flooring Visualizer",
    category: "Solutions",
    description: "Try new floors and furniture in a living room, bedroom, kitchen, dining room, office or patio.",
    url: "/virtual-staging/room-visualizer",
    icon: Sparkles,
    badge: "AI Tool",
  },
  {
    id: "builders-pros",
    title: "Builders & Pros Platform",
    category: "Solutions",
    description: "Digital property marketing infrastructure and 3D portfolio showcase for builders.",
    url: "/builders",
    icon: Building2,
  },
  {
    id: "scope-request",
    title: "Scope Explorer & Pricing Request",
    category: "Solutions",
    description: "Calculate custom project scopes, timeline estimates, and delivery packages.",
    url: "/scope-request",
    icon: Compass,
    badge: "Interactive",
  },
  {
    id: "services",
    title: "Our Services & Capabilities",
    category: "Solutions",
    description: "Full suite of drone cinematography, virtual tours, 3D floor plans, and CAD renders.",
    url: "/services",
    icon: Building2,
  },
  {
    id: "about-us",
    title: "About Builder's Central",
    category: "Company",
    description: "Our mission to revolutionize real estate marketing through digital twin infrastructure.",
    url: "/about",
    icon: Building2,
  },
  {
    id: "contact",
    title: "Contact & Support",
    category: "Company",
    description: "Connect with our engineering and architectural visualization team.",
    url: "/contact",
    icon: HelpCircle,
  },
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    category: "Legal",
    description: "DPDP Act 2023, GDPR, and data protection disclosures.",
    url: "/privacy",
    icon: ShieldCheck,
  },
  {
    id: "terms-of-service",
    title: "Terms of Service",
    category: "Legal",
    description: "User agreements, limitation of liability, and engineering disclaimers.",
    url: "/terms",
    icon: FileText,
  },
  {
    id: "cookie-policy",
    title: "Cookie Policy",
    category: "Legal",
    description: "Technical session tokens and cookie usage details.",
    url: "/cookies",
    icon: FileText,
  },
  {
    id: "refund-policy",
    title: "Refund & Cancellation Policy",
    category: "Legal",
    description: "Digital deliverable guarantees and subscription terms.",
    url: "/refund-policy",
    icon: FileText,
  },
];

export default function FullSiteSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Filter items
  const filtered = SEARCH_ITEMS.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or dispatch
          const event = new CustomEvent("open-search-modal");
          window.dispatchEvent(event);
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Arrow key navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      router.push(filtered[selectedIndex].url);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Full site search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-black/10 overflow-hidden text-slate-900 flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/5">
          <Search className="w-5 h-5 text-[#F26522] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search pages, tools, 3D features, legal policies..."
            className="w-full bg-transparent text-sm sm:text-base outline-none placeholder:text-slate-400 font-sans text-slate-900"
            aria-autocomplete="list"
            aria-controls="search-results-list"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-100 rounded border border-slate-200">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div id="search-results-list" role="listbox" className="overflow-y-auto p-3 space-y-1 divide-y divide-slate-100">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-medium">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1 text-slate-400">Try searching for &lsquo;BOQ&rsquo;, &lsquo;Pricing&rsquo;, &lsquo;3D&rsquo;, or &lsquo;Privacy&rsquo;.</p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={onClose}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between gap-4 p-3 rounded-2xl transition-all ${
                    isSelected
                      ? "bg-[#F26522]/10 text-slate-900"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? "bg-[#F26522] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm truncate text-slate-900">{item.title}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold bg-[#F26522]/15 text-[#F26522] border border-[#F26522]/20">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-[10px] font-mono uppercase text-slate-400">
                          · {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? "translate-x-1 text-[#F26522]" : "opacity-30"
                    }`}
                  />
                </Link>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-50 border-t border-black/5 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 font-mono bg-white rounded border border-slate-200">↑↓</kbd> Navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 font-mono bg-white rounded border border-slate-200">↵</kbd> Select
            </span>
          </div>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}
