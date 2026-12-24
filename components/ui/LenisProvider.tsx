"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onIdle } from "@/lib/hooks/onIdle";

/** Smooth wheel scrolling. It loads after the page, and only where there is a wheel to smooth. */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAppRoute = pathname?.startsWith("/dashboard") || pathname?.startsWith("/viewer");

  useEffect(() => {
    if (isAppRoute) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let stopped = false;
    let stop = () => {};
    const cancelIdle = onIdle(async () => {
      const { default: Lenis } = await import("lenis");
      if (stopped) return;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      let frame = requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      });
      stop = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
      };
    });

    return () => {
      stopped = true;
      cancelIdle();
      stop();
    };
  }, [isAppRoute]);

  return <>{children}</>;
}
