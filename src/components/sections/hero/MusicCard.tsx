"use client";

import { useSound } from "@/components/providers/SoundProvider";
import { SITE } from "@/lib/content";
import type { DeskPlacement } from "@/lib/placements";
import { placementStyle } from "./DeskItem";

/**
 * The vinyl player. Hovering spins the record (CSS) and plays the track from
 * `public/music` — it deliberately has no `data-sfx`, unlike the desk objects.
 */
export function MusicCard({ placement }: { placement: DeskPlacement }) {
  const { playSong, pauseSong } = useSound();

  return (
    <div
      className="desk-item music-card"
      data-p={placement.id}
      style={placementStyle(placement)}
      onMouseEnter={playSong}
      onMouseLeave={pauseSong}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="vinyl" src="/images/vinyl.png" alt="Vinyl record" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="wave" src="/images/musicwave.png" alt="" draggable={false} />
      <p className="song">
        {SITE.songTitle} - <b>{SITE.songArtist}</b>
      </p>
    </div>
  );
}
