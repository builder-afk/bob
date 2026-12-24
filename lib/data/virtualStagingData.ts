export type StagingCategory = "all" | "bedroom" | "living" | "dining" | "kitchen" | "office" | "outdoor";
export type StagingStyle = "modern" | "luxury" | "scandinavian" | "japandi" | "midcentury" | "coastal" | "farmhouse" | "industrial";

export interface MaterialVariant {
  id: string;
  name: string;
  colorHex: string;
  materialType: "fabric" | "wood" | "marble" | "leather" | "metal" | "canvas" | "cane" | "ceramic";
  roughness: number;
  metalness: number;
  previewImg?: string;
}

export interface FurnitureItem {
  id: string;
  name: string;
  category: "bed" | "table" | "painting" | "sofa" | "chair" | "lamp" | "storage" | "shelf" | "rug" | "decor";
  price: number;
  originalPrice: number;
  currency: string;
  brand: string;
  image: string;
  secondaryImages?: string[];
  pinPosition: { x: number; y: number }; // Percentage 0-100 on image
  dimensions: { width: string; depth: string; height: string };
  description: string;
  inStock: boolean;
  stockCount?: number;
  deliveryDays: number;
  rating: number;
  reviewsCount: number;
  model3DType: "bed" | "table" | "painting" | "sofa" | "chair" | "lamp" | "storage" | "shelf" | "rug" | "decor";
  defaultMaterial: MaterialVariant;
  availableVariants: MaterialVariant[];
  features: string[];
  tags: string[];
}

/** What a list or the cart needs to know about a piece. Pages send visitors this, not every detail of every piece. */
export type Piece = Pick<FurnitureItem, "id" | "name" | "price" | "image" | "category"> & { defaultMaterial: Finish };

export type Finish = Pick<MaterialVariant, "id" | "name">;

export const toPiece = ({ id, name, price, image, category, defaultMaterial }: FurnitureItem): Piece => ({
  id,
  name,
  price,
  image,
  category,
  defaultMaterial: { id: defaultMaterial.id, name: defaultMaterial.name },
});

export interface StagingRoomScene {
  id: string;
  name: string;
  roomType: "Primary Bedroom" | "Living Room" | "Dining Hall" | "Chef's Kitchen" | "Executive Office" | "Terrace Lounge";
  category: StagingCategory;
  areaSqFt: number;
  beforeImage: string;
  afterImage: string;
  style: StagingStyle;
  styleLabel: string;
  styleDescription: string;
  styleVariations: {
    style: StagingStyle;
    label: string;
    image: string;
    description: string;
  }[];
  furnitureItems: FurnitureItem[];
  estimatedStagingSavingINR: number;
  stagingTurnaroundHours: number;
}

