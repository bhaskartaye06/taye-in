"use client";

import { useSound } from "@/components/providers/SoundProvider";
import { useStageScale } from "@/hooks/useStageScale";
import { COLLAGE_HEIGHT, COLLAGE_ITEMS, COLLAGE_WIDTH } from "@/lib/placements";
import {
  MOBILE_COLLAGE_HEIGHT,
  MOBILE_COLLAGE_ITEMS,
  MOBILE_COLLAGE_WIDTH,
  MOBILE_OOO,
} from "@/lib/oooPlacements";

/**
 * Section 6 — Life while OOO.
 *
 * Desktop: original 1280×470 left / right clusters from index.html.
 * Mobile: Figma 390×460 scattered collage — same 8 assets, sized and
 * placed from the Figma frame labels (not a scaled-down desktop strip).
 */
export function LifeOOO() {
  const { playHoverSfx, stopHoverSfx } = useSound();
  const { wrapperRef, scale, scaledHeight, isMobile, artboardWidth, artboardHeight } =
    useStageScale(COLLAGE_WIDTH, COLLAGE_HEIGHT, {
      mobileDesign: { width: MOBILE_COLLAGE_WIDTH, height: MOBILE_COLLAGE_HEIGHT },
    });

  const items = isMobile ? MOBILE_COLLAGE_ITEMS : COLLAGE_ITEMS;

  return (
    <section id="life" className="block wrap">
      <div
        ref={wrapperRef}
        className="relative w-full overflow-hidden"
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
          {items.map((item) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.src}
              className={item.rot ? "baked baked-cutout" : "baked"}
              data-sfx="ooo"
              src={item.src}
              alt={item.alt}
              draggable={false}
              style={{
                left: item.left,
                top: item.top,
                width: item.width,
                height: item.height,
                zIndex: item.z,
                ["--rot" as string]: `${item.rot ?? 0}deg`,
                objectFit: item.height ? "contain" : "unset",
              }}
              onMouseEnter={() => playHoverSfx("ooo")}
              onMouseLeave={() => stopHoverSfx("ooo")}
            />
          ))}

          <div
            className="ooo"
            style={
              isMobile ? { top: MOBILE_OOO.top, width: MOBILE_OOO.width } : undefined
            }
          >
            <p className="lw">Life while</p>
            <p className="big">OOO</p>
            <p className="sub">Out of Office</p>
          </div>
        </div>
      </div>
    </section>
  );
}
