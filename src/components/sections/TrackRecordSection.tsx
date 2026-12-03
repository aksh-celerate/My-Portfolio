import { ArrowUpRight } from "lucide-react";
import { achievementsList, publicationsList } from "@/data/education";
import { InitiativesManualSection } from "@/components/sections/InitiativesManualSection";

export function TrackRecordSection() {
  return (
    <>
      {/* 05 / HONOURS */}
      <section
        id="recognition"
        aria-labelledby="recognition-heading"
        className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--color-border)] pb-6">
            <div>
              <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
                05 / WHERE HAVE I BEEN RECOGNISED FOR
              </span>
              <h2
                id="recognition-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
              >
                Honours.
              </h2>
            </div>
            <p className="font-body text-base sm:text-lg lg:text-[19px] text-[var(--color-text-secondary)] max-w-md m-0">
              Competition awards, national motorsport rankings, and academic standing.
            </p>
          </div>

          <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-bg-primary)]/90">
            {achievementsList.map((ach) => (
              <div
                key={ach.id}
                className="grid grid-cols-1 gap-3 p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-2 flex items-center gap-3">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-accent)]">
                    {ach.index}
                  </span>
                  <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    {ach.yearOrEvent}
                  </span>
                </div>
                <div className="lg:col-span-7">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text-primary)] m-0">
                    {ach.title}
                  </h3>
                  <p className="font-body text-base sm:text-lg text-[var(--color-text-secondary)] m-0 mt-1.5">
                    {ach.context}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <span className="border-l-2 border-[var(--color-accent)] bg-[var(--color-bg-secondary)] px-3.5 py-1.5 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.1em] text-[var(--color-text-primary)] inline-block">
                    {ach.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / PUBLISHED WORKS & CONFERENCE PRESENTATIONS */}
      <section
        id="publications"
        aria-labelledby="publications-heading"
        className="border-t border-[var(--color-border)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--color-border)] pb-6">
            <div>
              <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
                06 / RESEARCH &amp; CONFERENCE PRESENTATIONS
              </span>
              <h2
                id="publications-heading"
                className="font-display text-3xl sm:text-5xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
              >
                Published Works &amp; Conference Presentations.
              </h2>
            </div>
            <p className="font-body text-base sm:text-lg lg:text-[19px] text-[var(--color-text-secondary)] max-w-md m-0">
              Peer-reviewed journal publications and engineering conference
              presentations.
            </p>
          </div>

          <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-bg-primary)]/90">
            {publicationsList.map((pub) => (
              <div
                key={pub.index}
                className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3 flex flex-wrap items-center gap-3">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-accent)]">
                    {pub.index}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                      {pub.type}
                    </span>
                    {pub.identifier && (
                      <span className="font-mono-tech text-xs text-[var(--color-text-muted)]">
                        {pub.identifier}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="font-display text-lg sm:text-xl lg:text-[1.35rem] font-bold text-[var(--color-text-primary)] m-0 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="font-body text-base sm:text-lg text-[var(--color-text-secondary)] m-0 mt-1.5">
                    {pub.venue}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  {pub.url ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chamfer-sm inline-flex items-center gap-1.5 border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] px-4 py-2.5 font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text-primary)] transition-colors no-underline"
                    >
                      <span>Read Paper</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InitiativesManualSection />
    </>
  );
}
