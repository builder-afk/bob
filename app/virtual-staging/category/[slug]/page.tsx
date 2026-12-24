import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import CartBar from "@/components/virtual-staging/CartBar";
import FurnitureCatalog from "@/components/virtual-staging/FurnitureCatalog";
import RoomStager from "@/components/virtual-staging/RoomStager";
import { FURNITURE_PAGES, ROOM_PAGES } from "@/lib/data/stagingCategories";
import { PIECE_COUNTS, STAGED_ROOMS, piecesOfKind } from "@/lib/data/stagingLists";

type Props = { params: Promise<{ slug: string }> };

const PAGES = [...ROOM_PAGES, ...FURNITURE_PAGES];

/** Any other address is "page not found". */
export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES.find((option) => option.slug === slug);
  if (!page) return {};
  const title = `${page.title.slice(0, -1)} | Builder's Central`;
  const url = `/virtual-staging/category/${slug}`;
  return { title, description: page.intro, alternates: { canonical: url }, openGraph: { title, description: page.intro, url, type: "website" } };
}

export default async function StagingCategoryPage({ params }: Props) {
  const { slug } = await params;
  const page = PAGES.find((option) => option.slug === slug);
  if (!page) notFound();
  const isRoom = ROOM_PAGES.some((room) => room.slug === slug);

  return (
    <div className="min-h-screen bg-slate-50 pb-28 pt-24 font-body sm:pt-28">
      <Navbar />
      {/* Furniture uses the full width of the screen. */}
      <main className={isRoom ? "section-container" : "px-6 md:px-8"}>
        <Link href="/virtual-staging" className="inline-flex items-center gap-2 py-2 text-[14px] font-semibold text-gray-600 hover:text-gray-900">
          <ArrowLeft className="h-4 w-4" /> Virtual staging
        </Link>
        <h1 className="mt-4 text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">{page.title}</h1>
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">{page.intro}</p>

        {isRoom ? (
          <>
            <RoomStager key={slug} rooms={STAGED_ROOMS.filter((room) => room.category === slug)} only={slug} />
            <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact?subject=virtual-staging"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#1E2320] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-black"
              >
                Get Your Rooms Staged <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/virtual-staging#furniture"
                className="text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 hover:text-[#C2410C]"
              >
                Shop all furniture
              </Link>
            </div>
          </>
        ) : (
          <FurnitureCatalog key={slug} pieces={piecesOfKind(slug)} counts={PIECE_COUNTS} only={slug} />
        )}
      </main>
      <CartBar />
    </div>
  );
}
