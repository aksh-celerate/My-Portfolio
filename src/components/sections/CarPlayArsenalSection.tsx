"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BatteryCharging, Power, Wifi } from "lucide-react";
import {
  carPlayCategories,
  type CarPlayToolId,
} from "@/data/skills";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

const UPLOADED_LOGO_MAP: Record<
  Exclude<CarPlayToolId, "java" | "python">,
  { src: string; bg: string; padClass: string }
> = {
  solidworks: {
    src: "/tools/solidworks.jpg",
    bg: "#ffffff",
    padClass: "p-1.5",
  },
  catia: {
    src: "/tools/catia.png",
    bg: "#ffffff",
    padClass: "p-1.5",
  },
  fusion360: {
    src: "/tools/fusion360.png",
    bg: "#ffffff",
    padClass: "p-1.5",
  },
  autocad: {
    src: "/tools/autocad.png",
    bg: "#ffffff",
    padClass: "p-1.5",
  },
  ansys: {
    src: "/tools/ansys.png",
    bg: "#ffffff",
    padClass: "p-2",
  },
  cnctrain: {
    src: "/tools/cnctrain.png",
    bg: "#ffffff",
    padClass: "p-1.5",
  },
  cura: {
    src: "/tools/cura.png",
    bg: "#009ce2",
    padClass: "p-0.5",
  },
  artcam: {
    src: "/tools/artcam.png",
    bg: "#ffffff",
    padClass: "p-1",
  },
  plotbot: {
    src: "/tools/plotbot.png",
    bg: "#070707",
    padClass: "p-1.5",
  },
};

