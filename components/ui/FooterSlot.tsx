"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Leaves the footer off the full-screen 3D pages, which cover it. */
export default function FooterSlot({ children }: { children: ReactNode }) {
  return /^\/(tour|viewer)\//.test(usePathname()) ? null : children;
}
