"use client";

import { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { useInView } from "@/lib/hooks/useInView";

/**
 * A picture that fills its frame and downloads shortly before it scrolls into view.
 * Browsers start "lazy" images several screens early, which slows the first screen on a phone.
 */
export default function NearImage({ alt, ...props }: Omit<ImageProps, "fill" | "loading" | "priority">) {
  const frame = useRef<HTMLSpanElement>(null);
  const near = useInView(frame, { once: true, margin: "400px 100px" });
  return (
    <span ref={frame} className="absolute inset-0">
      {near && <Image {...props} alt={alt} fill loading="eager" fetchPriority="low" />}
    </span>
  );
}
