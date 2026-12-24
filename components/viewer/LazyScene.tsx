"use client";

import { useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { onIdle } from "@/lib/hooks/onIdle";

const Scene = dynamic(() => import("@/components/viewer/Scene"), { ssr: false });

/** The 3D scene. It is large, so the page around it is shown first and then this loads. */
export default function LazyScene({ children }: { children: ReactNode }) {
  const [start, setStart] = useState(false);
  useEffect(() => onIdle(() => setStart(true)), []);
  return (
    <>
      {/* The loading picture stays behind, and is covered once the scene has drawn itself. */}
      {children}
      {start && <Scene />}
    </>
  );
}
