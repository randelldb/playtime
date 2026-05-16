"use client";

import { useEffect, useMemo, useState } from "react";

export type SupportedOrientation = "portrait" | "landscape" | "both";
export type DeviceOrientation = "portrait" | "landscape";

export type GameLayoutMetrics = {
  width: number;
  height: number;
  scale: number;
  orientation: DeviceOrientation;
  isOrientationSupported: boolean;
};

export type UseGameLayoutOptions = {
  targetWidth?: number;
  targetHeight?: number;
  minScale?: number;
  maxScale?: number;
  supportedOrientation?: SupportedOrientation;
};

const DEFAULT_WIDTH = 390;
const DEFAULT_HEIGHT = 844;
const DEFAULT_MIN_SCALE = 0.65;
const DEFAULT_MAX_SCALE = 1.35;

export const safeAreaPaddingClasses =
  "pl-[max(env(safe-area-inset-left),0.75rem)] pr-[max(env(safe-area-inset-right),0.75rem)] pt-[max(env(safe-area-inset-top),0.75rem)] pb-[max(env(safe-area-inset-bottom),0.75rem)]";

const clamp = (value: number, min: number, max: number): number => {
  if (value < min) {
    return min;
  }

  if (value > max) {
    return max;
  }

  return value;
};

const readViewport = (): { width: number; height: number } => {
  if (typeof window === "undefined") {
    return { width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT };
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
};

const getOrientation = (width: number, height: number): DeviceOrientation =>
  width > height ? "landscape" : "portrait";

const isOrientationSupported = (
  orientation: DeviceOrientation,
  supportedOrientation: SupportedOrientation,
): boolean => {
  if (supportedOrientation === "both") {
    return true;
  }

  return supportedOrientation === orientation;
};

export const useGameLayoutMetrics = ({
  targetWidth = DEFAULT_WIDTH,
  targetHeight = DEFAULT_HEIGHT,
  minScale = DEFAULT_MIN_SCALE,
  maxScale = DEFAULT_MAX_SCALE,
  supportedOrientation = "both",
}: UseGameLayoutOptions = {}): GameLayoutMetrics => {
  const [{ width, height }, setViewport] = useState(readViewport);

  useEffect(() => {
    const onResize = () => {
      const next = readViewport();

      setViewport((prev) => {
        if (prev.width === next.width && prev.height === next.height) {
          return prev;
        }

        return next;
      });
    };

    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  return useMemo(() => {
    const nextOrientation = getOrientation(width, height);
    const widthScale = width / targetWidth;
    const heightScale = height / targetHeight;

    return {
      width,
      height,
      orientation: nextOrientation,
      isOrientationSupported: isOrientationSupported(nextOrientation, supportedOrientation),
      scale: clamp(Math.min(widthScale, heightScale), minScale, maxScale),
    };
  }, [height, maxScale, minScale, supportedOrientation, targetHeight, targetWidth, width]);
};
