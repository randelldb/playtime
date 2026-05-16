import { getCriticalAssets } from "@/lib/assets/registry";

const preloaded = new Set<string>();

const preloadSrc = async (src: string): Promise<void> => {
  if (typeof window === "undefined" || preloaded.has(src)) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      preloaded.add(src);
      resolve();
    };
    image.onerror = () => reject(new Error(`Asset preload failed: ${src}`));
    image.src = src;
  });
};

export const preloadCriticalAssets = async (): Promise<void> => {
  const critical = getCriticalAssets();
  await Promise.allSettled(critical.map((asset) => preloadSrc(asset.src)));
};

export const preloadAssets = async (srcList: readonly string[]): Promise<void> => {
  await Promise.allSettled(srcList.map((src) => preloadSrc(src)));
};
