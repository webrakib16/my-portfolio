"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "cn";

const THEME_EVENT = "portfolio-theme-change";

const subscribe = (callback: () => void) => {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

const getSnapshot = () => {
  if (typeof document === "undefined") return true;
  return document.documentElement.classList.contains("dark");
};

const getServerSnapshot = () => true;

/**
 * Sleek Dark / Light mode toggle button with animated Sun / Moon transition.
 */
const ThemeToggle = ({ className }: { className?: string }) => {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    try {
      if (window.localStorage.getItem("theme") === "light") {
        document.documentElement.classList.remove("dark");
        window.dispatchEvent(new Event(THEME_EVENT));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggle = () => {
    const nextDark = !isDark;
    const root = document.documentElement;
    if (nextDark) {
      root.classList.add("dark");
      window.localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("theme", "light");
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "group relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-full border border-border bg-card/70 px-3.5 text-xs font-bold tracking-wider text-foreground shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8b6ce6]/60 hover:shadow-[0_6px_20px_rgba(139,108,230,0.2)] active:translate-y-0",
        className
      )}
    >
      <span className="relative grid size-4 place-items-center">
        <Sun
          className={cn(
            "absolute size-4 text-[#8b6ce6] transition-all duration-300",
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          )}
        />
        <Moon
          className={cn(
            "absolute size-4 text-[#b18cff] transition-all duration-300",
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          )}
        />
      </span>
      <span className="hidden uppercase sm:inline">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
};

export default ThemeToggle;

