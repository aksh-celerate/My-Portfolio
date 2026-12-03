"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

interface ProjectMediaFrameProps {
  slug: string;
  src: string;
  alt: string;
  caption?: string;
  themeTint: string;
  aspect?: "card" | "detail";
}

export function ProjectMediaFrame({
  slug,
  src,
  alt,
  caption,
  themeTint,
  aspect = "card",
}: ProjectMediaFrameProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Uniform visual grading tailored per supplied artifact so each integrates seamlessly with the UI
  const getFilterClass = () => {
    if (slug === "engine-tappet-noise") {
      // A2 white CAD sheet -> crisp dark architectural blueprint in Dark Mode; clean mineral drafting paper in Light Mode
      return isDark
        ? "invert-[0.92] hue-rotate-180 contrast-110 brightness-95"
        : "contrast-110 brightness-98 mix-blend-multiply";
    }
    if (slug === "intelli-speed-limiter") {
      // Flowchart -> neutralize bright blue gradient and unify into theme palette
      return isDark
        ? "invert-[0.9] hue-rotate-180 saturate-50 contrast-110"
        : "saturate-50 contrast-105 brightness-98";
    }
    // Formula Kart photo -> subtle editorial contrast and unified studio grade
    return isDark
      ? "contrast-105 saturate-90 brightness-95"
      : "contrast-105 saturate-90 brightness-100";
  };

  return (
    <figure className="m-0">
      <div
        className={`chamfer-md relative overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] ${
          aspect === "detail" ? "max-h-[540px]" : "aspect-[16/10]"
        }`}
      >
        {/* Subtle per-project theme tint layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
          style={{ backgroundColor: themeTint }}
        />

        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`block h-full w-full ${
            slug === "formula-kart" ? "object-cover" : "object-contain p-3 sm:p-4"
          } ${getFilterClass()}`}
        />
      </div>

      {caption && (
        <figcaption className="mt-2.5 font-mono-tech text-[11px] text-[var(--color-text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
