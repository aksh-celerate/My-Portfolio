"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

const disciplines = [
  "Mechanical Engineer",
  "Automotive Enthusiast",
  "Research & Development",
  "Automotive Journalist",
  "Inventor",
];

export function HeroSection() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotionPreference();
  const isLight = resolvedTheme === "light";

  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolledPastHero(window.scrollY > 90);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const h1 = wordmarkRef.current;
    if (!section || !h1) return;

    const target = { x: 50, y: 50, active: false };
    const smooth = { x: 50, y: 50 };
    let rafId: number | null = null;
    const startTime = performance.now();

    const paintWordmarkGradient = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      if (!target.active && !reducedMotion) {
        target.x = 50 + Math.sin(t * 0.65) * 24;
        target.y = 48 + Math.cos(t * 0.5) * 20;
      }
      smooth.x += (target.x - smooth.x) * (reducedMotion ? 1 : 0.12);
      smooth.y += (target.y - smooth.y) * (reducedMotion ? 1 : 0.12);

      const hx = smooth.x.toFixed(1);
      const hy = smooth.y.toFixed(1);
      const oppX = (100 - smooth.x).toFixed(1);
      const oppY = (100 - smooth.y).toFixed(1);
      const angle = (118 + (smooth.x - 50) * 0.9).toFixed(1);

      if (isLight) {
        // Cobalt, sky-cyan & deep ultramarine watercolor prism (Light Mode)
        h1.style.backgroundImage = `
          radial-gradient(ellipse 68% 95% at ${hx}% ${hy}%, #38bdf8 0%, rgba(56, 189, 248, 0.35) 36%, transparent 72%),
          radial-gradient(ellipse 62% 90% at ${oppX}% ${oppY}%, #1e1b8b 0%, rgba(30, 27, 139, 0.4) 40%, transparent 76%),
          linear-gradient(${angle}deg, #003b99 0%, #0073e6 34%, #0ea5e9 56%, #1d4ed8 78%, #071952 100%)
        `;
      } else {
        // Racing crimson, ember coral & deep ruby gradient (Dark Mode)
        h1.style.backgroundImage = `
          radial-gradient(ellipse 68% 95% at ${hx}% ${hy}%, #ff856d 0%, rgba(255, 110, 86, 0.45) 36%, transparent 72%),
          radial-gradient(ellipse 62% 90% at ${oppX}% ${oppY}%, #7f1019 0%, rgba(127, 16, 25, 0.48) 40%, transparent 76%),
          linear-gradient(${angle}deg, #991b1b 0%, #e1251b 32%, #ff5a47 54%, #dc2626 76%, #6b0f1a 100%)
        `;
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(paintWordmarkGradient);
      }
    };

    if (reducedMotion) {
      paintWordmarkGradient(startTime);
    } else {
      rafId = window.requestAnimationFrame(paintWordmarkGradient);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const h1Rect = h1.getBoundingClientRect();
      const secRect = section.getBoundingClientRect();
      // Respond intensely when hovering inside or near the wordmark, smoothly across the hero canvas
      const nearH1 =
        e.clientX >= h1Rect.left - 80 &&
        e.clientX <= h1Rect.right + 80 &&
        e.clientY >= h1Rect.top - 80 &&
        e.clientY <= h1Rect.bottom + 80;
      const box = nearH1 ? h1Rect : secRect;
      if (box.width <= 0 || box.height <= 0) return;

      target.x = Math.max(0, Math.min(100, ((e.clientX - box.left) / box.width) * 100));
      target.y = Math.max(0, Math.min(100, ((e.clientY - box.top) / box.height) * 100));
      target.active = true;
    };

    const handlePointerLeave = () => {
      target.active = false;
    };

    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isLight, reducedMotion]);

  const jumpToStageOne = () => {
    const target = document.getElementById("who-am-i");
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Opening Screen"
      className="relative flex min-h-[100svh] items-center justify-center px-4 sm:px-8 pb-20 sm:pb-14"
    >
      {/* Immersive Contrast Vignette Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-vignette"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] text-center">
        <h1
          ref={wordmarkRef}
          className="font-display hero-wordmark inline-block text-[clamp(2.5rem,14.5vw,8.25rem)] font-extrabold lowercase tracking-[-0.04em] m-0 leading-[0.94] select-none bg-clip-text text-transparent px-1"
          style={{
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundColor: isLight ? "#0073e6" : "#e1251b",
          }}
        >
          akshay
        </h1>
        <p className="mt-5 sm:mt-7 mx-auto max-w-6xl font-body text-[14.5px] sm:text-[16px] lg:text-[16.5px] xl:text-[20px] font-medium sm:font-semibold tracking-[0.03em] text-[var(--color-text-secondary)] m-0 leading-[1.6] flex flex-col items-center gap-y-2 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-2.5 lg:gap-y-2">
          {disciplines.map((item, idx) => (
            <span
              key={item}
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:inline text-[var(--color-accent)] font-bold"
                >
                  /
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </p>
      </div>

      {/* Minimal Centered Cascading Scroll Arrows */}
      <div
        className={`absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 transition-all duration-500 ${
          hasScrolledPastHero
            ? "opacity-0 translate-y-3 pointer-events-none"
            : "opacity-100 translate-y-0"
        }`}
      >
        <button
          type="button"
          onClick={jumpToStageOne}
          aria-label="Scroll to next section"
          className="flex flex-col items-center justify-center p-2 cursor-pointer bg-transparent border-0 text-[var(--color-accent)] transition-transform duration-300 hover:translate-y-1"
        >
          <svg
            viewBox="0 0 18 10"
            className="hero-chevron-1 h-3 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 2L9 8L16 2" />
          </svg>
          <svg
            viewBox="0 0 18 10"
            className="hero-chevron-2 -mt-1 h-3 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 2L9 8L16 2" />
          </svg>
        </button>
      </div>
    </section>
  );
}
