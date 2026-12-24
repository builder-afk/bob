"use client";

// Rooms before and after staging. Visitors switch the style, and can add furniture that suits the room.

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AddButton from "@/components/virtual-staging/AddButton";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import RoomViewport from "@/components/virtual-staging/room-visualizer/RoomViewport";
import Tabs from "@/components/virtual-staging/Tabs";
import { ROOM_PAGES } from "@/lib/data/stagingCategories";
import type { Piece, StagingRoomScene, StagingStyle } from "@/lib/data/virtualStagingData";

const STYLE_NAMES: Record<StagingStyle, string> = {
  modern: "Modern",
  luxury: "Luxury",
  scandinavian: "Scandinavian",
  japandi: "Japandi",
  midcentury: "Mid-century",
  coastal: "Coastal",
  farmhouse: "Farmhouse",
  industrial: "Industrial",
};

const webp = (src: string) => src.replace(/\.jpg$/, ".webp");

export type StagedRoom = Pick<StagingRoomScene, "id" | "category" | "beforeImage"> & {
  styleVariations: Pick<StagingRoomScene["styleVariations"][number], "style" | "image">[];
  pieces: Piece[];
};

/** With `only`, stays on that room, and the tabs lead to the other rooms' pages. */
export default function RoomStager({ rooms, only }: { rooms: StagedRoom[]; only?: string }) {
  const [picked, setPicked] = useState<string>(ROOM_PAGES[0].slug);
  const [style, setStyle] = useState<StagingStyle>("modern");
  const slug = only ?? picked;
  const room = rooms.find((option) => option.category === slug) ?? rooms[0];
  const look = room.styleVariations.find((option) => option.style === style) ?? room.styleVariations[0];
  const roomName = ROOM_PAGES.find((page) => page.slug === slug)?.label;

  return (
    <section aria-label="Staged rooms" className="mt-8">
      <div className="border-b border-gray-200">
        <Tabs label="Room" tabs={ROOM_PAGES} active={slug} onSelect={only ? undefined : setPicked} />
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <div className="min-w-0">
          <RoomViewport
            key={room.id}
            photo={webp(room.beforeImage)}
            variation={webp(look.image)}
            width={3}
            height={2}
            description={`${roomName} staged in ${STYLE_NAMES[look.style].toLowerCase()} style`}
            mode="compare"
            busy={null}
          />
          <div role="group" aria-label="Furniture style" className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
            {room.styleVariations.slice(0, 5).map((option) => {
              const active = option === look;
              return (
                <button key={option.style} type="button" aria-pressed={active} onClick={() => setStyle(option.style)} className="group min-w-0 outline-none">
                  <span
                    className={`relative block aspect-[3/2] overflow-hidden rounded-lg outline outline-2 outline-offset-2 transition duration-300 group-focus-visible:outline-gray-900 sm:rounded-xl ${
                      active ? "outline-[#F26522]" : "opacity-70 outline-transparent group-hover:opacity-100"
                    }`}
                  >
                    <Image src={webp(option.image)} alt="" fill sizes="(min-width: 640px) 170px, 70px" className="object-cover" />
                  </span>
                  <span className={`mt-2.5 block truncate text-[11px] font-semibold tracking-tighter sm:text-[14px] sm:tracking-normal ${active ? "text-gray-900" : "text-gray-600"}`}>
                    {STYLE_NAMES[option.style]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="font-heading text-[27px] italic leading-tight text-gray-900">Pieces that suit it</h2>
          <p className="mt-1.5 text-[14px] text-gray-600">From our catalogue, not the exact ones pictured.</p>
          <ul className="mt-5 border-t border-gray-200">
            {room.pieces.map((item) => (
              <li key={item.id} className="relative flex items-center gap-4 border-b border-gray-200 py-3">
                <FurniturePhoto item={item} sizes="64px" className="w-16 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/virtual-staging/furniture/${item.id}`}
                    className="line-clamp-2 text-[14px] font-semibold leading-snug text-gray-900 after:absolute after:inset-0 hover:text-[#C2410C]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-[14px] tabular-nums text-gray-600">₹{item.price.toLocaleString("en-IN")}</p>
                </div>
                <AddButton item={item} iconOnly />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
