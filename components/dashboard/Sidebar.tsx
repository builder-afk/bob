"use client";

import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  FolderOpen,
  Sparkles,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  ChevronLeft,
  LogOut,
  HelpCircle,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

const navItems = [
  { icon: FolderOpen, label: "Projects", href: "/dashboard" },
  { icon: Sparkles, label: "AI Designer", href: "/dashboard/ai-designer" },
  { icon: Users, label: "Team", href: "/dashboard/team" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: CreditCard, label: "Billing", href: "/dashboard/billing" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);

  return (
    <aside
      className={`h-full z-40 flex flex-col bg-white border-r border-slate-200/90 shadow-[2px_0_12px_rgba(0,0,0,0.02)] transition-all duration-300 relative shrink-0 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-200/80">
        <HomeLink className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric to-purple flex items-center justify-center shrink-0 shadow-sm">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-display text-lg font-bold text-slate-900 truncate">
              HouseVerse<span className="text-electric"> AI</span>
            </span>
          )}
        </HomeLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard" || pathname === "/dashboard/projects/new"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-[#F26522]/10 text-[#F26522] font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
              }`}
            >
              <item.icon
                className={`w-5 h-5 shrink-0 transition-colors ${
                  isActive
                    ? "text-[#F26522]"
                    : "text-slate-400 group-hover:text-slate-700"
                }`}
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#F26522]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 border-t border-slate-200/80 space-y-1">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all w-full">
          <HelpCircle className="w-5 h-5 shrink-0 text-slate-400" />
          {!collapsed && <span className="font-medium">Help & Support</span>}
        </button>

        {/* User */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric to-purple flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-xs">
            {user?.avatar || "U"}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-900 font-semibold truncate">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {user?.role || "Member"}
              </p>
            </div>
          )}
          {!collapsed && (
            <HomeLink className="text-slate-400 hover:text-slate-700 transition-colors" title="Log out">
              <LogOut className="w-4 h-4" />
            </HomeLink>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-sm"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <ChevronLeft
          className={`w-3.5 h-3.5 transition-transform ${
            collapsed ? "rotate-180" : ""
          }`}
        />
      </button>
    </aside>
  );
}
