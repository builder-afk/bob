"use client";

import { useShallow } from "zustand/react/shallow";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "@/lib/motion";
import Navbar from "@/components/landing/Navbar";
import {
  LayoutDashboard, Search, ShoppingCart, MapPin,
  Store, FileText, BarChart3, Bot, 
  Menu, X, TrendingUp, Building2, Layers,
  Shield, ChevronDown, 
  Check, ArrowUpRight, Send, RefreshCw,
  SlidersHorizontal, ArrowLeft,
} from "lucide-react";
import { useProcurementStore } from "@/store/useProcurementStore";
import { formatINR } from "@/lib/procurement/data";

// ── Sidebar Navigation Items ────────────────────

const NAV_SECTIONS = [
  {
    label: "Overview",
    items: [
      { href: "/procurement-marketplace", icon: LayoutDashboard, label: "Marketplace Hub" },
      { href: "/procurement-marketplace/projects", icon: Building2, label: "Projects" },
    ],
  },
  {
    label: "Marketplace",
    items: [
      { href: "/procurement-marketplace/discover", icon: Search, label: "Discover Materials" },
      { href: "/procurement-marketplace/categories", icon: Layers, label: "Categories" },
      { href: "/procurement-marketplace/nearby", icon: MapPin, label: "Nearby Shops" },
      { href: "/procurement-marketplace/suppliers", icon: Store, label: "Suppliers & Mills" },
    ],
  },
  {
    label: "Procurement",
    items: [
      { href: "/procurement-marketplace/rfq", icon: FileText, label: "Request Quotes" },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { href: "/procurement-marketplace/analytics", icon: BarChart3, label: "Spend Analytics" },
      { href: "/procurement-marketplace/price-intelligence", icon: TrendingUp, label: "Spot Price Intel" },
      { href: "/procurement-marketplace/copilot", icon: Bot, label: "AI Copilot" },
    ],
  },
];

const POPULAR_LOCATIONS = [
  { city: "Whitefield, Bengaluru", state: "Karnataka", pincode: "560066", hubs: "14 suppliers nearby" },
  { city: "Indiranagar, Bengaluru", state: "Karnataka", pincode: "560038", hubs: "18 suppliers nearby" },
  { city: "HSR Layout, Bengaluru", state: "Karnataka", pincode: "560102", hubs: "22 suppliers nearby" },
  { city: "Andheri East, Mumbai", state: "Maharashtra", pincode: "400069", hubs: "26 suppliers nearby" },
  { city: "Bandra West, Mumbai", state: "Maharashtra", pincode: "400050", hubs: "16 suppliers nearby" },
  { city: "Cyber City, Gurugram", state: "Haryana", pincode: "122002", hubs: "21 suppliers nearby" },
  { city: "Noida Sector 62", state: "Uttar Pradesh", pincode: "201309", hubs: "19 suppliers nearby" },
  { city: "Banjara Hills, Hyderabad", state: "Telangana", pincode: "500034", hubs: "15 suppliers nearby" },
  { city: "OMR, Chennai", state: "Tamil Nadu", pincode: "600096", hubs: "12 suppliers nearby" },
];

