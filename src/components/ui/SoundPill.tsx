"use client";

import { AnimatePresence, motion } from "motion/react";
import { VolumeOnIcon } from "@/components/icons/SocialIcons";
import { useSound } from "@/components/providers/SoundProvider";

/**
 * Unlock + unmute affordance. Padding is exactly 9px 16px (original `#sound-pill`).
 */
export function SoundPill() {
  const { soundArmed, enableSoundFromPill } = useSound();

  return (
    <AnimatePresence>
      {!soundArmed && (
        <motion.button
          type="button"
          id="sound-pill"
          aria-label="Enable hover sounds"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onPointerDown={(e) => {
            e.stopPropagation();
            enableSoundFromPill();
          }}
        >
          <VolumeOnIcon />
          turn sound on
        </motion.button>
      )}
    </AnimatePresence>
  );
}
