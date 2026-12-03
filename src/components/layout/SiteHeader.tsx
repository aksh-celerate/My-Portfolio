"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SkodaRotaryToggle } from "@/components/theme/SkodaRotaryToggle";

const quickLinks = [
  { num: "01", label: "Who", href: "/#who-am-i" },
  { num: "02", label: "Garage", href: "/#work" },
  { num: "03", label: "Where", href: "/#experience" },
  { num: "08", label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-bg-primary)]/88 backdrop-blur-md border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-4 sm:px-8">
        {/* Brand appears quietly once scrolled past the pure opening screen */}
        <Link
          href="/"
          className={`flex items-center gap-2.5 text-[var(--color-text-primary)] no-underline transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          tabIndex={scrolled ? 0 : -1}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 bg-[var(--color-accent)]"
          />
          <span className="font-display text-base font-extrabold lowercase tracking-[-0.02em] text-[var(--color-accent)]">
            akshay
          </span>
        </Link>

        {/* Minimal Split Links appear quietly on scroll; zero clutter on initial un-scrolled Hero */}
        <nav
          aria-label="Section navigation"
          className={`hidden md:flex items-center border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-sm transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {quickLinks.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={scrolled ? 0 : -1}
              className={`flex items-center gap-2 px-4 py-2 font-mono-tech text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-accent-soft)] transition-colors ${
                idx > 0 ? "border-l border-[var(--color-border)]" : ""
              }`}
            >
              <span className="text-xs font-bold text-[var(--color-accent)]">
                {item.num}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Skoda Headlamp 3-Position Rotary Toggle (Always accessible at top-right) */}
        <div className="ml-auto md:ml-0">
          <SkodaRotaryToggle />
        </div>
      </div>
    </header>
  );
}
