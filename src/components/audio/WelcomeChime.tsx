"use client";

import { useEffect, useRef } from "react";

const CHIME_SRC = "/bmw-welcome-chime.mp3";

let chimeBootedInRuntime = false;

/**
 * Plays the BMW startup chime silently (no UI controls) once when opening the site.
 * Tries immediate playback on open; if blocked by browser autoplay policy, listens
 * briefly while in Hero and permanently disarms once scrolled past Hero (scrollY >= 320).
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

    let done = false;
    let trying = false;

    const gestures: Array<keyof WindowEventMap> = [
      "wheel",
      "scroll",
      "touchstart",
      "touchend",
      "pointerdown",
      "mousedown",
      "click",
      "keydown",
    ];

    const cleanup = () => {
      gestures.forEach((evt) => {
        window.removeEventListener(evt, tryPlayOnInteraction, true);
      });
      window.removeEventListener("scroll", disarmPastHero);
    };

    const disarm = () => {
      if (done) return;
      done = true;
      cleanup();
    };

    function disarmPastHero() {
      if (window.scrollY >= 320) {
        disarm();
      }
    }

    function tryPlayOnInteraction(ev: Event) {
      if (done || trying) return;
      if (window.scrollY >= 320) {
        disarm();
        return;
      }

      const target = ev.target as HTMLElement | null;
      if (target?.closest?.('[role="switch"][aria-label*="video audio" i]')) {
        disarm();
        return;
      }

      trying = true;
      audio!.muted = false;
      audio!.volume = 0.9;
      audio!.currentTime = 0;

      const p = audio!.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          trying = false;
          disarm();
        }).catch(() => {
          trying = false;
          if (ev.type === "wheel" || ev.type === "scroll") {
            window.removeEventListener(ev.type, tryPlayOnInteraction, true);
          }
        });
      } else {
        trying = false;
        disarm();
      }
    }

    const initial = audio.play();
    if (initial && typeof initial.then === "function") {
      initial
        .then(() => {
          disarm();
        })
        .catch(() => {
          if (window.scrollY >= 320) {
            disarm();
            return;
          }
          gestures.forEach((evt) => {
            window.addEventListener(evt, tryPlayOnInteraction, {
              capture: true,
              passive: true,
            });
          });
          window.addEventListener("scroll", disarmPastHero, { passive: true });
        });
    } else {
      disarm();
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
