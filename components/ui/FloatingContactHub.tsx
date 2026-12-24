"use client";

import { useState } from "react";
import { MessageCircle, Phone, Mail, X, HelpCircle } from "lucide-react";
import { CONTACT, WHATSAPP } from "@/lib/constants";

export default function FloatingContactHub() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      aria-label="Floating contact assistance"
      className="floating-contact fixed bottom-6 left-6 z-40 flex flex-col items-start gap-2 select-none"
    >
      {/* Expanded Menu Actions */}
      <div
        className={`flex flex-col gap-2 transition-all duration-300 origin-bottom-left ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
        role="menu"
        aria-hidden={!isOpen}
      >
        {/* WhatsApp Option */}
        <a
          href={WHATSAPP.getUrl("Hi Builder's Central team! I'm interested in your 3D walkthroughs & AI tools.")}
          target="_blank"
          rel="noopener noreferrer"
          role="menuitem"
          className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Chat</span>
        </a>

        {/* Email Option */}
        <a
          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`${CONTACT.name} Inquiry`)}`}
          role="menuitem"
          className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-slate-900 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
        >
          <Mail className="w-4 h-4 text-[#F26522]" />
          <span>Email Support</span>
        </a>

        {/* Direct Phone Call */}
        <a
          href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
          role="menuitem"
          className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white text-slate-800 border border-slate-200 shadow-lg hover:shadow-xl hover:scale-105 transition-all text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
        >
          <Phone className="w-4 h-4 text-emerald-600" />
          <span>Call Desk</span>
        </a>
      </div>

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={isOpen ? "Close contact options" : "Open contact options (WhatsApp, Phone, Email)"}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2 ${
          isOpen
            ? "bg-slate-900 text-white rotate-90"
            : "bg-gradient-to-tr from-[#F26522] to-amber-500 text-white hover:scale-105 shadow-[0_8px_20px_rgba(242,101,34,0.35)]"
        }`}
      >
        {isOpen ? <X className="w-5 h-5" /> : <HelpCircle className="w-6 h-6" />}
      </button>
    </aside>
  );
}
