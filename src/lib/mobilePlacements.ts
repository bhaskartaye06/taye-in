import type { DeskPlacement } from "./placements";

/**
 * Mobile hero — 393×510 artboard matched to Figma "HomePage Mobile 3".
 *
 * Figma Hug sizes used where labeled:
 *   graffiti  58.57 × 145
 *   pen       133.91 × 133.91
 *   earphones 140 × 151.6
 *   camera    137.3 × 80.31
 *   basketball 172.32 × 167.34
 *   music card 221.4 × 280 (native, cropped at top-right)
 *
 * Copy nests inside the notepad so it shares rotate(--rot).
 * Desktop placements stay in placements.ts.
 */
export const MOBILE_HERO_WIDTH = 393;
export const MOBILE_HERO_HEIGHT = 510;

export const MOBILE_NOTEPAD_COPY = {
  topPct: 12,
  widthPct: 90,
} as const;

export const MOBILE_DESK_PLACEMENTS: DeskPlacement[] = [
  {
    id: "lamp",
    anchor: "l",
    x: -64,
    y: -18,
    w: 200,
    rot: 0,
    z: 7,
    src: "/images/lamp.png",
    sfx: "lamp",
  },
  {
    id: "graffiti",
    anchor: "l",
    x: -10,
    y: 128,
    w: 59,
    rot: 8,
    z: 3,
    src: "/images/graffiti.png",
    sfx: "graffiti",
  },
  {
    id: "notepad",
    anchor: "l",
    x: 64,
    y: 52,
    w: 258,
    rot: 16,
    z: 5,
    src: "/images/notepad.png",
    sfx: "notepad",
  },
  {
    id: "basketball",
    anchor: "l",
    x: -52,
    y: 318,
    w: 172,
    rot: 0,
    z: 8,
    src: "/images/basketball.png",
    sfx: "basketball",
  },
  {
    id: "pen",
    anchor: "l",
    x: 6,
    y: 172,
    w: 128,
    rot: 18,
    z: 11,
    src: "/images/pen.png",
    sfx: "pen",
  },
  {
    id: "folder",
    anchor: "l",
    x: 278,
    y: 178,
    w: 112,
    rot: 12,
    z: 12,
    src: "/images/folder-base.png",
    sfx: "folder",
  },
  {
    id: "hotwheels",
    anchor: "l",
    x: 6,
    y: 278,
    w: 206,
    rot: 6,
    z: 14,
    src: "/images/hotwheels.png",
    sfx: "hotwheels",
  },
  {
    id: "camera",
    anchor: "l",
    x: 232,
    y: 328,
    w: 137,
    rot: -8,
    z: 15,
    src: "/images/camera.png",
    sfx: "camera",
  },
  {
    id: "earphones",
    anchor: "l",
    x: 252,
    y: 228,
    w: 140,
    rot: 0,
    z: 16,
    src: "/images/earphones.png",
    sfx: "earphones",
  },
  {
    id: "figma",
    anchor: "l",
    x: 292,
    y: 102,
    w: 24,
    rot: -10,
    z: 20,
    src: "/images/icon-figma.png",
    sfx: "figma",
  },
  {
    id: "jitter",
    anchor: "l",
    x: 318,
    y: 138,
    w: 34,
    rot: -26,
    z: 20,
    src: "/images/icon-jitter.png",
    sfx: "jitter",
  },
  {
    id: "claude",
    anchor: "l",
    x: 304,
    y: 116,
    w: 28,
    rot: 14,
    z: 20,
    src: "/images/icon-claude.png",
    sfx: "claude",
  },
  {
    id: "music",
    anchor: "r",
    x: -12,
    y: -22,
    w: 124,
    rot: 0,
    z: 22,
  },
  {
    id: "toolbar",
    anchor: "l",
    x: 32,
    y: 428,
    w: 348,
    rot: -2,
    z: 24,
    src: "/images/toolbar.png",
    sfx: "toolbar",
  },
];
