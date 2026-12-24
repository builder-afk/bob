import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import ArPreview from "@/components/virtual-staging/ArPreview";
import BuyPiece from "@/components/virtual-staging/BuyPiece";
import CartBar from "@/components/virtual-staging/CartBar";
import FurnitureCard from "@/components/virtual-staging/FurnitureCard";
import FurniturePhoto from "@/components/virtual-staging/FurniturePhoto";
import { ROOM_PAGES, isOnPage, pageForPiece } from "@/lib/data/stagingCategories";
import { VIRTUAL_STAGING_ROOMS, getAllFurnitureItems, getFurnitureItemById, toPiece } from "@/lib/data/virtualStagingData";

type Props = { params: Promise<{ id: string }> };

const headingClass = "font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl";

/** Any other address is "page not found". */
export const dynamicParams = false;
export const generateStaticParams = () => getAllFurnitureItems().map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getFurnitureItemById((await params).id);
  if (!item) return {};
  const title = `${item.name} | Builder's Central`;
  const url = `/virtual-staging/furniture/${item.id}`;
  return {
    title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: { title, description: item.description, url, type: "website", images: [item.image] },
  };
}

export default async function FurniturePiecePage({ params }: Props) {
  const item = getFurnitureItemById((await params).id);
  if (!item) notFound();

  const kind = pageForPiece(item);
  const room = VIRTUAL_STAGING_ROOMS.find((option) => option.furnitureItems.some((piece) => piece.id === item.id));
  const roomPage = ROOM_PAGES.find((page) => page.slug === room?.category);
  const similar = getAllFurnitureItems()
    .filter((other) => other.id !== item.id && (isOnPage(other, kind) || other.category === item.category))
    // The same kind first, then the nearest in price.
    .sort((a, b) => Number(isOnPage(b, kind)) - Number(isOnPage(a, kind)) || Math.abs(a.price - item.price) - Math.abs(b.price - item.price))
    .slice(0, 4);

  const facts = [
    { label: "Width", value: item.dimensions.width },
    { label: "Depth", value: item.dimensions.depth },
    { label: "Height", value: item.dimensions.height },
    { label: "Delivery", value: `About ${item.deliveryDays} days` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-28 pt-24 font-body sm:pt-28">
      <Navbar />
      <main className="section-container">
        <Link
          href={`/virtual-staging/category/${kind.slug}`}
          className="inline-flex items-center gap-2 py-2 text-[14px] font-semibold text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" /> {kind.label}
        </Link>

        <div className="mt-4 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <FurniturePhoto item={item} alt={item.name} priority sizes="(min-width: 1024px) 600px, 92vw" className="rounded-2xl sm:rounded-3xl" />

          <div>
            <h1 className="text-balance font-heading text-4xl italic leading-[1.08] tracking-tight text-gray-900 sm:text-[44px]">{item.name}</h1>
            <p className="mt-4 text-[22px] font-semibold tabular-nums text-gray-900">₹{item.price.toLocaleString("en-IN")}</p>
            <p className="mt-4 text-pretty text-base leading-relaxed text-gray-600">{item.description}</p>

            <BuyPiece key={item.id} item={item} />

            <dl className="mt-8 grid grid-cols-2 gap-y-5 border-t border-gray-200 pt-6 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[14px] text-gray-600">{fact.label}</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-gray-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 grid list-disc gap-x-8 gap-y-2 border-t border-gray-200 pl-5 pt-6 text-[15px] leading-relaxed text-gray-600 marker:text-[#F26522] sm:grid-cols-2">
              {item.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <ArPreview name={item.name} />
          </div>
        </div>

        {room && roomPage && (
          <section aria-labelledby="room-heading" className="mt-20 grid items-center gap-8 sm:mt-24 lg:grid-cols-2 lg:gap-16">
            <Link href={`/virtual-staging/category/${roomPage.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[3/2] overflow-hidden rounded-2xl sm:rounded-3xl">
              <Image src={room.afterImage} alt="" fill sizes="(min-width: 1024px) 600px, 92vw" className="object-cover" />
            </Link>
            <div>
              <h2 id="room-heading" className={headingClass}>
                See the {roomPage.label.toLowerCase()}.
              </h2>
              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-gray-600">
                We picked this piece to suit this room. Compare it empty and furnished, and see what else goes with it.
              </p>
              <Link
                href={`/virtual-staging/category/${roomPage.slug}`}
                className="mt-6 inline-block text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] decoration-2 underline-offset-4 hover:text-[#C2410C]"
              >
                Open the {roomPage.label.toLowerCase()}
              </Link>
            </div>
          </section>
        )}

        <section aria-labelledby="similar-heading" className="mt-20 sm:mt-24">
          <h2 id="similar-heading" className={headingClass}>
            Similar pieces.
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 sm:max-lg:[&>li:last-child]:hidden">
            {similar.map((other) => (
              <FurnitureCard key={other.id} item={toPiece(other)} />
            ))}
          </ul>
        </section>
      </main>
      <CartBar />
    </div>
  );
}
