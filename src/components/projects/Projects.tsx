"use client";

import { useState } from "react";
import { LayoutList, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import Reveal from "@/components/shared/Reveal";
import ProjectCoverflow3D from "@/components/projects/ProjectCoverflow3D";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { cn } from "cn";

type FilterKey = "all" | "fullstack";
type ViewMode = "coverflow" | "list";

const filterOptions: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Full-Stack Projects" },
];

const matchesFilter = (project: (typeof projects)[number], filter: FilterKey) => {
  if (filter === "all") return true;
  return Boolean(project.serverUrl);
};

const Projects = () => {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("coverflow");
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleProjects = projects.filter((p) => matchesFilter(p, filter));
  const len = visibleProjects.length;

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    setActiveSlide(0);
  };

  const stepSlide = (delta: number) => {
    if (!len) return;
    setActiveSlide((prev) => (prev + delta + len) % len);
  };

  return (
    <section id="projects" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[#8b6ce6]/[0.08] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal delay={40} variant="blur">
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Featured{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#d8c7ff] to-[#8b6ce6] bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="pt-3 text-sm text-muted-foreground sm:text-base">
              A collection of web apps I&apos;ve designed, built, and shipped from scratch.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card/85 p-3 backdrop-blur-md sm:mt-10 sm:flex-row dark:border-white/10 dark:bg-[#111116]/85">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {filterOptions.map((opt) => {
                const count = projects.filter((p) => matchesFilter(p, opt.key)).length;
                const active = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleFilterChange(opt.key)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold tracking-wide transition-all",
                      active
                        ? "border border-[#a678f0]/40 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.2),0_6px_18px_rgba(139,108,230,0.3)]"
                        : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground"
                    )}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={cn(
                        "rounded-md px-1.5 py-0.5 text-[10px]",
                        active ? "bg-white/20 text-white" : "bg-foreground/5 text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {viewMode === "coverflow" ? (
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-4 py-2 text-xs font-bold text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <LayoutList className="size-3.5 text-[#b18cff]" />
                <span>All Projects</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setViewMode("coverflow")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#8b6ce6]/45 bg-[#8b6ce6]/15 px-4 py-2 text-xs font-bold text-foreground transition-all hover:bg-[#8b6ce6]/25"
              >
                <Sparkles className="size-3.5 text-[#b18cff]" />
                <span>Back to 3D</span>
              </button>
            )}
          </div>
        </Reveal>

        {viewMode === "coverflow" ? (
          <ProjectCoverflow3D
            items={visibleProjects}
            activeSlide={activeSlide}
            onSelectSlide={setActiveSlide}
            onStepSlide={stepSlide}
            onExploreAll={() => setViewMode("list")}
          />
        ) : (
          <ProjectGrid
            items={visibleProjects}
            onBackToCarousel={() => setViewMode("coverflow")}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
