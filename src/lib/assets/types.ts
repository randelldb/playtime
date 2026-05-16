export type AssetCategory =
  | "balloons"
  | "animals"
  | "vehicles"
  | "shapes"
  | "colors"
  | "icons"
  | "rewards"
  | "backgrounds";

export type AssetTheme = "light" | "dark" | "any";

export type AssetId = `${AssetCategory}.${string}`;

export type SvgAsset = {
  id: AssetId;
  category: AssetCategory;
  src: string;
  width: number;
  height: number;
  alt: string;
  critical?: boolean;
  theme?: AssetTheme;
};
