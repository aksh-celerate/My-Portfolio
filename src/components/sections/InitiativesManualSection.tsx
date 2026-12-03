"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { initiativeManualPages, type InitiativeLink } from "@/data/leadership";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

function PlatformBadgeIcon({
  platform,
}: {
  platform: InitiativeLink["platform"];
}) {
  if (platform === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
        <polygon
          points="10,9.5 15.5,12 10,14.5"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v16H6.5A2.5 2.5 0 0 1 4 17.5V6.5Z" />
      <path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v16h5.5a2.5 2.5 0 0 0 2.5-2.5V6.5Z" />
    </svg>
  );
}

export function InitiativesManualSection() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotionPreference();
  const isLight = resolvedTheme === "light";

  const binderRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const curlRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Total booklet pages: index 0 = Cover Page, indices 1..7 = Pages 01..07
  const totalPages = initiativeManualPages.length + 1;
  const [activeIdx, setActiveIdx] = useState(0);

  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const applyVisuals = useCallback(
    (continuous: number) => {
      const nearest = Math.max(
        0,
        Math.min(totalPages - 1, Math.round(continuous))
      );
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));

      if (reducedMotion) return;

      for (let i = 0; i < totalPages; i++) {
        const pageEl = pageRefs.current[i];
        const curlEl = curlRefs.current[i];
        const shadowEl = shadowRefs.current[i];
        if (!pageEl) continue;

        const diff = continuous - i;
        if (diff <= 0) {
          pageEl.style.transform = "translate3d(0,0,0) rotateY(0deg)";
          pageEl.style.borderBottomRightRadius = "22px";
          pageEl.style.opacity = diff > -1.4 ? "1" : "0";
          pageEl.style.pointerEvents = diff > -0.5 ? "auto" : "none";
          if (curlEl) curlEl.style.opacity = "0";
          if (shadowEl) shadowEl.style.opacity = "0";
        } else if (diff < 1) {
          const frac = diff;
          const eased =
            frac < 0.5
              ? 2 * frac * frac
              : 1 - Math.pow(-2 * frac + 2, 2) / 2;
          const lift = Math.sin(frac * Math.PI);
          const rotY = -eased * 158;
          const rotX = lift * 2.4;
          const rotZ = -lift * 1.8;
          const skewY = -lift * 2.6;
          const tz = 36 + lift * 24;

          pageEl.style.transform = `translate3d(0, 0, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) skewY(${skewY.toFixed(2)}deg)`;
          const radX = Math.round(22 + lift * 96);
          const radY = Math.round(22 + lift * 64);
          pageEl.style.borderBottomRightRadius = `${radX}px ${radY}px`;
          pageEl.style.opacity =
            frac > 0.74 ? String(Math.max(0, 1 - (frac - 0.74) / 0.26)) : "1";
          pageEl.style.pointerEvents = "none";

          if (curlEl) {
            const cornerScale = 0.25 + lift * 1.45;
            curlEl.style.opacity = String(Math.min(0.98, lift * 1.3));
            curlEl.style.transform = `scale(${cornerScale.toFixed(2)})`;
          }
          if (shadowEl) {
            shadowEl.style.opacity = String(lift * 0.65);
          }
        } else {
          pageEl.style.transform = "translate3d(0,0,0) rotateY(-158deg)";
          pageEl.style.borderBottomRightRadius = "22px";
          pageEl.style.opacity = "0";
          pageEl.style.pointerEvents = "none";
          if (curlEl) curlEl.style.opacity = "0";
          if (shadowEl) shadowEl.style.opacity = "0";
        }
      }
    },
    [reducedMotion, totalPages]
  );

  const ensureLoop = useCallback(() => {
    if (rafRef.current !== null || reducedMotion) return;
    const step = () => {
      const cur = currentPosRef.current;
      const tgt = targetPosRef.current;
      const delta = tgt - cur;
      if (Math.abs(delta) < 0.002) {
        currentPosRef.current = tgt;
        applyVisuals(tgt);
        rafRef.current = null;
        return;
      }
      currentPosRef.current = cur + delta * 0.18;
      applyVisuals(currentPosRef.current);
      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  }, [applyVisuals, reducedMotion]);

  useEffect(() => {
    applyVisuals(currentPosRef.current);

    const binder = binderRef.current;
    if (!binder || reducedMotion) return;

    const handleWheel = (e: WheelEvent) => {
      // Allow website horizontal scroll or pinch zoom normally
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.5) return;

      const curTarget = targetPosRef.current;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      // Release scroll naturally at booklet ends so website continues scrolling
      if (scrollingDown && curTarget >= totalPages - 1 - 0.005) {
        targetPosRef.current = totalPages - 1;
        ensureLoop();
        return;
      }
      if (scrollingUp && curTarget <= 0.005) {
        targetPosRef.current = 0;
        ensureLoop();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const nextTarget = Math.max(
        0,
        Math.min(totalPages - 1, curTarget + e.deltaY * 0.0038)
      );
      targetPosRef.current = nextTarget;
      ensureLoop();

      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      snapTimerRef.current = window.setTimeout(() => {
        snapTimerRef.current = null;
        targetPosRef.current = Math.max(
          0,
          Math.min(totalPages - 1, Math.round(targetPosRef.current))
        );
        ensureLoop();
      }, 170);
    };

    binder.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      binder.removeEventListener("wheel", handleWheel);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
    };
  }, [applyVisuals, ensureLoop, reducedMotion, totalPages]);

  const jumpToPage = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, targetIdx));
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
    targetPosRef.current = clamped;
    if (reducedMotion) {
      currentPosRef.current = clamped;
      setActiveIdx(clamped);
      return;
    }
    ensureLoop();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null)
      return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) jumpToPage(activeIdx + 1);
      else jumpToPage(activeIdx - 1);
    }
  };

  const pageBadgeLabel =
    activeIdx === 0
      ? "COVER"
      : `0${activeIdx} / 0${initiativeManualPages.length}`;

  return (
    <section
      id="involvement"
      aria-labelledby="involvement-heading"
      className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-8 space-y-5">
        {/* Compact Top Section Eyebrow + Page Fraction */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
          <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
            07 / WHAT ELSE AM I INVOLVED WITH
          </span>

          <span className="font-mono-tech text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {pageBadgeLabel}
          </span>
        </div>

        {/* Interactive Booklet Binder — Wheel inside flips booklet; wheel outside scrolls website */}
        <div
          ref={binderRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-l-[12px] rounded-r-[28px] p-2.5 sm:p-4 border"
          style={{
            background: isLight
              ? "linear-gradient(145deg, rgba(218,224,234,0.88), rgba(193,203,218,0.78))"
              : "linear-gradient(145deg, rgba(24,28,38,0.94), rgba(10,12,17,0.98))",
            borderColor: "var(--color-border-strong)",
            boxShadow: isLight
              ? "6px 6px 0 rgba(255,255,255,0.72), 10px 10px 0 rgba(17,20,26,0.1), 0 32px 68px rgba(17,20,26,0.20), inset 0 1px 0 rgba(255,255,255,0.9)"
              : "6px 6px 0 rgba(36,42,56,0.9), 10px 10px 0 rgba(18,22,30,0.95), 0 36px 76px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.14)",
          }}
        >
          {/* Minimal Page Navigation Strip: < 01..07 > */}
          <div className="flex items-center justify-end gap-1.5 px-1 sm:px-3 pb-3 border-b border-[var(--color-border)]">
            <button
              type="button"
              onClick={() => jumpToPage(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous manual page"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-primary)]/80 text-[var(--color-text-primary)] disabled:opacity-35 cursor-pointer transition-colors hover:border-[var(--color-accent)]"
            >
              <ChevronLeft size={14} />
            </button>
            {initiativeManualPages.map((p, i) => {
              const targetIdx = i + 1;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToPage(targetIdx)}
                  aria-label={`Go to page ${p.pageNumber}: ${p.title}`}
                  className={`h-7 px-2 rounded-md font-mono-tech text-[10px] font-bold border transition-all cursor-pointer ${
                    activeIdx === targetIdx
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
                      : "border-[var(--color-border)] bg-[var(--color-bg-primary)]/60 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {p.pageNumber}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => jumpToPage(activeIdx + 1)}
              disabled={activeIdx === totalPages - 1}
              aria-label="Next manual page"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-primary)]/80 text-[var(--color-text-primary)] disabled:opacity-35 cursor-pointer transition-colors hover:border-[var(--color-accent)]"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          {/* 3D Stacked Page Stage */}
          <div
            className="relative mt-3 min-h-[620px] sm:min-h-[520px] md:min-h-[450px]"
            style={{
              perspective: "2400px",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Curved Physical Spine Binding + Cylindrical Paper Gutter */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 z-40 w-5 sm:w-8 rounded-l-[6px] border-r border-[var(--color-border-strong)]/60"
              style={{
                background: isLight
                  ? "linear-gradient(90deg, rgba(17,20,26,0.22) 0%, rgba(255,255,255,0.65) 38%, rgba(17,20,26,0.12) 72%, transparent 100%)"
                  : "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(255,255,255,0.10) 38%, rgba(0,0,0,0.35) 72%, transparent 100%)",
              }}
            />

            {/* PAGE 00: CLASSIC COVER PAGE */}
            <div
              ref={(el) => {
                pageRefs.current[0] = el;
              }}
              className={`rounded-l-[6px] rounded-r-[22px] border overflow-hidden transition-none ${
                reducedMotion
                  ? activeIdx !== 0
                    ? "hidden"
                    : "relative"
                  : "absolute inset-0"
              }`}
              style={{
                zIndex: totalPages,
                transformOrigin: "left bottom",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                willChange: "transform, opacity, border-radius",
                background: isLight
                  ? "linear-gradient(135deg, #f8fafc 0%, #e5ebf3 65%, #dbe2ee 100%)"
                  : "linear-gradient(135deg, #171b24 0%, #0f1218 60%, #0a0c10 100%)",
                borderColor: isLight
                  ? "rgba(17,20,26,0.22)"
                  : "rgba(255,255,255,0.18)",
                boxShadow: isLight
                  ? "inset 20px 0 32px rgba(17,20,26,0.08), inset -2px 0 6px rgba(255,255,255,0.8), 0 22px 48px rgba(17,20,26,0.16)"
                  : "inset 24px 0 36px rgba(0,0,0,0.52), inset -2px 0 8px rgba(255,255,255,0.08), 0 24px 52px rgba(0,0,0,0.55)",
              }}
            >
              {/* Cylindrical Bend Highlight Overlay */}
              <div
                ref={(el) => {
                  shadowRefs.current[0] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 opacity-0"
                style={{
                  background:
                    "linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.14) 52%, rgba(0,0,0,0.48) 90%)",
                }}
              />

              {/* Clean Framed Cover Artwork */}
              <div className="relative z-10 flex h-full flex-col justify-between pl-8 pr-5 py-5 sm:pl-14 sm:pr-10 sm:py-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm sm:text-base font-extrabold lowercase tracking-[-0.02em] text-[var(--color-accent)]">
                    akshay
                  </span>
                </div>

                {/* Signature Accent Cover Panel */}
                <div
                  className="relative my-3 flex flex-1 items-center rounded-xl border px-6 py-10 sm:px-10 sm:py-12 overflow-hidden"
                  style={{
                    background: isLight
                      ? "linear-gradient(135deg, rgba(0,115,230,0.92), rgba(0,78,162,0.96))"
                      : "linear-gradient(135deg, rgba(225,37,27,0.9), rgba(140,18,14,0.95))",
                    borderColor: "rgba(255,255,255,0.22)",
                    boxShadow:
                      "0 18px 40px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.25)",
                  }}
                >
                  <div className="w-full text-left text-white">
                    <h2
                      id="involvement-heading"
                      className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase text-white m-0 leading-[1.02] text-left"
                    >
                      INITIATIVES &amp; VENTURES.
                    </h2>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                    07 CHAPTERS INSIDE
                  </span>
                  <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Scroll inside to turn ↘
                  </span>
                </div>
              </div>

              {/* Curved Bottom-Right Paper Curl Flap */}
              <div
                ref={(el) => {
                  curlRefs.current[0] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-30 h-20 w-20 opacity-0"
                style={{
                  transformOrigin: "bottom right",
                  borderTopLeftRadius: "100% 92%",
                  background: isLight
                    ? "radial-gradient(circle at 22% 22%, rgba(255,255,255,0.98) 0%, rgba(220,228,238,0.94) 55%, rgba(160,174,192,0.88) 100%)"
                    : "radial-gradient(circle at 22% 22%, rgba(255,255,255,0.42) 0%, rgba(46,54,72,0.92) 55%, rgba(18,22,30,0.98) 100%)",
                  boxShadow:
                    "-8px -8px 20px rgba(0,0,0,0.42), inset 2px 2px 6px rgba(255,255,255,0.35)",
                }}
              />
            </div>

            {/* PAGES 01..07: INITIATIVE & VENTURE CHAPTERS */}
            {initiativeManualPages.map((page, i) => {
              const pageIndex = i + 1;
              const isReducedActive = reducedMotion && activeIdx !== pageIndex;
              return (
                <div
                  key={page.id}
                  ref={(el) => {
                    pageRefs.current[pageIndex] = el;
                  }}
                  className={`rounded-l-[6px] rounded-r-[22px] border overflow-hidden transition-none ${
                    reducedMotion
                      ? isReducedActive
                        ? "hidden"
                        : "relative"
                      : "absolute inset-0"
                  }`}
                  style={{
                    zIndex: totalPages - pageIndex,
                    transformOrigin: "left bottom",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    willChange: "transform, opacity, border-radius",
                    background: isLight
                      ? "linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(240,245,252,0.92) 100%)"
                      : "linear-gradient(135deg, rgba(22,27,37,0.96) 0%, rgba(12,15,21,0.98) 100%)",
                    borderColor: isLight
                      ? "rgba(17,20,26,0.18)"
                      : "rgba(255,255,255,0.16)",
                    backdropFilter: "blur(22px)",
                    boxShadow: isLight
                      ? "inset 18px 0 30px rgba(17,20,26,0.06), inset 0 1px 0 rgba(255,255,255,0.95), 0 18px 40px rgba(17,20,26,0.14)"
                      : "inset 20px 0 34px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14), 0 20px 44px rgba(0,0,0,0.5)",
                  }}
                >
                  {/* Cylindrical Page-Bend Lighting Gradient Overlay */}
                  <div
                    ref={(el) => {
                      shadowRefs.current[pageIndex] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 opacity-0"
                    style={{
                      background:
                        "linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.13) 52%, rgba(0,0,0,0.48) 90%)",
                    }}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between pl-8 pr-5 py-4 sm:pl-12 sm:pr-8 sm:py-6 md:pl-14 md:pr-9 md:py-8">
                    <div
                      className={`grid grid-cols-1 gap-4 sm:gap-5 items-center my-auto ${
                        page.image ? "md:grid-cols-12 md:gap-8 lg:gap-10" : ""
                      }`}
                    >
                      {/* Left Page Content */}
                      <div
                        className={`space-y-2.5 sm:space-y-3.5 ${
                          page.image ? "md:col-span-7" : "max-w-3xl"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[var(--color-border)] pb-2">
                          <span className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                            CHAPTER {page.pageNumber}
                          </span>
                        </div>

                        <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[-0.02em] text-[var(--color-text-primary)] m-0 leading-[1.06]">
                          {page.title}
                        </h3>

                        {page.role && (
                          <div className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                            {page.role}
                          </div>
                        )}

                        <p className="font-body text-[15px] sm:text-base lg:text-[18.5px] font-medium text-[var(--color-text-secondary)] m-0 leading-[1.64] md:leading-[1.74]">
                          {page.description}
                        </p>

                        {page.links && page.links.length > 0 && (
                          <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                            {page.links.map((item) => (
                              <a
                                key={item.href}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="chamfer-sm inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-bg-primary)]/75 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] px-3.5 py-2 font-mono-tech text-xs sm:text-[13px] font-semibold uppercase tracking-[0.09em] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors no-underline"
                              >
                                <PlatformBadgeIcon platform={item.platform} />
                                <span>{item.label}</span>
                                <ArrowUpRight
                                  size={14}
                                  className="shrink-0 opacity-75"
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right Side Frosted Glassmorphism Photo Card (Always fits cleanly without cutoff) */}
                      {page.image && (
                        <div className="md:col-span-5 flex items-center justify-center">
                          <div
                            className="relative w-full max-w-[260px] sm:max-w-[310px] md:max-w-[370px] rounded-2xl p-1.5 sm:p-2 border overflow-hidden"
                            style={{
                              background: isLight
                                ? "rgba(255, 255, 255, 0.56)"
                                : "rgba(255, 255, 255, 0.08)",
                              borderColor: isLight
                                ? "rgba(255, 255, 255, 0.85)"
                                : "rgba(255, 255, 255, 0.2)",
                              backdropFilter: "blur(20px) saturate(140%)",
                              boxShadow: isLight
                                ? "0 22px 46px rgba(17, 20, 26, 0.22), inset 0 1px 1px rgba(255,255,255,0.95)"
                                : "0 24px 52px rgba(0, 0, 0, 0.62), inset 0 1px 1px rgba(255,255,255,0.22)",
                            }}
                          >
                            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-xl">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={page.image}
                                alt={page.imageAlt ?? page.title}
                                className="h-full w-full object-cover"
                                style={{
                                  objectPosition:
                                    page.imagePosition ?? "50% 24%",
                                }}
                                loading="lazy"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_1px_10px_rgba(255,255,255,0.22)]"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Manual Page Footer */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--color-border)] pt-2.5">
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] whitespace-nowrap">
                        PAGE {page.pageNumber} {"//"} 0{initiativeManualPages.length}
                      </span>
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] whitespace-nowrap">
                        {i < initiativeManualPages.length - 1
                          ? "Scroll inside ↘"
                          : "End of service log"}
                      </span>
                    </div>
                  </div>

                  {/* Curved Bottom-Right Paper Curl Flap */}
                  <div
                    ref={(el) => {
                      curlRefs.current[pageIndex] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 z-30 h-20 w-20 opacity-0"
                    style={{
                      transformOrigin: "bottom right",
                      borderTopLeftRadius: "100% 92%",
                      background: isLight
                        ? "radial-gradient(circle at 22% 22%, rgba(255,255,255,0.98) 0%, rgba(220,228,238,0.94) 55%, rgba(160,174,192,0.88) 100%)"
                        : "radial-gradient(circle at 22% 22%, rgba(255,255,255,0.42) 0%, rgba(46,54,72,0.92) 55%, rgba(18,22,30,0.98) 100%)",
                      boxShadow:
                        "-8px -8px 20px rgba(0,0,0,0.42), inset 2px 2px 6px rgba(255,255,255,0.35)",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
