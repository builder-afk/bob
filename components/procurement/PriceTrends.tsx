"use client";

// Material Marketplace section: how each material's price has moved. Point at a
// line to read the price on that date.

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRICE_INTELLIGENCE, formatRupees as rupees } from "@/lib/procurement/data";
import type { MaterialPriceIntel } from "@/lib/procurement/types";

const WIDTH = 240;
const HEIGHT = 56;
const PAD = 7;

function Trend({ intel }: { intel: MaterialPriceIntel }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const { history } = intel;
  const last = history.length - 1;
  const shown = history[hovered ?? last];
  const change = ((shown.price - history[0].price) / history[0].price) * 100;

  const prices = history.map((h) => h.price);
  const low = Math.min(...prices);
  const range = Math.max(...prices) - low || 1;
  const x = (i: number) => PAD + (i / last) * (WIDTH - PAD * 2);
  const y = (price: number) => HEIGHT - PAD - ((price - low) / range) * (HEIGHT - PAD * 2);
  const at = hovered ?? last;

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b border-gray-200 py-5 sm:grid-cols-[minmax(0,1fr)_240px_9rem]">
      <h3 className="text-[16px] font-semibold text-gray-900">{intel.material}</h3>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`${intel.material}: ${history.map((h) => `${h.date} ${rupees(h.price)}`).join(", ")}`}
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const along = (((event.clientX - box.left) / box.width) * WIDTH - PAD) / (WIDTH - PAD * 2);
          setHovered(Math.round(Math.min(1, Math.max(0, along)) * last));
        }}
        onPointerLeave={() => setHovered(null)}
        className="order-last col-span-2 w-full touch-pan-y overflow-visible sm:order-none sm:col-span-1"
      >
        {hovered !== null && <line x1={x(at)} x2={x(at)} y1={0} y2={HEIGHT} className="stroke-gray-300" />}
        <polyline
          points={history.map((h, i) => `${x(i)},${y(h.price)}`).join(" ")}
          fill="none"
          stroke="#F26522"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={x(at)} cy={y(shown.price)} r="4.5" fill="#F26522" className="stroke-slate-50" strokeWidth="2" />
      </svg>

      <p className="text-right tabular-nums">
        <span className="block text-[17px] font-semibold text-gray-900">
          {rupees(shown.price)}
          <span className="text-[13px] font-normal text-gray-600"> / {intel.unit}</span>
        </span>
        <span className="mt-0.5 block text-[13px] text-gray-600">
          {hovered === null || hovered === last
            ? `${change < 0 ? "Down" : "Up"} ${Math.abs(change).toFixed(1)}%`
            : `on ${shown.date}`}
        </span>
      </p>
    </li>
  );
}

export default function PriceTrends() {
  const { history } = PRICE_INTELLIGENCE[0];

  return (
    <section aria-labelledby="prices-heading" className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <h2 id="prices-heading" className="text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Know when to buy.
        </h2>
        <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
          Price movement from {history[0].date} to {history[history.length - 1].date}.
        </p>
        <Link
          href="/procurement-marketplace/price-intelligence"
          className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] underline-offset-4 hover:text-[#C2410C]"
        >
          See all prices <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="border-t border-gray-200">
        {PRICE_INTELLIGENCE.map((intel) => (
          <Trend key={intel.material} intel={intel} />
        ))}
      </ul>
    </section>
  );
}
