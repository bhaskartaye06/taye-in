# Taye Bhaskar — Portfolio

Next.js conversion of the original `TAYE.IN_MAIN` static portfolio.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 for layout and typography
- A small `globals.css` layer for what Tailwind can't express: `:has()` hover
  choreography, keyframes, and the container-query font on the music card
- Motion (`motion/react`) for the toast and the sound pill only — every desk
  and card interaction stays pure CSS so it never drops frames

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Sections

Each section is its own folder under `src/components/sections` and is composed
in `src/app/page.tsx`.

| # | Section | Folder |
|---|---------|--------|
| 1 | Hero (desk collage) | `hero/` |
| 2 | Currently Cooking | `cooking/` |
| 3 | My Best Work | `best-work/` |
| 4 | My Other Work | `other-work/` |
| 5 | About Me | `about/` |
| 6 | Life while OOO | `life-ooo/` |
| 7 | Lets have a chat | `chat/` |

## Hover effects

| Where | Effect |
|-------|--------|
| Desk object | Lifts 8px, keeps its authored rotation |
| Lamp | Glow on the lamp + the light ray fades in |
| Folder | Figma / Claude / Jitter pop out from behind it |
| Music player | Vinyl spins and the track plays |
| Best Work card | Card lifts, its paired mockup slides in |
| Other Work card | Card lifts with a drop shadow |
| Play button | Scales to 1.08 |
| OOO photo | Scales to 1.05, lifts 6px, raises above siblings |
| Social / copy icons | Small lift or scale |

## Sound

Audio starts muted — browsers require one real gesture first. Click
**turn sound on** (bottom left), or use the mute chip above the music player.

| Trigger | File |
|---------|------|
| lamp, notepad, hotwheels, basketball, pen, camera, graffiti, folder, earphones, toolbar | `public/bgm/<name>.mp3` |
| Best Work cards | `public/bgm/bestwork.mp3` |
| All eight OOO photos | `public/bgm/ooo.mp3` |
| Music player | `public/music/imagine.mp3` (loops while hovered) |

`figma`, `claude` and `jitter` are wired up but have no audio file yet, so they
stay silent — same as the original page.

## Assets

| Path | Contents |
|------|----------|
| `public/images/` | Desk, collage and mockup PNGs |
| `public/music/` | Vinyl track |
| `public/bgm/` | Hover sound effects |
| `public/fonts/` | IBM Plex Mono + Historia Sky |

## Responsiveness

The hero (1440×832) and the OOO collage (1280×470) are authored artboards with
absolutely placed items. `useStageScale` measures the available width and
applies a single `transform: scale()`, so the composition and every hover
hit-area stay exactly as designed at any width. Below `md` the hero copy moves
out of the artboard into normal flow so the type stays full size.
