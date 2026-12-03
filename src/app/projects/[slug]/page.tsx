import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { flagshipProjects, getProjectBySlug } from "@/data/projects";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProjectBannerVideo } from "@/components/ui/ProjectBannerVideo";

export async function generateStaticParams() {
  return flagshipProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Akshay's Portfolio" };
  }
  return {
    title: `${project.number} ${project.shortTitle} | Akshay's Portfolio`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = flagshipProjects.findIndex((p) => p.slug === slug);
  const prevProject =
    currentIdx > 0 ? flagshipProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx < flagshipProjects.length - 1
      ? flagshipProjects[currentIdx + 1]
      : null;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 pt-20 pb-20">
        {/* Full-Width Seamless Banner Video (No browser player controls; Projects 01..04 only) */}
        {project.bannerVideo && (
          <ProjectBannerVideo
            src={project.bannerVideo.src}
            canUnmute={project.bannerVideo.canUnmute}
            label={project.bannerVideo.label}
            objectPosition={project.bannerVideo.objectPosition}
          />
        )}

        <div className="mx-auto max-w-[1220px] px-4 sm:px-8 pt-8 sm:pt-10">
          {/* Return to Bay Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
            <Link
              href={`/#bay-${project.slug}`}
              className="chamfer-sm inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent)] px-4 py-2 font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-text-primary)] transition-colors no-underline"
            >
              <ArrowLeft size={15} />
              <span>Return to Bay {project.number}</span>
            </Link>
            <span
              className="font-display text-2xl font-bold"
              style={{ color: project.themeAccent }}
            >
              BAY {project.number}
            </span>
          </div>

          {/* Highlighted Wins Banner at Top */}
          {project.wins && project.wins.length > 0 && (
            <section
              aria-label="Key Competition Wins"
              className="mb-10 border-l-4 border-[var(--color-accent)] border border-[var(--color-border-strong)] bg-[var(--color-accent-soft)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-2.5 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-accent)] mb-4">
                <Trophy size={17} />
                <span>Competition Wins &amp; Recognition</span>
              </div>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {project.wins.map((win) => (
                  <li
                    key={win}
                    className="font-display text-lg sm:text-xl lg:text-[1.4rem] font-bold text-[var(--color-text-primary)] flex items-start gap-3 leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-2 w-2 shrink-0 bg-[var(--color-accent)]"
                    />
                    <span>{win}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Project Title & Status Badge Header (Role line removed cleanly per feedback) */}
          <header className="mb-12 space-y-5 border-b border-[var(--color-border)] pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase text-[var(--color-text-primary)] m-0 leading-[1.02]">
              {project.title}
            </h1>
          </header>

          {/* Main Project Portfolio Sections */}
          <div className="space-y-10 mb-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <section
                aria-labelledby="overview-heading"
                className="lg:col-span-7 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 p-6 sm:p-8 space-y-6"
              >
                <h2
                  id="overview-heading"
                  className="font-display text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] m-0 border-b border-[var(--color-border)] pb-3"
                >
                  Project Overview
                </h2>
                <div className="space-y-4">
                  {project.overview.map((para, i) => (
                    <p
                      key={i}
                      className="font-body text-base sm:text-lg lg:text-[19px] font-medium text-[var(--color-text-secondary)] m-0 leading-[1.74]"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Engineering & Working */}
                <div className="pt-6 border-t border-[var(--color-border)] space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] m-0">
                    Engineering &amp; Working
                  </h2>
                  <ul className="space-y-3 list-none m-0 p-0">
                    {project.engineeringWorking.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-body text-base sm:text-lg lg:text-[18.5px] text-[var(--color-text-secondary)] leading-[1.68]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 bg-[var(--color-accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Development & Validation */}
                <div className="pt-6 border-t border-[var(--color-border)] space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] m-0">
                    Development &amp; Validation
                  </h2>
                  {project.developmentValidation.map((para, i) => (
                    <p
                      key={i}
                      className="font-body text-base sm:text-lg lg:text-[18.5px] text-[var(--color-text-secondary)] m-0 leading-[1.72]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              {/* Right Column: Key Specifications Table + Technical Stack */}
              <aside className="lg:col-span-5 space-y-8">
                {/* Key Specifications Table */}
                <section
                  aria-labelledby="specs-heading"
                  className="border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 p-6 sm:p-8"
                >
                  <h2
                    id="specs-heading"
                    className="font-display text-2xl font-bold uppercase text-[var(--color-text-primary)] m-0 border-b border-[var(--color-border)] pb-3 mb-4"
                  >
                    Key Specifications
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-[var(--color-border-strong)]">
                          <th
                            scope="col"
                            className="py-2.5 pr-4 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]"
                          >
                            Parameter
                          </th>
                          <th
                            scope="col"
                            className="py-2.5 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]"
                          >
                            Details
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border)]">
                        {project.specs.map((spec) => (
                          <tr key={spec.label}>
                            <td className="py-3.5 pr-4 font-mono-tech text-xs sm:text-sm font-semibold text-[var(--color-text-muted)] align-top">
                              {spec.label}
                            </td>
                            <td className="py-3.5 font-body text-base sm:text-[17.5px] font-medium text-[var(--color-text-primary)] align-top">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Technical Stack */}
                <section
                  aria-labelledby="stack-heading"
                  className="border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 p-6 sm:p-8 space-y-4"
                >
                  <h2
                    id="stack-heading"
                    className="font-display text-2xl font-bold uppercase text-[var(--color-text-primary)] m-0 border-b border-[var(--color-border)] pb-3"
                  >
                    Technical Stack
                  </h2>
                  <dl className="divide-y divide-[var(--color-border)] m-0">
                    {project.technicalStack.map((item) => (
                      <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                        <dt className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                          {item.label}
                        </dt>
                        <dd className="font-body text-base sm:text-lg font-medium text-[var(--color-text-primary)] m-0 mt-1">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </aside>
            </div>

            {/* Outcome & Recognition (Only rendered when non-empty) */}
            {project.outcomeRecognition.length > 0 && (
              <section
                aria-labelledby="outcome-heading"
                className="border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 p-6 sm:p-8 space-y-4"
              >
                <h2
                  id="outcome-heading"
                  className="font-display text-2xl sm:text-3xl font-bold uppercase text-[var(--color-text-primary)] m-0 border-b border-[var(--color-border)] pb-3"
                >
                  Outcome &amp; Recognition
                </h2>
                <ul className="space-y-2.5 list-none m-0 p-0">
                  {project.outcomeRecognition.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 font-body text-base sm:text-lg lg:text-[18.5px] font-medium text-[var(--color-text-primary)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-2 w-2 shrink-0 bg-[var(--color-accent)]"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Bay Pagination */}
          <nav
            aria-label="Case study pagination"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[var(--color-border)] pt-8"
          >
            <div>
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="chamfer-sm block border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-secondary)] p-5 transition-colors no-underline"
                >
                  <div className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--color-text-muted)] flex items-center gap-2">
                    <ArrowLeft size={14} />
                    <span>Previous ({prevProject.number})</span>
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text-primary)] mt-1">
                    {prevProject.shortTitle}
                  </div>
                </Link>
              )}
            </div>

            <div>
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="chamfer-sm block border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-secondary)] p-5 sm:text-right transition-colors no-underline"
                >
                  <div className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--color-text-muted)] flex items-center sm:justify-end gap-2">
                    <span>Next ({nextProject.number})</span>
                    <ArrowRight size={14} />
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text-primary)] mt-1">
                    {nextProject.shortTitle}
                  </div>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
