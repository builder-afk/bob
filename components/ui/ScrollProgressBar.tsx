"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgressBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Written straight to the page: as React state, every scrolled frame would be a render.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const room = scrollHeight - clientHeight;
      const progress = room > 0 ? Math.min(1, Math.max(0, scrollTop / room)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      trackRef.current?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      className="scroll-progress fixed top-0 left-0 right-0 h-[3px] z-[9999] pointer-events-none bg-transparent"
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#F26522] via-[#ff7838] to-amber-400 transition-transform duration-150 ease-out shadow-[0_0_8px_rgba(242,101,34,0.6)]"
      />
    </div>
  );
}
