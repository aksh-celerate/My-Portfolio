import type { Metadata } from "next";
import { Syne, Instrument_Sans, JetBrains_Mono, Yellowtail } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { WelcomeChime } from "@/components/audio/WelcomeChime";
import "./globals.css";

const syne = Syne({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const yellowtail = Yellowtail({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-carrera",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akshay's Portfolio",
  description:
    "Mechanical Engineer specialising in automotive engineering, product development, vehicle systems, and applied research.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${syne.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} ${yellowtail.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Global Brushed Metallic Texture Background + Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-studio-texture"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-ashy-grid"
        />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <WelcomeChime />
          <div className="relative z-10 flex min-h-full flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
