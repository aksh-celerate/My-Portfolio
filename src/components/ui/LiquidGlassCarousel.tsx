"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

export interface GlassSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

const SLIDES: GlassSlide[] = [
  {
    src: "/who/01-ford.jpg",
    alt: "Akshay P. Raj at Ford Motor Company beside painted EcoSport display vehicle",
    objectPosition: "50% 24%",
  },
  {
    src: "/who/02-kart.jpg",
    alt: "Akshay P. Raj driving Team Falcon Racing Formula Kart FR 2.0 #42",
    objectPosition: "50% 24%",
  },
  {
    src: "/who/03-present.jpg",
    alt: "Akshay P. Raj presenting engineering concepts during industry internship",
    objectPosition: "50% 24%",
  },
  {
    src: "/who/04-track.jpg",
    alt: "Akshay P. Raj riding a KTM Duke on circuit during track session",
    objectPosition: "50% 24%",
  },
  {
    src: "/who/05-portrait.jpg",
    alt: "Akshay P. Raj portrait at automotive engineering centre",
    objectPosition: "50% 24%",
  },
  {
    src: "/who/06-isro.jpg",
    alt: "Akshay P. Raj at ISRO Propulsion Complex (IPRC) Mahendragiri",
    objectPosition: "50% 50%",
  },
];

export function LiquidGlassCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const targetOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const dragRef = useRef<{ active: boolean; startX: number; startOffset: number }>({
    active: false,
    startX: 0,
    startOffset: 0,
  });

  const reducedMotion = useReducedMotionPreference();

  const stepTo = (delta: number) => {
    targetOffsetRef.current += delta;
  };

  const goToIndex = (targetIdx: number) => {
    const n = SLIDES.length;
    const currentIdx = ((Math.round(targetOffsetRef.current) % n) + n) % n;
    let diff = targetIdx - currentIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    targetOffsetRef.current += diff;
  };

  // Auto-advance every 3 seconds unless hovered, dragged, or reduced-motion
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!isPausedRef.current && !dragRef.current.active) {
        targetOffsetRef.current += 1;
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Smooth 60fps 3D cylindrical curved glass ribbon animation (works in every browser)
  useEffect(() => {
    let rafId = 0;
    const n = SLIDES.length;

    const tick = () => {
      const prev = currentOffsetRef.current;
      const ease = reducedMotion ? 1 : 0.12;
      currentOffsetRef.current += (targetOffsetRef.current - prev) * ease;
      const velocity = currentOffsetRef.current - prev;

      const stageW = stageRef.current?.clientWidth || 1000;
      const isNarrow = stageW < 640;
      const spacing = isNarrow ? 215 : 295;

      const activeNorm = ((Math.round(currentOffsetRef.current) % n) + n) % n;
      setActiveIndex((p) => (p !== activeNorm ? activeNorm : p));

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        let rel = idx - currentOffsetRef.current;
        rel = ((((rel + n / 2) % n) + n) % n) - n / 2;
        const abs = Math.abs(rel);

        // Concave panoramic curved cylinder arc matching the reference video
        const x = rel * spacing;
        const z = Math.pow(abs, 1.55) * (isNarrow ? -65 : -82) + 28;
        const rotY = -rel * (isNarrow ? 22 : 24) - velocity * 14;
        const scale = Math.max(0.76, 1 - abs * 0.065);

        el.style.transform = `translate3d(${x}px, 0px, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
        el.style.zIndex = String(Math.round(20 - abs * 4));
        el.style.opacity = abs > 2.35 ? "0" : String(Math.max(0.28, 1 - abs * 0.24));

        // Center photo stays 100% razor sharp; only outer curved periphery gets subtle optical glass softening
        const blurPx = abs < 0.35 ? 0 : Math.min(2.2, (abs - 0.35) * 1.15);
        el.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  return (
    <div
      className="relative my-10 overflow-hidden select-none"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
        dragRef.current.active = false;
      }}
    >
      {/* Hidden SVG water-refraction edge displacement filter for subtle peripheral glass edges */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="liquid-glass-edge">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.04"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Curved 3D Cylindrical Stage */}
      <div
        ref={stageRef}
        className="relative flex h-[380px] sm:h-[440px] lg:h-[480px] w-full items-center justify-center cursor-grab active:cursor-grabbing"
        style={{
          perspective: "1150px",
          perspectiveOrigin: "50% 50%",
        }}
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startOffset: targetOffsetRef.current,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.startX;
          targetOffsetRef.current = dragRef.current.startOffset - dx / 240;
        }}
        onPointerUp={() => {
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          targetOffsetRef.current = Math.round(targetOffsetRef.current);
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
            e.preventDefault();
            targetOffsetRef.current += e.deltaX / 260;
          }
        }}
      >
        {/* Subtle Peripheral Liquid-Glass Edge Vignette Masks (keeps center 100% crystal sharp) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-20 backdrop-blur-[2px] bg-gradient-to-r from-[var(--color-bg-primary)]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-20 backdrop-blur-[2px] bg-gradient-to-l from-[var(--color-bg-primary)]/75 to-transparent"
        />

        {/* 3D Curved Photo Cards */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!dragRef.current.active) goToIndex(idx);
              }}
              className="absolute h-[300px] w-[220px] sm:h-[360px] sm:w-[268px] lg:h-[395px] lg:w-[290px] overflow-hidden border border-white/18 shadow-[0_22px_48px_rgba(0,0,0,0.42)] will-change-transform cursor-pointer"
              style={{
                backfaceVisibility: "hidden",
              }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                className="block h-full w-full object-cover pointer-events-none"
                style={{ objectPosition: slide.objectPosition ?? "50% 24%" }}
              />
              {/* Delicate Glass Rim Reflection (zero fake light ray or heavy haze) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 border border-white/15 shadow-[inset_0_1px_10px_rgba(255,255,255,0.14)]"
              />
            </div>
          ))}
        </div>

        {/* Manual Prev / Next Controls */}
        <button
          type="button"
          onClick={() => stepTo(-1)}
          aria-label="Previous photo"
          className="chamfer-sm absolute left-3 sm:left-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-bg-solid)]/80 backdrop-blur-md text-[var(--color-text-primary)] hover:border-[var(--color-accent)] cursor-pointer transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => stepTo(1)}
          aria-label="Next photo"
          className="chamfer-sm absolute right-3 sm:right-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-bg-solid)]/80 backdrop-blur-md text-[var(--color-text-primary)] hover:border-[var(--color-accent)] cursor-pointer transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Minimal Slide Indicator Bars Only */}
      <div
        className="mt-2 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Select photo"
      >
        {SLIDES.map((s, idx) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`View photo ${idx + 1}`}
            onClick={() => goToIndex(idx)}
            className={`h-1.5 transition-all cursor-pointer border-0 ${
              idx === activeIndex
                ? "w-10 bg-[var(--color-accent)]"
                : "w-4 bg-[var(--color-border-strong)] hover:bg-[var(--color-text-muted)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
