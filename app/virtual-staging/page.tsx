import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import CartBar from "@/components/virtual-staging/CartBar";
import FurnitureCatalog from "@/components/virtual-staging/FurnitureCatalog";
import RoomStager from "@/components/virtual-staging/RoomStager";
import { PIECE_COUNTS, STAGED_ROOMS, piecesOfKind } from "@/lib/data/stagingLists";

export default function VirtualStagingPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-28 pt-28 font-body sm:pt-32">
      <Navbar />
      <main>
        <div className="section-container">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="max-w-3xl text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                See the room furnished first.
              </h1>
              <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
                Pick a room, change its style and drag the divider to compare it with the empty space.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact?subject=virtual-staging"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
              >
                Get Your Rooms Staged <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/virtual-staging/room-visualizer"
                className="text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 hover:text-[#C2410C]"
              >
                Try new floors
              </Link>
            </div>
          </div>
          <RoomStager rooms={STAGED_ROOMS} />
        </div>
        {/* The shop uses the full width of the screen. */}
        <div className="px-6 md:px-8">
          <FurnitureCatalog pieces={piecesOfKind()} counts={PIECE_COUNTS} />
        </div>
      </main>
      <CartBar />
    </div>
  );
}
