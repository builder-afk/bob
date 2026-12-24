import Image from "next/image";
import type { RoomId, VisualizerRoom } from "@/lib/data/roomVisualizerData";

interface RoomPickerProps {
  title: string;
  rooms: VisualizerRoom[];
  selectedId: RoomId;
  disabled: boolean;
  onSelect: (id: RoomId) => void;
}

/** One row of rooms. On a phone it scrolls sideways. */
export default function RoomPicker({ title, rooms, selectedId, disabled, onSelect }: RoomPickerProps) {
  return (
    <fieldset disabled={disabled} className="mb-6 min-w-0 transition-opacity disabled:opacity-50 sm:mb-8">
      <legend className="mb-3 font-heading text-2xl italic text-[#50372b]">{title}</legend>
      <div className="relative -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {rooms.map((room) => {
          const selected = room.id === selectedId;
          return (
            <button
              key={room.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(room.id)}
              className={`flex w-32 shrink-0 cursor-pointer flex-col rounded-2xl border-2 p-1.5 text-left transition-colors disabled:cursor-not-allowed sm:w-36 lg:w-auto ${
                selected ? "border-[#F26522] bg-[#F26522]/8" : "border-[#50372b]/10 bg-white hover:border-[#50372b]/30"
              }`}
            >
              <Image
                src={room.photo}
                fetchPriority="low"
                alt=""
                width={room.width}
                height={room.height}
                sizes="180px"
                className="aspect-3/2 w-full rounded-xl object-cover"
              />
              <span className="block px-1 pb-0.5 pt-1.5 text-[15px] font-semibold leading-tight text-[#50372b]">{room.name}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
