"use client";

// Profile section: one house, from its drawing sheets to the finished building.

import { useState } from "react";
import Image from "next/image";
import type { HouseImage } from "@/store/useBuilderStore";

export default function HouseDrawings({ images }: { images: HouseImage[] }) {
  const [shown, setShown] = useState(images[0]);

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
      <a
        href={shown.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full size: ${shown.label}`}
        className="relative block aspect-[3/2] overflow-hidden rounded-2xl border border-gray-200 bg-white outline outline-2 outline-offset-2 outline-transparent transition-[outline-color] duration-300 hover:outline-[#F26522]"
      >
        <Image key={shown.src} src={shown.src} alt="" fill sizes="(min-width: 1024px) 900px, 94vw" className={shown.photo ? "object-cover" : "object-contain"} />
      </a>
      <div role="group" aria-label="Pictures of the house" className="self-center border-t border-gray-200">
        {images.map((image) => {
          const active = image === shown;
          return (
            <button
              key={image.src}
              type="button"
              aria-pressed={active}
              onClick={() => setShown(image)}
              className={`flex w-full items-center gap-3 border-b border-gray-200 py-3.5 text-left text-[15px] transition-colors ${
                active ? "font-semibold text-gray-900" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${active ? "bg-[#F26522]" : "bg-gray-300"}`} />
              {image.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
