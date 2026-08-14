import type { CollageItem } from "./placements";

/**
 * Mobile Life-while-OOO — 390×460 artboard from the Figma mobile frame.
 *
 * Frame name → public/images (Figma Hug sizes):
 *   BB GAME     → bbgame.png      180 × 215   top-left
 *   Himalayan   → himalayan.png   165 × 109   top-center (behind polaroids)
 *   Bass Guitar → bass.png                    top-right
 *   Hilltop     → hilltop.png     180 × 215   middle-left
 *   SCRAM       → scram.png       180 × 207   middle-right
 *   Backpack    → backpack.png    116 × 116   bottom-left (on top)
 *   Frame 2209  → friends.png     180 × 215   bottom-center
 *   Thunderbird → thunderbird.png 183 × 224   bottom-right
 *
 * Polaroid PNGs already include white frames + baked tilt.
 * Cutouts get CSS rotate. Desktop clusters stay in placements.ts.
 */
export const MOBILE_COLLAGE_WIDTH = 390;
export const MOBILE_COLLAGE_HEIGHT = 460;

export const MOBILE_OOO = {
  top: 172,
  width: 150,
} as const;

export const MOBILE_COLLAGE_ITEMS: CollageItem[] = [
  /* ---- back polaroids (flank the OOO copy) ---- */
  {
    src: "/images/hilltop.png",
    alt: "Hilltop trek photo",
    left: -48,
    top: 108,
    width: 180,
    z: 2,
  },
  {
    src: "/images/scram.png",
    alt: "SCRAM photo",
    left: 258,
    top: 112,
    width: 180,
    z: 3,
  },

  /* Himalayan — Figma 164.62 × 109.02, behind BB GAME + bass */
  {
    src: "/images/himalayan.png",
    alt: "Himalayan motorcycle",
    left: 112,
    top: 8,
    width: 165,
    height: 109,
    rot: 12,
    z: 4,
  },

  {
    src: "/images/bass.png",
    alt: "Bass guitar photo",
    left: 258,
    top: -30,
    width: 168,
    z: 5,
  },
  {
    src: "/images/bbgame.png",
    alt: "Basketball game photo",
    left: -44,
    top: -26,
    width: 180,
    z: 6,
  },

  /* ---- bottom polaroids ---- */
  {
    src: "/images/friends.png",
    alt: "Photo with friends",
    left: 48,
    top: 248,
    width: 180,
    z: 6,
  },
  {
    src: "/images/thunderbird.png",
    alt: "Thunderbird motorcycle photo",
    left: 228,
    top: 238,
    width: 183,
    z: 7,
  },

  /* backpack — Figma 116.48 × 116.48, on top of the bottom-left cluster */
  {
    src: "/images/backpack.png",
    alt: "Backpack",
    left: -12,
    top: 318,
    width: 116,
    height: 116,
    rot: -10,
    z: 12,
  },
];
