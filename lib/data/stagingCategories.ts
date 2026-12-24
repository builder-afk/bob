import type { FurnitureItem, StagingCategory } from "@/lib/data/virtualStagingData";

/** The staged rooms, in the order they are shown. Each has a page at /virtual-staging/category/[slug]. */
export const ROOM_PAGES: { slug: Exclude<StagingCategory, "all">; label: string; title: string; intro: string }[] = [
  {
    slug: "living",
    label: "Living room",
    title: "Living rooms, staged.",
    intro: "One empty living room in five styles, with sofas, tables and chairs to match.",
  },
  {
    slug: "bedroom",
    label: "Bedroom",
    title: "Bedrooms, staged.",
    intro: "One empty bedroom in five styles, with beds, lamps and storage to match.",
  },
  {
    slug: "dining",
    label: "Dining room",
    title: "Dining rooms, staged.",
    intro: "One empty dining room in four styles, with tables, lights and shelves to match.",
  },
  {
    slug: "office",
    label: "Home office",
    title: "Home offices, staged.",
    intro: "One empty study in four styles, with desks, chairs and shelves to match.",
  },
  { slug: "kitchen", label: "Kitchen", title: "Kitchens, staged.", intro: "One open kitchen in three styles, with storage and shelves to match." },
  { slug: "outdoor", label: "Patio", title: "Patios, staged.", intro: "One covered patio in three styles, with seating and storage to match." },
];

export interface FurniturePage {
  slug: string;
  label: string;
  title: string;
  intro: string;
  /** Takes in every piece of this type. */
  category?: FurnitureItem["category"];
  /** Takes in these pieces, for kinds narrower than the types above or that cut across them. */
  ids?: string[];
}

/**
 * The kinds of furniture. Each has a page at /virtual-staging/category/[slug].
 * A piece can be in several; the first one listed is its main kind.
 */
