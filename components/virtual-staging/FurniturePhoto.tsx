import Image from "next/image";
import type { Piece } from "@/lib/data/virtualStagingData";

interface FurniturePhotoProps {
  item: Piece;
  sizes: string;
  /** Leave out where the name is written beside the photo. */
  alt?: string;
  priority?: boolean;
  className?: string;
}

/** A piece of furniture in a square frame. Photos taken in a room fill it; cut-outs sit inside it whole. */
export default function FurniturePhoto({ item, sizes, alt = "", priority, className = "" }: FurniturePhotoProps) {
  const inRoom = item.image.includes("/cook/");
  return (
    <span className={`relative block aspect-square overflow-hidden bg-white ${className}`}>
      <Image src={item.image} alt={alt} fill priority={priority} fetchPriority={priority ? "high" : undefined} sizes={sizes} className={inRoom ? "object-cover" : "object-contain p-[8%]"} />
    </span>
  );
}
