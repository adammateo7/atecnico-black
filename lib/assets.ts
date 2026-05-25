/** All visual assets from /public — used as design references across the site */
export const ASSETS = {
  window: "/window.svg",
  globe: "/globe.svg",
  file: "/file.svg",
  next: "/next.svg",
  vercel: "/vercel.svg",
} as const;

export type AssetKey = keyof typeof ASSETS;

export function getAsset(key: AssetKey): string {
  return ASSETS[key];
}

/** Decorative grid built from public SVG motifs */
export const BRAND_MARK = ASSETS.window;
