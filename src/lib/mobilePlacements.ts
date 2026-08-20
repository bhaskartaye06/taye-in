import type { DeskPlacement } from "./placements";

/**
 * Mobile hero — 393×852 artboard matched to Figma "HomePage Mobile 4".
 *
 * TWO THINGS TO KNOW ABOUT FIGMA'S "COPY AS CSS":
 *
 * 1) For a ROTATED layer, Figma reports `left`/`top` of the *bounding box*
 *    of the already-rotated node, but `width`/`height` of the *unrotated*
 *    box. `.desk-item` rotates about its centre, so those numbers have to be
 *    converted — that is what `fromFigma()` does.
 *
 *    Proof from the export itself: "Folder" is 96.57×78.34 at rot -15, and
 *    its parent "Folder group" — same left/top — is 113.55×100.67, exactly
 *    the rotated bounding box.
 *
 * 2) The export lists layers BOTTOM-FIRST (last item = topmost), so the array
 *    below is in Figma paint order and z = index + 1.
 *
 * AND ONE THING FIGMA DOESN'T TELL YOU:
 *
 * 3) The exported width/height belong to the FRAME, not to the artwork inside
 *    it. Each PNG has its own crop and transparent padding, so the
 *    artwork-to-frame ratio differs per asset: at the Figma frame size the
 *    lamp and notepad render small, the toolbar and basketball render large.
 *    The four entries marked TUNED carry measured overrides instead of raw
 *    Figma numbers. Their x/y are already CSS centre-origin values — they are
 *    NOT passed through fromFigma(). Original Figma values are kept in the
 *    comments so nothing is lost.
 *
 *    To nudge one: `w`/`h` scale the artwork about the item's own centre
 *    (always change both, they're kept proportional), `x`/`y` move it.
 */

export const MOBILE_HERO_WIDTH = 393;
export const MOBILE_HERO_HEIGHT = 852;

/**
 * Mobile text frame (Figma "Frame 2217").
 * left: calc(50% - 346px/2 + 0.5px) → (393 - 346) / 2 + 0.5 = 24
 * Last layer in the export, i.e. above every desk item.
 */
export const MOBILE_TEXT_FRAME = {
  width: 346,
  left: 24,
  top: 252,
  z: 60,
} as const;

/**
 * Scroll cue (Figma "Scroll below").
 * left: calc(50% - 33.54px/2 + 0.27px) → 179.73 + 0.27 = 180
 */
export const MOBILE_SCROLL_CUE = {
  left: 180,
  top: 761,
  z: 55,
} as const;

/**
 * Figma bounding-box origin → CSS top/left for an element rotated about its
 * own centre.
 */
function fromFigma(
  figmaLeft: number,
  figmaTop: number,
  w: number,
  h: number,
  rot: number,
): { x: number; y: number } {
  if (!rot) return { x: figmaLeft, y: figmaTop };

  const rad = (Math.abs(rot) * Math.PI) / 180;
  const c = Math.abs(Math.cos(rad));
  const s = Math.abs(Math.sin(rad));

  const bboxW = w * c + h * s;
  const bboxH = w * s + h * c;

  return {
    x: figmaLeft + (bboxW - w) / 2,
    y: figmaTop + (bboxH - h) / 2,
  };
}