export const VIRTUAL_STAGING_ROOMS: StagingRoomScene[] = [
  {
    id: "primary-bedroom-suite",
    name: "Primary Penthouse Suite",
    roomType: "Primary Bedroom",
    category: "bedroom",
    areaSqFt: 380,
    beforeImage: "/fort/bedroom-empty.webp",
    afterImage: "/fort/bedroom-modern.jpg",
    style: "modern",
    styleLabel: "Modern Italian Contemporary",
    styleDescription: "Handcrafted natural cane platform bed with tailored bench, sculptural wood floor lamp with integrated side table, and artisanal storage credenza.",
    estimatedStagingSavingINR: 320000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "modern",
        label: "Modern Contemporary",
        image: "/fort/bedroom-modern.jpg",
        description: "Italian minimalism with upholstered bouclé bed, integrated lighting and brushed gold trims."
      },
      {
        style: "luxury",
        label: "High-End Luxury Suite",
        image: "/fort/bedroom-luxury.jpg",
        description: "5-star luxury hotel look with velvet fluted headboard, marble nightstands & warm crystal ambient lighting."
      },
      {
        style: "scandinavian",
        label: "Scandinavian Oak",
        image: "/fort/bedroom-scandinavian.jpg",
        description: "Light natural oak frame, washed organic linen textiles and serene neutral Scandinavian palette."
      },
      {
        style: "midcentury",
        label: "Mid-Century Walnut",
        image: "/fort/bedroom-midcentury.jpg",
        description: "Rich American walnut wood bed, brass cone pendants and geometric Bauhaus statement art."
      },
      {
        style: "coastal",
        label: "Coastal Resort",
        image: "/fort/bedroom-coastal.jpg",
        description: "Light bleached ash frame, woven natural rattan accents and breezy indigo ocean textiles."
      },
      {
        style: "farmhouse",
        label: "Modern Farmhouse",
        image: "/fort/bedroom-farmhouse.jpg",
        description: "Handcrafted rustic timber elements, matte black iron accents and layered chunky knit wool throws."
      },
    ],
    furnitureItems: [
      {
        id: "cane-king-bed-01",
        name: "Handcrafted Cane & Teak King Platform Bed with Bench",
        category: "bed",
        price: 118000,
        originalPrice: 145000,
        currency: "₹",
        brand: "Artisan Woodworks",
        image: "/furniture/cane-platform-bed.png",
        pinPosition: { x: 50, y: 64 },
        dimensions: { width: "215 cm", depth: "225 cm", height: "110 cm" },
        description: "Solid plantation teak platform bed featuring double-woven hexagonal natural cane headboard and footboard, completed with an upholstered linen end-of-bed bench.",
        inStock: true,
        stockCount: 5,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 56,
        model3DType: "bed",
        defaultMaterial: {
          id: "natural-teak",
          name: "Natural Plantation Teak & Cane",
          colorHex: "#b88352",
          materialType: "wood",
          roughness: 0.65,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "natural-teak", name: "Natural Plantation Teak", colorHex: "#b88352", materialType: "wood", roughness: 0.65, metalness: 0.02 },
          { id: "smoked-oak", name: "Smoked American Walnut", colorHex: "#4a3222", materialType: "wood", roughness: 0.6, metalness: 0.05 },
          { id: "bleached-ash", name: "Nordic Bleached Ash", colorHex: "#d9cbba", materialType: "wood", roughness: 0.7, metalness: 0.02 },
        ],
        features: ["Solid Teak Frame", "Hand-Woven Natural Hex Cane", "Includes Tailored Linen Bench", "Zero Squeak German Hardware"],
        tags: ["King Bed", "Solid Wood", "Cane", "Best Seller"],
      },
      {
        id: "milanese-bed-02",
        name: "Milanese Velvet & Fluted Walnut Platform King Bed",
        category: "bed",
        price: 135000,
        originalPrice: 168000,
        currency: "₹",
        brand: "Aura Living Italia",
        image: "/furniture/milanese-upholstered-bed.png",
        pinPosition: { x: 48, y: 55 },
        dimensions: { width: "220 cm", depth: "228 cm", height: "125 cm" },
        description: "Architectural luxury king bed with carved tambour fluted walnut surround, curved linen acoustic headboard, and integrated floating bedside nightstands.",
        inStock: true,
        stockCount: 3,
        deliveryDays: 5,
        rating: 5.0,
        reviewsCount: 42,
        model3DType: "bed",
        defaultMaterial: {
          id: "fluted-walnut",
          name: "Fluted Walnut & Oatmeal Linen",
          colorHex: "#5c3d28",
          materialType: "wood",
          roughness: 0.55,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "fluted-walnut", name: "Fluted Walnut & Oatmeal", colorHex: "#5c3d28", materialType: "wood", roughness: 0.55, metalness: 0.05 },
          { id: "ebonized-oak", name: "Ebonized Noir Oak", colorHex: "#222224", materialType: "wood", roughness: 0.5, metalness: 0.08 },
          { id: "champagne-boucle", name: "Champagne Velvet & Brass", colorHex: "#e3d7c5", materialType: "fabric", roughness: 0.85, metalness: 0.15 },
        ],
        features: ["Tambour Carved Wood Frame", "Integrated Floating Nightstands", "Hypoallergenic Linen Cushions", "10-Year Warranty"],
        tags: ["Luxury Bed", "Fluted Wood", "Italian Design", "Award Winner"],
      },
      {
        id: "french-accent-cabinet-03",
        name: "Atta Avenue French Retro Solid Wood Accent Cabinet",
        category: "storage",
        price: 46000,
        originalPrice: 58000,
        currency: "₹",
        brand: "Wayfair Artisans",
        image: "/furniture/french-retro-accent-cabinet.png",
        pinPosition: { x: 18, y: 68 },
        dimensions: { width: "105 cm", depth: "42 cm", height: "88 cm" },
        description: "French retro 2-door credenza featuring painted architectural garden landscape panels, turned wood baluster legs, and brushed brass door knobs.",
        inStock: true,
        stockCount: 7,
        deliveryDays: 3,
        rating: 4.8,
        reviewsCount: 31,
        model3DType: "storage",
        defaultMaterial: {
          id: "noir-gold",
          name: "Noir Lacquer & Gold Accents",
          colorHex: "#1f1f22",
          materialType: "wood",
          roughness: 0.4,
          metalness: 0.15,
        },
        availableVariants: [
          { id: "noir-gold", name: "Noir Lacquer & Gold", colorHex: "#1f1f22", materialType: "wood", roughness: 0.4, metalness: 0.15 },
          { id: "antique-white", name: "Antique Bone & Brass", colorHex: "#ece6db", materialType: "wood", roughness: 0.45, metalness: 0.1 },
        ],
        features: ["Hand-Painted Landscape Arches", "Turned Solid Wood Feet", "Magnetic Touch Latches", "Velvet-Lined Top Drawer"],
        tags: ["Credenza", "Accent Cabinet", "Wayfair", "French Retro"],
      },
      {
        id: "sculpted-floor-lamp-04",
        name: "Lumina Sculpted Wood Floor Lamp with Integrated Table",
        category: "lamp",
        price: 24500,
        originalPrice: 31000,
        currency: "₹",
        brand: "Nordic Lightcraft",
        image: "/furniture/sculpted-arc-floor-lamp-table.png",
        pinPosition: { x: 86, y: 55 },
        dimensions: { width: "45 cm", depth: "50 cm", height: "165 cm" },
        description: "Dual-purpose bentwood floor lamp sculpted from solid walnut with an integrated drink table and downward glowing frosted blossom glass shade.",
        inStock: true,
        stockCount: 12,
        deliveryDays: 3,
        rating: 4.9,
        reviewsCount: 68,
        model3DType: "lamp",
        defaultMaterial: {
          id: "bent-walnut",
          name: "Steam-Bent American Walnut",
          colorHex: "#68432a",
          materialType: "wood",
          roughness: 0.5,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "bent-walnut", name: "Steam-Bent American Walnut", colorHex: "#68432a", materialType: "wood", roughness: 0.5, metalness: 0.05 },
          { id: "natural-oak", name: "Scandinavian Natural Oak", colorHex: "#cbbba5", materialType: "wood", roughness: 0.6, metalness: 0.02 },
        ],
        features: ["Built-In Drink/Book Tray", "Frosted Blossom Glass Diffuser", "Foot Pedal Step-Less Dimmer", "Warm 2700K Eye-Care LED"],
        tags: ["Floor Lamp", "Side Table", "Bentwood", "Space Saver"],
      },
    ],
  },
  {
    id: "luxury-living-lounge",
    name: "Architectural Living Room Salon",
    roomType: "Living Room",
    category: "living",
    areaSqFt: 520,
    beforeImage: "/trick/living-room-empty.webp",
    afterImage: "/trick/living-room-modern.jpg",
    style: "modern",
    styleLabel: "High-End Italian Luxury",
    styleDescription: "Curved organic bouclé cloud sectional sofa, retro fluted glass coffee table, sculpted solid walnut lounge armchairs, and mid-century nesting tables.",
    estimatedStagingSavingINR: 480000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "modern",
        label: "Modern Minimalist",
        image: "/trick/living-room-modern.jpg",
        description: "Cream sofas, a white coffee table and a navy patterned rug."
      },
      {
        style: "luxury",
        label: "Luxury Velvet & Marble",
        image: "/trick/living-room-luxury.jpg",
        description: "Burgundy velvet seating with brass accents and a marble coffee table."
      },
      {
        style: "scandinavian",
        label: "Scandinavian Organic",
        image: "/trick/living-room-scandinavian.jpg",
        description: "Pale oak shelving, cream seating and a striped wool rug."
      },
      {
        style: "midcentury",
        label: "Mid-Century Walnut",
        image: "/trick/living-room-midcentury.jpg",
        description: "Deep green velvet, walnut cabinets and a geometric rug."
      },
      {
        style: "coastal",
        label: "Coastal Resort",
        image: "/trick/living-room-coastal.jpg",
        description: "Woven rattan sofas with blue cushions and a blue and white rug."
      },
    ],
    furnitureItems: [
      {
        id: "modular-sofa-01",
        name: "Elysian Modular Curved Bouclé Sectional Sofa",
        category: "sofa",
        price: 185000,
        originalPrice: 220000,
        currency: "₹",
        brand: "Atelier Minimal",
        image: "/furniture/modular-boucle-sectional-sofa.png",
        pinPosition: { x: 50, y: 68 },
        dimensions: { width: "320 cm", depth: "135 cm", height: "76 cm" },
        description: "Sculptural organic sectional sofa in premium textured French bouclé with cylindrical bolster backrests, feather-down core, and coordinated round coffee table.",
        inStock: true,
        stockCount: 4,
        deliveryDays: 6,
        rating: 5.0,
        reviewsCount: 78,
        model3DType: "sofa",
        defaultMaterial: {
          id: "french-boucle",
          name: "Textured French Ivory Bouclé",
          colorHex: "#f0ebe1",
          materialType: "fabric",
          roughness: 0.9,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "french-boucle", name: "Textured French Ivory Bouclé", colorHex: "#f0ebe1", materialType: "fabric", roughness: 0.9, metalness: 0.02 },
          { id: "sage-boucle", name: "Nordic Sage Green Bouclé", colorHex: "#9baf9b", materialType: "fabric", roughness: 0.88, metalness: 0.02 },
          { id: "terracotta-velvet", name: "Warm Terracotta Weave", colorHex: "#a0522d", materialType: "fabric", roughness: 0.82, metalness: 0.04 },
        ],
        features: ["Modular Magnetic Docking", "Memory Foam & Goose Feather Core", "OEKO-TEX Class 1 Fabric", "10-Year Frame Warranty"],
        tags: ["Sectional", "Boucle", "Living Room", "Best Seller"],
      },
      {
        id: "french-coffee-table-02",
        name: "French Retro Round Ash Wood & Fluted Glass Coffee Table",
        category: "table",
        price: 48000,
        originalPrice: 62000,
        currency: "₹",
        brand: "Marmo D'Oro",
        image: "/furniture/french-retro-ash-coffee-table.png",
        pinPosition: { x: 52, y: 82 },
        dimensions: { width: "115 cm", depth: "115 cm", height: "42 cm" },
        description: "Dual-tier swivel coffee table featuring fluted Moru tempered glass set in solid walnut wood with an integrated lower olive-green fluted pedestal base.",
        inStock: true,
        stockCount: 8,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 45,
        model3DType: "table",
        defaultMaterial: {
          id: "ash-glass",
          name: "Natural Ash Wood & Moru Glass",
          colorHex: "#7b5538",
          materialType: "wood",
          roughness: 0.45,
          metalness: 0.1,
        },
        availableVariants: [
          { id: "ash-glass", name: "Natural Ash & Moru Glass", colorHex: "#7b5538", materialType: "wood", roughness: 0.45, metalness: 0.1 },
          { id: "black-walnut", name: "Black Walnut & Smoked Glass", colorHex: "#2b221d", materialType: "wood", roughness: 0.4, metalness: 0.15 },
        ],
        features: ["Tempered Fluted Moru Glass", "Solid Ash Wood Rim", "360° Swivel Lower Tier", "Heat & Scratch Resistant"],
        tags: ["Coffee Table", "Glass", "French Retro", "Living Room"],
      },
      {
        id: "solstice-armchair-03",
        name: "Solstice Sculptural Solid Walnut & Bouclé Lounge Armchair",
        category: "chair",
        price: 52000,
        originalPrice: 66000,
        currency: "₹",
        brand: "Kobenhavn Design",
        image: "/furniture/solstice-sculptural-armchair.png",
        pinPosition: { x: 18, y: 64 },
        dimensions: { width: "92 cm", depth: "88 cm", height: "78 cm" },
        description: "Museum-worthy accent lounge armchair with continuous fluid carved solid walnut arms and wrap-around headrest cushioned with heavy ivory bouclé fleece.",
        inStock: true,
        stockCount: 6,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 52,
        model3DType: "chair",
        defaultMaterial: {
          id: "walnut-boucle",
          name: "Carved Walnut & Ivory Bouclé",
          colorHex: "#4f311c",
          materialType: "wood",
          roughness: 0.5,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "walnut-boucle", name: "Carved Walnut & Ivory Bouclé", colorHex: "#4f311c", materialType: "wood", roughness: 0.5, metalness: 0.05 },
          { id: "bleached-ash", name: "Bleached Ash & Oatmeal", colorHex: "#c8b39a", materialType: "wood", roughness: 0.55, metalness: 0.02 },
          { id: "black-nappa", name: "Ebonized Oak & Saddle Nappa", colorHex: "#211c19", materialType: "leather", roughness: 0.4, metalness: 0.1 },
        ],
        features: ["Hand-Carved Solid Walnut Frame", "High-Density Cold-Cure Foam", "Ergonomic Neck Bolster Support", "Hand-Rubbed Oil Wax Finish"],
        tags: ["Armchair", "Sculptural", "Walnut", "Designer Choice"],
      },
      {
        id: "ring-armchair-04",
        name: "Kobenhavn Avant-Garde Circular Ring Armchair",
        category: "chair",
        price: 58000,
        originalPrice: 74000,
        currency: "₹",
        brand: "Kobenhavn Design",
        image: "/furniture/avant-garde-ring-armchair.png",
        pinPosition: { x: 82, y: 65 },
        dimensions: { width: "88 cm", depth: "85 cm", height: "74 cm" },
        description: "Statement avant-garde lounge chair featuring sculptural circular rosewood ring armrests and sage green floral jacquard upholstered circular cushions.",
        inStock: true,
        stockCount: 3,
        deliveryDays: 5,
        rating: 5.0,
        reviewsCount: 29,
        model3DType: "chair",
        defaultMaterial: {
          id: "rosewood-ring",
          name: "Solid Rosewood & Sage Jacquard",
          colorHex: "#522e1b",
          materialType: "wood",
          roughness: 0.45,
          metalness: 0.08,
        },
        availableVariants: [
          { id: "rosewood-ring", name: "Rosewood & Sage Jacquard", colorHex: "#522e1b", materialType: "wood", roughness: 0.45, metalness: 0.08 },
          { id: "walnut-cream", name: "Walnut & Cream Bouclé", colorHex: "#43281c", materialType: "fabric", roughness: 0.8, metalness: 0.05 },
        ],
        features: ["Full Solid Turned Ring Arms", "Heavy Swivel Turntable Base", "Premium Jacquard Weave", "Collector's Item"],
        tags: ["Armchair", "Avant-Garde", "Rosewood", "Exclusive"],
      },
      {
        id: "nesting-tables-05",
        name: "Mid-Century Walnut & Linen Nesting Coffee Table Set",
        category: "table",
        price: 44000,
        originalPrice: 56000,
        currency: "₹",
        brand: "Studio Minimalist Art",
        image: "/furniture/midcentury-nesting-coffee-tables.png",
        pinPosition: { x: 68, y: 78 },
        dimensions: { width: "110 cm", depth: "75 cm", height: "45 cm" },
        description: "Pair of staggered nesting coffee tables with raised lip walnut tray tops, tubular brass loop bases, and concealed storage ottoman base.",
        inStock: true,
        stockCount: 9,
        deliveryDays: 3,
        rating: 4.8,
        reviewsCount: 38,
        model3DType: "table",
        defaultMaterial: {
          id: "walnut-tray",
          name: "Walnut Tray & Heather Grey Linen",
          colorHex: "#634329",
          materialType: "wood",
          roughness: 0.5,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "walnut-tray", name: "Walnut & Heather Grey", colorHex: "#634329", materialType: "wood", roughness: 0.5, metalness: 0.05 },
          { id: "natural-oak", name: "Natural Oak & Sand Linen", colorHex: "#c8b495", materialType: "wood", roughness: 0.55, metalness: 0.02 },
        ],
        features: ["Dual Telescoping Nesting Tops", "Removable Butler Serving Trays", "Concealed Interior Storage Ottoman", "Floor-Safe Brass Ring Base"],
        tags: ["Coffee Table", "Nesting", "Mid-Century", "Storage"],
      },
    ],
  },
  {
    id: "scandinavian-dining-hall",
    name: "Nordic Minimalist Dining Hall",
    roomType: "Dining Hall",
    category: "dining",
    areaSqFt: 320,
    beforeImage: "/trick/dining-room-empty.webp",
    afterImage: "/trick/dining-room-scandinavian.jpg",
    style: "scandinavian",
    styleLabel: "Scandinavian Organic Oak",
    styleDescription: "Live-edge solid hardwood dining table with matching sculptural chairs, nesting ottoman coffee table, twisted timber pendants, and architectural shelving.",
    estimatedStagingSavingINR: 280000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "scandinavian",
        label: "Scandinavian Light Oak",
        image: "/trick/dining-room-scandinavian.jpg",
        description: "Airy Nordic dining with natural solid oak, organic linen and warm matte lighting."
      },
      {
        style: "luxury",
        label: "Italian Travertine & Brass",
        image: "/trick/dining-room-luxury.jpg",
        description: "Substantial travertine dining slab with brass cantilever chairs and crystal chandelier."
      },
      {
        style: "midcentury",
        label: "Mid-Century Teak",
        image: "/trick/dining-room-midcentury.jpg",
        description: "Iconic tapered teak wood dining table with curved wishlist spindle chairs."
      },
      {
        style: "modern",
        label: "Modern Industrial Loft",
        image: "/trick/dining-room-modern.jpg",
        description: "Smoked glass & black steel dining ensemble with dramatic linear track lighting."
      },
    ],
    furnitureItems: [
      {
        id: "live-edge-dining-01",
        name: "Stockholm Sculptural Solid Live-Edge Dining Table & 8 Chairs",
        category: "table",
        price: 165000,
        originalPrice: 210000,
        currency: "₹",
        brand: "Svenska Möbler",
        image: "/furniture/sculptural-live-edge-dining-set.png",
        pinPosition: { x: 50, y: 70 },
        dimensions: { width: "260 cm", depth: "110 cm", height: "76 cm" },
        description: "Monumental dining ensemble crafted from a single bookmatched solid Suar hardwood slab with dual organic sculpted bulbous legs, complete with 8 ergonomic curved dining chairs.",
        inStock: true,
        stockCount: 2,
        deliveryDays: 7,
        rating: 5.0,
        reviewsCount: 34,
        model3DType: "table",
        defaultMaterial: {
          id: "live-edge-wood",
          name: "Natural Suar Live-Edge Slab",
          colorHex: "#70482b",
          materialType: "wood",
          roughness: 0.52,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "live-edge-wood", name: "Natural Suar Live-Edge", colorHex: "#70482b", materialType: "wood", roughness: 0.52, metalness: 0.02 },
          { id: "ebonized-slab", name: "Charcoal Ebonized Oak Slab", colorHex: "#222120", materialType: "wood", roughness: 0.48, metalness: 0.06 },
        ],
        features: ["Solid 65mm One-Piece Hardwood Slab", "Sculptural Organic Turned Legs", "Includes 8 Dining Chairs", "Seats 8-12 Comfortably"],
        tags: ["Dining Table", "Live Edge", "8 Seater", "Heirloom Quality"],
      },
      {
        id: "scandi-nesting-table-02",
        name: "Stockholm Round Coffee Table with 4 Nesting Bouclé Ottomans",
        category: "table",
        price: 54000,
        originalPrice: 68000,
        currency: "₹",
        brand: "Copenhagen Craft",
        image: "/furniture/scandi-nesting-stools-coffee-table.png",
        pinPosition: { x: 26, y: 76 },
        dimensions: { width: "100 cm", depth: "100 cm", height: "48 cm" },
        description: "Clever Nordic round coffee table in bleached oak featuring 4 pie-slice upholstered bouclé ottomans that slide seamlessly underneath the table top.",
        inStock: true,
        stockCount: 6,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 47,
        model3DType: "table",
        defaultMaterial: {
          id: "bleached-oak-boucle",
          name: "Bleached Oak & Ivory Bouclé",
          colorHex: "#cfba9b",
          materialType: "wood",
          roughness: 0.6,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "bleached-oak-boucle", name: "Bleached Oak & Ivory Bouclé", colorHex: "#cfba9b", materialType: "wood", roughness: 0.6, metalness: 0.02 },
          { id: "smoked-walnut", name: "Smoked Walnut & Grey Tweed", colorHex: "#432e20", materialType: "wood", roughness: 0.55, metalness: 0.04 },
        ],
        features: ["4 Hidden Stools Included", "Heavy-Duty Padded Seats", "Smooth Felt Glides", "Compact Space Saver"],
        tags: ["Nesting Table", "4 Stools", "Scandinavian", "Smart Design"],
      },
      {
        id: "spiral-pendant-03",
        name: "Halo Twisted Spiral Timber Dual Pendant Chandelier",
        category: "lamp",
        price: 38500,
        originalPrice: 48000,
        currency: "₹",
        brand: "Lumen Scandinavia",
        image: "/furniture/spiral-wood-pendant-lights.png",
        pinPosition: { x: 50, y: 32 },
        dimensions: { width: "70 cm", depth: "40 cm", height: "95 cm" },
        description: "Sculptural double helix pendant lights handcrafted from micro-veneered curved Nordic birchwood, projecting warm ambient glow through twisting wooden louvers.",
        inStock: true,
        stockCount: 8,
        deliveryDays: 3,
        rating: 4.9,
        reviewsCount: 26,
        model3DType: "lamp",
        defaultMaterial: {
          id: "spiral-birch",
          name: "Steam-Curved Nordic Birch",
          colorHex: "#bfa382",
          materialType: "wood",
          roughness: 0.6,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "spiral-birch", name: "Steam-Curved Nordic Birch", colorHex: "#bfa382", materialType: "wood", roughness: 0.6, metalness: 0.02 },
          { id: "smoked-ash", name: "Smoked Espresso Ash", colorHex: "#352920", materialType: "wood", roughness: 0.55, metalness: 0.04 },
        ],
        features: ["Dual Sculptural Pendants", "Braided Linen Suspension Cable (up to 3m)", "Dimmable Warm Glow LEDs", "Zero Glare Diffusion"],
        tags: ["Chandelier", "Pendant", "Wood Art", "Dining"],
      },
      {
        id: "wall-shelf-04",
        name: "Nordic Architectural Solid Oak Wall-Mounted Shelving Unit",
        category: "shelf",
        price: 42000,
        originalPrice: 54000,
        currency: "₹",
        brand: "Copenhagen Craft",
        image: "/furniture/scandi-oak-wall-shelf-unit.png",
        pinPosition: { x: 78, y: 36 },
        dimensions: { width: "180 cm", depth: "28 cm", height: "120 cm" },
        description: "3-tier floating display system crafted from solid White Oak with architectural arched bracket supports and sphere finial detailing, curated with ceramic vessels.",
        inStock: true,
        stockCount: 5,
        deliveryDays: 4,
        rating: 4.8,
        reviewsCount: 33,
        model3DType: "shelf",
        defaultMaterial: {
          id: "solid-white-oak",
          name: "Natural European White Oak",
          colorHex: "#d2ba9c",
          materialType: "wood",
          roughness: 0.62,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "solid-white-oak", name: "European White Oak", colorHex: "#d2ba9c", materialType: "wood", roughness: 0.62, metalness: 0.02 },
          { id: "ebonized-oak", name: "Ebonized Black Oak", colorHex: "#202022", materialType: "wood", roughness: 0.5, metalness: 0.05 },
        ],
        features: ["Concealed Heavy-Duty Wall Anchors (120kg capacity)", "Solid 28mm Oak Shelves", "Sculpted Arch Supports", "Modular Spacing"],
        tags: ["Wall Shelf", "Solid Oak", "Bookshelf", "Living Room"],
      },
    ],
  },
  {
    id: "executive-home-office",
    name: "Architectural Executive Office Studio",
    roomType: "Executive Office",
    category: "office",
    areaSqFt: 260,
    beforeImage: "/trick/home-office-empty.webp",
    afterImage: "/trick/home-office-modern.jpg",
    style: "modern",
    styleLabel: "Modern Executive Studio",
    styleDescription: "Curved waterfall brass and walnut credenza, sculptural walnut waterfall desk, ergonomic executive armchair, and modular walnut wall display.",
    estimatedStagingSavingINR: 240000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "modern",
        label: "Executive Modern",
        image: "/trick/home-office-modern.jpg",
        description: "Dark walnut, concealed wire channels, ambient monitor glow and premium leather ergonomics."
      },
      {
        style: "luxury",
        label: "Luxury Leather & Marble",
        image: "/trick/home-office-luxury.jpg",
        description: "Black Portoro marble desk top, brass accents and executive Chesterfield armchairs."
      },
      {
        style: "scandinavian",
        label: "Scandinavian Creative",
        image: "/trick/home-office-scandinavian.jpg",
        description: "Airy light wood craft desk, felt pin-boards, natural daylight optimization."
      },
      {
        style: "midcentury",
        label: "Mid-Century Library",
        image: "/trick/home-office-midcentury.jpg",
        description: "Warm teak shelving, vintage bankers lamp, cognac leather reading chair."
      },
    ],
    furnitureItems: [
      {
        id: "waterfall-credenza-01",
        name: "Krypton Waterfall Curved Brass & Walnut Executive Credenza",
        category: "storage",
        price: 88000,
        originalPrice: 110000,
        currency: "₹",
        brand: "Studio Werkstatt",
        image: "/furniture/waterfall-curved-credenza.png",
        pinPosition: { x: 50, y: 68 },
        dimensions: { width: "195 cm", depth: "52 cm", height: "82 cm" },
        description: "Monumental executive credenza featuring seamless waterfall curved ends, solid brass wrapped facade, soft-close velvet interior files, and desktop lamp integration.",
        inStock: true,
        stockCount: 4,
        deliveryDays: 5,
        rating: 5.0,
        reviewsCount: 39,
        model3DType: "storage",
        defaultMaterial: {
          id: "waterfall-brass",
          name: "Satin Brushed Champagne Brass & Walnut",
          colorHex: "#b59b75",
          materialType: "metal",
          roughness: 0.35,
          metalness: 0.75,
        },
        availableVariants: [
          { id: "waterfall-brass", name: "Brushed Brass & Walnut", colorHex: "#b59b75", materialType: "metal", roughness: 0.35, metalness: 0.75 },
          { id: "obsidian-black", name: "Anodized Black Metal & Smoked Oak", colorHex: "#1c1c1f", materialType: "metal", roughness: 0.4, metalness: 0.6 },
        ],
        features: ["Seamless Waterfall Curved Sides", "Soft-Close Push Latches", "Concealed Cable Pass-Through Ports", "Integrated Velvet Filing Drawer"],
        tags: ["Credenza", "Office", "Brass", "Executive"],
      },
      {
        id: "sculpted-walnut-table-02",
        name: "Sculpted Walnut Waterfall Executive Desk & Coffee Console",
        category: "table",
        price: 68000,
        originalPrice: 85000,
        currency: "₹",
        brand: "Studio Werkstatt",
        image: "/furniture/sculpted-walnut-waterfall-table.png",
        pinPosition: { x: 50, y: 55 },
        dimensions: { width: "160 cm", depth: "75 cm", height: "46 cm" },
        description: "Bentwood continuous waterfall desk crafted in genuine American walnut with open lower shelf storage, organic curved corners, and satin oil finish.",
        inStock: true,
        stockCount: 5,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 44,
        model3DType: "table",
        defaultMaterial: {
          id: "bentwood-walnut",
          name: "Continuous Grain American Walnut",
          colorHex: "#543825",
          materialType: "wood",
          roughness: 0.48,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "bentwood-walnut", name: "American Walnut", colorHex: "#543825", materialType: "wood", roughness: 0.48, metalness: 0.05 },
          { id: "bleached-ash", name: "Nordic Ash", colorHex: "#d0c0ac", materialType: "wood", roughness: 0.55, metalness: 0.02 },
        ],
        features: ["Continuous Wrap Waterfall Edge", "Open Double-Deck Magazine Shelf", "Zero Seams on Top Surface", "Stain-Proof Nano Coating"],
        tags: ["Executive Desk", "Bentwood", "Walnut", "Office"],
      },
      {
        id: "organic-armchair-03",
        name: "Aura Organic Wood & Textured Weave Executive Armchair",
        category: "chair",
        price: 48000,
        originalPrice: 62000,
        currency: "₹",
        brand: "ErgoStudio Germany",
        image: "/furniture/organic-boucle-armchair.png",
        pinPosition: { x: 30, y: 62 },
        dimensions: { width: "86 cm", depth: "84 cm", height: "80 cm" },
        description: "Sculptural wooden frame with sweeping wave-form armrests and deep-seated textured sage boucle upholstery designed for long creative focus sessions.",
        inStock: true,
        stockCount: 7,
        deliveryDays: 3,
        rating: 4.8,
        reviewsCount: 31,
        model3DType: "chair",
        defaultMaterial: {
          id: "wave-wood",
          name: "Carved Walnut & Sage Tweed",
          colorHex: "#452d1d",
          materialType: "wood",
          roughness: 0.5,
          metalness: 0.05,
        },
        availableVariants: [
          { id: "wave-wood", name: "Carved Walnut & Sage Tweed", colorHex: "#452d1d", materialType: "wood", roughness: 0.5, metalness: 0.05 },
          { id: "ebonized-linen", name: "Ebonized Oak & Natural Linen", colorHex: "#1c1c1e", materialType: "fabric", roughness: 0.75, metalness: 0.04 },
        ],
        features: ["Organic Sweeping Armrest Silhouette", "Ergonomic Lumbar Angle", "High-Resilience Cold Foam Core", "Heavy-Duty Base"],
        tags: ["Task Chair", "Sculptural", "Ergonomic", "Studio"],
      },
      {
        id: "modular-wall-display-04",
        name: "Minimalist Modular Walnut Wall Display & Botanical System",
        category: "shelf",
        price: 46000,
        originalPrice: 58000,
        currency: "₹",
        brand: "Optika Design",
        image: "/furniture/modular-walnut-wall-display.png",
        pinPosition: { x: 74, y: 35 },
        dimensions: { width: "210 cm", depth: "25 cm", height: "140 cm" },
        description: "Architectural floating wall display featuring modular walnut planks connected by cylindrical brass dowels, featuring tiered platforms for books and living plants.",
        inStock: true,
        stockCount: 5,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 27,
        model3DType: "shelf",
        defaultMaterial: {
          id: "modular-walnut",
          name: "American Walnut & Satin Brass",
          colorHex: "#5a3a25",
          materialType: "wood",
          roughness: 0.52,
          metalness: 0.15,
        },
        availableVariants: [
          { id: "modular-walnut", name: "American Walnut & Brass", colorHex: "#5a3a25", materialType: "wood", roughness: 0.52, metalness: 0.15 },
          { id: "monochrome-ash", name: "Noir Ebonized Ash & Steel", colorHex: "#1a1a1c", materialType: "wood", roughness: 0.45, metalness: 0.3 },
        ],
        features: ["Fully Customizable Modular Heights", "Solid Brass Interlocking Collars", "Integrated Ceramic Planter Rings", "Laser-Level Installation Template"],
        tags: ["Wall Display", "Modular", "Botanical", "Executive"],
      },
    ],
  },
  {
    id: "gourmet-chef-kitchen",
    name: "Luxury Minimalist Island Kitchen",
    roomType: "Chef's Kitchen",
    category: "kitchen",
    areaSqFt: 310,
    beforeImage: "/trick/kitchen-empty.webp",
    afterImage: "/trick/kitchen-modern.jpg",
    style: "modern",
    styleLabel: "Modern German Kitchen",
    styleDescription: "Solid walnut woven cane sideboard, fluted tambour media console and shoe bench, and handcrafted floating ceramic vessel display.",
    estimatedStagingSavingINR: 420000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "modern",
        label: "Modern Matte & Quartz",
        image: "/trick/kitchen-modern.jpg",
        description: "Monolithic quartz island, handleless matte lacquer cabinetry and flush appliances."
      },
      {
        style: "luxury",
        label: "Grand Marble & Brass",
        image: "/trick/kitchen-luxury.jpg",
        description: "Bookmatched Arabescato marble backsplashes, fluted brass accents and wine display."
      },
      {
        style: "scandinavian",
        label: "Scandinavian Light Ash",
        image: "/trick/kitchen-scandinavian.jpg",
        description: "Light ash woodwork, open floating spice shelving and warm ceramic tiles."
      },
    ],
    furnitureItems: [
      {
        id: "rattan-cabinet-01",
        name: "Kyoto 3-Door Solid Walnut & Woven Cane Credenza",
        category: "storage",
        price: 54000,
        originalPrice: 68000,
        currency: "₹",
        brand: "Moku Woodworks",
        image: "/furniture/rattan-3door-shoe-cabinet.png",
        pinPosition: { x: 45, y: 72 },
        dimensions: { width: "155 cm", depth: "40 cm", height: "92 cm" },
        description: "Artisan 3-door sideboard cabinet in solid American walnut with arched cane mesh facade, top soft-close cutlery drawers, and open lower display shelf.",
        inStock: true,
        stockCount: 8,
        deliveryDays: 3,
        rating: 4.9,
        reviewsCount: 51,
        model3DType: "storage",
        defaultMaterial: {
          id: "walnut-cane",
          name: "Solid Walnut & Natural Cane",
          colorHex: "#613e28",
          materialType: "wood",
          roughness: 0.6,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "walnut-cane", name: "Solid Walnut & Natural Cane", colorHex: "#613e28", materialType: "wood", roughness: 0.6, metalness: 0.02 },
          { id: "ebonized-black", name: "Noir Ebonized Wood & Cane", colorHex: "#22201e", materialType: "wood", roughness: 0.5, metalness: 0.05 },
        ],
        features: ["Ventilated Natural Hexagonal Cane Weave", "Soft-Close Drawer Slides", "Open Bottom Shoe/Tray Stash", "Solid Brass Hardware"],
        tags: ["Credenza", "Sideboard", "Cane", "Kitchen & Entryway"],
      },
      {
        id: "fluted-console-02",
        name: "Verona Fluted Walnut Media Console & Bench",
        category: "storage",
        price: 62000,
        originalPrice: 78000,
        currency: "₹",
        brand: "Lumiere Atelier",
        image: "/furniture/fluted-walnut-media-console.png",
        pinPosition: { x: 50, y: 65 },
        dimensions: { width: "185 cm", depth: "45 cm", height: "115 cm" },
        description: "Asymmetric dual-height console featuring vertical fluted tambour solid walnut sliding doors, brushed brass pull bars, and lower shoe rack display.",
        inStock: true,
        stockCount: 4,
        deliveryDays: 4,
        rating: 4.8,
        reviewsCount: 37,
        model3DType: "storage",
        defaultMaterial: {
          id: "fluted-tambour",
          name: "Tambour Fluted Walnut",
          colorHex: "#6a432b",
          materialType: "wood",
          roughness: 0.55,
          metalness: 0.06,
        },
        availableVariants: [
          { id: "fluted-tambour", name: "Tambour Fluted Walnut", colorHex: "#6a432b", materialType: "wood", roughness: 0.55, metalness: 0.06 },
          { id: "smoked-black", name: "Noir Smoked Charcoal Oak", colorHex: "#282522", materialType: "wood", roughness: 0.5, metalness: 0.08 },
        ],
        features: ["Smooth Glide Tambour Slats", "Dual Height Multi-Tier Architecture", "Solid Turned Tapered Legs", "High Acoustic Dampening"],
        tags: ["Media Console", "Fluted Wood", "Credenza", "Storage"],
      },
      {
        id: "ceramic-shelves-03",
        name: "Handcrafted Ceramic Vessel Display on Floating Shelves",
        category: "shelf",
        price: 32000,
        originalPrice: 40000,
        currency: "₹",
        brand: "Atelier Minimal",
        image: "/furniture/ceramic-vessels-floating-shelves.png",
        pinPosition: { x: 75, y: 35 },
        dimensions: { width: "95 cm", depth: "22 cm", height: "110 cm" },
        description: "Pair of live-edge teak floating shelves curated with four museum-grade handmade matte white ceramic vases and sculptural botanical vessels.",
        inStock: true,
        stockCount: 11,
        deliveryDays: 2,
        rating: 4.9,
        reviewsCount: 43,
        model3DType: "shelf",
        defaultMaterial: {
          id: "ceramic-wood",
          name: "Matte White Ceramic & Teak",
          colorHex: "#e8e1d5",
          materialType: "ceramic",
          roughness: 0.85,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "ceramic-wood", name: "Matte White Ceramic & Teak", colorHex: "#e8e1d5", materialType: "ceramic", roughness: 0.85, metalness: 0.02 },
          { id: "terracotta-vessels", name: "Earthy Terracotta & Smoked Oak", colorHex: "#b86749", materialType: "ceramic", roughness: 0.9, metalness: 0.02 },
        ],
        features: ["Includes 4 Hand-Thrown Ceramic Vessels", "Solid Teak Floating Brackets", "Pre-Drilled Mounting Hardware", "Zero-Glare Bisque Finish"],
        tags: ["Floating Shelves", "Ceramics", "Vessels", "Artisan"],
      },
    ],
  },
  {
    id: "outdoor-terrace-lounge",
    name: "Skyline Outdoor Terrace Lounge",
    roomType: "Terrace Lounge",
    category: "outdoor",
    areaSqFt: 450,
    beforeImage: "/trick/outdoor-empty.webp",
    afterImage: "/trick/outdoor-luxury.jpg",
    style: "luxury",
    styleLabel: "Resort Style Outdoor Living",
    styleDescription: "Organic curved floral daybed chaise with solid timber base, slatted all-weather black oak armoire, and handcrafted oval cane credenza.",
    estimatedStagingSavingINR: 350000,
    stagingTurnaroundHours: 24,
    styleVariations: [
      {
        style: "luxury",
        label: "Luxury Resort Lounge",
        image: "/trick/outdoor-luxury.jpg",
        description: "Plush oversized daybeds, concrete fire pit and panoramic sky lounge ambiance."
      },
      {
        style: "modern",
        label: "Modern Minimalist Patio",
        image: "/trick/outdoor-modern.jpg",
        description: "Sleek powder-coated aluminum frames with charcoal quick-dry reticulated foam."
      },
      {
        style: "scandinavian",
        label: "Scandinavian Teak Balcony",
        image: "/trick/outdoor-scandinavian.jpg",
        description: "Natural grade-A teak slats, woven rope weaving and potted olive trees."
      },
    ],
    furnitureItems: [
      {
        id: "curved-chaise-01",
        name: "Elysian Curved Organic Floral Daybed & Walnut Plinth",
        category: "sofa",
        price: 125000,
        originalPrice: 155000,
        currency: "₹",
        brand: "Capri Outdoor Living",
        image: "/furniture/elysian-curved-boucle-chaise.png",
        pinPosition: { x: 50, y: 70 },
        dimensions: { width: "245 cm", depth: "115 cm", height: "72 cm" },
        description: "Sculptural kidney-bean shaped lounge daybed wrapped in stain-resistant floral jacquard linen on a continuous solid walnut plinth base with cylindrical bolster pillows.",
        inStock: true,
        stockCount: 3,
        deliveryDays: 5,
        rating: 4.9,
        reviewsCount: 35,
        model3DType: "sofa",
        defaultMaterial: {
          id: "floral-jacquard",
          name: "Natural Botanical Jacquard Linen",
          colorHex: "#ede3d2",
          materialType: "fabric",
          roughness: 0.85,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "floral-jacquard", name: "Botanical Jacquard Linen", colorHex: "#ede3d2", materialType: "fabric", roughness: 0.85, metalness: 0.02 },
          { id: "sandstone-boucle", name: "Sandstone Weatherproof Bouclé", colorHex: "#ded2bf", materialType: "fabric", roughness: 0.88, metalness: 0.02 },
        ],
        features: ["Kidney-Curved Ergonomic Core", "Solid Walnut Curved Plinth Base", "Includes 2 Bolster & 1 Accent Pillows", "Stain & Water Resistant Coating"],
        tags: ["Daybed", "Chaise Lounge", "Floral", "Terrace"],
      },
      {
        id: "slatted-armoire-02",
        name: "Noir Slatted Black Oak Storage Armoire & Lantern",
        category: "storage",
        price: 76000,
        originalPrice: 95000,
        currency: "₹",
        brand: "Elements Outdoor",
        image: "/furniture/slatted-black-oak-armoire.png",
        pinPosition: { x: 25, y: 65 },
        dimensions: { width: "120 cm", depth: "45 cm", height: "145 cm" },
        description: "Statement tall storage armoire in deep noir ebonized oak featuring breathable vertical slats, integrated interior shelving, and overhead ceramic lantern accent.",
        inStock: true,
        stockCount: 5,
        deliveryDays: 4,
        rating: 5.0,
        reviewsCount: 22,
        model3DType: "storage",
        defaultMaterial: {
          id: "slatted-black",
          name: "Noir Ebonized Slatted Oak",
          colorHex: "#1c1c1e",
          materialType: "wood",
          roughness: 0.45,
          metalness: 0.08,
        },
        availableVariants: [
          { id: "slatted-black", name: "Noir Ebonized Slatted Oak", colorHex: "#1c1c1e", materialType: "wood", roughness: 0.45, metalness: 0.08 },
          { id: "natural-teak", name: "Grade-A Plantation Teak Slats", colorHex: "#8f5b35", materialType: "wood", roughness: 0.6, metalness: 0.02 },
        ],
        features: ["Ventilated Slatted Louvers", "Interior Adjustable Shelving", "Marine-Grade Stainless Hardware", "Solid Tapered Outrigger Legs"],
        tags: ["Armoire", "Slatted Wood", "Cabinet", "Luxury"],
      },
      {
        id: "vintage-cane-credenza-03",
        name: "Artisan Oval Cane Credenza with Ceramic Table Lamp",
        category: "storage",
        price: 68000,
        originalPrice: 86000,
        currency: "₹",
        brand: "Elements Outdoor",
        image: "/furniture/vintage-cane-credenza-lamp.png",
        pinPosition: { x: 75, y: 70 },
        dimensions: { width: "165 cm", depth: "48 cm", height: "135 cm" },
        description: "Curved pill-shaped 4-door credenza featuring circular rattan lattice panels in warm chestnut timber, crowned by a black ceramic urn lamp with wicker shade.",
        inStock: true,
        stockCount: 4,
        deliveryDays: 4,
        rating: 4.9,
        reviewsCount: 28,
        model3DType: "storage",
        defaultMaterial: {
          id: "chestnut-cane",
          name: "Chestnut Wood & Woven Rattan",
          colorHex: "#724125",
          materialType: "wood",
          roughness: 0.6,
          metalness: 0.02,
        },
        availableVariants: [
          { id: "chestnut-cane", name: "Chestnut Wood & Woven Rattan", colorHex: "#724125", materialType: "wood", roughness: 0.6, metalness: 0.02 },
          { id: "blonde-rattan", name: "Natural Blonde Cane & Bleached Ash", colorHex: "#d1be9e", materialType: "wood", roughness: 0.65, metalness: 0.02 },
        ],
        features: ["Pill-Shaped Rounded Ends", "Geometrically Patterned Cane Inlays", "Includes Ceramic Urn & Wicker Lamp", "Ample Dinnerware Storage"],
        tags: ["Credenza", "Rattan", "Chestnut", "Statement Piece"],
      },
    ],
  },
];

