import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { LiquidGlassCarousel } from "@/components/ui/LiquidGlassCarousel";

export function WhoAmISection() {
  return (
    <section
      id="who-am-i"
      aria-labelledby="who-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div>
          <span className="inline-block font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
            01 / WHO AM I?
          </span>
          <h2
            id="who-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
          >
            EXPLORING. LEARNING. ENGINEERING.
          </h2>
        </div>

        <LiquidGlassCarousel />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <p className="font-body text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-[-0.015em] leading-[1.42] text-[var(--color-text-primary)] m-0">
              {profile.aboutParagraphs[0]}
            </p>

            <div>
              <a
                href={profile.contact.resumeUrl}
                download="Akshay-P-Raj-CV.pdf"
                className="chamfer-sm inline-flex items-center gap-2.5 border border-[var(--color-accent)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] px-6 py-3.5 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-colors no-underline shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
              >
                <Download size={16} />
                <span>Download My Resume</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {profile.aboutParagraphs.slice(1).map((para, idx) => (
              <p
                key={idx}
                className="font-body text-base sm:text-lg lg:text-[1.1875rem] font-medium tracking-[-0.005em] leading-[1.74] text-[var(--color-text-secondary)] m-0"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatIDoSection() {
  return (
    <section
      id="what-i-do"
      aria-labelledby="what-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[var(--color-border)] pb-6">
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              04 / WHAT DO I DO?
            </span>
            <h2
              id="what-heading"
              className="font-display text-3xl sm:text-5xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
            >
              From Concept To Test Track.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md m-0">
            Connecting CAD/FEA geometry, shop-floor assembly, instrumentation,
            and data workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[var(--color-border)] border border-[var(--color-border)] md:grid-cols-3">
          {profile.whatIDoPillars.map((pillar) => (
            <article
              key={pillar.index}
              className="bg-[var(--color-bg-primary)]/90 p-6 sm:p-8 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="font-mono-tech text-xs font-bold text-[var(--color-accent)]">
                  {"//"} {pillar.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text-primary)] m-0 mt-3">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] m-0 leading-relaxed">
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
