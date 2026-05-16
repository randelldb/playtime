import type { SvgAsset } from "@/lib/assets/types";

// Naming convention: <category>.<subject>-<variant>
export const svgAssets: readonly SvgAsset[] = [
  {
    id: "balloons.blue-main",
    category: "balloons",
    src: "/assets/images/balloons/balloon-blue.svg",
    width: 128,
    height: 192,
    alt: "Blue balloon",
    critical: true,
    theme: "any",
  },
  {
    id: "balloons.red-main",
    category: "balloons",
    src: "/assets/images/balloons/balloon-red.svg",
    width: 128,
    height: 192,
    alt: "Red balloon",
    theme: "any",
  },
  {
    id: "animals.cat-smile",
    category: "animals",
    src: "/assets/images/animals/animal-cat.svg",
    width: 128,
    height: 128,
    alt: "Friendly cat",
    theme: "any",
  },
  {
    id: "vehicles.car-blue",
    category: "vehicles",
    src: "/assets/images/vehicles/vehicle-car.svg",
    width: 160,
    height: 96,
    alt: "Blue toy car",
    theme: "any",
  },
  {
    id: "shapes.circle-green",
    category: "shapes",
    src: "/assets/images/shapes/shape-circle.svg",
    width: 96,
    height: 96,
    alt: "Green circle",
    theme: "any",
  },
  {
    id: "colors.swatch-blue",
    category: "colors",
    src: "/assets/images/colors/color-swatch-blue.svg",
    width: 96,
    height: 96,
    alt: "Blue swatch",
    theme: "any",
  },
  {
    id: "icons.sound",
    category: "icons",
    src: "/assets/images/icons/icon-sound.svg",
    width: 64,
    height: 64,
    alt: "Sound icon",
    critical: true,
    theme: "any",
  },
  {
    id: "rewards.star",
    category: "rewards",
    src: "/assets/images/rewards/reward-star.svg",
    width: 96,
    height: 96,
    alt: "Reward star",
    theme: "any",
  },
  {
    id: "backgrounds.clouds-light",
    category: "backgrounds",
    src: "/assets/images/backgrounds/bg-clouds.svg",
    width: 640,
    height: 360,
    alt: "Cloud background",
    critical: true,
    theme: "light",
  },
] as const;

export const assetMap = new Map(svgAssets.map((asset) => [asset.id, asset] as const));

export const getAssetById = (assetId: SvgAsset["id"]): SvgAsset => {
  const asset = assetMap.get(assetId);
  if (!asset) {
    throw new Error(`Unknown asset id: ${assetId}`);
  }

  return asset;
};

export const getCriticalAssets = (): SvgAsset[] => svgAssets.filter((asset) => asset.critical);