export default function MarketplaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, setSidebarOpen, cart, copilotOpen, setCopilotOpen, deliveryLocation, setDeliveryLocation, searchQuery, setSearchQuery } = useProcurementStore(
    useShallow((s) => ({ sidebarOpen: s.sidebarOpen, setSidebarOpen: s.setSidebarOpen, cart: s.cart, copilotOpen: s.copilotOpen, setCopilotOpen: s.setCopilotOpen, deliveryLocation: s.deliveryLocation, setDeliveryLocation: s.setDeliveryLocation, searchQuery: s.searchQuery, setSearchQuery: s.setSearchQuery })),
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setNotifOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [, setUserMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery || "");

  // Copilot Chat State
  const [copilotInput, setCopilotInput] = useState("");
  const [copilotMessages, setCopilotMessages] = useState<Array<{ role: "assistant" | "user"; text: string; time: string; action?: { label: string; href?: string } }>>([
    {
      role: "assistant",
      text: "👋 Hi! I'm your AI Procurement Copilot. I analyze live supplier catalogs, compare wholesale mill rates with local hardware retail, and optimize delivery routing. How can I help with your project today?",
      time: "Just now",
    },
  ]);
  const [isCopilotTyping, setIsCopilotTyping] = useState(false);

  const locationRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.length;
  const cartTotal = cart.reduce((s, i) => s + i.total, 0);

  // Close popovers on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setLocationOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchQuery(localSearch.trim());
      router.push(`/procurement-marketplace/discover?q=${encodeURIComponent(localSearch.trim())}`);
    }
  };

  const handleSendCopilot = (textToSend?: string) => {
    const query = (textToSend || copilotInput).trim();
    if (!query) return;

    const userMsg = {
      role: "user" as const,
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setCopilotMessages((prev) => [...prev, userMsg]);
    setCopilotInput("");
    setIsCopilotTyping(true);

    setTimeout(() => {
      let reply = "I analyzed current supplier rates in your region.";
      let action: { label: string; href?: string } | undefined = undefined;

      const q = query.toLowerCase();
      if (q.includes("cement")) {
        reply = "Found 12 cement depots near Bengaluru. Best rate: UltraTech OPC 53 Grade at ₹375/bag from Sri Balaji Steels with next-day direct site drop. You save ₹35/bag compared to retail MRP.";
        action = { label: "View Cement Quotes", href: "/procurement-marketplace/discover?category=cement" };
      } else if (q.includes("steel") || q.includes("tmt")) {
        reply = "Tata Tiscon Fe550D is trading at ₹54,200/MT with test certificate. Kamdhenu Nxt is available at ₹49,800/MT with immediate dispatch from Peenya stockyard.";
        action = { label: "Compare TMT Steel", href: "/procurement-marketplace/discover?category=steel" };
      } else if (q.includes("boq") || q.includes("cheapest")) {
        reply = "Our Multi-Supplier Optimization algorithm grouped your structural package: 65% wholesale mill direct + 35% local shop for immediate sundries. Total estimated cost reduction: 14.8%.";
        action = { label: "Run BOQ Optimizer", href: "/procurement-marketplace/rfq" };
      } else {
        reply = `I have cross-checked ${query} across our network of 48 verified distributors and local hardware dealers. Lead time is 24–48 hours with BIS certification.`;
        action = { label: "Explore Catalog", href: "/procurement-marketplace/discover" };
      }

      setCopilotMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          action,
        },
      ]);
      setIsCopilotTyping(false);
    }, 600);
  };

  // Determine if this is the landing page
  const isLanding = pathname === "/procurement-marketplace" || pathname === "/procurement-marketplace/";

  return (
    <div className="min-h-screen bg-[#faf5f0] text-[#50372b] font-body selection:bg-[#F26522]/20 selection:text-[#F26522]">
      {/* ── Builder's Central Floating Navbar (Identical to every other page on site) ── */}
      <Navbar />

      {/* ── Sub-page Secondary Marketplace Bar (Only shown on sub-pages like /discover, /cart, /categories, etc.) ── */}
      {!isLanding && (
        <div className="pt-24 sm:pt-28 pb-3 px-4 lg:px-8 bg-[#faf5f0]/95 backdrop-blur-xl border-b border-[#50372b]/10 sticky top-0 z-30 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            {/* Left: Mobile sidebar toggle + Hub Link */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-black/5 hover:bg-black/10 transition-colors"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>

              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:flex p-2 rounded-xl bg-black/5 hover:bg-black/10 transition-colors cursor-pointer"
                aria-label="Toggle Sidebar"
                title="Toggle Sidebar"
              >
                <SlidersHorizontal size={15} className="text-[#50372b]" />
              </button>

              <Link
                href="/procurement-marketplace"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#50372b] hover:text-[#F26522] transition-colors"
              >
                <ArrowLeft size={13} className="text-[#F26522]" />
                <span className="hidden sm:inline">Material Marketplace Hub</span>
                <span className="sm:hidden">Hub</span>
              </Link>
            </div>

            {/* Middle: Location Popover */}
            <div className="relative" ref={locationRef}>
              <button
                onClick={() => setLocationOpen(!locationOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#50372b]/5 hover:bg-[#50372b]/10 transition-colors text-xs font-medium text-[#50372b] cursor-pointer"
              >
                <MapPin size={13} className="text-[#F26522]" />
                <span className="max-w-[130px] sm:max-w-[180px] truncate">{deliveryLocation}</span>
                <ChevronDown size={12} className={`text-black/40 transition-transform ${locationOpen ? "rotate-180" : ""}`} />
              </button>

              {locationOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-black/[0.08] p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/[0.06]">
                    <span className="text-xs font-semibold text-[#0a0a0a]">Active Delivery Hub</span>
                    <span className="text-[10px] font-mono text-[#F26522] bg-[#F26522]/10 px-2 py-0.5 rounded-full">Spot Calibration</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-1">
                    {POPULAR_LOCATIONS.map((loc) => {
                      const isSelected = deliveryLocation.toLowerCase().includes(loc.city.split(",")[0].toLowerCase());
                      return (
                        <button
                          key={loc.city}
                          onClick={() => {
                            setDeliveryLocation(loc.city);
                            setLocationOpen(false);
                          }}
                          className={`w-full text-left p-2.5 rounded-xl text-xs flex items-start justify-between transition-colors ${
                            isSelected ? "bg-[#F26522]/10 text-[#F26522]" : "hover:bg-black/[0.03] text-[#0a0a0a]/80"
                          }`}
                        >
                          <div>
                            <div className="font-semibold flex items-center gap-1.5">
                              {loc.city}
                              {isSelected && <Check size={13} className="text-[#F26522]" />}
                            </div>
                            <div className="text-[11px] opacity-60 mt-0.5">{loc.hubs} • PIN {loc.pincode}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Search */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xs">
              <div className="relative w-full">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/35" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search materials..."
                  className="w-full h-8 pl-8 pr-3 rounded-full bg-black/[0.04] text-xs placeholder:text-black/35 border border-transparent outline-none focus:bg-white focus:border-[#F26522]/30 focus:ring-2 focus:ring-[#F26522]/10 transition-all"
                />
              </div>
            </form>

            {/* Right: Copilot & Cart */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCopilotOpen(!copilotOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F26522]/10 hover:bg-[#F26522]/15 text-[#F26522] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Bot size={13} />
                <span className="hidden sm:inline">AI Copilot</span>
              </button>

              <Link
                href="/procurement-marketplace/cart"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#50372b] hover:bg-[#3d291f] text-white text-xs font-semibold shadow-sm transition-all"
              >
                <ShoppingCart size={13} />
                <span>{cartCount > 0 ? `${cartCount}` : "Cart"}</span>
                {cartTotal > 0 && (
                  <span className="hidden sm:inline text-[11px] text-[#F26522] font-mono pl-1 border-l border-white/20">
                    {formatINR(cartTotal)}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className={`flex ${!isLanding ? "pt-2" : ""}`}>
        {/* ── Sidebar (Only on sub-pages) ────────────────────────── */}
        {!isLanding && (
          <>
            {/* Desktop Sidebar */}
            <aside className={`hidden lg:flex flex-col fixed left-0 top-36 bottom-0 w-[240px] bg-[#faf5f0] border-r border-[#50372b]/10 overflow-y-auto transition-all duration-300 z-20 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
              <nav className="p-3 space-y-5 flex-1">
                {NAV_SECTIONS.map((section) => (
                  <div key={section.label}>
                    <h3 className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#0a0a0a]/30">
                      {section.label}
                    </h3>
                    <div className="space-y-0.5">
                      {section.items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${
                              isActive
                                ? "bg-[#F26522]/8 text-[#F26522]"
                                : "text-[#0a0a0a]/55 hover:bg-black/[0.04] hover:text-[#0a0a0a]/80"
                            }`}
                          >
                            <item.icon size={16} />
                            {item.label}
                            {isActive && (
                              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#F26522]" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>

              {/* Sidebar Footer */}
              <div className="p-3 border-t border-[#50372b]/10">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#F26522]/5 to-purple-500/5 border border-[#F26522]/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield size={14} className="text-[#F26522]" />
                    <span className="text-xs font-semibold text-[#0a0a0a]/80">Procurement Pro</span>
                  </div>
                  <p className="text-[10px] text-[#0a0a0a]/50 mb-2">
                    Unlock advanced BOQ integration, AI optimization & team workflows.
                  </p>
                  <button className="w-full py-1.5 text-[10px] font-semibold bg-[#F26522] text-white rounded-lg hover:bg-[#e05a1a] transition-colors cursor-pointer">
                    Upgrade Plan
                  </button>
                </div>
              </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                  />
                  <motion.aside
                    initial={{ x: -280 }}
                    animate={{ x: 0 }}
                    exit={{ x: -280 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="fixed left-0 top-24 bottom-0 w-[280px] bg-[#faf5f0] border-r border-[#50372b]/10 z-50 overflow-y-auto lg:hidden shadow-2xl"
                  >
                    <nav className="p-4 space-y-5">
                      {NAV_SECTIONS.map((section) => (
                        <div key={section.label}>
                          <h3 className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#0a0a0a]/30">
                            {section.label}
                          </h3>
                          <div className="space-y-0.5">
                            {section.items.map((item) => {
                              const isActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                                    isActive
                                      ? "bg-[#F26522]/8 text-[#F26522]"
                                      : "text-[#0a0a0a]/55 hover:bg-black/[0.04]"
                                  }`}
                                >
                                  <item.icon size={16} />
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </nav>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>
          </>
        )}

        {/* ── Main Content ──────────────────── */}
        <main className={`flex-1 min-h-[calc(100vh-4rem)] ${!isLanding && sidebarOpen ? "lg:ml-[240px]" : ""}`}>
          {children}
        </main>
      </div>

      {/* ── AI Copilot Floating Button (Mobile, sub-pages) ─ */}
      {!isLanding && (
        <button
          onClick={() => setCopilotOpen(!copilotOpen)}
          className="fixed bottom-6 right-6 z-40 sm:hidden w-14 h-14 rounded-full bg-gradient-to-br from-[#F26522] to-[#cc4d16] text-white shadow-lg shadow-[#F26522]/20 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <Bot size={22} />
        </button>
      )}

      {/* ── AI Copilot Panel ───────────────── */}
      <AnimatePresence>
        {copilotOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-50"
              onClick={() => setCopilotOpen(false)}
            />
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Copilot Header */}
              <div className="flex items-center justify-between p-4 border-b border-black/[0.06]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F26522] to-purple-500 flex items-center justify-center shadow-sm">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Procurement Copilot</h3>
                    <p className="text-[10px] text-[#0a0a0a]/40">Material prices and suppliers</p>
                  </div>
                </div>
                <button onClick={() => setCopilotOpen(false)} className="p-1.5 rounded-lg hover:bg-black/5">
                  <X size={16} />
                </button>
              </div>

              {/* Copilot Body */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {copilotMessages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`max-w-[88%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-[#0a0a0a] text-white rounded-tr-none"
                          : "bg-black/[0.03] text-[#0a0a0a]/80 rounded-tl-none border border-black/[0.06]"
                      }`}
                    >
                      {msg.text}
                      {msg.action && (
                        <div className="mt-2.5 pt-2 border-t border-black/5">
                          <Link
                            href={msg.action.href || "/procurement-marketplace/discover"}
                            onClick={() => setCopilotOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F26522] text-white font-semibold text-[11px] hover:bg-[#e05a1a] transition-colors"
                          >
                            <span>{msg.action.label}</span>
                            <ArrowUpRight size={12} />
                          </Link>
                        </div>
                      )}
                    </div>
                    <span className="text-[9px] text-black/30 mt-1 px-1">{msg.time}</span>
                  </div>
                ))}

                {isCopilotTyping && (
                  <div className="flex items-center gap-2 text-xs text-[#0a0a0a]/50 p-2">
                    <RefreshCw size={12} className="animate-spin text-[#F26522]" />
                    <span>Analyzing live wholesale rates & depot inventory...</span>
                  </div>
                )}
              </div>

              {/* Quick Actions Pills */}
              <div className="px-4 py-2 border-t border-black/[0.04] flex gap-1.5 overflow-x-auto no-scrollbar">
                {["500 Bags Cement Rate", "Compare TMT Steel", "Optimize BOQ Package", "Delivery Slot ETA"].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSendCopilot(prompt)}
                    className="shrink-0 text-[10px] px-2.5 py-1 rounded-full bg-black/[0.04] hover:bg-[#F26522]/10 hover:text-[#F26522] text-black/60 font-medium transition-colors border border-black/[0.04]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Copilot Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendCopilot();
                }}
                className="p-4 border-t border-black/[0.06]"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={copilotInput}
                    onChange={(e) => setCopilotInput(e.target.value)}
                    placeholder="Ask anything about procurement..."
                    className="flex-1 h-10 px-4 rounded-xl bg-black/[0.04] text-xs sm:text-sm placeholder:text-black/30 border border-transparent outline-none focus:bg-white focus:border-[#F26522]/30 focus:ring-2 focus:ring-[#F26522]/10"
                  />
                  <button
                    type="submit"
                    className="h-10 w-10 rounded-xl bg-[#F26522] text-white flex items-center justify-center hover:bg-[#e05a1a] transition-colors shrink-0 shadow-sm shadow-[#F26522]/30"
                  >
                    <Send size={15} />
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
