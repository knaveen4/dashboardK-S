"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type ThemeMode = "light" | "dark";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light"; // SSR default
  try {
    const stored = window.localStorage.getItem("app-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function applyThemeToDocument(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement; // <html>
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem("app-theme", theme);
    } catch {}
  }, [theme]);

  // Keep in sync if OS preference changes and user hasn't explicitly set stored value
  useEffect(() => {
    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const listener = (e: MediaQueryListEvent) => {
      const stored = window.localStorage.getItem("app-theme");
      if (stored !== "light" && stored !== "dark") {
        setThemeState(e.matches ? "dark" : "light");
      }
    };
    if (mql && mql.addEventListener) mql.addEventListener("change", listener);
    return () => {
      if (mql && mql.removeEventListener) mql.removeEventListener("change", listener);
    };
  }, []);

  const api = useMemo<ThemeContextType>(() => ({
    theme,
    setTheme: (mode: ThemeMode) => setThemeState(mode),
    toggleTheme: () => setThemeState((m) => (m === "dark" ? "light" : "dark")),
  }), [theme]);

  return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}