function ToolSquircleLogo({ id, name }: { id: CarPlayToolId; name: string }) {
  if (id === "java") {
    return (
      <div
        className="flex h-full w-full items-center justify-center relative overflow-hidden"
        style={{
          background: "linear-gradient(155deg, #ffffff 0%, #e8eef6 100%)",
        }}
      >
        <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
          <path
            d="M30 12 C34 16, 26 20, 32 25 M37 10 C41 15, 34 19, 39 24"
            fill="none"
            stroke="#ea580c"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M19 30 H42 V39 C42 45, 36 48, 30.5 48 C25 48, 19 45, 19 39 Z"
            fill="#2563eb"
          />
          <path
            d="M42 32 H46.5 C48.5 32, 49.5 34, 49.5 36 C49.5 38, 48.5 40, 46.5 40 H42"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          <path
            d="M15 52 Q31 56 47 52"
            fill="none"
            stroke="#ea580c"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (id === "python") {
    return (
      <div
        className="flex h-full w-full items-center justify-center relative overflow-hidden"
        style={{
          background: "linear-gradient(155deg, #f8fafc 0%, #dce6f2 100%)",
        }}
      >
        <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
          <path
            d="M31.5 11 C22 11, 22.5 15, 22.5 19.5 V24 H32 V26 H18.5 C13.5 26, 12 30, 12 34.5 C12 39, 13.5 42.5, 18.5 42.5 H22 V36.5 C22 32.5, 25 30, 29.5 30 H40 C42.5 30, 44.5 28, 44.5 25 V16 C44.5 12.5, 39 11, 31.5 11 Z"
            fill="#306998"
          />
          <path
            d="M32.5 53 C42 53, 41.5 49, 41.5 44.5 V40 H32 V38 H45.5 C50.5 38, 52 34, 52 29.5 C52 25, 50.5 21.5, 45.5 21.5 H42 V27.5 C42 31.5, 39 34, 34.5 34 H24 C21.5 34, 19.5 36, 19.5 39 V48 C19.5 51.5, 25 53, 32.5 53 Z"
            fill="#ffd43b"
          />
          <circle cx="27" cy="16.5" r="2" fill="#ffffff" />
          <circle cx="37" cy="47.5" r="2" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  const asset = UPLOADED_LOGO_MAP[id];
  return (
    <div
      className={`flex h-full w-full items-center justify-center relative overflow-hidden ${asset.padClass}`}
      style={{ backgroundColor: asset.bg }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.src}
        alt={`${name} logo`}
        className="h-full w-full object-contain select-none"
        draggable={false}
      />
    </div>
  );
}

const SIDEBAR_LABELS: Record<string, string> = {
  cad: "CAD & 3D Modelling",
  simulation: "Simulation & Analysis",
  programming: "Programming",
  manufacturing: "Manufacturing & Prototyping",
};

export function CarPlayArsenalSection() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotionPreference();
  const isLight = resolvedTheme === "light";

  const unitRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [wallpaperIdx, setWallpaperIdx] = useState<number>(0);
  const [clockLabel, setClockLabel] = useState<string>("09:41");
  const [glassGlowVisible, setGlassGlowVisible] = useState(false);

  useEffect(() => {
    const syncClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClockLabel(`${hh}:${mm}`);
    };
    syncClock();
    const timer = window.setInterval(syncClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven Apple frosted-glass shimmer & luminance glow
  useEffect(() => {
    const el = unitRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setGlassGlowVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);

    let rafId: number | null = null;
    const updateScrollGlow = () => {
      rafId = null;
      if (!unitRef.current) return;
      const rect = unitRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height))
      );
      const glowStrength = Math.sin(progress * Math.PI);
      unitRef.current.style.setProperty(
        "--cp-scroll-glow",
        glowStrength.toFixed(3)
      );
      if (sweepRef.current && !reducedMotion) {
        const shiftX = -35 + progress * 170;
        sweepRef.current.style.transform = `translate3d(${shiftX}%, 0, 0) skewX(-18deg)`;
        sweepRef.current.style.opacity = String(0.16 + glowStrength * 0.34);
      }
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollGlow);
    };

    updateScrollGlow();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const visibleCategories = useMemo(
    () =>
      activeCategory === "all"
        ? carPlayCategories
        : carPlayCategories.filter((c) => c.id === activeCategory),
    [activeCategory]
  );

  const wallpaperGradient =
    wallpaperIdx === 0
      ? "radial-gradient(ellipse 75% 85% at 14% 22%, rgba(59, 130, 246, 0.85), transparent 58%), radial-gradient(ellipse 70% 80% at 52% 48%, rgba(20, 184, 166, 0.78), transparent 60%), radial-gradient(ellipse 70% 75% at 88% 28%, rgba(217, 119, 6, 0.82), transparent 62%), radial-gradient(ellipse 90% 65% at 45% 95%, rgba(15, 23, 42, 0.92), transparent 72%), linear-gradient(135deg, #172554 0%, #0f172a 100%)"
      : wallpaperIdx === 1
        ? "radial-gradient(ellipse 72% 72% at 22% 28%, rgba(225, 37, 27, 0.42), transparent 60%), radial-gradient(ellipse 68% 72% at 82% 75%, rgba(56, 189, 248, 0.34), transparent 60%), linear-gradient(135deg, #0b0e14 0%, #151b26 100%)"
        : "radial-gradient(ellipse 75% 75% at 18% 24%, rgba(0, 115, 230, 0.45), transparent 60%), radial-gradient(ellipse 70% 70% at 80% 72%, rgba(56, 189, 248, 0.42), transparent 60%), linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)";

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--color-border)] pb-6">
          <div>
            <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
              04 / WHAT TOOLS DO I WORK WITH
            </span>
            <h2
              id="tools-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
            >
              Technical Arsenal.
            </h2>
          </div>
          <p className="font-body text-base sm:text-lg lg:text-[19px] text-[var(--color-text-secondary)] max-w-md m-0">
            Automotive infotainment cockpit organizing CAD, simulation, code,
            and shop-floor manufacturing systems.
          </p>
        </div>

        {/* Physical Automotive Head-Unit Chassis & Bezel */}
        <div
          ref={unitRef}
          className={`relative mx-auto rounded-[28px] sm:rounded-[36px] p-3 sm:p-5 border transition-shadow duration-700 ${
            glassGlowVisible ? "cp-unit-lit" : ""
          }`}
          style={
            {
              "--cp-scroll-glow": "0.5",
              background: isLight
                ? "linear-gradient(155deg, #2d333d 0%, #1c2028 45%, #12151b 100%)"
                : "linear-gradient(155deg, #262a33 0%, #14171d 52%, #0c0e13 100%)",
              borderColor: isLight
                ? "rgba(255, 255, 255, 0.35)"
                : "rgba(255, 255, 255, 0.16)",
              boxShadow:
                "0 34px 72px rgba(0, 0, 0, 0.55), 0 0 calc(44px * var(--cp-scroll-glow)) rgba(56, 189, 248, 0.22), inset 0 2px 3px rgba(255, 255, 255, 0.18), inset 0 -4px 10px rgba(0, 0, 0, 0.75)",
            } as React.CSSProperties
          }
        >
          {/* Minimal Bezel Sensor Rim (Clean hardware bezel with zero extra text) */}
          <div className="flex items-center justify-center pb-2.5" aria-hidden="true">
            <span className="h-1.5 w-12 rounded-full bg-black/70 border border-white/10" />
          </div>

          {/* Inner Recessed Glass Screen Lip (Apple CarPlay SF Pro Typography) */}
          <div
            className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] border border-black/80 shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]"
            style={{
              background: wallpaperGradient,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
            }}
          >
            {/* Scroll-Linked Frosted Glass Refraction Light Sweep */}
            <div
              ref={sweepRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 will-change-transform"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)",
                opacity: 0.2,
              }}
            />

            {/* Subtle Optical Top Glass Glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/15 to-transparent z-20"
            />

            <div className="relative z-10 flex flex-col md:flex-row min-h-[520px]">
              {/* Left CarPlay Frosted Text Navigation Sidebar */}
              <aside
                aria-label="Infotainment category menu"
                className="flex md:flex-col items-center md:items-stretch justify-between gap-3 px-4 py-3 md:py-5 md:px-3.5 md:w-[172px] shrink-0 border-b md:border-b-0 md:border-r border-white/15 bg-black/38 backdrop-blur-2xl"
              >
                {/* Live Clock + Signal + Battery Status */}
                <div className="flex md:flex-row items-center md:justify-between gap-2 text-white shrink-0 px-1">
                  <span className="text-[13px] font-semibold tracking-[-0.01em] tabular-nums">
                    {clockLabel}
                  </span>
                  <div className="flex items-center gap-1 opacity-90">
                    <Wifi size={12} />
                    <BatteryCharging size={14} />
                  </div>
                </div>

                {/* Text Menu Bar for CAD / Simulation / Programming / Manufacturing */}
                <nav
                  aria-label="Tool category filter"
                  className="flex flex-wrap md:flex-nowrap md:flex-col items-center md:items-stretch gap-1.5 max-w-full my-auto"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    className={`rounded-xl px-3 py-2 text-left text-[12.5px] font-medium tracking-[-0.01em] transition-all cursor-pointer shrink-0 border ${
                      activeCategory === "all"
                        ? "bg-white/24 text-white border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(0,0,0,0.25)]"
                        : "bg-transparent text-white/78 border-transparent hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    All Tools
                  </button>
                  {carPlayCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-xl px-3 py-2 text-left text-[12.5px] font-medium tracking-[-0.01em] leading-snug transition-all cursor-pointer shrink-0 border ${
                        activeCategory === cat.id
                          ? "bg-white/24 text-white border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(0,0,0,0.25)]"
                          : "bg-transparent text-white/78 border-transparent hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {SIDEBAR_LABELS[cat.id] ?? cat.title}
                    </button>
                  ))}
                </nav>

                <div className="hidden md:block h-2" aria-hidden="true" />
              </aside>

              {/* Main Touchscreen App Canvas */}
              <div className="flex-1 flex flex-col justify-center p-5 sm:p-7">
                {/* Categorized CarPlay Squircle Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 my-auto">
                  {visibleCategories.map((category) => {
                    const colSpanClass =
                      activeCategory !== "all"
                        ? "lg:col-span-12"
                        : category.id === "cad"
                          ? "lg:col-span-7"
                          : category.id === "simulation"
                            ? "lg:col-span-5"
                            : category.id === "programming"
                              ? "lg:col-span-4"
                              : "lg:col-span-8";

                    return (
                      <div
                        key={category.id}
                        className={`${colSpanClass} rounded-2xl border transition-all duration-700 backdrop-blur-xl p-4 sm:p-5`}
                        style={{
                          background: "rgba(0, 0, 0, 0.24)",
                          borderColor: glassGlowVisible
                            ? "rgba(255, 255, 255, 0.24)"
                            : "rgba(255, 255, 255, 0.14)",
                          boxShadow: glassGlowVisible
                            ? "inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 32px rgba(0,0,0,0.22)"
                            : "none",
                        }}
                      >
                        <h3 className="text-[15px] sm:text-base font-semibold tracking-[-0.01em] text-white/95 m-0 mb-4 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
                          {category.title}
                        </h3>

                        <div className="flex flex-wrap gap-4 sm:gap-6">
                          {category.items.map((tool) => (
                            <div
                              key={tool.id}
                              className="group flex flex-col items-center gap-2 p-1 rounded-2xl w-[88px] sm:w-[100px] text-center cursor-default transition-all duration-300"
                            >
                              <div className="relative h-[68px] w-[68px] sm:h-[76px] sm:w-[76px] rounded-[18px] overflow-hidden border border-white/25 shadow-[0_10px_22px_rgba(0,0,0,0.38)] transition-all duration-300 ease-out group-hover:scale-110 group-hover:border-white group-hover:shadow-[0_0_26px_rgba(255,255,255,0.48),0_14px_30px_rgba(0,0,0,0.5)]">
                                <ToolSquircleLogo id={tool.id} name={tool.name} />
                                {/* Frosted Glass Specular Glaze on Cursor Hover */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/28 to-transparent transition-opacity duration-300 group-hover:from-white/45"
                                />
                              </div>

                              <div className="space-y-1 flex flex-col items-center">
                                <span className="rounded-md bg-black/32 px-2 py-0.5 text-[13.5px] font-medium tracking-[-0.01em] text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65)] backdrop-blur-sm leading-tight transition-all duration-300 group-hover:bg-white group-hover:text-slate-950 group-hover:[text-shadow:none]">
                                  {tool.name}
                                </span>
                                {tool.subtitle && (
                                  <span className="text-xs font-normal tracking-[-0.005em] text-white/90 leading-tight max-w-[110px] [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] transition-colors duration-300 group-hover:text-white">
                                    {tool.subtitle}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Lower Head-Unit Hardware Control Chin */}
          <div className="mt-3 flex items-center justify-between gap-4 px-3 sm:px-5 pt-1">
            {/* Rotary Aura Knob (Wallpaper control ONLY here) */}
            <button
              type="button"
              onClick={() => setWallpaperIdx((w) => (w + 1) % 3)}
              aria-label="Cycle infotainment wallpaper aura"
              className="group flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-zinc-300 group-hover:text-white transition-transform duration-300"
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, #3a404c, #171a21 75%)",
                  boxShadow:
                    "inset 0 1px 1px rgba(255,255,255,0.25), 0 4px 10px rgba(0,0,0,0.65)",
                  transform: `rotate(${wallpaperIdx * 45}deg)`,
                }}
              >
                <Power size={12} />
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-400 group-hover:text-zinc-200">
                DIAL // AURA
              </span>
            </button>

            {/* Hardware Reset Home */}
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              aria-label="Reset infotainment category view"
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 hover:border-white/35 px-3.5 py-1.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-300 cursor-pointer transition-colors"
            >
              <span>HOME</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
