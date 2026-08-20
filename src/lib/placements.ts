/**
 * Hover sound map (files live in `public/bgm`).
 *
 * Hero desk objects : lamp, notepad, hotwheels, basketball, pen, camera,
 *                     graffiti, folder, earphones, toolbar
 * Best Work cards   : bestwork
 * Life-while-OOO    : ooo  (shared by all eight photos)
 * Music player      : no SFX — hover plays `public/music/imagine.mp3`
 * Light ray         : no SFX and no hover (pointer-events disabled)
 *
 * `figma`, `claude` and `jitter` are wired up but have no audio file yet, so
 * they stay silent — same as the original page.
 */
export type DeskPlacement = {
  id: string;
  anchor: "l" | "r";
  x: number;
  y: number;
  w: number;
  h?: number;
  rot: number;
  z: number;
  src?: string;
  sfx?: string;
  iconPop?: boolean;
  tx?: number;
  ty?: number;
  flipX?: boolean;
};

/** Hero desk layout authored against a 1440×832 artboard. */
export const HERO_WIDTH = 1440;
export const HERO_HEIGHT = 832;

export const DESK_PLACEMENTS: DeskPlacement[] = [
  { id: "lamp", anchor: "l", x: -11.5, y: 12, w: 450, rot: 0, z: 1, src: "/images/lamp.png", sfx: "lamp" },
  { id: "lightray", anchor: "l", x: 80.5, y: 32.5, w: 500, rot: 0, z: 8, src: "/images/lightray.png" },
  { id: "notepad", anchor: "l", x: 76, y: 250, w: 247, rot: 27, z: 2, src: "/images/notepad.png", sfx: "notepad" },
  { id: "hotwheels", anchor: "l", x: 37.5, y: 261, w: 222, rot: 2, z: 3, src: "/images/hotwheels.png", sfx: "hotwheels" },
  { id: "basketball", anchor: "l", x: -8.5, y: 430.5, w: 145, rot: 0, z: 4, src: "/images/basketball.png", sfx: "basketball" },
  { id: "pen", anchor: "l", x: 183, y: 392.5, w: 166, rot: -165, z: 5, src: "/images/pen.png", sfx: "pen" },
  { id: "camera", anchor: "l", x: 185, y: 549.5, w: 175, rot: -10.2, z: 6, src: "/images/camera.png", sfx: "camera" },
  { id: "graffiti", anchor: "l", x: 379.5, y: 323, w: 71, rot: 0, z: 7, src: "/images/graffiti.png", sfx: "graffiti" },
  { id: "music", anchor: "r", x: 64, y: 132, w: 221, rot: 0, z: 8 },
  { id: "folder", anchor: "r", x: 229.5, y: 395.5, w: 175, rot: -15, z: 15, src: "/images/folder-base.png", sfx: "folder" },
  {
    id: "figma",
    anchor: "r",
    x: 329.5,
    y: 313,
    w: 43,
    rot: -11.7,
    z: 10,
    src: "/images/icon-figma.png",
    sfx: "figma",
    iconPop: true,
    tx: 34,
    ty: 126,
  },
  {
    id: "claude",
    anchor: "r",
    x: 237,
    y: 332.5,
    w: 72,
    rot: 0,
    z: 11,
    src: "/images/icon-claude.png",
    sfx: "claude",
    iconPop: true,
    tx: -44,
    ty: 102,
  },
  {
    id: "jitter",
    anchor: "r",
    x: 387.5,
    y: 372,
    w: 66,
    rot: -38,
    z: 12,
    src: "/images/icon-jitter.png",
    sfx: "jitter",
    iconPop: true,
    tx: 104,
    ty: 64,
  },
  { id: "earphones", anchor: "r", x: -5, y: 321, w: 261, rot: 0, z: 19, src: "/images/earphones.png", sfx: "earphones" },
  { id: "toolbar", anchor: "r", x: 1.5, y: 554.5, w: 422, rot: 3.6, z: 14, src: "/images/toolbar.png", sfx: "toolbar" },
];

export const MUSIC_PLACEMENT = DESK_PLACEMENTS.find((p) => p.id === "music")!;

export type CollageItem = {
  src: string;
  alt: string;
  left: number;
  top: number;
  width: number;
  /** Optional explicit height (Figma Hug frames). */
  height?: number;
  /** Extra CSS rotation — polaroid PNGs already have tilt baked in. */
  rot?: number;
  /** Optional stacking order (mobile Figma collage uses this). */
  z?: number;
};

export const COLLAGE_WIDTH = 1280;
export const COLLAGE_HEIGHT = 470;

export const COLLAGE_ITEMS: CollageItem[] = [
  { src: "/images/hilltop.png", alt: "Hilltop trek photo", left: 102, top: 67, width: 192 },
  { src: "/images/scram.png", alt: "SCRAM photo", left: 226, top: 89, width: 222 },
  { src: "/images/bbgame.png", alt: "Basketball game photo", left: 330, top: 14, width: 231 },
  { src: "/images/backpack.png", alt: "Backpack", left: 376, top: 162, width: 210 },
  { src: "/images/bass.png", alt: "Bass guitar photo", left: 719, top: 30, width: 204 },
  { src: "/images/thunderbird.png", alt: "Thunderbird motorcycle photo", left: 862, top: 0, width: 201 },
  { src: "/images/friends.png", alt: "Photo with friends", left: 980, top: 87, width: 236 },
  { src: "/images/himalayan.png", alt: "Himalayan motorcycle", left: 748, top: 133, width: 350 },
];
