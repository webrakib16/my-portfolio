"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { GithubIcon } from "@/components/icons";
import { cn } from "cn";

type FilterKey = "all" | "fullstack" | "api";
type ViewMode = "coverflow" | "grid";

const filterOptions: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All Projects" },
  { key: "fullstack", label: "Full-Stack & Auth" },
  { key: "api", label: "REST API & UI" },
];

const matchesFilter = (project: (typeof projects)[number], filter: FilterKey) => {
  if (filter === "all") return true;
  if (filter === "fullstack") {
    return Boolean(project.serverUrl) || project.tech.includes("Better Auth");
  }
  return project.tech.includes("REST API") || project.tech.includes("Context API");
};

const getProjectCategory = (project: (typeof projects)[number]) =>
  project.serverUrl ? "Full-Stack" : "Frontend";

const Projects = () => {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("coverflow");
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleProjects = projects.filter((p) => matchesFilter(p, filter));
  const len = visibleProjects.length;
  const safeIndex = Math.min(activeSlide, Math.max(0, len - 1));

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    setActiveSlide(0);
  };

  const stepSlide = (delta: number) => {
    if (!len) return;
    setActiveSlide((prev) => (prev + delta + len) % len);
  };

  const getRelativeOffset = (idx: number) => {
    if (len <= 1) return 0;
    let diff = idx - safeIndex;
    if (len >= 3) {
      if (diff > len / 2) diff -= len;
      if (diff < -len / 2) diff += len;
    }
    return diff;
  };

  return (
    <section id="projects" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[#8b6ce6]/[0.08] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase dark:border-white/15 dark:bg-white/[0.04]">
              <FolderGit2 className="size-3.5 text-[#b18cff]" />
              My Work
            </span>
          </Reveal>

          <Reveal delay={80} variant="blur">
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Featured{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#d8c7ff] to-[#8b6ce6] bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="pt-3 text-sm text-muted-foreground sm:text-base">
              Real applications, from concept to deployment — live and open-source.
            </p>
          </Reveal>
        </div>

        {/* Filter & View Mode Toolbar */}
        <Reveal delay={200}>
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

            <div className="inline-flex rounded-xl border border-border bg-secondary/60 p-1 dark:border-white/10 dark:bg-white/[0.03]">
              <button
                type="button"
                onClick={() => setViewMode("coverflow")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                  viewMode === "coverflow"
                    ? "bg-[#8b6ce6]/20 text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Sparkles className="size-3.5 text-[#b18cff]" />
                3D Carousel
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                  viewMode === "grid"
                    ? "bg-[#8b6ce6]/20 text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGrid className="size-3.5 text-[#b18cff]" />
                All Grid
              </button>
            </div>
          </div>
        </Reveal>

        {viewMode === "coverflow" ? (
          /* 3D Coverflow Perspective Stage */
          <div className="relative mt-8 sm:mt-12">
            {/* Ambient radial glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b6ce6]/12 blur-[130px]"
            />

            {/* Stage + side arrows */}
            <div className="relative mx-auto flex h-[545px] max-w-5xl items-center justify-center sm:h-[570px]">
              {/* Left arrow */}
              {len > 1 && (
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous project"
                  className="absolute left-0 top-1/2 z-40 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6]/70 hover:bg-[#8b6ce6]/20 sm:left-2 dark:border-white/15 dark:bg-[#121217]/90 dark:hover:text-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              {/* 3D Perspective Container */}
              <div
                className="relative flex h-full w-full items-center justify-center overflow-visible"
                style={{ perspective: "1300px" }}
              >
                {visibleProjects.map((project, idx) => {
                  const diff = getRelativeOffset(idx);
                  const isCenter = diff === 0;
                  const isLeft = diff === -1;
                  const isRight = diff === 1;
                  const isVisible = isCenter || isLeft || isRight;

                  let transform = "translateX(0%) translateZ(-240px) scale(0.65)";
                  let zIndex = 10;
                  let opacity = 0;

                  if (isCenter) {
                    transform = "translateX(0%) translateZ(0px) rotateY(0deg) scale(1)";
                    zIndex = 30;
                    opacity = 1;
                  } else if (isLeft) {
                    transform =
                      "translateX(-82%) translateZ(-110px) rotateY(46deg) scale(0.76)";
                    zIndex = 20;
                    opacity = 0.55;
                  } else if (isRight) {
                    transform =
                      "translateX(82%) translateZ(-110px) rotateY(-46deg) scale(0.76)";
                    zIndex = 20;
                    opacity = 0.55;
                  }

                  return (
                    <div
                      key={project.title}
                      onClick={!isCenter && isVisible ? () => setActiveSlide(idx) : undefined}
                      role={!isCenter && isVisible ? "button" : undefined}
                      tabIndex={!isCenter && isVisible ? 0 : undefined}
                      aria-label={!isCenter && isVisible ? `Focus ${project.title}` : undefined}
                      onKeyDown={
                        !isCenter && isVisible
                          ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveSlide(idx);
                            }
                          }
                          : undefined
                      }
                      style={{
                        transform,
                        zIndex,
                        opacity,
                        transformStyle: "preserve-3d",
                        transition:
                          "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease",
                      }}
                      className={cn(
                        "absolute w-[310px] sm:w-[375px]",
                        !isVisible && "pointer-events-none",
                        !isCenter && isVisible && "cursor-pointer hover:opacity-80"
                      )}
                    >
                      {/* Outer adaptive double-frame */}
                      <div
                        className={cn(
                          "rounded-[30px] p-[5px] transition-all duration-500",
                          isCenter
                            ? "border-2 border-[#8b6ce6]/75 bg-background/95 shadow-[0_0_45px_rgba(139,108,230,0.22),0_25px_65px_rgba(0,0,0,0.2)] dark:bg-[#0d0d11]/95 dark:shadow-[0_0_45px_rgba(139,108,230,0.28),0_25px_65px_rgba(0,0,0,0.8)]"
                            : "border border-border bg-background/85 shadow-xl dark:border-white/15 dark:bg-[#0d0d11]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
                        )}
                      >
                        <article className="overflow-hidden rounded-[24px] border border-border bg-card p-4 sm:p-5 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#191921] dark:via-[#131319] dark:to-[#0e0e13]">
                          {/* Top image box */}
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-[#09090d] dark:border-white/10">
                            <Image
                              src={project.image}
                              alt={`${project.title} — ${project.subtitle}`}
                              fill
                              sizes="(max-width: 640px) 280px, 340px"
                              className={cn(
                                "object-contain transition-transform duration-700",
                                isCenter && "hover:scale-[1.03]"
                              )}
                            />

                            {/* Top-right circular external icon */}
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live site`}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/35"
                            >
                              <ExternalLink className="size-3.5" />
                            </a>
                          </div>

                          {/* Title + right category row */}
                          <div className="flex items-center justify-between gap-3 pt-4">
                            <h3 className="truncate text-xl font-extrabold text-foreground sm:text-[22px]">
                              {project.title}
                            </h3>
                            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#b18cff]">
                              <span className="size-1.5 rounded-full bg-[#b18cff]" />
                              {getProjectCategory(project)}
                            </span>
                          </div>

                          {/* 2 compact icon metadata lines */}
                          <div className="space-y-1.5 pt-2.5 text-xs text-muted-foreground">
                            <p className="flex items-center gap-2 truncate">
                              <Layers className="size-3.5 shrink-0 text-[#b18cff]" />
                              <span className="truncate">{project.subtitle}</span>
                            </p>
                            <p className="flex items-center gap-2 truncate">
                              <Code2 className="size-3.5 shrink-0 text-[#b18cff]" />
                              <span className="truncate">
                                {project.tech.slice(0, 4).join(" · ")}
                              </span>
                            </p>
                          </div>

                          {/* Short description */}
                          <p className="line-clamp-3 pt-3 text-xs leading-relaxed text-foreground/75 sm:text-[13px]">
                            {project.description}
                          </p>

                          {/* Primary full-width luxury gradient pill CTA */}
                          <div className="pt-4">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] text-sm font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_8px_24px_-4px_rgba(139,108,230,0.45)] transition-all hover:from-[#9779ed] hover:to-[#7452cf] hover:shadow-[0_1px_0_inset_rgba(255,255,255,0.28),0_12px_30px_-4px_rgba(139,108,230,0.6)] active:scale-[0.98]"
                            >
                              <span>View Live Site</span>
                              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                          </div>

                          {/* GitHub links */}
                          <div className="mt-3 flex items-center justify-center gap-4 border-t border-border pt-2.5 text-[11px] font-semibold text-muted-foreground dark:border-white/10">
                            <a
                              href={project.clientUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                            >
                              <GithubIcon className="size-3.5 text-[#b18cff]" />
                              Client Repo
                            </a>
                            {project.serverUrl && (
                              <a
                                href={project.serverUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                              >
                                <GithubIcon className="size-3.5 text-[#b18cff]" />
                                Server Repo
                              </a>
                            )}
                          </div>
                        </article>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right arrow */}
              {len > 1 && (
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next project"
                  className="absolute right-0 top-1/2 z-40 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6]/70 hover:bg-[#8b6ce6]/20 sm:right-2 dark:border-white/15 dark:bg-[#121217]/90 dark:hover:text-white"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            {/* Pagination dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {visibleProjects.map((proj, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show ${proj.title}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      isActive
                        ? "w-7 bg-[#8b6ce6] shadow-[0_0_12px_rgba(139,108,230,0.75)] dark:bg-[#a678f0]"
                        : "w-2 bg-foreground/20 hover:bg-foreground/40"
                    )}
                  />
                );
              })}
            </div>

            {/* Outlined CTA button below pagination */}
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-7 text-xs font-bold tracking-wide text-foreground transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6]/65 hover:bg-[#8b6ce6]/10"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="size-3.5 text-[#b18cff] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        ) : (
          /* All Grid Mode */
          <div className="mt-8 sm:mt-10">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {visibleProjects.map((project, i) => (
                <Reveal key={project.title} delay={i * 100} variant="scale" className="h-full">
                  <SpotlightCard
                    variant="default"
                    dotGrid
                    maxTilt={7}
                    className="flex h-full flex-col border-[#8b6ce6]/40 p-1.5"
                  >
                    <article className="flex h-full flex-col rounded-[20px] border border-border bg-card p-4 sm:p-5 dark:border-white/10 dark:bg-[#121218]/95">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-[#09090d] dark:border-white/10">
                        <Image
                          src={project.image}
                          alt={`${project.title} — ${project.subtitle}`}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 380px"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6]"
                        >
                          <ExternalLink className="size-3.5" />
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-4">
                        <h3 className="text-xl font-extrabold text-foreground">
                          {project.title}
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#b18cff]">
                          <span className="size-1.5 rounded-full bg-[#b18cff]" />
                          {getProjectCategory(project)}
                        </span>
                      </div>

                        <div className="space-y-1.5 pt-2.5 text-xs text-muted-foreground">
                          <p className="flex items-center gap-2 truncate">
                            <Layers className="size-3.5 shrink-0 text-[#b18cff]" />
                            <span className="truncate">{project.subtitle}</span>
                          </p>
                          <p className="flex items-center gap-2 truncate">
                            <Code2 className="size-3.5 shrink-0 text-[#b18cff]" />
                            <span className="truncate">{project.tech.slice(0, 4).join(" · ")}</span>
                          </p>
                        </div>

                        <p className="pt-3 text-xs leading-relaxed text-foreground/75 sm:text-[13px]">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-4">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-border bg-secondary/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground dark:border-white/10 dark:bg-white/[0.04]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto pt-5">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] text-xs font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_6px_20px_-4px_rgba(139,108,230,0.4)] transition-all hover:from-[#9779ed] hover:to-[#7452cf]"
                          >
                            <span>View Live Site</span>
                            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                          </a>
                          <div className="mt-3 flex items-center justify-center gap-4 border-t border-border pt-2.5 text-[11px] font-semibold text-muted-foreground dark:border-white/10">
                            <a
                              href={project.clientUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-foreground"
                            >
                              <GithubIcon className="size-3.5 text-[#b18cff]" />
                              Client Repo
                            </a>
                            {project.serverUrl && (
                              <a
                                href={project.serverUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-foreground"
                              >
                                <GithubIcon className="size-3.5 text-[#b18cff]" />
                                Server Repo
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </SpotlightCard>
                  </Reveal>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setViewMode("coverflow")}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-7 text-xs font-bold tracking-wide text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12"
              >
                <Sparkles className="size-3.5 text-[#b18cff]" />
                <span>Back to 3D Carousel</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
