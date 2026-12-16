"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Command,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  User,
} from "lucide-react";
import { cn } from "cn";

const sections = [
  { id: "home", label: "Home", Icon: Home },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "skills", label: "Skills", Icon: Layers },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "contact", label: "Contact", Icon: Mail },
];

/**
 * Floating vertical glassmorphic sidebar for Home sections with
 * prev/next pagination, About page link, and Command Palette trigger.
 */
const SectionSidebar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          const idx = sections.findIndex((s) => s.id === visible.target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    const target = document.getElementById(sections[clamped].id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveIndex(clamped);
    }
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <aside
      aria-label="Section navigation sidebar"
      className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-border bg-card/85 p-2 shadow-[0_12px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl lg:flex xl:left-5 dark:border-white/10 dark:bg-[#111116]/85 dark:shadow-[0_14px_40px_rgba(0,0,0,0.6)]"
    >
      {/* Page counter */}
      <span className="px-1 pt-0.5 text-[10px] font-extrabold tracking-widest text-[#c9b8ff]">
        {String(activeIndex + 1).padStart(2, "0")}
        <span className="text-muted-foreground/60">/{String(sections.length).padStart(2, "0")}</span>
      </span>

      {/* Previous section pagination */}
      <button
        type="button"
        onClick={() => scrollTo(activeIndex - 1)}
        disabled={activeIndex === 0}
        aria-label="Previous section"
        className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/15 hover:text-white disabled:pointer-events-none disabled:opacity-30"
      >
        <ChevronUp className="size-3.5" />
      </button>

      {/* Section rail */}
      <nav className="flex flex-col items-center gap-1.5 py-1">
        {sections.map(({ id, label, Icon }, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Jump to ${label}`}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "group relative grid size-9 place-items-center rounded-xl transition-all duration-300",
                isActive
                  ? "border border-[#8b6ce6]/60 bg-[#8b6ce6]/20 text-[#8b6ce6] shadow-[0_0_16px_rgba(139,108,230,0.22)] dark:text-white"
                  : "border border-transparent text-muted-foreground hover:border-border hover:bg-foreground/[0.05] hover:text-foreground"
              )}
            >
              <Icon className="size-4 transition-transform duration-300 group-hover:scale-110" />

              {/* Hover label pill */}
              <span className="pointer-events-none absolute left-12 flex items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-1.5 text-xs font-bold tracking-wider whitespace-nowrap text-foreground uppercase opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1.5 dark:border-white/15 dark:bg-[#121217]/95">
                <span className="text-[10px] text-[#b18cff]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Next section pagination */}
      <button
        type="button"
        onClick={() => scrollTo(activeIndex + 1)}
        disabled={activeIndex === sections.length - 1}
        aria-label="Next section"
        className="grid size-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/15 hover:text-white disabled:pointer-events-none disabled:opacity-30"
      >
        <ChevronDown className="size-3.5" />
      </button>

      <div className="my-0.5 h-px w-6 bg-white/10" />

      {/* Dedicated About Page shortcut */}
      <Link
        href="/about"
        aria-label="Open About Me page"
        className="group relative grid size-9 place-items-center rounded-xl border border-border bg-foreground/[0.03] text-muted-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/15 hover:text-foreground"
      >
        <User className="size-4" />
        <span className="pointer-events-none absolute left-12 rounded-xl border border-border bg-card/95 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-foreground opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1.5 dark:border-white/15 dark:bg-[#121217]/95">
          About Page
        </span>
      </Link>

      {/* Command Palette shortcut */}
      <button
        type="button"
        onClick={openCommandPalette}
        aria-label="Search Me"
        className="group relative grid size-9 place-items-center rounded-xl border border-border bg-foreground/[0.04] text-[#8b6ce6] transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/15 hover:text-foreground dark:text-[#c9b8ff]"
      >
        <Command className="size-4" />
        <span className="pointer-events-none absolute left-12 rounded-xl border border-border bg-card/95 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-foreground opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1.5 dark:border-white/15 dark:bg-[#121217]/95">
          Search Me (Ctrl+K)
        </span>
      </button>
    </aside>
  );
};

export default SectionSidebar;
