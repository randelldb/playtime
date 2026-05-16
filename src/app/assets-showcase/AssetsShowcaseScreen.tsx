"use client";

import { AnimatedSvgAsset } from "@/components/assets/AnimatedSvgAsset";
import { SvgAsset } from "@/components/assets/SvgAsset";
import { useAssetPreload } from "@/components/assets/useAssetPreload";
import { FullscreenLayout } from "@/components/layout/FullscreenLayout";
import { getAssetById, responsiveSizes } from "@/lib/assets";

const bgClouds = getAssetById("backgrounds.clouds-light");
const balloonBlue = getAssetById("balloons.blue-main");
const balloonRed = getAssetById("balloons.red-main");
const cat = getAssetById("animals.cat-smile");
const car = getAssetById("vehicles.car-blue");
const soundIcon = getAssetById("icons.sound");
const rewardStar = getAssetById("rewards.star");

export function AssetsShowcaseScreen() {
  useAssetPreload();

  return (
    <FullscreenLayout
      className="pb-8"
      background={
        <div className="absolute inset-0">
          <SvgAsset asset={bgClouds} className="h-full" sizes={responsiveSizes.hero} priority />
        </div>
      }
    >
      <section className="mx-auto w-full max-w-3xl">
        <header className="pt-2 text-center">
          <h1 className="text-4xl font-black text-[var(--color-slate-900)]">Asset Pipeline Showcase</h1>
          <p className="mt-2 text-lg text-[var(--color-slate-700)]">SVG-first, responsive, and animation-ready</p>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-[var(--radius-lg)] bg-white/95 p-4 shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-bold text-[var(--color-slate-900)]">Animated Balloon</h2>
            <AnimatedSvgAsset asset={balloonBlue} className="mx-auto mt-2 max-w-[120px]" sizes={responsiveSizes.card} />
          </article>

          <article className="rounded-[var(--radius-lg)] bg-[var(--color-slate-900)] p-4 shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-bold text-white">Dark Background Check</h2>
            <SvgAsset asset={balloonRed} className="mx-auto mt-2 max-w-[120px]" sizes={responsiveSizes.card} />
          </article>

          <article className="rounded-[var(--radius-lg)] bg-white/95 p-4 shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-bold text-[var(--color-slate-900)]">Icon + Reward</h2>
            <div className="mt-3 flex items-center gap-4">
              <SvgAsset asset={soundIcon} className="max-w-[56px]" sizes={responsiveSizes.icon} />
              <SvgAsset asset={rewardStar} className="max-w-[84px]" sizes={responsiveSizes.card} />
            </div>
          </article>

          <article className="rounded-[var(--radius-lg)] bg-white/95 p-4 shadow-[var(--shadow-card)]">
            <h2 className="text-xl font-bold text-[var(--color-slate-900)]">Learning Objects</h2>
            <div className="mt-3 flex items-center justify-between gap-3">
              <SvgAsset asset={cat} className="max-w-[88px]" sizes={responsiveSizes.card} />
              <SvgAsset asset={car} className="max-w-[118px]" sizes={responsiveSizes.card} />
            </div>
          </article>
        </div>
      </section>
    </FullscreenLayout>
  );
}
