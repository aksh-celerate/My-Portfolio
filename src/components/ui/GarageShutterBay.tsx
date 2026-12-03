"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProjectCaseStudy } from "@/data/projects";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

interface GarageShutterBayProps {
  project: ProjectCaseStudy;
}

const RETURN_BAY_STORAGE_KEY = "portfolio-return-bay";

export function GarageShutterBay({ project }: GarageShutterBayProps) {
  const router = useRouter();
  const reducedMotion = useReducedMotionPreference();
  const [rollingUp, setRollingUp] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncOnReturn = () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      setRollingUp(false);

      const targetHash = `#bay-${project.slug}`;
      const currentHash = window.location.hash;
      let returningSlug: string | null = null;
      try {
        returningSlug = window.sessionStorage.getItem(RETURN_BAY_STORAGE_KEY);
      } catch {
        // Ignore sessionStorage restrictions
      }

      const shouldScrollHere =
        currentHash === targetHash ||
        (!currentHash && returningSlug === project.slug);

      if (returningSlug && (shouldScrollHere || currentHash.startsWith("#bay-"))) {
        try {
          window.sessionStorage.removeItem(RETURN_BAY_STORAGE_KEY);
        } catch {
          // Ignore sessionStorage restrictions
        }
      }

      if (shouldScrollHere) {
        window.requestAnimationFrame(() => {
          const bayEl = document.getElementById(`bay-${project.slug}`);
          if (bayEl) {
            bayEl.scrollIntoView({
              behavior: "auto",
              block: "start",
            });
          }
        });
      }
    };

    const resetForHide = () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      setRollingUp(false);
    };

    syncOnReturn();
    window.addEventListener("pageshow", syncOnReturn);
    window.addEventListener("popstate", syncOnReturn);
    window.addEventListener("pagehide", resetForHide);

    return () => {
      window.removeEventListener("pageshow", syncOnReturn);
      window.removeEventListener("popstate", syncOnReturn);
      window.removeEventListener("pagehide", resetForHide);
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
    };
  }, [project.slug]);

  const navigateToProject = () => {
    try {
      window.sessionStorage.setItem(RETURN_BAY_STORAGE_KEY, project.slug);
      window.history.replaceState(
        window.history.state,
        "",
        `/#bay-${project.slug}`
      );
    } catch {
      // Ignore history/sessionStorage restrictions
    }
    router.push(`/projects/${project.slug}`);
  };

  const handleOpenShutter = () => {
    if (rollingUp) return;
    if (reducedMotion) {
      navigateToProject();
      return;
    }
    setRollingUp(true);
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      navigateToProject();
    }, 430);
  };

  return (
    <article
      id={`bay-${project.slug}`}
      className="scroll-mt-24 relative border border-[var(--color-border-strong)] bg-[var(--color-bg-solid)] overflow-hidden shadow-[0_18px_42px_rgba(0,0,0,0.28)]"
      aria-labelledby={`bay-title-${project.slug}`}
    >
      {/* Top Steel Roller Drum Hood */}
      <div
        className="relative z-20 flex h-9 items-center justify-between border-b border-[var(--color-border-strong)] px-4"
        style={{
          background:
            "linear-gradient(to bottom, var(--shutter-slat-top), var(--shutter-rail))",
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: rollingUp
                ? project.themeAccent
                : "var(--color-accent)",
            }}
          />
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
            BAY {project.number}
          </span>
        </div>
        {/* Riveted Hood Seam Dots */}
        <div className="flex items-center gap-3" aria-hidden="true">
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-50" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-50" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-50" />
        </div>
      </div>

      {/* Physical Bay Enclosure with Left & Right Guide Tracks */}
      <div className="relative flex min-h-[260px] sm:min-h-[280px]">
        {/* Left U-Channel Guide Rail */}
        <div
          aria-hidden="true"
          className="w-3 sm:w-3.5 shrink-0 border-r border-[var(--color-border-strong)] bg-[var(--shutter-rail)] flex flex-col justify-between py-4 items-center"
        >
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
        </div>

        {/* Bay Interior Threshold (Revealed briefly as shutter rolls up) */}
        <div className="relative flex-1 overflow-hidden bg-[var(--color-bg-primary)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${project.themeTint}, transparent 75%)`,
            }}
          >
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              ENTERING BAY {project.number}
            </span>
          </div>

          {/* Interactive Realistic Corrugated Shutter Door */}
          <button
            type="button"
            onClick={handleOpenShutter}
            aria-label={`Open shutter for ${project.title}`}
            className={`group relative z-10 flex h-full w-full flex-col justify-between border-0 p-0 text-left cursor-pointer transition-transform duration-[430ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              rollingUp ? "-translate-y-full" : "translate-y-0"
            }`}
          >
            {/* Corrugated Metallic Ribbed Slats */}
            <div className="garage-shutter-slats relative flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
              {/* Subtle Recessed Slat Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_8px_18px_rgba(0,0,0,0.28),inset_0_-8px_18px_rgba(0,0,0,0.25)]"
              />

              <div className="relative z-10 space-y-4">
                <h3
                  id={`bay-title-${project.slug}`}
                  className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors m-0 leading-tight"
                >
                  {project.title}
                </h3>

                <span className="chamfer-sm inline-block border border-[var(--color-border-strong)] bg-[var(--color-bg-solid)]/90 px-4 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-colors">
                  [ PRESS TO OPEN SHUTTER ]
                </span>
              </div>
            </div>

            {/* Heavy-Gauge Bottom Lock Bar + Chrome Handle + Keyway */}
            <div
              className="flex h-7 w-full items-center justify-between border-t border-[var(--color-border-strong)] px-4"
              style={{ backgroundColor: "var(--shutter-bar)" }}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)]"
              />
              <span
                aria-hidden="true"
                className="h-2 w-14 border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] shadow-inner"
              />
              <span
                aria-hidden="true"
                className="h-2 w-1 bg-[var(--color-text-muted)] opacity-50"
              />
            </div>
          </button>
        </div>

        {/* Right U-Channel Guide Rail */}
        <div
          aria-hidden="true"
          className="w-3 sm:w-3.5 shrink-0 border-l border-[var(--color-border-strong)] bg-[var(--shutter-rail)] flex flex-col justify-between py-4 items-center"
        >
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
          <span className="h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-45" />
        </div>
      </div>
    </article>
  );
}
