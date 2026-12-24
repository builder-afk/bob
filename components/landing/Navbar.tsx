"use client";

// Site navigation, fixed to the top of the page. It is 4rem (h-16) tall: bars that stick
// below it on other pages use `top-16`. Below 1024px the links move into a menu.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HomeLink from "@/components/ui/HomeLink";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, MessageCircle, Search, User, X } from "lucide-react";
import { BUSINESS, WHATSAPP } from "@/lib/constants";
import { useAuth } from "@/lib/auth/AuthContext";

const NAV_LINKS = [
  { label: "Virtual Staging", href: "/virtual-staging" },
  { label: "Material Marketplace", href: "/procurement-marketplace" },
  { label: "Builders & Pros", href: "/builders" },
  { label: "Contact", href: "/contact" },
];

const GUEST_UPGRADE = "/auth/signup?reason=guest_upgrade";

const darkButton = "rounded-xl bg-[#1E2320] font-semibold text-white transition-colors hover:bg-black";
const outlineButton = "rounded-xl border border-gray-300 font-semibold text-gray-900 transition-colors hover:border-gray-900";
const iconButton = "grid h-11 w-11 place-items-center rounded-xl text-gray-900 transition-colors hover:bg-[#1E2320]/5";
const accountRow = "flex w-full items-center gap-3 px-5 py-3 text-left text-[14px] font-medium text-gray-900 transition-colors hover:bg-[#1E2320]/5";

const openSearch = () => window.dispatchEvent(new CustomEvent("open-search-modal"));

export default function Navbar() {
  const { user, isGuest, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Escape closes whichever menu is open and returns focus to its button.
  useEffect(() => {
    if (!menuOpen && !accountOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      (menuOpen ? menuButtonRef : accountButtonRef).current?.focus();
      setMenuOpen(false);
      setAccountOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!accountRef.current?.contains(event.target as Node)) setAccountOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, accountOpen]);

  // The page behind the menu does not scroll, and widening the window closes the menu.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = async () => {
    closeMenus();
    await logout();
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {menuOpen && <div aria-hidden onClick={closeMenus} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-slate-50/95 font-body backdrop-blur-xl transition-colors duration-300 ${
          scrolled || menuOpen ? "border-gray-200" : "border-transparent"
        }`}
      >
        <div className="section-container flex h-16 items-center justify-between gap-6">
          <HomeLink onClick={closeMenus} className="shrink-0 font-heading text-[27px] italic leading-none text-gray-900">
            {BUSINESS.name}
          </HomeLink>

          <nav aria-label="Main" className="hidden h-full items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((link) => {
              const current = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex h-full items-center whitespace-nowrap border-b-2 pt-0.5 text-[14px] font-medium transition-colors ${
                    current ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                openSearch();
              }}
              aria-label="Search the site"
              title="Search (⌘K)"
              className={iconButton}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            {user ? (
              <>
                {isGuest && (
                  <Link href={GUEST_UPGRADE} className={`hidden px-4 py-2.5 text-[14px] sm:block ${darkButton}`}>
                    Save Your Work
                  </Link>
                )}
                <div ref={accountRef} className="relative">
                  <button
                    ref={accountButtonRef}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setAccountOpen(!accountOpen);
                    }}
                    aria-expanded={accountOpen}
                    aria-controls="account-menu"
                    aria-label="Your account"
                    className={iconButton}
                  >
                    <User className="h-[18px] w-[18px]" />
                  </button>
                  {accountOpen && (
                    <div
                      id="account-menu"
                      className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-slate-50 py-2 shadow-xl"
                    >
                      <div className="border-b border-gray-200 px-5 pb-4 pt-2">
                        <p className="truncate text-[14px] font-semibold text-gray-900">{user.full_name || user.email}</p>
                        <p className="mt-0.5 text-[13px] text-gray-600">
                          {isGuest ? "Guest session" : <span className="capitalize">{user.role || "user"} account</span>}
                        </p>
                      </div>
                      <Link href="/dashboard" onClick={closeMenus} className={`mt-2 ${accountRow}`}>
                        <LayoutDashboard className="h-4 w-4 text-gray-600" /> Dashboard
                      </Link>
                      {isGuest && (
                        <Link href={GUEST_UPGRADE} onClick={closeMenus} className={`sm:hidden ${accountRow}`}>
                          <User className="h-4 w-4 text-gray-600" /> Save your work
                        </Link>
                      )}
                      <button type="button" onClick={handleLogout} className={accountRow}>
                        <LogOut className="h-4 w-4 text-gray-600" /> {isGuest ? "Leave guest session" : "Log out"}
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="hidden px-3 py-2.5 text-[14px] font-medium text-gray-600 transition-colors hover:text-gray-900 sm:block"
                >
                  Log In
                </Link>
                <Link href="/auth/signup" className={`hidden whitespace-nowrap px-4 py-2.5 text-[14px] sm:block ${darkButton}`}>
                  Get Started
                </Link>
              </>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setAccountOpen(false);
                setMenuOpen(!menuOpen);
              }}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`-mr-2.5 lg:hidden ${iconButton}`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ── Menu for phones and tablets ── */}
        {menuOpen && (
          <div id="site-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 pb-6 lg:hidden">
            <div className="section-container">
              <nav aria-label="Main">
                <ul className="divide-y divide-gray-200">
                  {NAV_LINKS.map((link) => {
                    const current = isCurrent(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeMenus}
                          aria-current={current ? "page" : undefined}
                          className={`block py-4 font-heading text-[27px] italic leading-tight ${current ? "text-[#C2410C]" : "text-gray-900"}`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="grid gap-3 border-t border-gray-200 pt-6 text-center text-[15px] sm:grid-cols-2">
                {!user && (
                  <>
                    <Link href="/auth/signup" onClick={closeMenus} className={`px-6 py-3.5 sm:hidden ${darkButton}`}>
                      Get Started
                    </Link>
                    <Link href="/auth/login" onClick={closeMenus} className={`px-6 py-3.5 sm:hidden ${outlineButton}`}>
                      Log In
                    </Link>
                  </>
                )}
                <a
                  href={WHATSAPP.getUrl(WHATSAPP.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2.5 px-6 py-3.5 sm:justify-self-start ${outlineButton}`}
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
