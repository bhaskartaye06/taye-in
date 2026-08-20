"use client";

import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";
import type { DeskPlacement } from "@/lib/placements";

/** Inline placement styles, mirroring the original `applyPlacements()`. */
export function placementStyle(p: DeskPlacement): React.CSSProperties {
  return {
    ...(p.anchor === "l" ? { left: p.x } : { right: p.x }),
    top: p.y,
    width: p.w,
    ...(p.h ? { height: p.h } : {}),
    zIndex: p.z,
    ["--rot" as string]: `${p.rot}deg`,
    ...(p.flipX ? { ["--flip" as string]: "-1" } : {}),
    ...(p.iconPop
      ? {
          ["--tx" as string]: `${p.tx ?? 0}px`,
          ["--ty" as string]: `${p.ty ?? 0}px`,
        }
      : {}),
  };
}

type DeskItemProps = {
  placement: DeskPlacement;
  /** Optional overlay (e.g. mobile copy nested on the notepad). */
  children?: React.ReactNode;
};

/**
 * A single object on the desk. Hover lifts it 8px and (when a matching file
 * exists in `public/bgm`) plays its sound effect.
 */
export function DeskItem({ placement, children }: DeskItemProps) {
  const { playHoverSfx, stopHoverSfx } = useSound();
  const sfx = placement.sfx;

  return (
    <div
      className={cn("desk-item", placement.iconPop && "icon-pop")}
      data-p={placement.id}
      data-sfx={sfx}
      style={placementStyle(placement)}
      onMouseEnter={sfx ? () => playHoverSfx(sfx) : undefined}
      onMouseLeave={sfx ? () => stopHoverSfx(sfx) : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={placement.src} alt="" draggable={false} />
      {children}
    </div>
  );
}
