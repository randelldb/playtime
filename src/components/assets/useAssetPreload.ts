"use client";

import { useEffect } from "react";
import { preloadAssets, preloadCriticalAssets } from "@/lib/assets";

export const useAssetPreload = (srcList?: readonly string[]): void => {
  useEffect(() => {
    if (srcList && srcList.length > 0) {
      void preloadAssets(srcList);
      return;
    }

    void preloadCriticalAssets();
  }, [srcList]);
};
