import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactSection() {
  const { email, linkedinUrl, resumeUrl, availabilityNote } = profile.contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-12 border-b border-[var(--color-border)] pb-8">
          <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
            08 / AND GET IN TOUCH
          </span>
          <h2
            id="contact-heading"
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
          >
            Let&apos;s Build Something That Moves
            <span className="text-[var(--color-accent)]">.</span>
          </h2>
          <p className="font-body text-base sm:text-lg lg:text-[19.5px] font-medium text-[var(--color-text-secondary)] max-w-3xl m-0 mt-4 leading-relaxed">
            {availabilityNote}
          </p>
        </div>

        {/* Clean 3-Card Contact Grid: Email, LinkedIn, Resume */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <a
            href={`mailto:${email}`}
            className="chamfer-sm group flex items-center justify-between gap-4 border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/85 hover:border-[var(--color-accent)] p-6 sm:p-7 transition-colors no-underline"
          >
            <div className="min-w-0">
              <div className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                EMAIL
              </div>
              <div className="mt-2 flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[var(--color-text-primary)] break-all">
                <Mail size={18} className="shrink-0" />
                <span>{email}</span>
              </div>
            </div>
            <ArrowUpRight
              size={20}
              className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors"
            />
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer-sm group flex items-center justify-between gap-4 border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/85 hover:border-[var(--color-accent)] p-6 sm:p-7 transition-colors no-underline"
          >
            <div className="min-w-0">
              <div className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                LINKEDIN
              </div>
              <div className="mt-2 text-base sm:text-lg font-semibold text-[var(--color-text-primary)]">
                linkedin.com/in/akshay-p-raj
              </div>
            </div>
            <ArrowUpRight
              size={20}
              className="shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors"
            />
          </a>

          <a
            href={resumeUrl}
            download="Akshay-P-Raj-CV.pdf"
            className="chamfer-sm group flex items-center justify-between gap-4 border border-[var(--color-accent)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] p-6 sm:p-7 transition-colors no-underline"
          >
            <div>
              <div className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] opacity-90">
                CURRICULUM VITAE (PDF)
              </div>
              <div className="mt-2 text-base sm:text-lg font-bold">
                Download Resume — Akshay P. Raj
              </div>
            </div>
            <Download size={20} className="shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
