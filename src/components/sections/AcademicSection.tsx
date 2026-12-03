import { educationList } from "@/data/education";

export function AcademicSection() {
  return (
    <section
      id="academic-background"
      aria-labelledby="academic-heading"
      className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--color-border)] pb-4">
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              ACADEMIC BACKGROUND
            </span>
            <h2
              id="academic-heading"
              className="font-display text-2xl sm:text-4xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-1"
            >
              Education &amp; Credentials.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[var(--color-border)] border border-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
          {educationList.map((edu) => (
            <article
              key={edu.id}
              className="bg-[var(--color-bg-primary)]/90 p-5 sm:p-6 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono-tech text-[11px] font-semibold text-[var(--color-accent)]">
                    {edu.period}
                  </span>
                  {edu.metrics && (
                    <span className="font-mono-tech text-xs font-bold text-[var(--color-text-primary)]">
                      {edu.metrics}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--color-text-primary)] m-0">
                  {edu.institution}
                </h3>
                <p className="font-body text-sm text-[var(--color-text-secondary)] m-0 mt-1">
                  {edu.credential}
                </p>
              </div>
              {edu.notes.map((n) => (
                <p
                  key={n}
                  className="font-mono-tech text-[11px] text-[var(--color-text-muted)] m-0 pt-2 border-t border-[var(--color-border)]"
                >
                  {n}
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