export const FURNITURE_PAGES: FurniturePage[] = [
  {
    slug: "sofas",
    label: "Sofas",
    title: "Sofas.",
    intro: "Sectionals, daybeds and carved wooden diwans.",
    category: "sofa",
  },
  {
    slug: "chairs",
    label: "Chairs",
    title: "Chairs.",
    intro: "Armchairs, dining chairs and a power recliner.",
    ids: ["solstice-armchair-03", "ring-armchair-04", "organic-armchair-03", "cook-20-ash-cane-armchair", "tax-01-motorized-leather-recliner"],
  },
  {
    slug: "swings",
    label: "Swings and jhulas",
    title: "Swings and jhulas.",
    intro: "Carved teak jhulas, modern indoor swings and a hanging egg chair.",
    ids: [
      "cook-07-rattan-egg-chair",
      "cook-10-royal-teak-jhula",
      "cook-11-modern-luxury-jhula",
      "cook-13-traditional-carved-jhula",
      "tax-07-royal-carved-outdoor-jhula",
    ],
  },
  {
    slug: "beds",
    label: "Beds",
    title: "Beds.",
    intro: "Platform beds, storage beds and a kids' bunk bed.",
    ids: [
      "cane-king-bed-01",
      "milanese-bed-02",
      "wood-02-earthy-platform-bed",
      "extra-04-nordic-platform-bed",
      "tax-10-hydraulic-king-bed",
      "tax-12-nordic-kids-bunk-bed",
    ],
  },
  {
    slug: "mattresses",
    label: "Mattresses",
    title: "Mattresses.",
    intro: "Latex, coir and pocket spring.",
    ids: ["tax-11-orthopaedic-latex-mattress", "tax-19-zenith-zero-motion-pocket-spring-mattress", "tax-20-natura-eco-coir-foam-mattress"],
  },
  {
    slug: "wardrobes",
    label: "Wardrobes",
    title: "Wardrobes.",
    intro: "Teak, cane and fluted glass, from two doors to four.",
    ids: [
      "cook-09-teak-wardrobe",
      "cook-14-glass-rattan-wardrobe",
      "cook-15-boho-cane-wardrobe",
      "cook-22-cane-wardrobe-almirah",
      "cook-24-slatted-shoe-wardrobe",
      "slatted-armoire-02",
    ],
  },
  {
    slug: "dining-tables",
    label: "Dining tables",
    title: "Dining tables.",
    intro: "Round, oval and live-edge tables, some with their chairs.",
    ids: [
      "live-edge-dining-01",
      "cook-03-npk-oval-table",
      "cook-08-haveli-dining-table",
      "cook-19-oak-circular-table",
      "cook-28-milano-dining-set",
      "wood-06-walnut-dining-table",
      "tax-08-live-edge-6seater-dining",
    ],
  },
  {
    slug: "coffee-tables",
    label: "Coffee tables",
    title: "Coffee tables.",
    intro: "Round tables, nesting sets and side tables.",
    ids: ["french-coffee-table-02", "nesting-tables-05", "scandi-nesting-table-02", "wood-03-cream-coffee-table-set", "extra-03-centre-side-tables"],
  },
  {
    slug: "cabinets",
    label: "Cabinets and sideboards",
    title: "Cabinets and sideboards.",
    intro: "Credenzas, sideboards and tall cabinets.",
    ids: [
      "french-accent-cabinet-03",
      "waterfall-credenza-01",
      "rattan-cabinet-01",
      "vintage-cane-credenza-03",
      "cook-26-botanical-planter-credenza",
      "extra-01-arched-floral-sideboard",
      "extra-05-rustic-lattice-cabinet",
      "extra-06-walnut-cane-credenza",
    ],
  },
  {
    slug: "tv-units",
    label: "TV units",
    title: "TV units.",
    intro: "Low media consoles and a floating wall unit.",
    ids: ["fluted-console-02", "cook-16-walnut-media-credenza", "tax-04-teak-floating-tv-unit"],
  },
  {
    slug: "shelving",
    label: "Shelves",
    title: "Shelves.",
    intro: "Wall shelves, bookcases and display units.",
    category: "shelf",
  },
  {
    slug: "entryway",
    label: "Entryway and shoes",
    title: "Entryway and shoes.",
    intro: "Shoe racks, benches and hallway consoles.",
    ids: [
      "cook-04-sheesham-console",
      "cook-05-slatted-entryway-credenza",
      "cook-23-kyoto-storage-bench",
      "tax-05-slatted-shoe-rack-bench",
      "cook-24-slatted-shoe-wardrobe",
    ],
  },
  {
    slug: "lighting",
    label: "Lighting",
    title: "Lighting.",
    intro: "Floor lamps, pendants, chandeliers and a wall light.",
    category: "lamp",
  },
  {
    slug: "textiles",
    label: "Rugs, curtains and bedding",
    title: "Rugs, curtains and bedding.",
    intro: "A hand-tufted carpet, velvet curtains, printed bedding and bath mats.",
    ids: [
      "tax-16-kashmiri-silk-wool-carpet",
      "tax-18-belgian-acoustic-velvet-curtains",
      "tax-17-jaipuri-organic-cotton-bedsheet-dohar",
      "tax-23-hydro-cotton-ribbed-bath-mat",
    ],
  },
  {
    slug: "wall-decor",
    label: "Mirrors and wall art",
    title: "Mirrors and wall art.",
    intro: "A carved teak mirror and a plaster relief.",
    ids: ["tax-21-artisan-teak-arched-wall-mirror", "wood-08-plaster-relief-art"],
  },
  {
    slug: "decor",
    label: "Vases and decor",
    title: "Vases and decor.",
    intro: "Vases, pedestals and a folding screen.",
    ids: ["tax-24-fluted-ceramic-vase-botanical-planter", "wood-09-turned-teak-pedestal", "cook-17-cane-room-divider"],
  },
  {
    slug: "bathroom",
    label: "Bathroom",
    title: "Bathroom.",
    intro: "Basins, a double vanity and bath mats.",
    ids: ["cook-02-terrazzo-vanity", "cook-06-green-marble-pedestal", "cook-27-starck-countertop-basin", "tax-23-hydro-cotton-ribbed-bath-mat"],
  },
  {
    slug: "bar-tableware",
    label: "Bar and tableware",
    title: "Bar and tableware.",
    intro: "A bar cabinet with stools and a bronze thali set.",
    ids: ["tax-09-fluted-brass-bar-cabinet", "tax-22-kansa-bronze-dinner-serveware"],
  },
  {
    slug: "pooja",
    label: "Pooja units",
    title: "Pooja units.",
    intro: "A carved teak mandir for the home.",
    ids: ["tax-06-carved-teak-prayer-unit"],
  },
  {
    slug: "study",
    label: "Study and work",
    title: "Study and work.",
    intro: "A desk, a work chair and storage for a home office.",
    ids: ["sculpted-walnut-table-02", "organic-armchair-03", "waterfall-credenza-01", "cook-25-modular-corner-bookshelf"],
  },
  {
    slug: "balcony",
    label: "Balcony and outdoor",
    title: "Balcony and outdoor.",
    intro: "Swings, a daybed and a bamboo settee for balconies and terraces.",
    ids: ["cook-07-rattan-egg-chair", "tax-07-royal-carved-outdoor-jhula", "curved-chaise-01", "wood-07-bamboo-lounge-settee"],
  },
  {
    slug: "kids-pets",
    label: "Kids and pets",
    title: "Kids and pets.",
    intro: "A bunk bed with a desk, and a velvet pet bed.",
    ids: ["tax-12-nordic-kids-bunk-bed", "tax-13-plush-velvet-pet-bed"],
  },
];

export const isOnPage = (item: Pick<FurnitureItem, "id" | "category">, page: FurniturePage) => page.category === item.category || Boolean(page.ids?.includes(item.id));

export const pageForPiece = (item: Pick<FurnitureItem, "id" | "category">) => FURNITURE_PAGES.find((page) => isOnPage(item, page))!;
