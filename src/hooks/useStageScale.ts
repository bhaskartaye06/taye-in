"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type StageScaleOptions = {
  maxScale?: number;
  mobileBreakpoint?: number;
  /** When set, mobile uses this artboard instead of cropping the desktop one. */
  mobileDesign?: { width: number; height: number };
};

type StageScale = {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  scale: number;
  scaledHeight: number;
  isMobile: boolean;
  /** Active artboard size (switches on mobile when mobileDesign is provided). */
  artboardWidth: number;
  artboardHeight: number;
};

/**
 * Scales a fixed-size design artboard with `transform: scale()` so absolute
 * placements and hover hit-areas stay aligned with the artwork.
 */
export function useStageScale(
  designWidth: number,
  designHeight: number,
  options: StageScaleOptions = {},
): StageScale {
  const { maxScale = 1, mobileBreakpoint = 768, mobileDesign } = options;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(maxScale);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < mobileBreakpoint : false,
  );
  const [artboardWidth, setArtboardWidth] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < mobileBreakpoint && mobileDesign
      ? mobileDesign.width
      : designWidth,
  );
  const [artboardHeight, setArtboardHeight] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < mobileBreakpoint && mobileDesign
      ? mobileDesign.height
      : designHeight,
  );

  const measure = useCallback(() => {
    const width = wrapperRef.current?.clientWidth;
    if (!width) return;

    const mobile = width < mobileBreakpoint;
    setIsMobile(mobile);

    if (mobile && mobileDesign) {
      setArtboardWidth(mobileDesign.width);
      setArtboardHeight(mobileDesign.height);
      setScale(width / mobileDesign.width);
    } else {
      setArtboardWidth(designWidth);
      setArtboardHeight(designHeight);
      setScale(Math.min(maxScale, width / designWidth));
    }
  }, [designWidth, designHeight, maxScale, mobileBreakpoint, mobileDesign]);

  useIsomorphicLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  return {
    wrapperRef,
    scale,
    scaledHeight: artboardHeight * scale,
    isMobile,
    artboardWidth,
    artboardHeight,
  };
}

export type { StageScaleOptions };
