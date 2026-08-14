"use client";

import { useSound } from "@/components/providers/SoundProvider";
import { useToast } from "@/hooks/useToast";

type WorkCardProps = {
  href: string;
  title: string;
  description: string;
  thumb: string;
};

/** Hovering plays `bgm/bestwork.mp3` and reveals the paired mockup (CSS). */
export function WorkCard({ href, title, description, thumb }: WorkCardProps) {
  const { showToast } = useToast();
  const { playHoverSfx, stopHoverSfx } = useSound();

  return (
    <a
      href={href}
      data-sfx="bestwork"
      className="work-card"
      onClick={(e) => {
        e.preventDefault();
        showToast("Coming soon!");
      }}
      onMouseEnter={() => playHoverSfx("bestwork")}
      onMouseLeave={() => stopHoverSfx("bestwork")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="thumb" src={thumb} alt={`${title} thumbnail`} />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </a>
  );
}
