"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  timelineExperiences,
  type TimelineExperienceEntry,
} from "@/data/experience";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function parseRgbString(str: string): Rgb {
  const parts = str.split(",").map((v) => parseFloat(v.trim()));
  return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
}

function lerpRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

export function ExperienceTimelineSection() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotionPreference();

  const sectionRef = useRef<HTMLElement>(null);
  const desktopThumbRef = useRef<HTMLDivElement>(null);
  const mobileThumbRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const spineProgressRef = useRef<HTMLDivElement>(null);
  const spineOrbRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const [activeIdx, setActiveIdx] = useState(0);

  const colorStops = useMemo(
    () =>
      timelineExperiences.map((item) => ({
        glow: parseRgbString(item.glowRgba),
        accent: hexToRgb(
          resolvedTheme === "light" ? item.accentLight : item.accentDark
        ),
      })),
    [resolvedTheme]
  );

  useEffect(() => {
    const count = timelineExperiences.length;

    const updateFromScroll = () => {
      rafRef.current = null;
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      if (cards.length === 0) return;

      const viewportAnchor = window.innerHeight * 0.42;
      const centers = cards.map((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top + rect.height * 0.42;
      });

      let continuous = 0;
      if (viewportAnchor <= centers[0]) {
        continuous = 0;
      } else if (viewportAnchor >= centers[centers.length - 1]) {
        continuous = count - 1;
      } else {
        for (let i = 0; i < centers.length - 1; i++) {
          const c0 = centers[i];
          const c1 = centers[i + 1];
          if (viewportAnchor >= c0 && viewportAnchor <= c1) {
            const span = Math.max(1, c1 - c0);
            continuous = i + (viewportAnchor - c0) / span;
            break;
          }
        }
      }

      const clamped = Math.max(0, Math.min(count - 1, continuous));
      const baseIdx = Math.min(count - 2, Math.floor(clamped));
      const frac = clamped - baseIdx;
      const nextIdx = Math.min(count - 1, baseIdx + 1);

      const glowRgb = lerpRgb(
        colorStops[baseIdx].glow,
        colorStops[nextIdx].glow,
        frac
      );
      const secondaryGlow = lerpRgb(
        colorStops[nextIdx].glow,
        colorStops[Math.min(count - 1, nextIdx + 1)].glow,
        frac * 0.5
      );
      const accentRgb = lerpRgb(
        colorStops[baseIdx].accent,
        colorStops[nextIdx].accent,
        frac
      );

      if (sectionRef.current) {
        const el = sectionRef.current;
        el.style.setProperty("--exp-glow", glowRgb.join(", "));
        el.style.setProperty("--exp-glow-next", secondaryGlow.join(", "));
        el.style.setProperty(
          "--exp-accent",
          `rgb(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]})`
        );
      }

      const sliderPercent = clamped * 100;
      if (desktopThumbRef.current) {
        desktopThumbRef.current.style.transform = `translate3d(${sliderPercent}%, 0, 0)`;
      }
      if (mobileThumbRef.current) {
        mobileThumbRef.current.style.transform = `translate3d(${sliderPercent}%, 0, 0)`;
      }

      if (spineRef.current) {
        const spineRect = spineRef.current.getBoundingClientRect();
        const dotOffsets = cards.map((card, idx) => {
          const dotEl = dotRefs.current[idx];
          if (!dotEl) return card.offsetTop + 36;
          const dr = dotEl.getBoundingClientRect();
          return dr.top + dr.height / 2 - spineRect.top;
        });
        const y0 = dotOffsets[baseIdx] ?? 0;
        const y1 = dotOffsets[nextIdx] ?? y0;
        const orbPx = Math.max(0, y0 + (y1 - y0) * frac);
        if (spineProgressRef.current) {
          spineProgressRef.current.style.height = `${orbPx}px`;
        }
        if (spineOrbRef.current) {
          spineOrbRef.current.style.top = `${orbPx}px`;
        }
      }

      const nearest = Math.round(clamped);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));
    };

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [colorStops]);

  const scrollToExperience = (index: number) => {
    const el = cardRefs.current[index];
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const handleSliderPointer = (clientX: number, container: HTMLDivElement | null) => {
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rel = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    const idx = Math.min(
      timelineExperiences.length - 1,
      Math.floor(rel * timelineExperiences.length)
    );
    scrollToExperience(idx);
  };

  const current: TimelineExperienceEntry = timelineExperiences[activeIdx];
  const isLight = resolvedTheme === "light";

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="where-heading"
      className="relative border-t border-[var(--color-border)] py-20 sm:py-28"
      style={
        {
          "--exp-glow": current.glowRgba,
          "--exp-glow-next":
            timelineExperiences[
              Math.min(timelineExperiences.length - 1, activeIdx + 1)
            ].glowRgba,
          "--exp-accent": isLight ? current.accentLight : current.accentDark,
        } as React.CSSProperties
      }
    >
      {/* Dynamic Smooth-Interpolating Scroll Color Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: isLight
              ? `radial-gradient(ellipse 68% 58% at 22% 44%, rgba(var(--exp-glow), 0.16) 0%, rgba(var(--exp-glow), 0.05) 44%, transparent 76%),
                 radial-gradient(ellipse 50% 52% at 84% 72%, rgba(var(--exp-glow-next), 0.12) 0%, transparent 72%)`
              : `radial-gradient(ellipse 68% 58% at 22% 44%, rgba(var(--exp-glow), 0.24) 0%, rgba(var(--exp-glow), 0.08) 44%, transparent 76%),
                 radial-gradient(ellipse 50% 52% at 84% 72%, rgba(var(--exp-glow-next), 0.15) 0%, transparent 72%)`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Compact Mobile Sticky Year & Glass Slider Bar */}
        <div className="lg:hidden sticky top-20 z-30 mb-8 -mx-4 px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/85 backdrop-blur-xl">
          <div className="flex items-baseline justify-between gap-4 mb-2.5">
            <div>
              <span
                className="font-body text-sm font-bold uppercase tracking-[0.12em] block"
                style={{ color: "var(--exp-accent)" }}
              >
                03 / WHERE ALL I HAVE WORKED
              </span>
              <div className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[var(--color-text-primary)]">
                INDUSTRY EXPERIENCES
              </div>
            </div>
            <div className="text-right">
              <div
                className="font-display text-3xl font-extrabold leading-none tracking-tight"
                style={{ color: "var(--exp-accent)" }}
              >
                {current.year}
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-muted)] mt-0.5">
                {current.dateRange}
              </div>
            </div>
          </div>

          <div
            className="relative flex items-center rounded-full p-1 border overflow-hidden"
            style={{
              background: isLight
                ? "rgba(255, 255, 255, 0.56)"
                : "rgba(18, 22, 30, 0.58)",
              borderColor: isLight
                ? "rgba(17, 20, 26, 0.14)"
                : "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(16px)",
              boxShadow: isLight
                ? "inset 0 1px 0 rgba(255,255,255,0.85), 0 6px 18px rgba(17,20,26,0.08)"
                : "inset 0 1px 0 rgba(255,255,255,0.16), 0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            <div
              ref={mobileThumbRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full will-change-transform"
              style={{
                width: `calc((100% - 8px) / ${timelineExperiences.length})`,
                background: isLight
                  ? "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(var(--exp-glow), 0.24))"
                  : "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(var(--exp-glow), 0.34))",
                border: `1px solid rgba(var(--exp-glow), 0.65)`,
                boxShadow:
                  "inset 0 1px 1px rgba(255,255,255,0.45), 0 2px 12px rgba(var(--exp-glow), 0.35)",
              }}
            />
            {timelineExperiences.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToExperience(idx)}
                className="relative z-10 flex-1 py-1.5 font-mono-tech text-[10px] font-bold bg-transparent border-0 cursor-pointer transition-colors"
                style={{
                  color:
                    idx === activeIdx
                      ? "var(--color-text-primary)"
                      : "var(--color-text-muted)",
                }}
              >
                &apos;{item.year.slice(-2)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Column — Matches Reference Reel Composition */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <div>
              <span
                className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] transition-colors duration-300"
                style={{ color: "var(--exp-accent)" }}
              >
                03 / WHERE ALL I HAVE WORKED
              </span>
              <h2
                id="where-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold uppercase tracking-[-0.02em] text-[var(--color-text-primary)] m-0 mt-3 leading-[1.02]"
              >
                INDUSTRY EXPERIENCES
              </h2>
            </div>

            {/* Giant Scroll-Linked Animated Year */}
            <div className="pt-2">
              <div className="overflow-hidden">
                <div
                  key={current.year}
                  className="font-display text-[5.25rem] sm:text-[6.5rem] lg:text-[7.75rem] font-extrabold leading-[0.88] tracking-[-0.04em] select-none transition-colors duration-300"
                  style={{
                    color: "var(--exp-accent)",
                    textShadow: isLight
                      ? "0 12px 32px rgba(var(--exp-glow), 0.22)"
                      : "0 14px 40px rgba(var(--exp-glow), 0.34), 0 8px 24px rgba(0, 0, 0, 0.55)",
                    animation: reducedMotion
                      ? undefined
                      : "expYearReveal 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {current.year}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
                  {current.dateRange}
                </span>
                <span className="font-mono-tech text-xs text-[var(--color-text-muted)]">
                  {"//"}
                </span>
                <span
                  className="font-mono-tech text-xs font-bold tracking-[0.14em]"
                  style={{ color: "var(--exp-accent)" }}
                >
                  {current.index} / 0{timelineExperiences.length}
                </span>
              </div>

              <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--color-text-secondary)] m-0">
                {current.organisation}
              </p>
            </div>

            {/* Interactive Liquid-Glass Scroll Slider Track (Desktop) */}
            <div className="hidden lg:block pt-2 space-y-2.5">
              <div
                ref={trackRef}
                role="slider"
                tabIndex={0}
                aria-label="Experience timeline scrubber"
                aria-valuemin={1}
                aria-valuemax={timelineExperiences.length}
                aria-valuenow={activeIdx + 1}
                aria-valuetext={`${current.organisation}, ${current.dateRange}`}
                onPointerDown={(e) => {
                  isDraggingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleSliderPointer(e.clientX, trackRef.current);
                }}
                onPointerMove={(e) => {
                  if (!isDraggingRef.current) return;
                  handleSliderPointer(e.clientX, trackRef.current);
                }}
                onPointerUp={(e) => {
                  isDraggingRef.current = false;
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault();
                    scrollToExperience(
                      Math.min(timelineExperiences.length - 1, activeIdx + 1)
                    );
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault();
                    scrollToExperience(Math.max(0, activeIdx - 1));
                  }
                }}
                className="relative flex items-center rounded-2xl p-1.5 border cursor-ew-resize select-none overflow-hidden"
                style={{
                  background: isLight
                    ? "linear-gradient(180deg, rgba(255,255,255,0.68), rgba(236,240,247,0.52))"
                    : "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(14,17,24,0.66))",
                  borderColor: isLight
                    ? "rgba(17, 20, 26, 0.14)"
                    : "rgba(255, 255, 255, 0.16)",
                  backdropFilter: "blur(20px) saturate(145%)",
                  WebkitBackdropFilter: "blur(20px) saturate(145%)",
                  boxShadow: isLight
                    ? "inset 0 1px 0 rgba(255,255,255,0.9), 0 14px 30px rgba(17,20,26,0.10)"
                    : "inset 0 1px 0 rgba(255,255,255,0.18), 0 16px 36px rgba(0,0,0,0.45)",
                }}
              >
                {/* Continuous Gliding Liquid-Glass Refraction Lens */}
                <div
                  ref={desktopThumbRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 rounded-xl will-change-transform"
                  style={{
                    width: `calc((100% - 12px) / ${timelineExperiences.length})`,
                    background: isLight
                      ? "linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(var(--exp-glow), 0.24) 100%)"
                      : "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(var(--exp-glow), 0.34) 100%)",
                    border: "1px solid rgba(var(--exp-glow), 0.72)",
                    backdropFilter: "blur(10px)",
                    boxShadow: isLight
                      ? "inset 0 1px 1px rgba(255,255,255,1), 0 4px 16px rgba(var(--exp-glow), 0.28)"
                      : "inset 0 1px 1px rgba(255,255,255,0.45), 0 4px 18px rgba(var(--exp-glow), 0.38)",
                  }}
                />

                {timelineExperiences.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToExperience(idx);
                    }}
                    title={`${item.organisation} (${item.dateRange})`}
                    className="relative z-10 flex-1 py-2.5 flex flex-col items-center gap-0.5 bg-transparent border-0 cursor-pointer transition-colors"
                  >
                    <span
                      className="font-mono-tech text-[10px] font-bold tracking-[0.06em]"
                      style={{
                        color:
                          idx === activeIdx
                            ? "var(--color-text-primary)"
                            : "var(--color-text-muted)",
                      }}
                    >
                      {item.year}
                    </span>
                    <span
                      className="h-1 w-1 rounded-full transition-transform duration-300"
                      style={{
                        backgroundColor:
                          idx === activeIdx
                            ? "var(--exp-accent)"
                            : "var(--color-text-muted)",
                        opacity: idx === activeIdx ? 1 : 0.45,
                        transform:
                          idx === activeIdx ? "scale(1.4)" : "scale(1)",
                      }}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between px-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                <span>2026 — FORD / ECOKADAI</span>
                <span>2023 — TURYAA</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hierarchical Timeline Spine + Smooth Highlighting Cards */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-10">
            {/* Vertical Glass Track Rail */}
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-4 bottom-4 w-[2px] bg-[var(--color-border-strong)]/70"
            >
              <div
                ref={spineProgressRef}
                className="w-full rounded-full"
                style={{
                  height: "0%",
                  background: "var(--exp-accent)",
                  boxShadow: "0 0 12px rgba(var(--exp-glow), 0.65)",
                }}
              />
              {/* Gliding Liquid-Glass Spine Lens Orb */}
              <div
                ref={spineOrbRef}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full pointer-events-none"
                style={{
                  top: "0%",
                  background:
                    "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.65), rgba(var(--exp-glow), 0.35) 60%, transparent 100%)",
                  border: "1px solid rgba(var(--exp-glow), 0.78)",
                  backdropFilter: "blur(6px)",
                  boxShadow:
                    "inset 0 1px 1px rgba(255,255,255,0.55), 0 0 18px rgba(var(--exp-glow), 0.55)",
                }}
              />
            </div>

            <div className="space-y-8 sm:space-y-10">
              {timelineExperiences.map((exp, idx) => {
                const isActive = idx === activeIdx;
                const itemAccent = isLight ? exp.accentLight : exp.accentDark;

                return (
                  <article
                    key={exp.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`relative border p-6 sm:p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : "opacity-80 lg:hover:opacity-95"
                    }`}
                    style={{
                      background: isLight
                        ? isActive
                          ? "rgba(255, 255, 255, 0.78)"
                          : "rgba(244, 246, 250, 0.62)"
                        : isActive
                          ? "rgba(18, 22, 30, 0.84)"
                          : "rgba(13, 16, 22, 0.58)",
                      borderColor: isActive
                        ? `rgba(${exp.glowRgba}, 0.55)`
                        : "var(--color-border)",
                      backdropFilter: "blur(14px)",
                      boxShadow: isActive
                        ? isLight
                          ? `0 18px 42px rgba(${exp.glowRgba}, 0.14), inset 0 1px 0 rgba(255,255,255,0.9)`
                          : `0 20px 48px rgba(0, 0, 0, 0.45), 0 0 32px rgba(${exp.glowRgba}, 0.12), inset 0 1px 0 rgba(255,255,255,0.12)`
                        : "none",
                    }}
                  >
                    {/* Left Milestone Connector Node */}
                    <span
                      ref={(el) => {
                        dotRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="absolute -left-[25px] sm:-left-[37px] top-8 h-3 w-3 rounded-full border-2 transition-transform duration-300"
                      style={{
                        backgroundColor: isActive
                          ? itemAccent
                          : "var(--color-bg-solid)",
                        borderColor: itemAccent,
                        transform: isActive ? "scale(1.25)" : "scale(0.9)",
                        boxShadow: isActive
                          ? `0 0 12px rgba(${exp.glowRgba}, 0.7)`
                          : "none",
                      }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
                      <span
                        className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
                        style={{ color: itemAccent }}
                      >
                        {exp.dateRange}
                      </span>
                      <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                        {exp.category}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] m-0 leading-tight">
                        {exp.organisation}
                      </h3>
                      <p className="text-lg sm:text-xl font-semibold text-[var(--color-text-primary)] m-0 mt-1.5">
                        {exp.role}
                      </p>
                      {exp.division && (
                        <p className="font-mono-tech text-xs sm:text-sm text-[var(--color-text-muted)] m-0 mt-0.5">
                          {exp.division}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3 mt-5 pt-4 border-t border-[var(--color-border)] list-none m-0 p-0">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="font-body text-base sm:text-lg lg:text-[18.5px] text-[var(--color-text-secondary)] leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0"
                            style={{ backgroundColor: itemAccent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.disclaimer && (
                      <p className="font-mono-tech text-[11px] text-[var(--color-text-muted)] m-0 mt-4 pt-3 border-t border-[var(--color-border)]">
                        {exp.disclaimer}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes expYearReveal {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
