"use client";

export function ScrollCue() {
  return (
    <button
      type="button"
      className="scroll-cue"
      aria-label="Scroll down"
      onClick={() =>
        document.getElementById("cooking")?.scrollIntoView({ behavior: "smooth" })
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/scroll-arrow.png" alt="" />
    </button>
  );
}
