"use client";

import { useStageScale } from "@/hooks/useStageScale";
import { DESK_PLACEMENTS, HERO_HEIGHT, HERO_WIDTH } from "@/lib/placements";
import {
  MOBILE_DESK_PLACEMENTS,
  MOBILE_HERO_HEIGHT,
  MOBILE_HERO_WIDTH,
  MOBILE_NOTEPAD_COPY,
} from "@/lib/mobilePlacements";
import { DeskItem } from "./DeskItem";
import { HeroCopy } from "./HeroCopy";
import { MusicCard } from "./MusicCard";
import { ScrollCue } from "./ScrollCue";
import { SfxMuteToggle } from "./SfxMuteToggle";

/**
 * Section 1 — Hero.
 *
 * Desktop: 1440×832 artboard, copy in `.hero-center` (unrotated overlay).
 * Mobile: 393×510 Figma artboard. Copy is nested *inside* the notepad
 * desk-item so it inherits the same `rotate(--rot)` as the paper.
 * Scroll cue stays outside below the collage.
 */
export function Hero() {
  const { wrapperRef, scale, scaledHeight, isMobile, artboardWidth, artboardHeight } =
    useStageScale(HERO_WIDTH, HERO_HEIGHT, {
      mobileDesign: { width: MOBILE_HERO_WIDTH, height: MOBILE_HERO_HEIGHT },
    });

  const placements = isMobile ? MOBILE_DESK_PLACEMENTS : DESK_PLACEMENTS;

  return (
    <header className="hero relative w-full overflow-hidden">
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

            /* Mobile: nest copy inside notepad so tilt stays locked */
            if (isMobile && placement.id === "notepad") {
              return (
                <DeskItem key={placement.id} placement={placement}>
                  <div
                    className="hero-mobile-copy-on-pad"
                    style={{
                      top: `${MOBILE_NOTEPAD_COPY.topPct}%`,
                      width: `${MOBILE_NOTEPAD_COPY.widthPct}%`,
                    }}
                  >
                    <HeroCopy variant="mobile" />
                  </div>
                </DeskItem>
              );
            }

            return <DeskItem key={placement.id} placement={placement} />;
          })}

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

      {/* Mobile scroll — outside artboard (correct spacing under toolbar) */}
      <div className="hero-mobile-scroll md:hidden">
        <ScrollCue />
      </div>
    </header>
  );
}
