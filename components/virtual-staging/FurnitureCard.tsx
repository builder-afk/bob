import { memo } from "react";
import Link from "next/link";
import AddButton from "@/components/virtual-staging/AddButton";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import type { Piece } from "@/lib/data/virtualStagingData";

/** One piece in a grid of furniture. Only redrawn when the piece changes, so adding more leaves the rest alone. */
export default memo(function FurnitureCard({ item }: { item: Piece }) {
  return (
    <li className="group relative flex flex-col">
      <FurniturePhoto
        item={item}
        sizes="(min-width: 1024px) 24vw, (min-width: 640px) 30vw, 46vw"
        className="rounded-2xl outline outline-2 outline-offset-2 outline-transparent transition-[outline-color] duration-300 group-hover:outline-[#F26522]"
      />
      <h3 className="mt-4 line-clamp-2 text-[14px] font-semibold leading-snug text-gray-900 sm:text-[15px]">
        {/* The link covers the whole card; the button sits above it. */}
        <Link href={`/virtual-staging/furniture/${item.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {item.name}
        </Link>
      </h3>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
        <span className="text-[14px] tabular-nums text-gray-600 sm:text-[15px]">₹{item.price.toLocaleString("en-IN")}</span>
        <AddButton item={item} />
      </div>
    </li>
  );
});
