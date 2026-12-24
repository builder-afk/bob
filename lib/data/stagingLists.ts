// What the furniture shop's pages send to the browser. For use on the server, which keeps the full catalogue there.

import { FURNITURE_PAGES, isOnPage } from "./stagingCategories";
import { VIRTUAL_STAGING_ROOMS, getAllFurnitureItems, toPiece } from "./virtualStagingData";

const PIECES = getAllFurnitureItems().map(toPiece);

export const STAGED_ROOMS = VIRTUAL_STAGING_ROOMS.map(({ id, category, beforeImage, styleVariations, furnitureItems }) => ({
  id,
  category,
  beforeImage,
  styleVariations: styleVariations.map(({ style, image }) => ({ style, image })),
  pieces: furnitureItems.map(toPiece),
}));

/** The pieces of one kind of furniture, or all of them. */
export function piecesOfKind(slug?: string) {
  const page = FURNITURE_PAGES.find((option) => option.slug === slug);
  return page ? PIECES.filter((piece) => isOnPage(piece, page)) : PIECES;
}

/** How many pieces each kind has, by its slug. All furniture is under "". */
export const PIECE_COUNTS: Record<string, number> = Object.fromEntries(
  ["", ...FURNITURE_PAGES.map((page) => page.slug)].map((slug) => [slug, piecesOfKind(slug).length]),
);
