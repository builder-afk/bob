import { getImageProps } from "next/image";

/**
 * Attributes for an <img> of a photo. The site's own photos come in sizes to suit the screen.
 * Every photo of a room is resized the same way, so stacked ones still line up.
 * Uploaded photos and live results are left as they are.
 */
export function sizedPhoto(src: string, sizes: string): { src: string; srcSet?: string; sizes?: string } {
  if (!src.startsWith("/") || src.startsWith("/api/")) return { src };
  const { props } = getImageProps({ src, alt: "", width: 1500, height: 1000, sizes, quality: 60 });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}