export const ADDITIONAL_FURNITURE_CATALOG: FurnitureItem[] = [
  {
    "id": "cook-01-brass-chandelier",
    "name": "Jaipur Hand-Hammered Brass Chandelier & Sconce",
    "category": "lamp",
    "price": 38000,
    "originalPrice": 46000,
    "currency": "₹",
    "brand": "Jaipur Living Studio",
    "image": "/furniture/cook/cook-01-9-beautiful-homes-in-india-that-are-designed-by-wo.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 25
    },
    "dimensions": {
      "width": "65 cm",
      "depth": "65 cm",
      "height": "115 cm"
    },
    "description": "Handcrafted architectural solid brass chandelier with matching fluted sconce accents. Features hand-hammered conical shades that project warm, ambient illumination.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 34,
    "model3DType": "lamp",
    "defaultMaterial": {
      "id": "brushed-brass",
      "name": "Hand-Hammered Antique Brass",
      "colorHex": "#d4af37",
      "materialType": "metal",
      "roughness": 0.35,
      "metalness": 0.85
    },
    "availableVariants": [
      {
        "id": "brushed-brass",
        "name": "Hand-Hammered Antique Brass",
        "colorHex": "#d4af37",
        "materialType": "metal",
        "roughness": 0.35,
        "metalness": 0.85
      },
      {
        "id": "black-iron",
        "name": "Matte Black Wrought Iron",
        "colorHex": "#222222",
        "materialType": "metal",
        "roughness": 0.65,
        "metalness": 0.3
      },
      {
        "id": "champagne-bronze",
        "name": "Champagne Bronze",
        "colorHex": "#a88958",
        "materialType": "metal",
        "roughness": 0.38,
        "metalness": 0.8
      }
    ],
    "features": [
      "Solid Spun Brass",
      "Hand-Hammered Texture",
      "Adjustable Suspension Rod",
      "Dimmable Warm 2700K LED"
    ],
    "tags": [
      "Lighting",
      "Brass",
      "Chandelier",
      "Artisan",
      "Pendant"
    ]
  },
  {
    "id": "cook-02-terrazzo-vanity",
    "name": "Monolithic Terrazzo Double Basin Vanity Credenza",
    "category": "storage",
    "price": 94000,
    "originalPrice": 115000,
    "currency": "₹",
    "brand": "Atelier Terra",
    "image": "/furniture/cook/cook-02-contemporary-_-bathroom.jpeg",
    "pinPosition": {
      "x": 52,
      "y": 55
    },
    "dimensions": {
      "width": "160 cm",
      "depth": "55 cm",
      "height": "85 cm"
    },
    "description": "Seamless cast stone terrazzo double basin floating vanity atop an ebonized solid teak base with concealed push-to-open drawer compartments.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 7,
    "rating": 4.8,
    "reviewsCount": 19,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "cast-terrazzo",
      "name": "Venetian Bianco Terrazzo",
      "colorHex": "#e8e5df",
      "materialType": "ceramic",
      "roughness": 0.4,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "cast-terrazzo",
        "name": "Venetian Bianco Terrazzo",
        "colorHex": "#e8e5df",
        "materialType": "ceramic",
        "roughness": 0.4,
        "metalness": 0.05
      },
      {
        "id": "charcoal-terrazzo",
        "name": "Charcoal Basalt Terrazzo",
        "colorHex": "#3c3d3e",
        "materialType": "ceramic",
        "roughness": 0.45,
        "metalness": 0.05
      },
      {
        "id": "verona-terracotta",
        "name": "Verona Terracotta Terrazzo",
        "colorHex": "#bf6c54",
        "materialType": "ceramic",
        "roughness": 0.42,
        "metalness": 0.05
      }
    ],
    "features": [
      "Integrated Double Basin",
      "Cast Aggregate Terrazzo",
      "Moisture-Sealed Teak Frame",
      "Soft-Close Push Drawers"
    ],
    "tags": [
      "Vanity",
      "Terrazzo",
      "Double Basin",
      "Storage",
      "Bathroom"
    ]
  },
  {
    "id": "cook-03-npk-oval-table",
    "name": "NPK Minimalist Oval Solid Ash Dining Table",
    "category": "table",
    "price": 108000,
    "originalPrice": 132000,
    "currency": "₹",
    "brand": "Studio Minimalist",
    "image": "/furniture/cook/cook-03-dining-area-design-_-npk-residence-_-studio-minim.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "240 cm",
      "depth": "110 cm",
      "height": "76 cm"
    },
    "description": "Sculptural oval dining table crafted in blonde Nordic ash with softened bullnose edges and twin architectural fluted pillar bases.",
    "inStock": true,
    "stockCount": 6,
    "deliveryDays": 6,
    "rating": 4.9,
    "reviewsCount": 42,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "blonde-ash",
      "name": "Nordic Blonde Ash",
      "colorHex": "#e4d3b8",
      "materialType": "wood",
      "roughness": 0.55,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "blonde-ash",
        "name": "Nordic Blonde Ash",
        "colorHex": "#e4d3b8",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.02
      },
      {
        "id": "ebonized-oak",
        "name": "Ebonized Noir Oak",
        "colorHex": "#222120",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "warm-walnut",
        "name": "American Warm Walnut",
        "colorHex": "#523727",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      }
    ],
    "features": [
      "Seats 8-10 Guests",
      "Solid Ash Hardwood",
      "Twin Fluted Pillar Bases",
      "Water-Resistant Matte Finish"
    ],
    "tags": [
      "Dining Table",
      "Oval Table",
      "Solid Ash",
      "Fluted Base",
      "Minimalist"
    ]
  },
  {
    "id": "cook-04-sheesham-console",
    "name": "Archway Solid Sheesham Hallway Console Table",
    "category": "storage",
    "price": 42000,
    "originalPrice": 52000,
    "currency": "₹",
    "brand": "Heritage Crafts India",
    "image": "/furniture/cook/cook-04-hallway-1.jpeg",
    "pinPosition": {
      "x": 48,
      "y": 58
    },
    "dimensions": {
      "width": "135 cm",
      "depth": "40 cm",
      "height": "85 cm"
    },
    "description": "Handcrafted architectural entry console table in rich figured Indian sheesham wood featuring sculptural Roman arch pedestals and brass joint dowels.",
    "inStock": true,
    "stockCount": 9,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 27,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "sheesham-wood",
      "name": "Natural Indian Sheesham",
      "colorHex": "#8c5332",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "sheesham-wood",
        "name": "Natural Indian Sheesham",
        "colorHex": "#8c5332",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "espresso-sheesham",
        "name": "Espresso Dark Sheesham",
        "colorHex": "#3e2417",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      },
      {
        "id": "bleached-teak",
        "name": "Bleached Natural Teak",
        "colorHex": "#cbb493",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.02
      }
    ],
    "features": [
      "Solid Indian Rosewood/Sheesham",
      "Architectural Arched Legs",
      "Solid Brass Accent Fasteners",
      "Slim Hallway Profile"
    ],
    "tags": [
      "Console",
      "Entryway",
      "Sheesham",
      "Arched",
      "Foyer"
    ]
  },
  {
    "id": "cook-05-slatted-entryway-credenza",
    "name": "Slatted Natural Teak Entryway Shoe Credenza",
    "category": "storage",
    "price": 48000,
    "originalPrice": 58000,
    "currency": "₹",
    "brand": "Woodcraft Collective",
    "image": "/furniture/cook/cook-05-hallway.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "150 cm",
      "depth": "42 cm",
      "height": "90 cm"
    },
    "description": "Vertical slatted tambour door storage credenza in solid plantation teak, designed for discreet shoe storage and entryway catch-all organization.",
    "inStock": true,
    "stockCount": 7,
    "deliveryDays": 4,
    "rating": 4.7,
    "reviewsCount": 31,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "natural-teak-slat",
      "name": "Plantation Teak Slats",
      "colorHex": "#b88352",
      "materialType": "wood",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "natural-teak-slat",
        "name": "Plantation Teak Slats",
        "colorHex": "#b88352",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "smoked-walnut-slat",
        "name": "Smoked Walnut Slats",
        "colorHex": "#4a3222",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "bleached-ash-slat",
        "name": "Bleached Ash Slats",
        "colorHex": "#d9cbba",
        "materialType": "wood",
        "roughness": 0.7,
        "metalness": 0.02
      }
    ],
    "features": [
      "Vertical Slatted Louvers",
      "Ventilated Internal Shelves",
      "Holds 16-20 Shoe Pairs",
      "Solid Teak Top Ledge"
    ],
    "tags": [
      "Credenza",
      "Slatted Wood",
      "Shoe Storage",
      "Hallway",
      "Teak"
    ]
  },
  {
    "id": "cook-06-green-marble-pedestal",
    "name": "Verde Guatemala Green Marble Pedestal Basin",
    "category": "storage",
    "price": 88000,
    "originalPrice": 108000,
    "currency": "₹",
    "brand": "Marmo Studio Milano",
    "image": "/furniture/cook/cook-06-luxury-green-marble-pedestal-sink-_-freestanding-s.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "50 cm",
      "depth": "50 cm",
      "height": "92 cm"
    },
    "description": "Hand-carved freestanding monolithic wash basin sculpted from a continuous block of rich Verde Guatemala emerald marble with polished satin finish.",
    "inStock": true,
    "stockCount": 3,
    "deliveryDays": 8,
    "rating": 5,
    "reviewsCount": 15,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "verde-guatemala",
      "name": "Verde Guatemala Marble",
      "colorHex": "#274e3d",
      "materialType": "marble",
      "roughness": 0.25,
      "metalness": 0.1
    },
    "availableVariants": [
      {
        "id": "verde-guatemala",
        "name": "Verde Guatemala Marble",
        "colorHex": "#274e3d",
        "materialType": "marble",
        "roughness": 0.25,
        "metalness": 0.1
      },
      {
        "id": "nero-marquina",
        "name": "Nero Marquina Black Marble",
        "colorHex": "#1c1b1a",
        "materialType": "marble",
        "roughness": 0.22,
        "metalness": 0.12
      },
      {
        "id": "carrara-white",
        "name": "Carrara White Veined Marble",
        "colorHex": "#ecebe9",
        "materialType": "marble",
        "roughness": 0.28,
        "metalness": 0.08
      }
    ],
    "features": [
      "Solid Monolithic Block",
      "Veined Verde Guatemala Marble",
      "Concealed Floor Drainage",
      "Hand-Honed Satin Touch"
    ],
    "tags": [
      "Marble",
      "Pedestal Basin",
      "Green Marble",
      "Luxury",
      "Freestanding Sink"
    ]
  },
  {
    "id": "cook-07-rattan-egg-chair",
    "name": "Riviera Handwoven Outdoor Hanging Rattan Egg Chair",
    "category": "chair",
    "price": 52000,
    "originalPrice": 64000,
    "currency": "₹",
    "brand": "Riviera Resort Living",
    "image": "/furniture/cook/cook-07-luxury-outdoor-hanging-egg-chairs-setup-_-cozy-bac.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "105 cm",
      "depth": "95 cm",
      "height": "195 cm"
    },
    "description": "Organic teardrop hanging cocoon chair hand-woven with all-weather Indonesian rattan, suspended by an antique brass chain from a heavy-gauge iron base.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 52,
    "model3DType": "chair",
    "defaultMaterial": {
      "id": "honey-rattan",
      "name": "Natural Honey Rattan",
      "colorHex": "#c89d66",
      "materialType": "cane",
      "roughness": 0.7,
      "metalness": 0.01
    },
    "availableVariants": [
      {
        "id": "honey-rattan",
        "name": "Natural Honey Rattan",
        "colorHex": "#c89d66",
        "materialType": "cane",
        "roughness": 0.7,
        "metalness": 0.01
      },
      {
        "id": "charcoal-woven",
        "name": "Charcoal Weatherproof Wicker",
        "colorHex": "#353432",
        "materialType": "cane",
        "roughness": 0.75,
        "metalness": 0.02
      },
      {
        "id": "bleached-cane-weave",
        "name": "Bleached Coconut Cane",
        "colorHex": "#e3d3bd",
        "materialType": "cane",
        "roughness": 0.68,
        "metalness": 0.01
      }
    ],
    "features": [
      "UV-Resistant All-Weather Wicker",
      "Solid Cast Iron Stand Included",
      "High-Density Sunbrella Cushion",
      "360° Smooth Swivel"
    ],
    "tags": [
      "Egg Chair",
      "Hanging Chair",
      "Outdoor",
      "Rattan",
      "Swing Chair"
    ]
  },
  {
    "id": "cook-08-haveli-dining-table",
    "name": "Haveli Solid Teak Courtyard Dining Table",
    "category": "table",
    "price": 125000,
    "originalPrice": 155000,
    "currency": "₹",
    "brand": "Haveli Heritage Artisans",
    "image": "/furniture/cook/cook-08-modern-indian-dining-room-decor-indoor-courtyard.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 62
    },
    "dimensions": {
      "width": "260 cm",
      "depth": "105 cm",
      "height": "76 cm"
    },
    "description": "Substantial courtyard dining table handcrafted from reclaimed century-old teak planks with traditional mortise-and-tenon breadboard joinery.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 7,
    "rating": 4.9,
    "reviewsCount": 38,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "aged-teak",
      "name": "Aged Courtyard Teak",
      "colorHex": "#825a36",
      "materialType": "wood",
      "roughness": 0.72,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "aged-teak",
        "name": "Aged Courtyard Teak",
        "colorHex": "#825a36",
        "materialType": "wood",
        "roughness": 0.72,
        "metalness": 0.02
      },
      {
        "id": "dark-walnut-aged",
        "name": "Aged Dark Walnut",
        "colorHex": "#452d1d",
        "materialType": "wood",
        "roughness": 0.68,
        "metalness": 0.02
      },
      {
        "id": "weathered-grey-teak",
        "name": "Weathered Courtyard Grey",
        "colorHex": "#8e867b",
        "materialType": "wood",
        "roughness": 0.78,
        "metalness": 0.02
      }
    ],
    "features": [
      "Reclaimed 100-Year Teak",
      "Hand-Chiseled Breadboard Ends",
      "Seats 10 Comfortably",
      "Natural Beeswax Finish"
    ],
    "tags": [
      "Dining Table",
      "Teak Wood",
      "Courtyard",
      "Heritage",
      "Rustic Luxury"
    ]
  },
  {
    "id": "cook-09-teak-wardrobe",
    "name": "Modern Solid Teak 3-Door Minimalist Wardrobe",
    "category": "storage",
    "price": 112000,
    "originalPrice": 138000,
    "currency": "₹",
    "brand": "Nordic Plank Studio",
    "image": "/furniture/cook/cook-09-modern-solid-wood-wardrobe-minimalist-bedroom-furn.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "180 cm",
      "depth": "60 cm",
      "height": "210 cm"
    },
    "description": "Clean-lined 3-door solid teak armoire wardrobe featuring integrated finger pulls, interior cedar lining, and modular hanging rails.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 6,
    "rating": 4.8,
    "reviewsCount": 29,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "plantation-teak-solid",
      "name": "Solid Plantation Teak",
      "colorHex": "#aa7a48",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "plantation-teak-solid",
        "name": "Solid Plantation Teak",
        "colorHex": "#aa7a48",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "ebonized-ash-solid",
        "name": "Ebonized Black Ash",
        "colorHex": "#272524",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      },
      {
        "id": "nordic-white-oak-solid",
        "name": "Nordic White Oak",
        "colorHex": "#c8b79d",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      }
    ],
    "features": [
      "Solid Teak Construction",
      "Aromatic Cedar Backing",
      "Full Soft-Close European Hinges",
      "Built-In Interior LED Lighting"
    ],
    "tags": [
      "Wardrobe",
      "Armoire",
      "Solid Teak",
      "Bedroom Storage",
      "Minimalist"
    ]
  },
  {
    "id": "cook-10-royal-teak-jhula",
    "name": "Royal Courtyard Solid Teak Reversible Swing (Jhula)",
    "category": "chair",
    "price": 135000,
    "originalPrice": 165000,
    "currency": "₹",
    "brand": "Heritage Royal Craft",
    "image": "/furniture/cook/cook-10-modern-traditional-indian-living-room-with-wooden-.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "190 cm",
      "depth": "85 cm",
      "height": "205 cm"
    },
    "description": "Mastercrafted traditional Indian indoor swing featuring solid carved teak backrest, brass chain links, and plush dual-sided velvet cushion seat.",
    "inStock": true,
    "stockCount": 3,
    "deliveryDays": 7,
    "rating": 5,
    "reviewsCount": 68,
    "model3DType": "chair",
    "defaultMaterial": {
      "id": "carved-teak-brass",
      "name": "Polished Teak & Cast Brass",
      "colorHex": "#854924",
      "materialType": "wood",
      "roughness": 0.58,
      "metalness": 0.3
    },
    "availableVariants": [
      {
        "id": "carved-teak-brass",
        "name": "Polished Teak & Cast Brass",
        "colorHex": "#854924",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.3
      },
      {
        "id": "antique-walnut-bronze",
        "name": "Antique Walnut & Bronze",
        "colorHex": "#452d1d",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.28
      },
      {
        "id": "sheesham-silver",
        "name": "Sheesham & Antique Pewter",
        "colorHex": "#6c3c1e",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.25
      }
    ],
    "features": [
      "Solid Handcrafted Teak",
      "Forged Brass Link Chains",
      "Reversible Dual-Sided Backrest",
      "Holds Up to 350 kg"
    ],
    "tags": [
      "Jhula",
      "Swing",
      "Teak Wood",
      "Living Room",
      "Traditional",
      "Indian Heritage"
    ]
  },
  {
    "id": "cook-11-modern-luxury-jhula",
    "name": "Atelier Modern Luxury Reversible Swing Jhula",
    "category": "chair",
    "price": 148000,
    "originalPrice": 180000,
    "currency": "₹",
    "brand": "Atelier Woodworks",
    "image": "/furniture/cook/cook-11-modern-luxury-wooden-reversible-swing-jhula-for-ho.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 52
    },
    "dimensions": {
      "width": "200 cm",
      "depth": "90 cm",
      "height": "210 cm"
    },
    "description": "Contemporary interpretation of the royal Indian swing with floating minimal armrests, heavy brass ceiling suspension rosettes, and bouclé upholstery.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 7,
    "rating": 4.9,
    "reviewsCount": 46,
    "model3DType": "chair",
    "defaultMaterial": {
      "id": "walnut-velvet-swing",
      "name": "American Walnut & Ivory Bouclé",
      "colorHex": "#523727",
      "materialType": "wood",
      "roughness": 0.55,
      "metalness": 0.25
    },
    "availableVariants": [
      {
        "id": "walnut-velvet-swing",
        "name": "American Walnut & Ivory Bouclé",
        "colorHex": "#523727",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.25
      },
      {
        "id": "teak-royal-teal",
        "name": "Burma Teak & Deep Teal Velvet",
        "colorHex": "#1a4d52",
        "materialType": "fabric",
        "roughness": 0.58,
        "metalness": 0.2
      },
      {
        "id": "ebonized-mustard",
        "name": "Ebonized Oak & Mustard Wool",
        "colorHex": "#cfa53e",
        "materialType": "fabric",
        "roughness": 0.6,
        "metalness": 0.2
      }
    ],
    "features": [
      "Architectural Floating Profile",
      "Heavy Ceiling Anchor System",
      "High-Resilience Latex Seating",
      "Silent Bearing Swivel Hooks"
    ],
    "tags": [
      "Jhula",
      "Luxury Swing",
      "Indoor Swing",
      "Designer Furniture",
      "Boucle"
    ]
  },
  {
    "id": "cook-12-freestanding-bookshelf",
    "name": "Arcadia Multi-Tier Freestanding Bookshelf & Cabinet",
    "category": "shelf",
    "price": 68000,
    "originalPrice": 84000,
    "currency": "₹",
    "brand": "Arcadia Design Co.",
    "image": "/furniture/cook/cook-12-multi-tier-freestanding-bookshelf-with-doors-and-d.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "120 cm",
      "depth": "40 cm",
      "height": "195 cm"
    },
    "description": "Multi-tiered open display bookcase with lower fluted dual cabinets and solid brass hardware. Ideal for curated book collections and ceramics.",
    "inStock": true,
    "stockCount": 7,
    "deliveryDays": 5,
    "rating": 4.8,
    "reviewsCount": 33,
    "model3DType": "shelf",
    "defaultMaterial": {
      "id": "fluted-oak-shelf",
      "name": "Natural European Oak",
      "colorHex": "#cbb493",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "fluted-oak-shelf",
        "name": "Natural European Oak",
        "colorHex": "#cbb493",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.05
      },
      {
        "id": "smoked-walnut-shelf",
        "name": "Smoked American Walnut",
        "colorHex": "#483222",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.05
      },
      {
        "id": "matte-black-shelf",
        "name": "Matte Ebonized Ash",
        "colorHex": "#222120",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.04
      }
    ],
    "features": [
      "5 Tier Heavy-Load Shelves",
      "Dual Soft-Close Lower Cabinets",
      "Brushed Brass Bar Pulls",
      "Wall Anti-Tip Anchors Included"
    ],
    "tags": [
      "Bookshelf",
      "Display Unit",
      "Cabinet",
      "Living Room",
      "Storage"
    ]
  },
  {
    "id": "cook-13-traditional-carved-jhula",
    "name": "Imperial Hand-Carved Peacock Wooden Jhula Swing",
    "category": "chair",
    "price": 155000,
    "originalPrice": 190000,
    "currency": "₹",
    "brand": "Rajasthan Heritage Woodcraft",
    "image": "/furniture/cook/cook-13-traditional-wooden-jhula-swing-indoors-elegant-ind.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "205 cm",
      "depth": "90 cm",
      "height": "215 cm"
    },
    "description": "Magnificent hand-carved heritage jhula featuring intricate peacock engravings, solid brass link chains with elephant finials, and silk brocade cushion.",
    "inStock": true,
    "stockCount": 2,
    "deliveryDays": 8,
    "rating": 5,
    "reviewsCount": 59,
    "model3DType": "chair",
    "defaultMaterial": {
      "id": "heritage-carved-wood",
      "name": "Hand-Carved Sheesham Wood",
      "colorHex": "#6e3a1f",
      "materialType": "wood",
      "roughness": 0.65,
      "metalness": 0.35
    },
    "availableVariants": [
      {
        "id": "heritage-carved-wood",
        "name": "Hand-Carved Sheesham Wood",
        "colorHex": "#6e3a1f",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.35
      },
      {
        "id": "antique-golden-teak",
        "name": "Antique Golden Teak",
        "colorHex": "#8f5529",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.38
      },
      {
        "id": "royal-rosewood",
        "name": "Royal Indian Rosewood",
        "colorHex": "#451e12",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.3
      }
    ],
    "features": [
      "Hand-Carved Peacock Motifs",
      "Cast Brass Chains with Finials",
      "Brocade Silk Upholstered Seat",
      "Generational Heirloom Quality"
    ],
    "tags": [
      "Jhula",
      "Carved Swing",
      "Heritage",
      "Brass Chains",
      "Statement Piece",
      "Royal Indian"
    ]
  },
  {
    "id": "cook-14-glass-rattan-wardrobe",
    "name": "Fluted Glass & Natural Rattan 2-Door Designer Armoire",
    "category": "storage",
    "price": 86000,
    "originalPrice": 105000,
    "currency": "₹",
    "brand": "Kobenhavn Studio",
    "image": "/furniture/cook/cook-14-wooden-wardrobe-with-glass-rattan-modern-bedroom-s.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "115 cm",
      "depth": "58 cm",
      "height": "190 cm"
    },
    "description": "Architectural wardrobe combining ribbed fluted glass panels with woven natural rattan lower doors and warm oak framework.",
    "inStock": true,
    "stockCount": 6,
    "deliveryDays": 5,
    "rating": 4.8,
    "reviewsCount": 24,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "oak-fluted-glass",
      "name": "Natural Oak & Fluted Glass",
      "colorHex": "#d1bc9e",
      "materialType": "wood",
      "roughness": 0.5,
      "metalness": 0.08
    },
    "availableVariants": [
      {
        "id": "oak-fluted-glass",
        "name": "Natural Oak & Fluted Glass",
        "colorHex": "#d1bc9e",
        "materialType": "wood",
        "roughness": 0.5,
        "metalness": 0.08
      },
      {
        "id": "smoked-walnut-frosted",
        "name": "Smoked Walnut & Frosted Glass",
        "colorHex": "#4a3222",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.06
      },
      {
        "id": "ebonized-oak-fluted",
        "name": "Ebonized Oak & Fluted Glass",
        "colorHex": "#222120",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.05
      }
    ],
    "features": [
      "Ribbed Moru Tempered Glass",
      "Natural Hexagonal Woven Cane",
      "Solid White Oak Frame",
      "Internal Hanging Rail & Drawers"
    ],
    "tags": [
      "Armoire",
      "Wardrobe",
      "Fluted Glass",
      "Rattan",
      "Bedroom"
    ]
  },
  {
    "id": "cook-15-boho-cane-wardrobe",
    "name": "Boho Natural Cane & Mango Wood 2-Door Wardrobe",
    "category": "storage",
    "price": 72000,
    "originalPrice": 88000,
    "currency": "₹",
    "brand": "Boheme Living",
    "image": "/furniture/cook/cook-15-wooden-wardrobe-with-rattan-doors-modern-boho-bedr.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "110 cm",
      "depth": "56 cm",
      "height": "185 cm"
    },
    "description": "Boho chic 2-door wardrobe with full hexagonal woven cane mesh door fronts, rounded corner profiles, and solid brass orb pulls.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 37,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "mango-cane",
      "name": "Natural Mango Wood & Cane",
      "colorHex": "#c59f71",
      "materialType": "cane",
      "roughness": 0.68,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "mango-cane",
        "name": "Natural Mango Wood & Cane",
        "colorHex": "#c59f71",
        "materialType": "cane",
        "roughness": 0.68,
        "metalness": 0.02
      },
      {
        "id": "whitewashed-mango",
        "name": "Whitewashed Mango & Cane",
        "colorHex": "#dfd2bf",
        "materialType": "cane",
        "roughness": 0.7,
        "metalness": 0.02
      },
      {
        "id": "charcoal-mango-cane",
        "name": "Charcoal Wood & Golden Cane",
        "colorHex": "#2f2c28",
        "materialType": "cane",
        "roughness": 0.65,
        "metalness": 0.05
      }
    ],
    "features": [
      "Full Cane Door Insets",
      "Solid Mango Wood Structure",
      "Brass Ball Pulls",
      "Breathable Ventilated Storage"
    ],
    "tags": [
      "Wardrobe",
      "Cane Furniture",
      "Boho",
      "Bedroom",
      "Natural Rattan"
    ]
  },
  {
    "id": "cook-16-walnut-media-credenza",
    "name": "Kensington Walnut Low-Profile Media Credenza",
    "category": "storage",
    "price": 62000,
    "originalPrice": 76000,
    "currency": "₹",
    "brand": "Kensington Crafted",
    "image": "/furniture/cook/cook-16-_-10.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 65
    },
    "dimensions": {
      "width": "200 cm",
      "depth": "45 cm",
      "height": "52 cm"
    },
    "description": "Low-profile media sideboard crafted in American walnut with slatted acoustic sliding screens, cable ventilation cutouts, and bronze-tipped legs.",
    "inStock": true,
    "stockCount": 9,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 48,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "kensington-walnut",
      "name": "American Walnut & Bronze",
      "colorHex": "#533827",
      "materialType": "wood",
      "roughness": 0.58,
      "metalness": 0.1
    },
    "availableVariants": [
      {
        "id": "kensington-walnut",
        "name": "American Walnut & Bronze",
        "colorHex": "#533827",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.1
      },
      {
        "id": "smoked-oak-media",
        "name": "Smoked Rift Oak",
        "colorHex": "#3f2f24",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.08
      },
      {
        "id": "bleached-ash-media",
        "name": "Bleached Ash & Brass",
        "colorHex": "#d6c3aa",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.1
      }
    ],
    "features": [
      "Acoustically Transparent Slats",
      "Integrated Cable Management",
      "Accommodates up to 85\" TV",
      "Solid Turned Walnut Legs"
    ],
    "tags": [
      "Media Console",
      "TV Credenza",
      "Walnut",
      "Slatted",
      "Low Profile"
    ]
  },
  {
    "id": "cook-17-cane-room-divider",
    "name": "Botanical Woven Jute & Cane 3-Panel Room Divider",
    "category": "decor",
    "price": 29000,
    "originalPrice": 36000,
    "currency": "₹",
    "brand": "Artisan Loom Works",
    "image": "/furniture/cook/cook-17-_-11.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "165 cm",
      "depth": "4 cm",
      "height": "180 cm"
    },
    "description": "Three-panel folding screen divider handwoven from raw jute, rattan cane webbing, and framed in solid steam-bent birch.",
    "inStock": true,
    "stockCount": 11,
    "deliveryDays": 3,
    "rating": 4.7,
    "reviewsCount": 22,
    "model3DType": "decor",
    "defaultMaterial": {
      "id": "woven-jute-birch",
      "name": "Natural Jute & Birch",
      "colorHex": "#d6be9a",
      "materialType": "cane",
      "roughness": 0.75,
      "metalness": 0.01
    },
    "availableVariants": [
      {
        "id": "woven-jute-birch",
        "name": "Natural Jute & Birch",
        "colorHex": "#d6be9a",
        "materialType": "cane",
        "roughness": 0.75,
        "metalness": 0.01
      },
      {
        "id": "espresso-cane-screen",
        "name": "Espresso Steam-Bent Frame",
        "colorHex": "#392518",
        "materialType": "cane",
        "roughness": 0.7,
        "metalness": 0.02
      },
      {
        "id": "bleached-rattan-screen",
        "name": "Bleached Natural Rattan",
        "colorHex": "#e8dac5",
        "materialType": "cane",
        "roughness": 0.72,
        "metalness": 0.01
      }
    ],
    "features": [
      "3-Way Brass Reversible Hinges",
      "Handwoven Jute Webbing",
      "Lightweight & Portable",
      "Creates Instant Privacy"
    ],
    "tags": [
      "Room Divider",
      "Folding Screen",
      "Cane",
      "Jute",
      "Partition",
      "Decor"
    ]
  },
  {
    "id": "cook-18-walnut-sectional-daybed",
    "name": "Zenith Low-Slung Walnut Platform Sectional Daybed",
    "category": "sofa",
    "price": 128000,
    "originalPrice": 156000,
    "currency": "₹",
    "brand": "Zenith Form Studio",
    "image": "/furniture/cook/cook-18-_-12.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 62
    },
    "dimensions": {
      "width": "270 cm",
      "depth": "140 cm",
      "height": "72 cm"
    },
    "description": "Low-slung minimalist daybed sectional featuring an extended solid walnut plinth with integrated corner ledge, fitted with oatmeal linen cushions.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 6,
    "rating": 4.9,
    "reviewsCount": 39,
    "model3DType": "sofa",
    "defaultMaterial": {
      "id": "walnut-oatmeal-linen",
      "name": "American Walnut & Oatmeal Linen",
      "colorHex": "#483222",
      "materialType": "fabric",
      "roughness": 0.62,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "walnut-oatmeal-linen",
        "name": "American Walnut & Oatmeal Linen",
        "colorHex": "#483222",
        "materialType": "fabric",
        "roughness": 0.62,
        "metalness": 0.02
      },
      {
        "id": "ebonized-ash-tweed",
        "name": "Ebonized Ash & Charcoal Tweed",
        "colorHex": "#2b2927",
        "materialType": "fabric",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "natural-oak-cream-boucle",
        "name": "Natural Oak & Cream Bouclé",
        "colorHex": "#f0ece4",
        "materialType": "fabric",
        "roughness": 0.6,
        "metalness": 0.02
      }
    ],
    "features": [
      "Extended Walnut Step Plinth",
      "Multi-Layered High-Resilience Foam",
      "Integrated Side Table Ledge",
      "Removable Washable Covers"
    ],
    "tags": [
      "Sectional",
      "Daybed",
      "Walnut Plinth",
      "Low-Profile Sofa",
      "Lounge"
    ]
  },
  {
    "id": "cook-19-oak-circular-table",
    "name": "Atelier Solid Oak Circular Ribbed Pedestal Dining Table",
    "category": "table",
    "price": 89000,
    "originalPrice": 110000,
    "currency": "₹",
    "brand": "Atelier Scandinavian",
    "image": "/furniture/cook/cook-19-_-13.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "140 cm",
      "depth": "140 cm",
      "height": "76 cm"
    },
    "description": "Round 6-seater dining table sculpted from solid white oak, featuring a massive fluted ribbed cylindrical pedestal base.",
    "inStock": true,
    "stockCount": 7,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 44,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "ribbed-white-oak",
      "name": "Ribbed European White Oak",
      "colorHex": "#d0be9f",
      "materialType": "wood",
      "roughness": 0.58,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "ribbed-white-oak",
        "name": "Ribbed European White Oak",
        "colorHex": "#d0be9f",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "smoked-walnut-pedestal",
        "name": "Smoked American Walnut",
        "colorHex": "#4e3525",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.02
      },
      {
        "id": "noir-lacquered-oak",
        "name": "Noir Ebonized Fluted Oak",
        "colorHex": "#1f1e1d",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      }
    ],
    "features": [
      "Solid European White Oak",
      "Massive Fluted Ribbed Pedestal",
      "Chamfered Round Edge",
      "Seats 6 Guests Elegantly"
    ],
    "tags": [
      "Round Table",
      "Dining Table",
      "Pedestal Table",
      "Fluted Wood",
      "Oak"
    ]
  },
  {
    "id": "cook-20-ash-cane-armchair",
    "name": "Modernist Ash Dining Armchair with Hexagonal Cane Back",
    "category": "chair",
    "price": 26000,
    "originalPrice": 33000,
    "currency": "₹",
    "brand": "Nordic Craft House",
    "image": "/furniture/cook/cook-20-_-14.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "58 cm",
      "depth": "56 cm",
      "height": "82 cm"
    },
    "description": "Sculptural dining armchair in bent ash wood with double-woven hexagonal cane backrest and high-density upholstered linen seat.",
    "inStock": true,
    "stockCount": 14,
    "deliveryDays": 3,
    "rating": 4.8,
    "reviewsCount": 36,
    "model3DType": "chair",
    "defaultMaterial": {
      "id": "bent-ash-cane",
      "name": "Bent Ash Wood & Natural Cane",
      "colorHex": "#cfbfa6",
      "materialType": "cane",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "bent-ash-cane",
        "name": "Bent Ash Wood & Natural Cane",
        "colorHex": "#cfbfa6",
        "materialType": "cane",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "smoked-walnut-cane-chair",
        "name": "Smoked Walnut & Honey Cane",
        "colorHex": "#4b3221",
        "materialType": "cane",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "matte-black-cane-chair",
        "name": "Matte Black Ash & Natural Cane",
        "colorHex": "#222120",
        "materialType": "cane",
        "roughness": 0.65,
        "metalness": 0.02
      }
    ],
    "features": [
      "Steam-Bent Solid Ash",
      "Traditional Woven Cane Back",
      "High-Density Foam Seat",
      "Ergonomic Lumbar Curve"
    ],
    "tags": [
      "Dining Chair",
      "Armchair",
      "Cane Back",
      "Ash Wood",
      "Modernist"
    ]
  },
  {
    "id": "cook-21-arched-alcove-bookshelf",
    "name": "Arched Alcove Bookshelf & Floating Display Niche",
    "category": "shelf",
    "price": 76000,
    "originalPrice": 95000,
    "currency": "₹",
    "brand": "Architectural Niche Co.",
    "image": "/furniture/cook/cook-21-_-4.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 48
    },
    "dimensions": {
      "width": "130 cm",
      "depth": "38 cm",
      "height": "220 cm"
    },
    "description": "Recessed architectural arched shelving unit in smoked teak with integrated LED channel lighting and display pedestals for ceramics and art.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 7,
    "rating": 4.9,
    "reviewsCount": 26,
    "model3DType": "shelf",
    "defaultMaterial": {
      "id": "smoked-teak-arch",
      "name": "Smoked Plantation Teak",
      "colorHex": "#68482f",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "smoked-teak-arch",
        "name": "Smoked Plantation Teak",
        "colorHex": "#68482f",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.05
      },
      {
        "id": "limewashed-ash-arch",
        "name": "Limewashed Natural Ash",
        "colorHex": "#d9cab8",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "ebonized-walnut-arch",
        "name": "Ebonized Noir Walnut",
        "colorHex": "#282320",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.04
      }
    ],
    "features": [
      "Graceful Roman Arch Crest",
      "Integrated Warm LED Diffusers",
      "Concealed Wall Attachment System",
      "5 Heavy Capacity Display Tiers"
    ],
    "tags": [
      "Arched Shelf",
      "Bookshelf",
      "Wall Niche",
      "Display",
      "Architectural"
    ]
  },
  {
    "id": "cook-22-cane-wardrobe-almirah",
    "name": "Serena Natural Cane & Oak 4-Door Designer Almirah (Wardrobe)",
    "category": "storage",
    "price": 114000,
    "originalPrice": 140000,
    "currency": "₹",
    "brand": "Serena Bedroom Studio",
    "image": "/furniture/cook/cook-22-_-5.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "200 cm",
      "depth": "65 cm",
      "height": "240 cm"
    },
    "description": "Floor-to-ceiling 4-door bedroom almirah featuring double-woven hexagonal cane door panels, natural oak frame, integrated vanity dressing alcove, and internal cedar wardrobe compartments.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 5,
    "rating": 5,
    "reviewsCount": 51,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "natural-cane-oak",
      "name": "Natural Hex Cane & European Oak",
      "colorHex": "#c8a575",
      "materialType": "cane",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "natural-cane-oak",
        "name": "Natural Hex Cane & European Oak",
        "colorHex": "#c8a575",
        "materialType": "cane",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "ebonized-cane-almirah",
        "name": "Ebonized Noir Oak & Cane",
        "colorHex": "#282523",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      },
      {
        "id": "bleached-ash-cane-almirah",
        "name": "Bleached Nordic Ash & Cane",
        "colorHex": "#d9cbba",
        "materialType": "wood",
        "roughness": 0.68,
        "metalness": 0.02
      }
    ],
    "features": [
      "Floor-to-Ceiling 4-Door Almirah",
      "Hand-Woven Natural Hexagonal Cane Panels",
      "Integrated Dressing Vanity Alcove",
      "Full Soft-Close European Concealed Hinges",
      "Internal Cedar Shelving & Hanging Rails"
    ],
    "tags": [
      "Almirah",
      "Wardrobe",
      "Cane Wardrobe",
      "Bedroom Storage",
      "Solid Wood",
      "Designer Almirah"
    ]
  },
  {
    "id": "cook-23-kyoto-storage-bench",
    "name": "Kyoto Low-Profile Ebonized Oak Storage Bench & Chest",
    "category": "storage",
    "price": 38000,
    "originalPrice": 47000,
    "currency": "₹",
    "brand": "Kyoto Minka Crafts",
    "image": "/furniture/cook/cook-23-_-6.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 65
    },
    "dimensions": {
      "width": "140 cm",
      "depth": "45 cm",
      "height": "46 cm"
    },
    "description": "Japanese-inspired entryway and bed-end storage chest in ebonized white oak with traditional sliding lattice panel and linen-topped seat.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 29,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "ebonized-oak-bench",
      "name": "Ebonized Japanese Oak",
      "colorHex": "#282624",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "ebonized-oak-bench",
        "name": "Ebonized Japanese Oak",
        "colorHex": "#282624",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "natural-hinoki-wood",
        "name": "Natural Hinoki Cypress",
        "colorHex": "#e3d2be",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.01
      },
      {
        "id": "smoked-chestnut-wood",
        "name": "Smoked Chestnut Timber",
        "colorHex": "#543b2b",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      }
    ],
    "features": [
      "Sliding Shoji Lattice Screen",
      "Holds 180 kg Seating Weight",
      "Concealed Deep Storage Chest",
      "Oatmeal Linen Cushion Included"
    ],
    "tags": [
      "Storage Bench",
      "Bed Bench",
      "Japandi",
      "Shoe Bench",
      "Ebonized Oak"
    ]
  },
  {
    "id": "cook-24-slatted-shoe-wardrobe",
    "name": "Tall Slatted Timber Shoe & Cloakroom Wardrobe Unit",
    "category": "storage",
    "price": 79000,
    "originalPrice": 98000,
    "currency": "₹",
    "brand": "Timberline Architectural",
    "image": "/furniture/cook/cook-24-_-7.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "125 cm",
      "depth": "48 cm",
      "height": "215 cm"
    },
    "description": "Full-height vertical slatted entryway wardrobe featuring tiered shoe shelving, jacket hooks, and full-length dressing mirror.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 6,
    "rating": 4.9,
    "reviewsCount": 31,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "vertical-slat-timber",
      "name": "Natural Honey Timber Slats",
      "colorHex": "#b48a5c",
      "materialType": "wood",
      "roughness": 0.62,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "vertical-slat-timber",
        "name": "Natural Honey Timber Slats",
        "colorHex": "#b48a5c",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.05
      },
      {
        "id": "ebonized-ash-cloak",
        "name": "Ebonized Black Ash Slats",
        "colorHex": "#242221",
        "materialType": "wood",
        "roughness": 0.64,
        "metalness": 0.04
      },
      {
        "id": "whitewashed-pine-cloak",
        "name": "Whitewashed Nordic Pine",
        "colorHex": "#d8cdc0",
        "materialType": "wood",
        "roughness": 0.68,
        "metalness": 0.02
      }
    ],
    "features": [
      "Full Height Slat Louvers",
      "Integrated Beveled Mirror",
      "6 Solid Brass Coat Pegs",
      "Tiered Slanted Shoe Racks"
    ],
    "tags": [
      "Entryway Wardrobe",
      "Shoe Cabinet",
      "Slatted Timber",
      "Cloakroom",
      "Storage"
    ]
  },
  {
    "id": "cook-25-modular-corner-bookshelf",
    "name": "Modular Tiered Corner Bookshelf & Wall Work Ledge",
    "category": "shelf",
    "price": 49000,
    "originalPrice": 61000,
    "currency": "₹",
    "brand": "Moduform Studio",
    "image": "/furniture/cook/cook-25-_-8.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "150 cm",
      "depth": "35 cm",
      "height": "185 cm"
    },
    "description": "Asymmetrical modular corner shelving unit with floating horizontal work desk ledge, crafted in solid Baltic birch plywood with exposed beveled ply edges.",
    "inStock": true,
    "stockCount": 7,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 28,
    "model3DType": "shelf",
    "defaultMaterial": {
      "id": "baltic-birch-ply",
      "name": "Exposed-Core Baltic Birch",
      "colorHex": "#e3d2b7",
      "materialType": "wood",
      "roughness": 0.52,
      "metalness": 0.01
    },
    "availableVariants": [
      {
        "id": "baltic-birch-ply",
        "name": "Exposed-Core Baltic Birch",
        "colorHex": "#e3d2b7",
        "materialType": "wood",
        "roughness": 0.52,
        "metalness": 0.01
      },
      {
        "id": "walnut-veneer-ply",
        "name": "American Walnut Veneer",
        "colorHex": "#4d3423",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.02
      },
      {
        "id": "matte-graphite-ply",
        "name": "Matte Graphite Laminate",
        "colorHex": "#353839",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.03
      }
    ],
    "features": [
      "Corner Space Optimizer",
      "Floating Laptop Work Ledge",
      "Exposed Architectural Bevels",
      "Concealed Wall Cleat Mounting"
    ],
    "tags": [
      "Corner Bookshelf",
      "Wall Shelf",
      "Modular Shelf",
      "Desk Ledge",
      "Birch"
    ]
  },
  {
    "id": "cook-26-botanical-planter-credenza",
    "name": "Botanical Planter Credenza with Brushed Brass Trough",
    "category": "storage",
    "price": 58000,
    "originalPrice": 72000,
    "currency": "₹",
    "brand": "Verdant Living Designs",
    "image": "/furniture/cook/cook-26-_-9.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "160 cm",
      "depth": "42 cm",
      "height": "78 cm"
    },
    "description": "Biophilic interior credenza with 3 soft-closing storage bays and an integrated top watertight brass trough for live indoor plants and flora.",
    "inStock": true,
    "stockCount": 6,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 35,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "brass-trough-oak",
      "name": "Brushed Brass & Natural Oak",
      "colorHex": "#c8ae89",
      "materialType": "metal",
      "roughness": 0.4,
      "metalness": 0.6
    },
    "availableVariants": [
      {
        "id": "brass-trough-oak",
        "name": "Brushed Brass & Natural Oak",
        "colorHex": "#c8ae89",
        "materialType": "metal",
        "roughness": 0.4,
        "metalness": 0.6
      },
      {
        "id": "black-trough-walnut",
        "name": "Matte Black & American Walnut",
        "colorHex": "#4b3322",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.2
      },
      {
        "id": "champagne-white-marble",
        "name": "Champagne Brass & Calacatta",
        "colorHex": "#eae5dd",
        "materialType": "marble",
        "roughness": 0.35,
        "metalness": 0.4
      }
    ],
    "features": [
      "Watertight Heavy Brass Trough",
      "3 Push-to-Open Storage Bays",
      "Integrated Drainage Insert",
      "Biophilic Home Design"
    ],
    "tags": [
      "Planter Credenza",
      "Sideboard",
      "Brass Trough",
      "Biophilic",
      "Indoor Plants"
    ]
  },
  {
    "id": "cook-27-starck-countertop-basin",
    "name": "Minimalist Ceramic Countertop Basin on Solid Teak Frame",
    "category": "storage",
    "price": 46000,
    "originalPrice": 57000,
    "currency": "₹",
    "brand": "Duravit by Starck",
    "image": "/furniture/cook/cook-27-me-by-starck-handrinse-basin-designer-counter-top-.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "70 cm",
      "depth": "48 cm",
      "height": "88 cm"
    },
    "description": "Architectural bathroom vanity featuring a matte white glazed ceramic countertop handrinse basin set upon a geometric solid plantation teak frame with towel rung.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 22,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "matte-white-ceramic-teak",
      "name": "Matte White Ceramic & Teak",
      "colorHex": "#f0eeea",
      "materialType": "ceramic",
      "roughness": 0.28,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "matte-white-ceramic-teak",
        "name": "Matte White Ceramic & Teak",
        "colorHex": "#f0eeea",
        "materialType": "ceramic",
        "roughness": 0.28,
        "metalness": 0.02
      },
      {
        "id": "matte-anthracite-walnut",
        "name": "Matte Anthracite & Walnut",
        "colorHex": "#373737",
        "materialType": "ceramic",
        "roughness": 0.35,
        "metalness": 0.05
      },
      {
        "id": "travertine-brass-vanity",
        "name": "Honed Travertine & Brass",
        "colorHex": "#dfd2be",
        "materialType": "marble",
        "roughness": 0.45,
        "metalness": 0.3
      }
    ],
    "features": [
      "Matte Glazed Sanitary Ceramic",
      "Water-Repellent Teak Base",
      "Integrated Towel Rail",
      "German Designer Hardware"
    ],
    "tags": [
      "Bathroom Basin",
      "Countertop Sink",
      "Teak Vanity",
      "Minimalist",
      "Washstand"
    ]
  },
  {
    "id": "cook-28-milano-dining-set",
    "name": "Milano Contemporary 8-Seater Smoked Oak Dining Set",
    "category": "table",
    "price": 142000,
    "originalPrice": 175000,
    "currency": "₹",
    "brand": "Milano Casa Contemporanea",
    "image": "/furniture/cook/cook-28-modern-style-dining-area-interior-design.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "260 cm",
      "depth": "105 cm",
      "height": "76 cm"
    },
    "description": "Italian contemporary 8-seater dining table in smoked rift-cut oak with recessed brass shadow lines, paired with sculpted upholstered dining chairs.",
    "inStock": true,
    "stockCount": 3,
    "deliveryDays": 7,
    "rating": 5,
    "reviewsCount": 41,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "smoked-oak-brass",
      "name": "Rift-Cut Smoked Oak & Brass",
      "colorHex": "#453326",
      "materialType": "wood",
      "roughness": 0.55,
      "metalness": 0.15
    },
    "availableVariants": [
      {
        "id": "smoked-oak-brass",
        "name": "Rift-Cut Smoked Oak & Brass",
        "colorHex": "#453326",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.15
      },
      {
        "id": "natural-bleached-oak-brass",
        "name": "Natural Bleached Oak & Brass",
        "colorHex": "#d2c1aa",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.15
      },
      {
        "id": "arabescato-marble-table",
        "name": "Arabescato Marble & Smoked Oak",
        "colorHex": "#e8e5df",
        "materialType": "marble",
        "roughness": 0.3,
        "metalness": 0.1
      }
    ],
    "features": [
      "Seats 8-10 in Luxury",
      "Recessed Brass Shadow Trim",
      "Rift-Cut Solid Oak Planks",
      "Resistant to Heat & Liquids"
    ],
    "tags": [
      "Dining Set",
      "Dining Table",
      "Italian Design",
      "8 Seater",
      "Smoked Oak"
    ]
  },
  {
    "id": "cook-29-brass-bell-chandelier",
    "name": "Courtyard Hand-Forged Brass Bell Pendant Chandelier",
    "category": "lamp",
    "price": 34000,
    "originalPrice": 42000,
    "currency": "₹",
    "brand": "Jaipur Artisans Guild",
    "image": "/furniture/cook/cook-29-modern-traditional-living-room-indian-living-room-.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 30
    },
    "dimensions": {
      "width": "55 cm",
      "depth": "55 cm",
      "height": "95 cm"
    },
    "description": "Suspended courtyard chandelier inspired by Indian temple bells, hand-forged in antiqued solid brass with etched geometric border filigree.",
    "inStock": true,
    "stockCount": 9,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 29,
    "model3DType": "lamp",
    "defaultMaterial": {
      "id": "forged-brass-bell",
      "name": "Hand-Forged Antique Brass",
      "colorHex": "#bfa054",
      "materialType": "metal",
      "roughness": 0.38,
      "metalness": 0.8
    },
    "availableVariants": [
      {
        "id": "forged-brass-bell",
        "name": "Hand-Forged Antique Brass",
        "colorHex": "#bfa054",
        "materialType": "metal",
        "roughness": 0.38,
        "metalness": 0.8
      },
      {
        "id": "verdigris-bronze-bell",
        "name": "Verdigris Patina Bronze",
        "colorHex": "#476b5d",
        "materialType": "metal",
        "roughness": 0.5,
        "metalness": 0.65
      },
      {
        "id": "oil-rubbed-black-bell",
        "name": "Oil-Rubbed Black Brass",
        "colorHex": "#292724",
        "materialType": "metal",
        "roughness": 0.55,
        "metalness": 0.4
      }
    ],
    "features": [
      "Hand-Forged Heavy Brass",
      "Acoustic Bell Resonator Rim",
      "Braided Fabric Suspension Cable",
      "Warm Amber Filament Glow"
    ],
    "tags": [
      "Chandelier",
      "Pendant Lamp",
      "Brass",
      "Courtyard",
      "Indian Heritage",
      "Temple Bell"
    ]
  },
  {
    "id": "cook-30-scandi-window-bench",
    "name": "Scandinavian Solid Ash Window Ledge Storage Credenza",
    "category": "storage",
    "price": 52000,
    "originalPrice": 65000,
    "currency": "₹",
    "brand": "Nordic Living Lab",
    "image": "/furniture/cook/cook-30-скандинавський-стиль-трикімнатної-квартири_-світло.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 68
    },
    "dimensions": {
      "width": "210 cm",
      "depth": "50 cm",
      "height": "48 cm"
    },
    "description": "Low-profile multi-compartment window seat bench and credenza in blonde Nordic ash with flush touch-latch storage doors and recessed plinth.",
    "inStock": true,
    "stockCount": 6,
    "deliveryDays": 5,
    "rating": 4.8,
    "reviewsCount": 37,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "nordic-ash-bench",
      "name": "Nordic Natural Ash",
      "colorHex": "#d6c4a8",
      "materialType": "wood",
      "roughness": 0.55,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "nordic-ash-bench",
        "name": "Nordic Natural Ash",
        "colorHex": "#d6c4a8",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.02
      },
      {
        "id": "bleached-oak-bench",
        "name": "Bleached European Oak",
        "colorHex": "#e3d5c1",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "ebonized-timber-bench",
        "name": "Ebonized Ash Timber",
        "colorHex": "#272523",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      }
    ],
    "features": [
      "Supports up to 250 kg Seating",
      "4 Soft-Touch Push Cabinets",
      "Recessed Low Shadow Plinth",
      "Perfect Window Bay Dimension"
    ],
    "tags": [
      "Window Bench",
      "Storage Credenza",
      "Scandinavian",
      "Low Bench",
      "Ash Wood"
    ]
  },
  {
    "id": "wood-01-display-unit",
    "name": "Monolith Architectural Floating Display Unit & Shelving",
    "category": "shelf",
    "price": 64000,
    "originalPrice": 79000,
    "currency": "₹",
    "brand": "Monolith Studio",
    "image": "/furniture/wood/wood-01-display-unit-001.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "160 cm",
      "depth": "32 cm",
      "height": "190 cm"
    },
    "description": "Architectural floating wall shelving composition in solid French walnut with concealed suspension brackets and back-bevel display niches.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 25,
    "model3DType": "shelf",
    "defaultMaterial": {
      "id": "monolith-walnut",
      "name": "French Walnut",
      "colorHex": "#5c3d28",
      "materialType": "wood",
      "roughness": 0.58,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "monolith-walnut",
        "name": "French Walnut",
        "colorHex": "#5c3d28",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "ebonized-ash-display",
        "name": "Ebonized French Ash",
        "colorHex": "#262423",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "nordic-white-oak-display",
        "name": "Nordic White Oak",
        "colorHex": "#cfbfa6",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      }
    ],
    "features": [
      "Concealed Heavy Cleat Mounting",
      "Architectural Shadow Gap",
      "Integrated Lighting Channels",
      "Curated Ceramic Niches"
    ],
    "tags": [
      "Wall Unit",
      "Floating Shelves",
      "Display System",
      "Walnut",
      "Architecture"
    ]
  },
  {
    "id": "wood-02-earthy-platform-bed",
    "name": "Sienna Earthy Linen Low Platform Bed with Teak Ledges",
    "category": "bed",
    "price": 122000,
    "originalPrice": 149000,
    "currency": "₹",
    "brand": "Earthy Living Co.",
    "image": "/furniture/wood/wood-02-earthy-cozy-bedroom-idea.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 62
    },
    "dimensions": {
      "width": "240 cm",
      "depth": "225 cm",
      "height": "92 cm"
    },
    "description": "Low-profile organic platform king bed enveloped in washed sienna terracotta linen, framed by an extended solid teak step ledge.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 6,
    "rating": 5,
    "reviewsCount": 38,
    "model3DType": "bed",
    "defaultMaterial": {
      "id": "sienna-linen-teak",
      "name": "Sienna Terracotta Linen & Teak",
      "colorHex": "#b5694d",
      "materialType": "fabric",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "sienna-linen-teak",
        "name": "Sienna Terracotta Linen & Teak",
        "colorHex": "#b5694d",
        "materialType": "fabric",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "dune-sand-linen",
        "name": "Dune Sand Washed Linen",
        "colorHex": "#d8cebf",
        "materialType": "fabric",
        "roughness": 0.68,
        "metalness": 0.01
      },
      {
        "id": "forest-moss-linen",
        "name": "Forest Moss Green Linen",
        "colorHex": "#4d5b43",
        "materialType": "fabric",
        "roughness": 0.66,
        "metalness": 0.01
      }
    ],
    "features": [
      "Solid Teak Step Perimeter",
      "Washed Belgian Linen Slipcover",
      "Ergonomic Pillow Headboard",
      "Japanese Platform Elevation"
    ],
    "tags": [
      "King Bed",
      "Low Platform",
      "Earthy Bedroom",
      "Terracotta Linen",
      "Cozy Sanctuary"
    ]
  },
  {
    "id": "wood-03-cream-coffee-table-set",
    "name": "Mid-Century Cream Round Coffee Table with Nested Stools",
    "category": "table",
    "price": 46000,
    "originalPrice": 57000,
    "currency": "₹",
    "brand": "Retro Modern Co.",
    "image": "/furniture/wood/wood-03-mid-century-cream-coffee-table-set-_-retro-modern-.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "95 cm",
      "depth": "95 cm",
      "height": "45 cm"
    },
    "description": "Mid-century circular coffee table in warm satin cream lacquer featuring four stowaway quarter-circle stools upholstered in oatmeal linen.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 41,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "cream-lacquer-walnut",
      "name": "Satin Cream Lacquer & Walnut",
      "colorHex": "#f2ece1",
      "materialType": "wood",
      "roughness": 0.45,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "cream-lacquer-walnut",
        "name": "Satin Cream Lacquer & Walnut",
        "colorHex": "#f2ece1",
        "materialType": "wood",
        "roughness": 0.45,
        "metalness": 0.05
      },
      {
        "id": "black-lacquer-stools",
        "name": "Noir Piano Lacquer & Bouclé",
        "colorHex": "#201f1e",
        "materialType": "wood",
        "roughness": 0.35,
        "metalness": 0.08
      },
      {
        "id": "sage-lacquer-stools",
        "name": "Sage Matte Lacquer & Linen",
        "colorHex": "#899684",
        "materialType": "wood",
        "roughness": 0.48,
        "metalness": 0.04
      }
    ],
    "features": [
      "4 Hidden Nesting Ottoman Stools",
      "Multi-Coat Satin Lacquer",
      "Scratch & Spill Resistant",
      "Compact Space Saver"
    ],
    "tags": [
      "Coffee Table",
      "Nesting Table",
      "Nested Stools",
      "Mid-Century",
      "Round Table"
    ]
  },
  {
    "id": "wood-04-wall-display-shelf-rack",
    "name": "Scandi Wall-Mounted Floating Display Shelf Rack",
    "category": "shelf",
    "price": 24000,
    "originalPrice": 31000,
    "currency": "₹",
    "brand": "Nordic Pine Studio",
    "image": "/furniture/wood/wood-04-wall-mounted-shelf-rack-_-wooden-display-shelf-_-l.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 45
    },
    "dimensions": {
      "width": "90 cm",
      "depth": "22 cm",
      "height": "120 cm"
    },
    "description": "Lightweight wall-hung ladder display rack in knot-free Nordic pine with shallow ledges for magazines, framed art prints, and small ceramics.",
    "inStock": true,
    "stockCount": 12,
    "deliveryDays": 3,
    "rating": 4.7,
    "reviewsCount": 19,
    "model3DType": "shelf",
    "defaultMaterial": {
      "id": "nordic-pine-clear",
      "name": "Clear Nordic Pine",
      "colorHex": "#e8d8be",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.01
    },
    "availableVariants": [
      {
        "id": "nordic-pine-clear",
        "name": "Clear Nordic Pine",
        "colorHex": "#e8d8be",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.01
      },
      {
        "id": "smoked-walnut-rack",
        "name": "Smoked American Walnut",
        "colorHex": "#533726",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "whitewashed-birch-rack",
        "name": "Whitewashed Birch",
        "colorHex": "#ebdcc9",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.01
      }
    ],
    "features": [
      "Slim 22cm Wall Footprint",
      "Art & Magazine Display Ledges",
      "Solid Knot-Free Pine",
      "Quick Keyhole Mounting"
    ],
    "tags": [
      "Wall Rack",
      "Display Shelf",
      "Magazine Rack",
      "Scandinavian",
      "Bookshelf"
    ]
  },
  {
    "id": "wood-05-walnut-brass-sconce",
    "name": "Zenith Architectural Walnut & Brass Floating Sconce",
    "category": "lamp",
    "price": 19500,
    "originalPrice": 25000,
    "currency": "₹",
    "brand": "Zenith Luminaire",
    "image": "/furniture/wood/wood-05-_-13.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 35
    },
    "dimensions": {
      "width": "24 cm",
      "depth": "18 cm",
      "height": "42 cm"
    },
    "description": "Sculptural wall sconce combining a hand-turned American walnut backplate with a frosted glass orb diffuser and satin brass bracket.",
    "inStock": true,
    "stockCount": 15,
    "deliveryDays": 3,
    "rating": 4.9,
    "reviewsCount": 31,
    "model3DType": "lamp",
    "defaultMaterial": {
      "id": "turned-walnut-brass",
      "name": "Turned Walnut & Satin Brass",
      "colorHex": "#543825",
      "materialType": "metal",
      "roughness": 0.38,
      "metalness": 0.75
    },
    "availableVariants": [
      {
        "id": "turned-walnut-brass",
        "name": "Turned Walnut & Satin Brass",
        "colorHex": "#543825",
        "materialType": "metal",
        "roughness": 0.38,
        "metalness": 0.75
      },
      {
        "id": "blackened-steel-oak",
        "name": "Blackened Steel & White Oak",
        "colorHex": "#2b2927",
        "materialType": "metal",
        "roughness": 0.55,
        "metalness": 0.5
      },
      {
        "id": "brushed-nickel-ash",
        "name": "Brushed Nickel & Natural Ash",
        "colorHex": "#b5b0a7",
        "materialType": "metal",
        "roughness": 0.35,
        "metalness": 0.8
      }
    ],
    "features": [
      "Opal Hand-Blown Glass Orb",
      "Lathe-Turned Solid Walnut Backplate",
      "Warm 2700K Dimmable Glow",
      "Concealed J-Box Hardware"
    ],
    "tags": [
      "Wall Sconce",
      "Wall Lamp",
      "Walnut",
      "Brass",
      "Lighting",
      "Atmosphere"
    ]
  },
  {
    "id": "wood-06-walnut-dining-table",
    "name": "Apex Tapered Solid Walnut 8-Seater Dining Table",
    "category": "table",
    "price": 118000,
    "originalPrice": 145000,
    "currency": "₹",
    "brand": "Apex Timberworks",
    "image": "/furniture/wood/wood-06-_-8.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 60
    },
    "dimensions": {
      "width": "250 cm",
      "depth": "100 cm",
      "height": "76 cm"
    },
    "description": "Substantial dining and boardroom table crafted in solid American walnut with reverse-chamfered knife edge and angled trestle leg joinery.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 6,
    "rating": 5,
    "reviewsCount": 47,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "solid-american-walnut",
      "name": "Solid American Walnut",
      "colorHex": "#4d3423",
      "materialType": "wood",
      "roughness": 0.58,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "solid-american-walnut",
        "name": "Solid American Walnut",
        "colorHex": "#4d3423",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "smoked-european-oak",
        "name": "Smoked European Oak",
        "colorHex": "#3e2e22",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "bleached-maple-table",
        "name": "Bleached Rock Maple",
        "colorHex": "#ded0bc",
        "materialType": "wood",
        "roughness": 0.55,
        "metalness": 0.02
      }
    ],
    "features": [
      "Solid 45mm Walnut Slab Top",
      "Architectural Angled Trestle Legs",
      "Reverse Chamfer Knife Edge",
      "Seats 8 to 10 Comfortably"
    ],
    "tags": [
      "Dining Table",
      "Solid Walnut",
      "Trestle Table",
      "8 Seater",
      "Executive Table"
    ]
  },
  {
    "id": "wood-07-bamboo-lounge-settee",
    "name": "Boho Sculptural Bent Bamboo & Cane Lounge Settee",
    "category": "sofa",
    "price": 54000,
    "originalPrice": 68000,
    "currency": "₹",
    "brand": "Boho Chic Atelier",
    "image": "/furniture/wood/wood-07-_bohohomedecor-bamboofurniture-rattandecor-bohochi.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 58
    },
    "dimensions": {
      "width": "165 cm",
      "depth": "80 cm",
      "height": "82 cm"
    },
    "description": "Handcrafted 2-seater accent settee constructed from steam-bent natural bamboo poles and woven cane panels with deep linen foam cushions.",
    "inStock": true,
    "stockCount": 6,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 23,
    "model3DType": "sofa",
    "defaultMaterial": {
      "id": "natural-bent-bamboo",
      "name": "Steam-Bent Natural Bamboo",
      "colorHex": "#d2b48c",
      "materialType": "cane",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "natural-bent-bamboo",
        "name": "Steam-Bent Natural Bamboo",
        "colorHex": "#d2b48c",
        "materialType": "cane",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "ebonized-bamboo-settee",
        "name": "Ebonized Carbonized Bamboo",
        "colorHex": "#332c25",
        "materialType": "cane",
        "roughness": 0.68,
        "metalness": 0.03
      },
      {
        "id": "honey-rattan-settee",
        "name": "Honey Indonesian Rattan",
        "colorHex": "#c89d66",
        "materialType": "cane",
        "roughness": 0.7,
        "metalness": 0.01
      }
    ],
    "features": [
      "Steam-Curved Bamboo Framework",
      "Woven Cane Backrest Panel",
      "High-Density Linen Foam Cushion",
      "Boho Statement Silhouettes"
    ],
    "tags": [
      "Settee",
      "Bamboo Sofa",
      "Boho",
      "Accent Couch",
      "Rattan",
      "Veranda"
    ]
  },
  {
    "id": "wood-08-plaster-relief-art",
    "name": "Geometrique Handcrafted Ash & Plaster Relief Wall Art",
    "category": "painting",
    "price": 28000,
    "originalPrice": 35000,
    "currency": "₹",
    "brand": "Galerie Moderne",
    "image": "/furniture/wood/wood-08-ttrr.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 35
    },
    "dimensions": {
      "width": "100 cm",
      "depth": "6 cm",
      "height": "140 cm"
    },
    "description": "Tactile textured wall artwork created with multi-layered mineral plaster relief in organic geometric arches, framed in solid natural ash shadowbox.",
    "inStock": true,
    "stockCount": 10,
    "deliveryDays": 3,
    "rating": 4.9,
    "reviewsCount": 35,
    "model3DType": "painting",
    "defaultMaterial": {
      "id": "plaster-relief-canvas",
      "name": "Textured Mineral Plaster",
      "colorHex": "#ece8df",
      "materialType": "canvas",
      "roughness": 0.85,
      "metalness": 0
    },
    "availableVariants": [
      {
        "id": "plaster-relief-canvas",
        "name": "Textured Mineral Plaster",
        "colorHex": "#ece8df",
        "materialType": "canvas",
        "roughness": 0.85,
        "metalness": 0
      },
      {
        "id": "charcoal-mineral-relief",
        "name": "Charcoal Basalt Mineral Relief",
        "colorHex": "#363534",
        "materialType": "canvas",
        "roughness": 0.9,
        "metalness": 0
      },
      {
        "id": "terracotta-plaster-relief",
        "name": "Terracotta Earth Plaster",
        "colorHex": "#b87056",
        "materialType": "canvas",
        "roughness": 0.88,
        "metalness": 0
      }
    ],
    "features": [
      "Sculptural 3D Plaster Relief",
      "Solid Natural Ash Shadowbox",
      "Gallery-Grade Wall Cleat Included",
      "Signed by Atelier Artisan"
    ],
    "tags": [
      "Wall Art",
      "Plaster Relief",
      "Ash Frame",
      "Textured Canvas",
      "Gallery Art"
    ]
  },
  {
    "id": "wood-09-turned-teak-pedestal",
    "name": "Turned Solid Teak Sculptural Vessel & Pedestal Stand",
    "category": "decor",
    "price": 22000,
    "originalPrice": 28000,
    "currency": "₹",
    "brand": "Studio Turnings",
    "image": "/furniture/wood/wood-09-ttt.jpeg",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "40 cm",
      "depth": "40 cm",
      "height": "105 cm"
    },
    "description": "Artisan-lathed solid plantation teak fluted pedestal column supporting a hand-hollowed timber vessel with charred interior accent.",
    "inStock": true,
    "stockCount": 8,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 17,
    "model3DType": "decor",
    "defaultMaterial": {
      "id": "lathed-teak",
      "name": "Lathed Plantation Teak",
      "colorHex": "#a06f40",
      "materialType": "wood",
      "roughness": 0.62,
      "metalness": 0.03
    },
    "availableVariants": [
      {
        "id": "lathed-teak",
        "name": "Lathed Plantation Teak",
        "colorHex": "#a06f40",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.03
      },
      {
        "id": "charred-shou-sugi",
        "name": "Charred Shou Sugi Ban Teak",
        "colorHex": "#252322",
        "materialType": "wood",
        "roughness": 0.72,
        "metalness": 0.02
      },
      {
        "id": "raw-bleached-oak-stand",
        "name": "Raw Bleached European Oak",
        "colorHex": "#d9c8af",
        "materialType": "wood",
        "roughness": 0.68,
        "metalness": 0.01
      }
    ],
    "features": [
      "Lathe-Turned from Single Teak Log",
      "Hand-Hollowed Sculptural Bowl",
      "Architectural Fluted Column",
      "Felt Base Floor Protection"
    ],
    "tags": [
      "Pedestal",
      "Sculptural Vessel",
      "Teak Decor",
      "Art Object",
      "Corner Accent"
    ]
  },
  {
    "id": "extra-01-arched-floral-sideboard",
    "name": "Botanical Arched 4-Door Sideboard Credenza",
    "category": "storage",
    "price": 78000,
    "originalPrice": 96000,
    "currency": "₹",
    "brand": "Maison Botanique",
    "image": "/furniture/arched-floral-sideboard-credenza.png",
    "pinPosition": {
      "x": 50,
      "y": 58
    },
    "dimensions": {
      "width": "175 cm",
      "depth": "48 cm",
      "height": "86 cm"
    },
    "description": "Arched four-door credenza featuring recessed botanical bas-relief carvings on solid mango wood doors with aged brass hardware.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 33,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "botanical-mango-wood",
      "name": "Carved Mango Wood & Brass",
      "colorHex": "#ab7a4e",
      "materialType": "wood",
      "roughness": 0.62,
      "metalness": 0.1
    },
    "availableVariants": [
      {
        "id": "botanical-mango-wood",
        "name": "Carved Mango Wood & Brass",
        "colorHex": "#ab7a4e",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.1
      },
      {
        "id": "antique-white-wash",
        "name": "Antique White Washed Wood",
        "colorHex": "#e3dad0",
        "materialType": "wood",
        "roughness": 0.68,
        "metalness": 0.08
      },
      {
        "id": "smoked-walnut-floral",
        "name": "Smoked American Walnut",
        "colorHex": "#483222",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.12
      }
    ],
    "features": [
      "Hand-Carved Botanical Relief",
      "Four Arched Magnetic Doors",
      "Internal Adjustable Shelving",
      "Antiqued Solid Brass Pulls"
    ],
    "tags": [
      "Sideboard",
      "Credenza",
      "Arched Doors",
      "Botanical Carving",
      "Storage"
    ]
  },
  {
    "id": "extra-02-curved-sofa-set",
    "name": "Castlery Organic Curved 3-Piece Sofa & Coffee Table Set",
    "category": "sofa",
    "price": 165000,
    "originalPrice": 198000,
    "currency": "₹",
    "brand": "Castlery Design Studio",
    "image": "/furniture/castlery-curved-sofa-table-set.png",
    "pinPosition": {
      "x": 50,
      "y": 62
    },
    "dimensions": {
      "width": "310 cm",
      "depth": "180 cm",
      "height": "78 cm"
    },
    "description": "Sculptural 3-piece organic curved living room suite in heavy textured ivory bouclé with matching low-profile solid oak round coffee table.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 7,
    "rating": 5,
    "reviewsCount": 62,
    "model3DType": "sofa",
    "defaultMaterial": {
      "id": "castlery-ivory-boucle",
      "name": "Heavy Ivory Bouclé & Oak",
      "colorHex": "#ede7dd",
      "materialType": "fabric",
      "roughness": 0.65,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "castlery-ivory-boucle",
        "name": "Heavy Ivory Bouclé & Oak",
        "colorHex": "#ede7dd",
        "materialType": "fabric",
        "roughness": 0.65,
        "metalness": 0.02
      },
      {
        "id": "caramel-chenille-sofa",
        "name": "Warm Caramel Chenille",
        "colorHex": "#ab7a4e",
        "materialType": "fabric",
        "roughness": 0.62,
        "metalness": 0.02
      },
      {
        "id": "charcoal-wool-sofa",
        "name": "Charcoal Wool Melange",
        "colorHex": "#353433",
        "materialType": "fabric",
        "roughness": 0.7,
        "metalness": 0.02
      }
    ],
    "features": [
      "Complete 3-Piece Curved Suite",
      "Includes Low Oak Coffee Table",
      "High-Resilience Cloud Foam",
      "Stain-Shield Treated Bouclé"
    ],
    "tags": [
      "Curved Sofa",
      "Living Room Set",
      "Bouclé Couch",
      "Designer Suite",
      "Sectional"
    ]
  },
  {
    "id": "extra-03-centre-side-tables",
    "name": "Tivoli Sculpted Round Centre & Side Table Pair",
    "category": "table",
    "price": 38000,
    "originalPrice": 48000,
    "currency": "₹",
    "brand": "Tivoli Living",
    "image": "/furniture/centre-side-table-pair.png",
    "pinPosition": {
      "x": 50,
      "y": 65
    },
    "dimensions": {
      "width": "90 cm",
      "depth": "90 cm",
      "height": "45 cm"
    },
    "description": "Pair of sculptural nesting round coffee and accent side tables featuring solid conical oak plinths and beveled travertine tops.",
    "inStock": true,
    "stockCount": 9,
    "deliveryDays": 4,
    "rating": 4.8,
    "reviewsCount": 39,
    "model3DType": "table",
    "defaultMaterial": {
      "id": "tivoli-travertine-oak",
      "name": "Honed Travertine & White Oak",
      "colorHex": "#d9cbba",
      "materialType": "marble",
      "roughness": 0.45,
      "metalness": 0.05
    },
    "availableVariants": [
      {
        "id": "tivoli-travertine-oak",
        "name": "Honed Travertine & White Oak",
        "colorHex": "#d9cbba",
        "materialType": "marble",
        "roughness": 0.45,
        "metalness": 0.05
      },
      {
        "id": "nero-marquina-walnut",
        "name": "Nero Marquina & American Walnut",
        "colorHex": "#222120",
        "materialType": "marble",
        "roughness": 0.35,
        "metalness": 0.08
      },
      {
        "id": "verde-marble-ash",
        "name": "Verde Green Marble & Ebonized Ash",
        "colorHex": "#2c483a",
        "materialType": "marble",
        "roughness": 0.38,
        "metalness": 0.06
      }
    ],
    "features": [
      "2-Piece Nesting Table Pair",
      "Natural Beveled Travertine Slab",
      "Solid Conical Oak Bases",
      "Felt Padding for Hardwood Floors"
    ],
    "tags": [
      "Coffee Table Pair",
      "Side Table",
      "Travertine",
      "Nesting Tables",
      "Stone Top"
    ]
  },
  {
    "id": "extra-04-nordic-platform-bed",
    "name": "Nordic Solid Ash Low Platform King Bed with Woven Ledge",
    "category": "bed",
    "price": 110000,
    "originalPrice": 135000,
    "currency": "₹",
    "brand": "Nordic Minimalist Co.",
    "image": "/furniture/nordic-platform-bed.png",
    "pinPosition": {
      "x": 50,
      "y": 62
    },
    "dimensions": {
      "width": "220 cm",
      "depth": "225 cm",
      "height": "95 cm"
    },
    "description": "Minimalist low platform bed crafted in Scandinavian solid white ash with a floating headboard framed in natural paper-cord weaving.",
    "inStock": true,
    "stockCount": 5,
    "deliveryDays": 5,
    "rating": 4.9,
    "reviewsCount": 43,
    "model3DType": "bed",
    "defaultMaterial": {
      "id": "nordic-ash-cord",
      "name": "Scandinavian Ash & Paper Cord",
      "colorHex": "#d8c7ad",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.02
    },
    "availableVariants": [
      {
        "id": "nordic-ash-cord",
        "name": "Scandinavian Ash & Paper Cord",
        "colorHex": "#d8c7ad",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.02
      },
      {
        "id": "smoked-walnut-black-cord",
        "name": "Smoked Walnut & Black Cord",
        "colorHex": "#452f20",
        "materialType": "wood",
        "roughness": 0.58,
        "metalness": 0.02
      },
      {
        "id": "ebonized-ash-natural-cord",
        "name": "Ebonized Ash & Natural Cord",
        "colorHex": "#232120",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.02
      }
    ],
    "features": [
      "Danish Paper-Cord Woven Headboard",
      "Solid FSC Nordic White Ash",
      "Low-Profile Japanese Tatami Height",
      "Squeak-Free Mortise Joinery"
    ],
    "tags": [
      "Platform Bed",
      "King Bed",
      "Scandinavian",
      "Paper Cord",
      "Minimalist Bed"
    ]
  },
  {
    "id": "extra-05-rustic-lattice-cabinet",
    "name": "Antiqued Reclaimed Timber Lattice-Front Tall Cabinet",
    "category": "storage",
    "price": 68000,
    "originalPrice": 84000,
    "currency": "₹",
    "brand": "Reclaimed Heritage Co.",
    "image": "/furniture/rustic-timber-lattice-cabinet.png",
    "pinPosition": {
      "x": 50,
      "y": 50
    },
    "dimensions": {
      "width": "105 cm",
      "depth": "45 cm",
      "height": "185 cm"
    },
    "description": "Tall architectural cabinet constructed from salvaged architectural teak beams with criss-cross lattice ventilation panels and forged iron latch.",
    "inStock": true,
    "stockCount": 4,
    "deliveryDays": 6,
    "rating": 4.8,
    "reviewsCount": 21,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "reclaimed-teak-iron",
      "name": "Reclaimed Teak & Forged Iron",
      "colorHex": "#7b5433",
      "materialType": "wood",
      "roughness": 0.75,
      "metalness": 0.2
    },
    "availableVariants": [
      {
        "id": "reclaimed-teak-iron",
        "name": "Reclaimed Teak & Forged Iron",
        "colorHex": "#7b5433",
        "materialType": "wood",
        "roughness": 0.75,
        "metalness": 0.2
      },
      {
        "id": "weathered-grey-lattice",
        "name": "Weathered Grey Timber Wash",
        "colorHex": "#8a8177",
        "materialType": "wood",
        "roughness": 0.78,
        "metalness": 0.18
      },
      {
        "id": "dark-charcoal-lattice",
        "name": "Dark Charcoal Antiqued Teak",
        "colorHex": "#2d2a27",
        "materialType": "wood",
        "roughness": 0.72,
        "metalness": 0.15
      }
    ],
    "features": [
      "Authentic Century Reclaimed Teak",
      "Ventilated Lattice Door Faces",
      "Hand-Forged Iron Lock Bar",
      "4 Deep Internal Storage Shelves"
    ],
    "tags": [
      "Tall Cabinet",
      "Lattice Cabinet",
      "Reclaimed Wood",
      "Rustic",
      "Linen Cabinet"
    ]
  },
  {
    "id": "extra-06-walnut-cane-credenza",
    "name": "Valencia American Walnut & French Woven Cane Entryway Credenza",
    "category": "storage",
    "price": 59000,
    "originalPrice": 74000,
    "currency": "₹",
    "brand": "Valencia Craftsmen",
    "image": "/furniture/walnut-cane-entryway-credenza.png",
    "pinPosition": {
      "x": 50,
      "y": 55
    },
    "dimensions": {
      "width": "155 cm",
      "depth": "42 cm",
      "height": "84 cm"
    },
    "description": "Sophisticated 3-door hallway credenza in American walnut featuring tight French cane weave inserts and rounded brass pill-pull hardware.",
    "inStock": true,
    "stockCount": 7,
    "deliveryDays": 4,
    "rating": 4.9,
    "reviewsCount": 36,
    "model3DType": "storage",
    "defaultMaterial": {
      "id": "valencia-walnut-cane",
      "name": "American Walnut & French Cane",
      "colorHex": "#5a3a25",
      "materialType": "wood",
      "roughness": 0.6,
      "metalness": 0.08
    },
    "availableVariants": [
      {
        "id": "valencia-walnut-cane",
        "name": "American Walnut & French Cane",
        "colorHex": "#5a3a25",
        "materialType": "wood",
        "roughness": 0.6,
        "metalness": 0.08
      },
      {
        "id": "bleached-ash-valencia",
        "name": "Bleached Ash & Honey Cane",
        "colorHex": "#d3c2ab",
        "materialType": "wood",
        "roughness": 0.65,
        "metalness": 0.06
      },
      {
        "id": "ebonized-oak-valencia",
        "name": "Ebonized Oak & Natural Cane",
        "colorHex": "#252322",
        "materialType": "wood",
        "roughness": 0.62,
        "metalness": 0.05
      }
    ],
    "features": [
      "Tight Double-Woven French Cane",
      "Solid American Walnut Framework",
      "Custom Cast Brass Pill Pulls",
      "Three Soft-Close Cabinets"
    ],
    "tags": [
      "Entryway Credenza",
      "Cane Sideboard",
      "American Walnut",
      "Console",
      "Buffet"
    ]
  }
];

import { TAXONOMY_FURNITURE_ITEMS } from "./furnitureTaxonomy";

/** The window ledge credenza stays out of the shop until its photo is added to public/furniture. */
const NO_PHOTO = "cook-30-scandi-window-bench";

/** Retrieve all unique furniture pieces across all default rooms and additional catalog */
export function getAllFurnitureItems(): FurnitureItem[] {
  const map = new Map<string, FurnitureItem>();
  VIRTUAL_STAGING_ROOMS.forEach((r) => {
    r.furnitureItems.forEach((item) => {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    });
  });
  ADDITIONAL_FURNITURE_CATALOG.forEach((item) => {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  });
  TAXONOMY_FURNITURE_ITEMS.forEach((item) => {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values()).filter((item) => item.id !== NO_PHOTO);
}

/** Retrieve furniture item by ID */
export function getFurnitureItemById(id: string): FurnitureItem | undefined {
  return getAllFurnitureItems().find((item) => item.id === id);
}
