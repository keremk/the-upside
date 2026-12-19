/**
 * Smaller WebP copies of the pictures in public/media. The build writes them
 * (scripts/responsive-images.mjs) and the pages list them in srcset
 * (src/lib/images.ts). Both read the widths from here, so they always agree.
 */

/** Story pictures: card, half-width, full-width and wide-screen copies. */
export const HERO_WIDTHS = [480, 800, 1200, 1600] as const;
/** Avatars show at 84 px or less, so one copy for 1x and one for 2x screens. */
export const AVATAR_WIDTHS = [96, 192] as const;

const RASTER = /\.(jpe?g|png|webp)$/i;

/** Copies are made only for raster files under /media. SVG stays as it is. */
export function hasVariants(src: string): boolean {
  return src.startsWith("/media/") && RASTER.test(src);
}

/** The widths written for a picture `width` pixels wide. Never wider than the original. */
export function variantWidths(src: string, width: number): number[] {
  if (!hasVariants(src) || !(width > 0)) return [];
  const steps: readonly number[] = src.startsWith("/media/avatars/") ? AVATAR_WIDTHS : HERO_WIDTHS;
  const widths = steps.filter((step) => step < width);
  const top = Math.min(width, steps[steps.length - 1]);
  if (!widths.includes(top)) widths.push(top);
  return widths;
}

/** /media/stories/x.jpg at 480 -> /media/_w/480/stories/x.webp */
export function variantPath(src: string, width: number): string {
  return `/media/_w/${width}${src.slice("/media".length).replace(RASTER, ".webp")}`;
}
