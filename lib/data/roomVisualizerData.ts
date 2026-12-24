/** Rooms and choices in the room visualizer. The pictures are made by `visualizer-api/scripts/build_demo.py`. */

const FOLDER = "/visualizer";

/** The id that means "leave this as it is in the photo". */
export const AS_PHOTOGRAPHED = "original";

export interface VisualizerOption {
  id: string;
  name: string;
  detail: string;
  image: string;
  /** What the image model is asked for. Absent when the option exists only in the sample rooms. */
  prompt?: string;
}

/** The ids are also the API's `room_type` values and the folder names in `public/visualizer`. */
export type RoomId =
  | "living-room"
  | "bedroom"
  | "kitchen"
  | "dining-room"
  | "home-office"
  | "patio"
  | "terrace"
  | "garden";

export interface VisualizerRoom {
  id: RoomId;
  name: string;
  photo: string;
  width: number;
  height: number;
  floors: VisualizerOption[];
  furniture: VisualizerOption[];
  /** "multi" rooms have non-overlapping transparent furniture layers that can be used individually or combined. */
  furnitureMode?: "single" | "multi";
}

const FLOORS = {
  "herringbone-oak": {
    name: "Herringbone Oak",
    detail: "11 × 55 cm planks",
    prompt: "natural oak herringbone parquet, 11 x 55 cm planks, fine wood grain, satin matte finish",
  },
  "matte-terracotta": {
    name: "Matte Terracotta",
    detail: "30 × 30 cm tiles",
    prompt: "matte terracotta square floor tiles, 30 x 30 cm, warm clay red with slight variation, thin sand-coloured grout",
  },
  "calacatta-marble": {
    name: "Calacatta Marble",
    detail: "60 × 120 cm slabs",
    prompt: "polished Calacatta marble slabs, 60 x 120 cm, white with soft grey and gold veins, hairline joints, gentle reflections",
  },
  "teak-decking": {
    name: "Teak Decking",
    detail: "14 cm boards",
    prompt: "oiled teak decking boards, 14 cm wide, warm golden brown, narrow dark gaps between boards",
  },
  "travertine-pavers": {
    name: "Travertine Pavers",
    detail: "60 × 60 cm slabs",
    prompt: "honed travertine pavers, 60 x 60 cm, warm sand colour with soft bands and small natural pits, narrow joints",
  },
};

type FloorId = keyof typeof FLOORS;
type Look = [id: string, name: string, detail: string, prompt?: string];

const INDOOR: FloorId[] = ["herringbone-oak", "matte-terracotta", "calacatta-marble"];
const EMPTY: Look = ["empty", "Empty room", "Just the floor"];

function room(
  id: RoomId,
  name: string,
  photo: string,
  currentFloor: string,
  looks: Look[],
  floors: FloorId[] = INDOOR
): VisualizerRoom {
  const thumbnail = (look: string) => `${FOLDER}/${id}/thumb-${look}.webp`;
  return {
    id,
    name,
    photo: `/trick/${photo}.webp`,
    width: 1500,
    height: 1000,
    floors: [
      { id: AS_PHOTOGRAPHED, name: "Current floor", detail: currentFloor, image: `${FOLDER}/${id}/swatch-original.webp` },
      ...floors.map((floor) => ({ id: floor, image: `${FOLDER}/floors/${floor}.webp`, ...FLOORS[floor] })),
    ],
    furniture: [
      { id: AS_PHOTOGRAPHED, name: "Current furniture", detail: "As photographed", image: thumbnail(AS_PHOTOGRAPHED) },
      ...looks.map(([look, title, detail, prompt]) => ({ id: look, name: title, detail, image: thumbnail(look), prompt })),
    ],
  };
}

