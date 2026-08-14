"use client";

import { VolumeOffIcon, VolumeOnIcon } from "@/components/icons/SocialIcons";
import { useSound } from "@/components/providers/SoundProvider";
import { MUSIC_PLACEMENT } from "@/lib/placements";

/**
 * Mute chip above the music player.
 * Tip padding is exactly 6px 12px (original `.chip-tip`).
 */
export function SfxMuteToggle() {
  const { sfxMuted, toggleSfxMute } = useSound();
  const label = sfxMuted ? "Unmute sound effects" : "Mute sound effects";

  return (
    <button
      type="button"
      id="sfx-mute"
      aria-label={label}
      aria-pressed={sfxMuted}
      onClick={(e) => {
        e.stopPropagation();
        toggleSfxMute();
      }}
      style={{
        right: MUSIC_PLACEMENT.x,
        top: MUSIC_PLACEMENT.y - 20 - 36,
      }}
    >
      <span className="chip-tip">{sfxMuted ? "unmute sfx" : "mute sfx"}</span>
      {sfxMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
    </button>
  );
}
