"use client";

import { useShallow } from "zustand/react/shallow";
import { useState } from "react";
import Link from "next/link";
import {
  Bot, Send, Sparkles, ShoppingCart, 
  RefreshCw} from "lucide-react";
import { useProcurementStore } from "@/store/useProcurementStore";
import { formatINR } from "@/lib/procurement/data";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  time: string;
  cards?: {
    type: "boq" | "supplier_quote" | "comparison";
    title: string;
    items?: { name: string; qty: string; rate: string; total: string }[];
    totalAmount?: number;
    supplier?: string;
    eta?: string;
  }[];
}

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "ai",
    text: "Hello! I am your Procurement Copilot. Tell me what you're constructing, ask for material calculations, or request optimal supplier matching across Bangalore.",
    time: "Just now",
  },
  {
    id: "msg-2",
    sender: "user",
    text: "Calculate materials for a 1,200 sq ft RCC roof slab (5-inch thickness) and find the best local suppliers.",
    time: "Just now",
  },
  {
    id: "msg-3",
    sender: "ai",
    text: "Here is your precise civil engineering BOQ estimation for a 1,200 sq ft (5\" thick, M20 grade 1:1.5:3 mix) RCC roof slab, mapped with lowest-cost verified suppliers near Whitefield:",
    time: "Just now",
    cards: [
      {
        type: "boq",
        title: "AI Quantity Survey: 1,200 sq ft RCC Slab",
        items: [
          { name: "UltraTech OPC 53 Grade Cement", qty: "98 Bags", rate: "₹380/bag", total: "₹37,240" },
          { name: "Tata Tiscon Fe550D TMT Rebar (8mm/10mm)", qty: "1.45 Tons", rate: "₹66,500/ton", total: "₹96,425" },
          { name: "M-Sand (Zone II Washed)", qty: "240 CFT", rate: "₹42/cft", total: "₹10,080" },
          { name: "Coarse Blue Metal Aggregate (20mm)", qty: "480 CFT", rate: "₹38/cft", total: "₹18,240" },
          { name: "GI Binding Wire (18 Gauge)", qty: "18 KG", rate: "₹85/kg", total: "₹1,530" },
        ],
        totalAmount: 163515,
        supplier: "Sri Balaji Building Materials (Distributor) + Tata Direct Yard",
        eta: "Tomorrow by 9:00 AM (Staggered Dispatch)",
      },
    ],
  },
];

