"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/ui";
import { getAspectRatioStyle } from "@/lib/assets";
import type { SvgAsset } from "@/lib/assets";

type AnimatedSvgAssetProps = {
  asset: SvgAsset;
  className?: string;
  sizes?: string;
};

export function AnimatedSvgAsset({ asset, className, sizes = "100vw" }: AnimatedSvgAssetProps) {
  return (
    <motion.div
      className={cn("relative w-full", className)}
      style={getAspectRatioStyle(asset)}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
    >
      <Image src={asset.src} alt={asset.alt} fill sizes={sizes} className="object-contain" />
    </motion.div>
  );
}
