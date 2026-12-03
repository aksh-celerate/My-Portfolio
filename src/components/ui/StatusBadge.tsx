import type { ProjectStatus } from "@/data/projects";

export function StatusBadge({ status }: { status: ProjectStatus | string }) {
  const isAccent =
    status.toLowerCase().includes("research") ||
    status.toLowerCase().includes("prototype") ||
    status.toLowerCase().includes("motorsport");

  return (
    <span
      className={`chamfer-sm inline-flex items-center gap-2 border px-3.5 py-1.5 font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.12em] ${
        isAccent
          ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-text-primary)]"
          : "border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 ${
          isAccent ? "bg-[var(--color-accent)]" : "bg-[var(--color-text-muted)]"
        }`}
      />
      {status}
    </span>
  );
}
