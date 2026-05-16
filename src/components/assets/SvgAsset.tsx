import Image from "next/image";
import { cn } from "@/lib/ui";
import { getAspectRatioStyle } from "@/lib/assets";
import type { SvgAsset } from "@/lib/assets";

type SvgAssetProps = {
  asset: SvgAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function SvgAsset({ asset, className, sizes = "100vw", priority = false }: SvgAssetProps) {
  return (
    <div className={cn("relative w-full", className)} style={getAspectRatioStyle(asset)}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain"
      />
    </div>
  );
}