export default function CopilotPage() {
  const { activeProject, deliveryLocation, addToCart } = useProcurementStore(
    useShallow((s) => ({ activeProject: s.activeProject, deliveryLocation: s.deliveryLocation, addToCart: s.addToCart })),
  );
  const [messages, setMessages] = useState<ChatMessage[]>(DEFAULT_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text,
      time: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      let aiResponse: ChatMessage;

      if (text.toLowerCase().includes("steel") || text.toLowerCase().includes("tata") || text.toLowerCase().includes("jsw")) {
        aiResponse = {
          id: `msg-${Date.now() + 1}`,
          sender: "ai",
          text: "Here is the comparison between Tata Tiscon 550D and JSW Neosteel for your villa project in Whitefield:",
          time: "Just now",
          cards: [
            {
              type: "comparison",
              title: "TMT Rebar Mill Comparison (Fe550D)",
              items: [
                { name: "Tata Tiscon 550D (Primary Mill)", qty: "Per Ton", rate: "₹66,500", total: "Highest ductility & corrosion resistance" },
                { name: "JSW Neosteel Fe550D", qty: "Per Ton", rate: "₹64,200", total: "₹2,300/ton savings, approved for G+3 frames" },
              ],
              supplier: "Mahalaxmi Steel Traders (Verified Wholesaler)",
              eta: "Delivery in 24 Hours",
            },
          ],
        };
      } else {
        aiResponse = {
          id: `msg-${Date.now() + 1}`,
          sender: "ai",
          text: `Based on your site in ${deliveryLocation}, I have verified active inventory across 4 local depots and 2 direct manufacturers. We can fulfill your requirements with guaranteed computer weighbridge slips.`,
          time: "Just now",
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setLoading(false);
    }, 900);
  };

  const handleAddCardToCart = () => {
    addToCart({
      productId: "prod-cement-01",
      productName: "UltraTech OPC 53 Grade Cement",
      supplierId: "sup-001",
      supplierName: "Sri Balaji Building Materials",
      supplierType: "distributor",
      quantity: 98,
      unitPrice: 380,
      unit: "bag",
      deliveryEta: "Tomorrow 9 AM",
    });
    addToCart({
      productId: "prod-steel-01",
      productName: "Tata Tiscon Fe550D TMT Rebar (8mm/10mm)",
      supplierId: "sup-002",
      supplierName: "Mahalaxmi Steel Traders",
      supplierType: "wholesaler",
      quantity: 2,
      unitPrice: 66500,
      unit: "ton",
      deliveryEta: "Tomorrow 11 AM",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24 flex flex-col">
      {/* Top Banner */}
      <div className="bg-white border-b border-black/[0.06] sticky top-16 z-20">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#F26522] to-amber-600 text-white flex items-center justify-center shadow-md">
              <Bot size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-[#0a0a0a]">Procurement Copilot</h1>
                <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
              <p className="text-[11px] text-[#0a0a0a]/50">
                Site: {deliveryLocation} · Project: {activeProject?.name || "3BHK Villa"}
              </p>
            </div>
          </div>

          <Link
            href="/procurement-marketplace/cart"
            className="px-3.5 py-1.5 rounded-xl bg-black/[0.04] text-xs font-semibold text-[#0a0a0a] hover:bg-black/[0.08] flex items-center gap-1.5"
          >
            <ShoppingCart size={13} />
            View Cart
          </Link>
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
              msg.sender === "user"
                ? "bg-[#0a0a0a] text-white"
                : "bg-[#F26522] text-white shadow-sm"
            }`}>
              {msg.sender === "user" ? "You" : <Bot size={16} />}
            </div>

            <div className={`max-w-xl space-y-3 ${msg.sender === "user" ? "text-right" : ""}`}>
              <div className={`p-4 rounded-3xl text-xs leading-relaxed inline-block ${
                msg.sender === "user"
                  ? "bg-[#0a0a0a] text-white rounded-tr-none text-left"
                  : "bg-white border border-black/[0.06] text-[#0a0a0a] shadow-sm rounded-tl-none"
              }`}>
                {msg.text}
              </div>

              {/* Rich Interactive Card Attachments */}
              {msg.cards?.map((card, cIdx) => (
                <div
                  key={cIdx}
                  className="p-5 rounded-3xl bg-white border border-black/[0.08] shadow-md text-left text-xs space-y-3"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-[#F26522]" />
                      <h4 className="font-bold text-[#0a0a0a]">{card.title}</h4>
                    </div>
                    {card.totalAmount && (
                      <span className="font-black text-[#F26522] text-sm">
                        {formatINR(card.totalAmount)}
                      </span>
                    )}
                  </div>

                  {card.items && (
                    <div className="space-y-2">
                      {card.items.map((it, iIdx) => (
                        <div key={iIdx} className="flex justify-between text-[#0a0a0a]/80 text-[11px]">
                          <span className="font-medium text-[#0a0a0a]">{it.name}</span>
                          <span className="text-black/50">{it.qty} · {it.rate}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {card.supplier && (
                    <div className="pt-2 text-[10px] text-[#0a0a0a]/50">
                      Optimal Source: <strong className="text-[#0a0a0a]">{card.supplier}</strong> ({card.eta})
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <Link
                      href="/procurement-marketplace/cart"
                      onClick={handleAddCardToCart}
                      className="px-4 py-2 rounded-xl bg-[#F26522] text-white text-xs font-bold hover:bg-[#e05a1a] shadow-sm flex items-center gap-1.5"
                    >
                      <ShoppingCart size={13} />
                      1-Click Procure to Cart
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#0a0a0a]/50 italic pl-11">
            <RefreshCw size={12} className="animate-spin text-[#F26522]" />
            Procurement Copilot analyzing local supplier inventories & landed pricing...
          </div>
        )}
      </div>

      {/* Suggestion Starter Chips */}
      <div className="max-w-4xl w-full mx-auto px-4 pb-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[11px]">
          {[
            "Compare Tata Tiscon vs JSW Neosteel",
            "Calculate materials for 1,500 sq ft RCC slab",
            "Find cheapest UltraTech 53 cement near Whitefield",
            "What is today's M-Sand price in Bangalore?",
          ].map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#0a0a0a]/70 hover:bg-[#F26522]/5 hover:text-[#F26522] whitespace-nowrap transition-colors shadow-sm"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <div className="max-w-4xl w-full mx-auto px-4">
        <div className="p-2 bg-white rounded-3xl border border-black/10 shadow-lg flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask the Procurement Copilot (e.g. 500 bags cement needed for tomorrow morning)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 px-4 py-2.5 text-xs text-[#0a0a0a] outline-none bg-transparent"
          />
          <button
            onClick={() => handleSend()}
            className="w-10 h-10 rounded-2xl bg-[#F26522] hover:bg-[#e05a1a] text-white flex items-center justify-center shrink-0 shadow-md transition-all active:scale-95"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
