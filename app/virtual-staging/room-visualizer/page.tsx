import type { Metadata } from "next";
import { Layers } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import RoomVisualizer from "@/components/virtual-staging/RoomVisualizer";

const description =
  "Try new floors and furniture in a living room, bedroom, kitchen, dining room, home office, patio, rooftop terrace or garden. The walls, ceiling, windows and light stay exactly as they are.";

export const metadata: Metadata = {
  title: "Room & Flooring Visualizer",
  description,
  alternates: { canonical: "/virtual-staging/room-visualizer" },
  openGraph: {
    title: "Room & Flooring Visualizer | Builder's Central",
    description,
    url: "/virtual-staging/room-visualizer",
    type: "website",
  },
};

export default function RoomVisualizerPage() {
  return (
    <div className="min-h-screen bg-[#faf5f0] font-body text-[#50372b]">
      <Navbar />
      <main id="main-content" className="pt-28 pb-20">
        <div className="section-container">
          <header className="mb-8 max-w-3xl space-y-4 sm:mb-10">
            <Breadcrumbs
              items={[
                { name: "Virtual Staging", url: "/virtual-staging" },
                { name: "Room Visualizer", url: "/virtual-staging/room-visualizer" },
              ]}
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F26522]/20 bg-[#F26522]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#F26522]">
              <Layers className="h-3.5 w-3.5" />
              Room &amp; flooring visualizer
            </p>
            <h1 className="font-heading text-4xl italic leading-[1.05] tracking-tight sm:text-6xl">
              Change the floor. <span className="text-[#F26522]">Keep the room.</span>
            </h1>
            <p className="text-[17px] leading-relaxed text-[#50372b]/75">{description}</p>
          </header>
          <RoomVisualizer />
        </div>
      </main>
    </div>
  );
}
