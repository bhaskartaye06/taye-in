"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SITE } from "@/lib/content";

type SoundContextValue = {
  soundArmed: boolean;
  sfxMuted: boolean;
  armSound: () => void;
  toggleSfxMute: () => void;
  enableSoundFromPill: () => void;
  playHoverSfx: (name: string) => void;
  stopHoverSfx: (name: string) => void;
  playSong: () => void;
  pauseSong: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

/** Module-level cache — mirrors original `sfxCache` object. */
const sfxCache = new Map<string, HTMLAudioElement>();

function getSfx(name: string): HTMLAudioElement {
  const existing = sfxCache.get(name);
  if (existing) return existing;
  const audio = new Audio(`/bgm/${name}.mp3`);
  audio.volume = 0.35;
  sfxCache.set(name, audio);
  return audio;
}

function stopAllSfx(): void {
  sfxCache.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
}

/** Replay audio for whatever is currently hovered (original index.html behavior). */
function retriggerHoveredAudio(
  playHoverSfx: (name: string) => void,
  playSong: () => void,
): void {
  const hovered = document.querySelector<HTMLElement>("[data-sfx]:hover");
  const name = hovered?.dataset.sfx;
  if (name) playHoverSfx(name);
  if (document.querySelector(".music-card:hover")) playSong();
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundArmed, setSoundArmed] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(true);
  const songRef = useRef<HTMLAudioElement | null>(null);
  const mutedRef = useRef(true);

  useEffect(() => {
    const song = new Audio(SITE.songSrc);
    song.loop = true;
    song.volume = 0.45;
    song.muted = true;
    songRef.current = song;

    return () => {
      song.pause();
      songRef.current = null;
      stopAllSfx();
    };
  }, []);

  const armSound = useCallback(() => {
    setSoundArmed((prev) => {
      if (prev) return prev;
      return true;
    });
  }, []);

  useEffect(() => {
    if (soundArmed) return;

    const onPointer = () => armSound();
    const onKey = () => armSound();
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [soundArmed, armSound]);

  const setMuted = useCallback((next: boolean) => {
    mutedRef.current = next;
    setSfxMuted(next);
    if (songRef.current) songRef.current.muted = next;
    if (next) stopAllSfx();
  }, []);

  const toggleSfxMute = useCallback(() => {
    setMuted(!mutedRef.current);
  }, [setMuted]);

  const playHoverSfx = useCallback((name: string) => {
    if (mutedRef.current) return;
    const audio = getSfx(name);
    audio.currentTime = 0;
    void audio.play().catch(() => {});
  }, []);

  const stopHoverSfx = useCallback((name: string) => {
    const audio = sfxCache.get(name);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  const playSong = useCallback(() => {
    void songRef.current?.play().catch(() => {});
  }, []);

  const pauseSong = useCallback(() => {
    songRef.current?.pause();
  }, []);

  /** Sound pill = arm + unmute (exact original behavior). */
  const enableSoundFromPill = useCallback(() => {
    armSound();
    if (mutedRef.current) setMuted(false);
    requestAnimationFrame(() => retriggerHoveredAudio(playHoverSfx, playSong));
  }, [armSound, setMuted, playHoverSfx, playSong]);

  const value = useMemo(
    () => ({
      soundArmed,
      sfxMuted,
      armSound,
      toggleSfxMute,
      enableSoundFromPill,
      playHoverSfx,
      stopHoverSfx,
      playSong,
      pauseSong,
    }),
    [
      soundArmed,
      sfxMuted,
      armSound,
      toggleSfxMute,
      enableSoundFromPill,
      playHoverSfx,
      stopHoverSfx,
      playSong,
      pauseSong,
    ],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within SoundProvider");
  return ctx;
}