/** Bottom-most first. z === array index + 1. */
export const MOBILE_DESK_PLACEMENTS: DeskPlacement[] = [
  {
    id: "toolbar",
    anchor: "l",
    // TUNED — artwork was rendering ~1.7× the Figma size, so only the cursor
    // and half the grid icon fit on screen. Scaled to 0.58 about the visible
    // toolbar, which brings the same run of tools into the 393px artboard.
    // Figma frame: 622 × 69.96 @ (161, 650) rot 9.62
    x: 161.6,
    y: 685.2,
    w: 360.8,
    h: 40.6,
    rot: 9.62,
    z: 1,
    src: "/images/toolbar.png",
    sfx: "toolbar",
  },
  {
    id: "earphones",
    anchor: "l",
    ...fromFigma(248, 412, 261, 261, 0),
    w: 261,
    h: 261,
    rot: 0,
    z: 2,
    src: "/images/earphones.png",
    sfx: "earphones",
  },
  {
    id: "lamp",
    anchor: "l",
    // TUNED — 0.82× the previous 664 (1.36 overshot). x/y compensate so the
    // shade rim stays anchored at (155, 137); only the artwork shrinks, and
    // the top of the shade comes back inside the artboard.
    // Figma frame: 488 × 488 @ (-220, -9), matrix(-1,0,0,1,0,0) === scaleX(-1)
    x: -70,
    y: -30,
    w: 350,
    h: 350,
    rot: 0,
    z: 3,
    src: "/images/lamp.png",
    sfx: "lamp",
    flipX: true,
  },
  {
    id: "music",
    anchor: "l",
    ...fromFigma(233, 18, 221.41, 280, 0),
    w: 215,
    h: 250,
    rot: 0,
    z: 4,
  },
  {
    id: "notepad",
    anchor: "l",
    // TUNED — paper was rendering ~0.91× the Figma size, so the copy ran to
    // the edges instead of sitting inside it. Scaled 1.10 about the frame
    // centre (174.34, 380.72), which is unchanged — the text frame is
    // untouched, the paper just grows around it.
    // Figma frame: 280.96 × 374.61 @ (-36, 150) rot 27.07
    x: 19.84,
    y: 174.72,
    w: 309,
    h: 412,
    rot: 27.07,
    z: 5,
    src: "/images/notepad.png",
    sfx: "notepad",
  },
  {
    id: "hotwheels",
    anchor: "l",
    ...fromFigma(20, 492, 205.52, 216.13, 0),
    w: 205.52,
    h: 216.13,
    rot: 0,
    z: 6,
    src: "/images/hotwheels.png",
    sfx: "hotwheels",
  },
  {
    id: "basketball",
    anchor: "l",
    // TUNED — ball was rendering ~1.28× the Figma size and mostly off-canvas.
    // Scaled 0.80 and pushed right/up so roughly a quarter of the ball reads
    // inside the artboard, as in Figma.
    // Figma frame: 172.32 × 167.34 @ (-86, 466)
    x: -20,
    y: 442,
    w: 120,
    h: 120,
    rot: 0,
    z: 7,
    src: "/images/basketball.png",
    sfx: "basketball",
  },
  {
    id: "camera",
    anchor: "l",
    // Figma: 137.3 × 80.31 @ (218, 550) rot -11.24 → CSS (224.52, 562.62)
    ...fromFigma(218, 550, 137.3, 80.31, -11.24),
    w: 137.3,
    h: 80.31,
    rot: -11.24,
    z: 8,
    src: "/images/camera.png",
    sfx: "camera",
  },
  {
    id: "pen",
    anchor: "l",
    // Figma: 133.91 × 133.91 @ (-51, 318) rot -165 → CSS (-35.95, 333.05)
    ...fromFigma(-51, 318, 133.91, 133.91, -165),
    w: 133.91,
    h: 133.91,
    rot: -165,
    z: 9,
    src: "/images/pen.png",
    sfx: "pen",
  },
  {
    id: "graffiti",
    anchor: "l",
    // Unchanged — measures 1:1 against Figma already. It only *looked* wrong
    // because the undersized lamp was sitting on top of its position.
    ...fromFigma(16, 160, 58.57, 145, 0),
    w: 58.57,
    h: 145,
    rot: 0,
    z: 10,
    src: "/images/graffiti.png",
    sfx: "graffiti",
  },
  {
    id: "folder",
    anchor: "l",
    // Figma: 96.57 × 78.34 @ (300.45, 325.4) rot -15 → CSS (308.94, 336.57)
    ...fromFigma(300.45, 325.4, 96.57, 78.34, -15),
    w: 96.57,
    h: 78.34,
    rot: -15,
    z: 11,
    src: "/images/folder-base.png",
    sfx: "folder",
  },
];