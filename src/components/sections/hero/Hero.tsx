"use client";

import { useStageScale } from "@/hooks/useStageScale";
import { DESK_PLACEMENTS, HERO_HEIGHT, HERO_WIDTH } from "@/lib/placements";
import {
  MOBILE_DESK_PLACEMENTS,
  MOBILE_HERO_HEIGHT,
  MOBILE_HERO_WIDTH,
  MOBILE_TEXT_FRAME,
  MOBILE_SCROLL_CUE,
} from "@/lib/mobilePlacements";
import { DeskItem } from "./DeskItem";
import { HeroCopy } from "./HeroCopy";
import { MusicCard } from "./MusicCard";
import { ScrollCue } from "./ScrollCue";
import { SfxMuteToggle } from "./SfxMuteToggle";

/**
 * Hoisted so the object identity is stable. Passing it inline re-created it on
 * every render, which invalidated `measure` in useStageScale and made the
 * ResizeObserver tear down / re-subscribe on every commit.
 */
const MOBILE_DESIGN = {
  width: MOBILE_HERO_WIDTH,
  height: MOBILE_HERO_HEIGHT,
} as const;

/**
 * Section 1 — Hero.
 *
 * Desktop: 1440×832 artboard, copy in `.hero-center` (unrotated overlay).
 * Mobile: 393×852 Figma artboard. Copy is an independent unrotated layer
 * at exact Figma coordinates, painted above every desk item (it is the last
 * layer in the Figma stack). Scroll cue is inside the artboard.
 */
export function Hero() {
  const { wrapperRef, scale, scaledHeight, isMobile, artboardWidth, artboardHeight } =
    useStageScale(HERO_WIDTH, HERO_HEIGHT, { mobileDesign: MOBILE_DESIGN });

  const placements = isMobile ? MOBILE_DESK_PLACEMENTS : DESK_PLACEMENTS;

  return (
    <header className="hero relative w-full overflow-x-hidden">
      <div
        ref={wrapperRef}
        className="hero-stage-wrap relative w-full"
        style={{ height: scaledHeight }}
      >
        <div
          className="stage"
          style={{
            width: artboardWidth,
            height: artboardHeight,
            ["--stage-scale" as string]: scale,
          }}
        >
          {placements.map((placement) => {
            if (placement.id === "music") {
              return <MusicCard key={placement.id} placement={placement} />;
            }
            return <DeskItem key={placement.id} placement={placement} />;
          })}

          {/* Mobile: independent text layer at exact Figma position */}
          {isMobile && (
            <div
              className="hero-mobile-copy"
              style={{
                position: "absolute",
                width: MOBILE_TEXT_FRAME.width,
                left: MOBILE_TEXT_FRAME.left,
                top: MOBILE_TEXT_FRAME.top,
                zIndex: MOBILE_TEXT_FRAME.z,
              }}
            >
              <HeroCopy variant="mobile" />
            </div>
          )}

          {/* Mobile: scroll cue inside artboard */}
          {isMobile && (
            <div
              className="hero-mobile-scroll-inside"
              style={{
                position: "absolute",
                left: MOBILE_SCROLL_CUE.left,
                top: MOBILE_SCROLL_CUE.top,
                zIndex: MOBILE_SCROLL_CUE.z,
              }}
            >
              <ScrollCue />
            </div>
          )}

          {/* Desktop-only chrome */}
          <div className="max-md:hidden">
            <SfxMuteToggle />
          </div>
          <div className="hero-center max-md:hidden">
            <HeroCopy />
          </div>
          <div className="max-md:hidden">
            <ScrollCue />
          </div>
        </div>
      </div>
    </header>
  );
}