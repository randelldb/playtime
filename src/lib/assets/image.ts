import type { SvgAsset } from "@/lib/assets/types";

export const responsiveSizes = {
  icon: "(max-width: 640px) 48px, 64px",
  card: "(max-width: 640px) 30vw, 160px",
  hero: "100vw",
} as const;

export const getAspectRatioStyle = (asset: SvgAsset): { aspectRatio: string } => ({
  aspectRatio: `${asset.width} / ${asset.height}`,
});
