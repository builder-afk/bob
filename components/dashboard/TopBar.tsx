"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell, ChevronDown, Command, Plus, Sparkles, LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { useRouter } from "next/navigation";

export default function TopBar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user, isGuest, logout } = useAuth();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  const displayName = user?.full_name || (user?.email ? user.email.split("@")[0] : "User");
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 border-b border-slate-200/80 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      {/* Search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl flex-1 transition-all ${
            searchFocused
              ? "bg-white border border-slate-300 shadow-xs ring-2 ring-[#F26522]/10"
              : "bg-slate-100/80 border border-slate-200/70 hover:bg-slate-100"
          }`}
        >
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects, rooms, or assets..."
            className="bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none flex-1"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] text-slate-500 font-mono shadow-2xs">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {isGuest ? (
          <Link
            href="/auth/signup?reason=guest_upgrade"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-semibold shadow-xs transition-all animate-pulse"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Upgrade Account
          </Link>
        ) : (
          <Link
            href="/dashboard/projects/new"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold shadow-xs hover:shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        )}

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F26522]" />
        </button>

        {/* User Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 pl-2 sm:pl-3 pr-2 py-1.5 rounded-xl hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-2xs ${
                isGuest
                  ? "bg-amber-500"
                  : "bg-gradient-to-br from-electric to-purple"
              }`}
            >
              {initials || "U"}
            </div>
            <span className="hidden sm:block text-sm text-slate-800 font-semibold max-w-[120px] truncate text-left">
              {displayName}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 overflow-hidden font-body animate-fade-in">
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {displayName}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user?.email}
                </p>
                {isGuest && (
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800">
                    Guest Sandbox
                  </span>
                )}
              </div>

              {isGuest && (
                <div className="p-2 border-b border-slate-100">
                  <Link
                    href="/auth/signup?reason=guest_upgrade"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-electric text-white text-xs font-semibold hover:bg-electric-light transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Save Work & Sign Up
                  </Link>
                </div>
              )}

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                <span>{isGuest ? "Exit Guest Mode" : "Log Out"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
