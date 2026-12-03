"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

interface ProjectBannerVideoProps {
  src: string;
  canUnmute: boolean;
  label: string;
  objectPosition?: string;
}

export function ProjectBannerVideo({
  src,
  canUnmute,
  label,
  objectPosition = "50% 50%",
}: ProjectBannerVideoProps) {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const [muted, setMuted] = useState(true);
  const [stretching, setStretching] = useState(false);
  const stretchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = muted;
    if (reducedMotion) {
      vid.pause();
    } else {
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Ignore autoplay restriction until interaction
        });
      }
    }
  }, [muted, reducedMotion]);

  useEffect(() => {
    return () => {
      if (stretchTimerRef.current !== null) {
        window.clearTimeout(stretchTimerRef.current);
      }
    };
  }, []);

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    if (!nextMuted) {
      vid.volume = 0.85;
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Ignore playback policy failure
        });
      }
    }
    if (!reducedMotion) {
      setStretching(true);
      if (stretchTimerRef.current !== null) {
        window.clearTimeout(stretchTimerRef.current);
      }
      stretchTimerRef.current = window.setTimeout(() => {
        stretchTimerRef.current = null;
        setStretching(false);
      }, 240);
    }
    setMuted(nextMuted);
  };

  const knobGradient = !muted
    ? isLight
      ? "radial-gradient(circle at 32% 28%, #60a5fa 0%, #0073e6 46%, #004ea8 100%)"
      : "radial-gradient(circle at 32% 28%, #ff7a6b 0%, #e1251b 48%, #991b1b 100%)"
    : "radial-gradient(circle at 32% 28%, #9ca3af 0%, #4b5563 52%, #27272a 100%)";

  const knobShadow = !muted
    ? isLight
      ? "0 4px 14px rgba(0, 115, 230, 0.55), inset 0 1.5px 3px rgba(255, 255, 255, 0.72), inset 0 -2px 4px rgba(0, 0, 0, 0.25)"
      : "0 4px 14px rgba(225, 37, 27, 0.55), inset 0 1.5px 3px rgba(255, 255, 255, 0.65), inset 0 -2px 4px rgba(0, 0, 0, 0.35)"
    : "0 4px 10px rgba(0, 0, 0, 0.42), inset 0 1.5px 3px rgba(255, 255, 255, 0.45), inset 0 -2px 4px rgba(0, 0, 0, 0.35)";

  return (
    <div
      role="region"
      aria-label={`${label} motion banner`}
      className="relative w-full h-[220px] sm:h-[310px] md:h-[380px] lg:h-[430px] overflow-hidden border-b border-[var(--color-border)] bg-black select-none"
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay={!reducedMotion}
        loop
        muted={muted}
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        aria-hidden="true"
        className="pointer-events-none h-full w-full object-cover"
        style={{ objectPosition }}
      />

      {/* Premium Tactile Fluid Audio Switch (Speaker Strike <-> Speaker On) */}
      {canUnmute && (
        <button
          type="button"
          role="switch"
          aria-checked={!muted}
          aria-label={muted ? "Unmute project audio" : "Mute project audio"}
          onClick={toggleMute}
          className="group absolute bottom-4 right-4 sm:bottom-6 sm:right-8 z-10 h-[46px] w-[96px] rounded-full cursor-pointer border transition-colors duration-300"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(226, 232, 240, 0.92) 0%, rgba(248, 250, 252, 0.96) 100%)"
              : "linear-gradient(180deg, rgba(16, 19, 26, 0.9) 0%, rgba(28, 33, 44, 0.94) 100%)",
            borderColor: isLight
              ? "rgba(255, 255, 255, 0.9)"
              : "rgba(255, 255, 255, 0.2)",
            backdropFilter: "blur(16px)",
            boxShadow: isLight
              ? "inset 0 3px 7px rgba(15, 23, 42, 0.22), inset 0 -1px 2px rgba(255, 255, 255, 0.95), 0 10px 26px rgba(0, 0, 0, 0.28)"
              : "inset 0 3px 8px rgba(0, 0, 0, 0.65), inset 0 -1px 2px rgba(255, 255, 255, 0.14), 0 12px 28px rgba(0, 0, 0, 0.55)",
          }}
        >
          {/* Fluid Sliding Glossy Sphere Knob */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1 top-1 h-[36px] w-[36px] rounded-full"
            style={{
              background: knobGradient,
              boxShadow: knobShadow,
              transform: `translate3d(${muted ? 0 : 50}px, 0, 0) scaleX(${
                stretching ? 1.24 : 1
              }) scaleY(${stretching ? 0.88 : 1})`,
              transition: reducedMotion
                ? "none"
                : "transform 460ms cubic-bezier(0.22, 1.32, 0.36, 1), background 320ms ease, box-shadow 320ms ease",
              transformOrigin: "center center",
            }}
          />

          {/* Muted Slot (Speaker Strike-Through — concentric with left dome position) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1 top-1 z-10 flex h-[36px] w-[36px] items-center justify-center transition-all duration-300"
            style={{
              color: muted
                ? "#ffffff"
                : isLight
                  ? "rgba(71, 85, 105, 0.72)"
                  : "rgba(203, 213, 225, 0.52)",
              transform: muted ? "scale(1.06)" : "scale(0.92)",
            }}
          >
            <VolumeX size={18} strokeWidth={2.3} />
          </span>

          {/* Unmuted Slot (Speaker Active — concentric with right dome position) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1 z-10 flex h-[36px] w-[36px] items-center justify-center transition-all duration-300"
            style={{
              color: !muted
                ? "#ffffff"
                : isLight
                  ? "rgba(71, 85, 105, 0.72)"
                  : "rgba(203, 213, 225, 0.52)",
              transform: !muted ? "scale(1.06)" : "scale(0.92)",
            }}
          >
            <Volume2 size={18} strokeWidth={2.3} className="translate-x-[0.5px]" />
          </span>
        </button>
      )}
    </div>
  );
}
