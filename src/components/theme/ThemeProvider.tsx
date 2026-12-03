"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type ThemePreference = "dark" | "light" | "auto";
export type ResolvedTheme = "dark" | "light";

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  preference: "dark",
  resolvedTheme: "dark",
  cycleTheme: () => {},
});

const SESSION_KEY = "portfolio-theme-session";
const LEGACY_LOCAL_KEY = "portfolio-theme-pref";
const THEME_EVENT = "portfolio-theme-pref-change";

function getSystemTimeTheme(): ResolvedTheme {
  const hour = new Date().getHours();
  // Daytime: 06:00 to 17:59 -> light; Nighttime: 18:00 to 05:59 -> dark
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function readSessionPreference(): ThemePreference {
  if (typeof window === "undefined") return "dark";
  try {
    // Clear any legacy localStorage override ("light" / "auto") so visits default strictly to "dark"
    if (window.localStorage.getItem(LEGACY_LOCAL_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_LOCAL_KEY);
    }
    const saved = window.sessionStorage.getItem(
      SESSION_KEY
    ) as ThemePreference | null;
    if (saved === "dark" || saved === "light" || saved === "auto") {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "dark";
}

function subscribeThemePreference(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribeThemePreference,
    readSessionPreference,
    () => "dark"
  );
  const [autoTheme, setAutoTheme] = useState<ResolvedTheme>("dark");

  // Re-evaluate system clock periodically only when user explicitly selects "auto"
  useEffect(() => {
    if (preference !== "auto") return;
    const interval = window.setInterval(() => {
      setAutoTheme(getSystemTimeTheme());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [preference]);

  const resolvedTheme: ResolvedTheme =
    preference === "auto"
      ? typeof window === "undefined"
        ? autoTheme
        : getSystemTimeTheme()
      : preference;

  // Keep DOM attribute synchronized with resolved theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", resolvedTheme);
  }, [resolvedTheme]);

  const cycleTheme = () => {
    const prev = readSessionPreference();
    const next: ThemePreference =
      prev === "dark" ? "light" : prev === "light" ? "auto" : "dark";
    try {
      window.sessionStorage.setItem(SESSION_KEY, next);
    } catch {
      // Ignore storage errors
    }
    if (next === "auto") {
      setAutoTheme(getSystemTimeTheme());
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
