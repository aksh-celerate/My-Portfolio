"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { flagshipProjects, otherProjects } from "@/data/projects";
import { GarageShutterBay } from "@/components/ui/GarageShutterBay";

export function WorkSection() {
  const [showOther, setShowOther] = useState(false);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[var(--color-border)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--color-border)] pb-6">
          <div>
            <span className="font-body text-sm sm:text-base font-bold uppercase tracking-[0.13em] text-[var(--color-accent)]">
              02 / WHAT HAVE I WORKED ON?
            </span>
            <h2
              id="work-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[var(--color-text-primary)] m-0 mt-2"
            >
              R&amp;D LABORATORIES.
            </h2>
          </div>
          <p className="font-body text-base sm:text-lg lg:text-[19px] text-[var(--color-text-secondary)] max-w-md m-0">
            Select any garage bay to roll the shutter open and enter the full
            project study.
          </p>
        </div>

        {/* 5 Garage Shutter Bays: 1 column mobile, 3 top + 2 bottom on desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
          {flagshipProjects.map((project, idx) => (
            <div
              key={project.slug}
              className={idx < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <GarageShutterBay project={project} />
            </div>
          ))}
        </div>

        {/* Additional Studies & Concepts (No skill chips, description aligned at utmost end) */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => setShowOther((s) => !s)}
            aria-expanded={showOther}
            className="chamfer-sm inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
          >
            <span>
              {showOther ? "Hide" : "View"} Additional Studies &amp; Concepts (
              {otherProjects.length})
            </span>
            {showOther ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {showOther && (
            <div className="mt-4 divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85">
              {otherProjects.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs font-bold text-[var(--color-accent)]">
                      {item.number}
                    </span>
                    <div>
                      <h4 className="text-lg sm:text-xl font-semibold text-[var(--color-text-primary)] m-0">
                        {item.title}
                      </h4>
                      <span className="font-mono-tech text-xs sm:text-sm text-[var(--color-text-muted)]">
                        {item.status}
                      </span>
                    </div>
                  </div>
                  <p className="lg:col-span-7 font-body text-base sm:text-lg text-[var(--color-text-secondary)] m-0 lg:text-right">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
