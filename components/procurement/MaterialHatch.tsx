// Section hatches, as drawn on construction drawings to say what a wall or slab
// is made of. Each one fills its box and takes the current text colour.

import type { ReactNode } from "react";
import type { ProductCategory } from "@/lib/procurement/types";

const dots = (points: number[][], r: number) => points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" stroke="none" />);

const HATCHES: Partial<Record<ProductCategory, { size: [number, number]; art: ReactNode }>> = {
  // Concrete: stones in a fine mix
  cement: {
    size: [44, 40],
    art: (
      <>
        <path d="M6 12l5-7 5 6zM28 27l7-4 1 8zM10 32l6-3 2 6zM31 9l5-3 2 6z" />
        {dots([[22, 6], [3, 23], [21, 20], [40, 18], [24, 34], [14, 22], [41, 36], [26, 13], [4, 37]], 0.9)}
      </>
    ),
  },
  // Steel: paired diagonals
  steel: { size: [16, 16], art: <path d="M-4 4l8-8M-4 20L20-4M12 20l8-8M-4 15.5L15.5-4M7.5 20L20 7.5" /> },
  // Brickwork in elevation
  bricks: { size: [36, 24], art: <path d="M0 .5h36M0 12.5h36M9 .5v12M27 12.5v12" /> },
  // Sand: stipple
  sand: {
    size: [30, 30],
    art: dots([[3, 4], [12, 2], [21, 6], [27, 13], [8, 11], [17, 14], [2, 19], [11, 21], [22, 22], [28, 27], [5, 28], [16, 28]], 1),
  },
  // Pipes, end on
  plumbing: {
    size: [32, 32],
    art: (
      <>
        <circle cx="16" cy="16" r="12.5" />
        <circle cx="16" cy="16" r="9" />
      </>
    ),
  },
  // Cables in conduit, end on
  electrical: {
    size: [30, 30],
    art: (
      <>
        <circle cx="15" cy="15" r="12" />
        <circle cx="15" cy="10" r="3.5" />
        <circle cx="10.5" cy="18" r="3.5" />
        <circle cx="19.5" cy="18" r="3.5" />
        {dots([[15, 10], [10.5, 18], [19.5, 18]], 1.1)}
      </>
    ),
  },
  // Tiles laid on the diagonal, with cut corners
  flooring: { size: [32, 32], art: <path d="M16 5l11 11-11 11L5 16zM16 0v5M16 27v5M0 16h5M27 16h5" /> },
  // Coats of paint over plaster
  finishing: { size: [40, 22], art: <path d="M0 4q10-5 20 0t20 0M0 9q10-5 20 0t20 0M0 17q10-5 20 0t20 0" /> },
};

export default function MaterialHatch({ category, className = "" }: { category: ProductCategory; className?: string }) {
  const hatch = HATCHES[category];
  if (!hatch) return null;
  const id = `hatch-${category}`;

  return (
    <svg aria-hidden className={className} width="100%" height="100%">
      <pattern id={id} width={hatch.size[0]} height={hatch.size[1]} patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1.1">
          {hatch.art}
        </g>
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
