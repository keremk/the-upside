import { imageVariants, mediaSizes } from "virtual:stories";
import { variantPath, variantWidths } from "./image-widths.ts";

/** How wide each kind of picture shows, for the `sizes` attribute. */
export const SIZES = {
  /** Story cards in rows and carousels. */
  card: "(max-width: 640px) 92vw, 400px",
  /** The homepage lead and the story page hero. */
  hero: "(max-width: 900px) 100vw, 900px",
  /** The small square on the Fields page. */
  thumb: "56px",
  /** Avatars, at most 84 px. */
  avatar: "84px",
} as const;

export type ImgAttrs = {
  src: string;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
};

/**
 * src, width and height for a picture, plus srcset when the build writes WebP
 * copies of it. `pnpm dev` serves public/ as it is, so it gets no srcset.
 */
export function imgAttrs(src: string, sizes: string): ImgAttrs {
  const size = mediaSizes[src];
  if (!size) return { src };
  const [width, height] = size;
  const attrs: ImgAttrs = { src, width, height };
  const widths = imageVariants ? variantWidths(src, width) : [];
  if (widths.length > 0) {
    attrs.srcSet = widths.map((w) => `${variantPath(src, w)} ${w}w`).join(", ");
    attrs.sizes = sizes;
  }
  return attrs;
}
