"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { Menu, X } from "lucide-react";
import AuthGuard from "@/components/auth/AuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen flex bg-[#F6F7F9] text-slate-900 font-body">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block sticky top-0 h-screen shrink-0 z-30">
          <Sidebar />
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
              >
                <Sidebar />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="absolute top-4 right-[-44px] w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-slate-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
            <button
              onClick={() => setMobileMenuOpen(true)}
            className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-display text-base font-bold text-slate-900">
            HouseVerse<span className="text-electric"> AI</span>
          </span>
        </div>

        <TopBar />
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
    </AuthGuard>
  );
}