export const ROOMS: VisualizerRoom[] = [
  room("living-room", "Living room", "living-room-modern", "Honey oak laminate", [
    [
      "mid-century",
      "Mid-Century Modern",
      "Teal velvet, walnut, brass",
      "Mid-century modern living room furniture: a teal velvet sofa and armchair, a walnut media console, a marble coffee table on slim brass legs and a geometric rug",
    ],
    [
      "linen",
      "Minimalist Linen",
      "Oat linen, pale timber",
      "Minimalist living room furniture: a low oat-coloured linen sofa and armchair, a pale solid-wood coffee table and console, and a plain woven wool rug",
    ],
    [
      "leather",
      "Industrial Leather",
      "Cognac leather, black metal",
      "Industrial living room furniture: a cognac leather sofa and ottoman, a coffee table with a black metal frame, a dark metal sideboard and a neutral textured rug",
    ],
    EMPTY,
  ]),
  room("bedroom", "Bedroom", "bedroom-1-farmhouse", "Red oak strips", [
    [
      "coastal",
      "Coastal Rattan",
      "White rattan, sea blue",
      "Coastal bedroom furniture: a white rattan bed with pale linen and a sea-blue throw, a woven bedside table with a ceramic lamp, a rattan armchair and a natural jute rug",
    ],
    [
      "mid-century",
      "Mid-Century Modern",
      "Walnut, forest green",
      "Mid-century modern bedroom furniture: a low walnut bed with forest green and mustard bedding, a walnut chest of drawers on tapered legs and a flat-woven ochre rug",
    ],
    EMPTY,
  ]),
  room("kitchen", "Kitchen", "kitchen-modern", "Pale oak planks", [
    [
      "mid-century",
      "Mid-Century Leather",
      "Tan leather, chrome",
      "Mid-century modern kitchen seating: swivel bar stools in tan leather on polished chrome bases, and a tan leather sofa with teal cushions",
    ],
    [
      "scandinavian",
      "Scandinavian Oak",
      "Moulded oak, soft grey",
      "Scandinavian kitchen seating: moulded oak bar stools on slim oak legs, a soft grey sofa and a small oak side table",
    ],
    EMPTY,
  ]),
  room("dining-room", "Dining room", "dining-room-modern", "Red oak strips", [
    [
      "mid-century",
      "Mid-Century Teal",
      "Teal velvet, light walnut",
      "Mid-century modern dining furniture: a square light walnut table on tapered legs, teal velvet tub chairs, a walnut and cream sideboard and a blue patterned rug",
    ],
    [
      "scandinavian",
      "Scandinavian Round",
      "White table, beech legs",
      "Scandinavian dining furniture: a round white table, pale grey upholstered chairs on beech legs, a white sideboard and a round woven jute rug",
    ],
  ]),
  room("home-office", "Home office", "home-office-modern", "Dark hickory planks", [
    [
      "scandinavian",
      "Scandinavian Oak",
      "Warm oak, soft grey",
      "Scandinavian home office furniture: a warm oak trestle desk, a soft grey tufted office chair, white open bookshelves and a grey and cream shaggy rug",
    ],
    [
      "library",
      "Classic Library",
      "Reclaimed timber, tufted grey",
      "Classic library home office furniture: a heavy reclaimed timber desk, a tufted grey armchair on castors, tall timber bookcases and a faded Persian rug",
    ],
    EMPTY,
  ]),
  room(
    "patio",
    "Covered patio",
    "outdoor-luxury",
    "Outdoor carpet",
    [
      [
        "lounge",
        "Garden Lounge",
        "Warm timber, teal cushions",
        "Outdoor furniture: a warm timber dining table, timber armchairs and a sofa with teal and cream cushions, and a slatted timber coffee table",
      ],
      [
        "light-timber",
        "Light Timber Dining",
        "Pale timber, cream seats",
        "Outdoor furniture: a long pale timber dining table, slatted timber armchairs with cream seat pads and potted plants",
      ],
      EMPTY,
    ],
    ["teak-decking", "travertine-pavers", "matte-terracotta"]
  ),
  {
    id: "terrace",
    name: "Rooftop terrace",
    photo: "/trick/terrace-empty.webp",
    width: 1500,
    height: 1000,
    floors: [
      { id: AS_PHOTOGRAPHED, name: "Current floor", detail: "Architectural concrete", image: `${FOLDER}/terrace/swatch-original.webp` },
      ...(["teak-decking", "travertine-pavers", "matte-terracotta"] as FloorId[]).map((floor) => ({
        id: floor,
        image: `${FOLDER}/floors/${floor}.webp`,
        ...FLOORS[floor],
      })),
    ],
    furniture: [],
  },
  {
    id: "garden",
    name: "Garden",
    photo: "/trick/garden-empty.webp",
    width: 1500,
    height: 1000,
    floors: [
      { id: AS_PHOTOGRAPHED, name: "Current paving", detail: "Natural sandstone", image: `${FOLDER}/garden/swatch-original.webp` },
      ...(["teak-decking", "travertine-pavers", "matte-terracotta"] as FloorId[]).map((floor) => ({
        id: floor,
        image: `${FOLDER}/floors/${floor}.webp`,
        ...FLOORS[floor],
      })),
    ],
    furniture: [],
  },
];

/**
 * The picture for a pair of choices. These are see-through patches, clear wherever the
 * background is locked.
 */
export function sampleVariation(sample: VisualizerRoom, floorId: string, furnitureId: string): string {
  if (floorId === AS_PHOTOGRAPHED && furnitureId === AS_PHOTOGRAPHED) return sample.photo;
  return `${FOLDER}/${sample.id}/${floorId}--${furnitureId}.webp`;
}

/** Transparent 1500x1000 furniture layer for modular multi-item spaces (terrace, garden). */
export function sampleFurnitureLayer(sample: VisualizerRoom, furnitureId: string): string {
  return `${FOLDER}/${sample.id}/item-${furnitureId}.webp`;
}
