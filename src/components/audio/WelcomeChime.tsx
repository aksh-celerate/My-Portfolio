"use client";

import { useEffect, useRef } from "react";

const CHIME_SRC = "/bmw-welcome-chime.mp3";

let chimeBootedInRuntime = false;

/**
 * Plays the BMW startup chime strictly on initial website open only (no UI controls).
 * If the browser blocks unmuted autoplay on open, leaves it muted cleanly — never plays on a later click.
 */
export function WelcomeChime() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || chimeBootedInRuntime) return;
    chimeBootedInRuntime = true;

    const navEntry = performance.getEntriesByType?.("navigation")?.[0] as
      | PerformanceNavigationTiming
      | undefined;
    const navType = navEntry?.type ?? "navigate";

    if (navType === "back_forward") return;
    if (
      navType === "navigate" &&
      document.referrer &&
      document.referrer.startsWith(window.location.origin)
    ) {
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = false;
    audio.volume = 0.9;
    audio.muted = false;

    const attempt = audio.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        // Autoplay blocked by browser policy on open: stay silently muted, do not trigger on clicks
        audio.muted = true;
        audio.pause();
      });
    }
  }, []);

  return (
    <audio
      ref={audioRef}
      src={CHIME_SRC}
      preload="auto"
      hidden
      aria-hidden="true"
    />
  );
}
