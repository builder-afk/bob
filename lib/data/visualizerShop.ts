import { getFurnitureItemById, type FurnitureItem } from "@/lib/data/virtualStagingData";
import { AS_PHOTOGRAPHED, type RoomId } from "@/lib/data/roomVisualizerData";

/** A piece from the furniture shop and where its icon goes: percent from the left and top of the picture. */
type Spot = [id: string, x: number, y: number];

/**
 * For each room and furniture style, the nearest thing in the shop to each item in the picture.
 * They are not the pieces pictured. Looks without furniture have no icons.
 */
const SPOTS: Partial<Record<RoomId, Record<string, Spot[]>>> = {
  "living-room": {
    original: [
      ["extra-02-curved-sofa-set", 17, 64],
      ["solstice-armchair-03", 47, 63],
      ["wood-03-cream-coffee-table-set", 39, 79],
      ["tax-16-kashmiri-silk-wool-carpet", 54, 90],
      ["extra-01-arched-floral-sideboard", 82, 83],
    ],
    "mid-century": [
      ["modular-sofa-01", 20, 69],
      ["ring-armchair-04", 47, 57],
      ["nesting-tables-05", 43, 76],
      ["scandi-nesting-table-02", 29, 89],
      ["tax-16-kashmiri-silk-wool-carpet", 44, 93],
      ["fluted-console-02", 76, 71],
    ],
    linen: [
      ["extra-02-curved-sofa-set", 14, 70],
      ["solstice-armchair-03", 45, 60],
      ["extra-03-centre-side-tables", 41, 77],
      ["tax-16-kashmiri-silk-wool-carpet", 56, 88],
      ["rattan-cabinet-01", 83, 78],
    ],
    leather: [
      ["modular-sofa-01", 21, 66],
      ["french-coffee-table-02", 42, 73],
      ["scandi-nesting-table-02", 47, 90],
      ["tax-16-kashmiri-silk-wool-carpet", 15, 94],
      ["french-accent-cabinet-03", 81, 76],
    ],
  },
  bedroom: {
    original: [
      ["extra-04-nordic-platform-bed", 47, 66],
      ["tax-17-jaipuri-organic-cotton-bedsheet-dohar", 39, 50],
      ["cook-22-cane-wardrobe-almirah", 79, 42],
      ["tax-16-kashmiri-silk-wool-carpet", 71, 86],
      ["extra-05-rustic-lattice-cabinet", 94, 74],
    ],
    coastal: [
      ["cane-king-bed-01", 66, 72],
      ["tax-17-jaipuri-organic-cotton-bedsheet-dohar", 40, 52],
      ["cook-15-boho-cane-wardrobe", 79, 40],
      ["solstice-armchair-03", 90, 58],
      ["tax-16-kashmiri-silk-wool-carpet", 74, 90],
    ],
    "mid-century": [
      ["milanese-bed-02", 60, 72],
      ["vintage-cane-credenza-03", 38, 58],
      ["cook-14-glass-rattan-wardrobe", 79, 42],
      ["tax-17-jaipuri-organic-cotton-bedsheet-dohar", 86, 65],
      ["tax-16-kashmiri-silk-wool-carpet", 37, 90],
    ],
  },
  kitchen: {
    original: [
      ["extra-02-curved-sofa-set", 28, 80],
      ["cook-20-ash-cane-armchair", 43, 54],
      ["spiral-pendant-03", 47, 38],
      ["tax-16-kashmiri-silk-wool-carpet", 8, 92],
    ],
    "mid-century": [
      ["modular-sofa-01", 17, 82],
      ["tax-01-motorized-leather-recliner", 5, 62],
      ["cook-20-ash-cane-armchair", 42, 55],
      ["spiral-pendant-03", 47, 39],
    ],
    scandinavian: [
      ["extra-02-curved-sofa-set", 20, 68],
      ["solstice-armchair-03", 6, 60],
      ["cook-20-ash-cane-armchair", 43, 55],
      ["spiral-pendant-03", 47, 39],
      ["extra-03-centre-side-tables", 13, 87],
    ],
  },
  "dining-room": {
    original: [
      ["live-edge-dining-01", 61, 64],
      ["cook-20-ash-cane-armchair", 48, 77],
      ["tax-14-amber-crystal-chandelier", 54, 19],
      ["extra-01-arched-floral-sideboard", 18, 60],
      ["sculpted-floor-lamp-04", 5, 45],
      ["tax-16-kashmiri-silk-wool-carpet", 77, 87],
    ],
    "mid-century": [
      ["live-edge-dining-01", 46, 71],
      ["cook-20-ash-cane-armchair", 80, 78],
      ["tax-14-amber-crystal-chandelier", 54, 19],
      ["rattan-cabinet-01", 14, 60],
      ["tax-16-kashmiri-silk-wool-carpet", 91, 93],
    ],
    scandinavian: [
      ["cook-19-oak-circular-table", 50, 58],
      ["cook-20-ash-cane-armchair", 57, 77],
      ["spiral-pendant-03", 54, 19],
      ["extra-01-arched-floral-sideboard", 18, 60],
      ["tax-16-kashmiri-silk-wool-carpet", 38, 92],
    ],
  },
  "home-office": {
    original: [
      ["sculpted-walnut-table-02", 47, 61],
      ["organic-armchair-03", 28, 50],
      ["cook-12-freestanding-bookshelf", 87, 45],
      ["tax-16-kashmiri-silk-wool-carpet", 50, 85],
    ],
    scandinavian: [
      ["sculpted-walnut-table-02", 25, 57],
      ["organic-armchair-03", 47, 58],
      ["wall-shelf-04", 57, 42],
      ["cook-12-freestanding-bookshelf", 88, 48],
      ["tax-16-kashmiri-silk-wool-carpet", 42, 87],
    ],
    library: [
      ["sculpted-walnut-table-02", 31, 64],
      ["organic-armchair-03", 65, 60],
      ["cook-12-freestanding-bookshelf", 55, 42],
      ["extra-05-rustic-lattice-cabinet", 89, 48],
      ["tax-16-kashmiri-silk-wool-carpet", 58, 92],
    ],
  },
  patio: {
    original: [
      ["cook-08-haveli-dining-table", 59, 58],
      ["cook-07-rattan-egg-chair", 73, 73],
    ],
    lounge: [
      ["cook-08-haveli-dining-table", 35, 72],
      ["wood-07-bamboo-lounge-settee", 89, 66],
      ["curved-chaise-01", 76, 48],
      ["extra-03-centre-side-tables", 67, 63],
      ["cook-07-rattan-egg-chair", 14, 80],
    ],
    "light-timber": [
      ["cook-08-haveli-dining-table", 40, 53],
      ["cook-07-rattan-egg-chair", 53, 68],
    ],
  },
};

/** For the rooms that are empty in the photo. */
const OUTDOOR = ["cook-07-rattan-egg-chair", "curved-chaise-01", "tax-07-royal-carved-outdoor-jhula", "wood-07-bamboo-lounge-settee"];

export interface ShopSpot {
  item: FurnitureItem;
  x: number;
  y: number;
}

export const spotsForLook = (room: RoomId, furnitureId: string): ShopSpot[] =>
  (SPOTS[room]?.[furnitureId] ?? []).flatMap(([id, x, y]) => {
    const item = getFurnitureItemById(id);
    return item ? [{ item, x, y }] : [];
  });

/** What to suggest where there is no furniture to put icons on: empty rooms and visitors' own photos. */
export function piecesForLook(room: RoomId, furnitureId: string): FurnitureItem[] {
  const look = SPOTS[room]?.[furnitureId] ?? SPOTS[room]?.[AS_PHOTOGRAPHED];
  return (look?.map(([id]) => id) ?? OUTDOOR).map(getFurnitureItemById).filter((item) => item !== undefined);
}
