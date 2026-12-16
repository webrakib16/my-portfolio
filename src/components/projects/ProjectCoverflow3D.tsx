"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Code2, ExternalLink, Layers } from "lucide-react";
import { projects } from "@/data/portfolio";
import { GithubIcon } from "@/components/shared/icons";
import { cn } from "cn";

type ProjectItem = (typeof projects)[number];

const getProjectCategory = (project: ProjectItem) =>
  project.serverUrl ? "Full-Stack" : "Frontend";

/**
 * 3D Coverflow perspective carousel for featured projects.
 */
const ProjectCoverflow3D = ({
  items,
  activeSlide,
  onSelectSlide,
  onStepSlide,
  onExploreAll,
}: {
  items: ProjectItem[];
  activeSlide: number;
  onSelectSlide: (idx: number) => void;
  onStepSlide: (delta: number) => void;
  onExploreAll: () => void;
}) => {
  const len = items.length;
  const safeIndex = Math.min(activeSlide, Math.max(0, len - 1));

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
    <div className="relative mt-8 sm:mt-12">
      {/* Ambient radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b6ce6]/12 blur-[130px]"
      />

      {/* Stage + side arrows */}
      <div className="relative mx-auto flex h-[545px] max-w-5xl items-center justify-center sm:h-[570px]">
        {len > 1 && (
          <button
            type="button"
            onClick={() => onStepSlide(-1)}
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
          {items.map((project, idx) => {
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
              transform = "translateX(-82%) translateZ(-110px) rotateY(46deg) scale(0.76)";
              zIndex = 20;
              opacity = 0.55;
            } else if (isRight) {
              transform = "translateX(82%) translateZ(-110px) rotateY(-46deg) scale(0.76)";
              zIndex = 20;
              opacity = 0.55;
            }

            return (
              <div
                key={project.title}
                onClick={!isCenter && isVisible ? () => onSelectSlide(idx) : undefined}
                role={!isCenter && isVisible ? "button" : undefined}
                tabIndex={!isCenter && isVisible ? 0 : undefined}
                aria-label={!isCenter && isVisible ? `Focus ${project.title}` : undefined}
                onKeyDown={
                  !isCenter && isVisible
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectSlide(idx);
                        }
                      }
                    : undefined
                }
                style={{
                  transform,
                  zIndex,
                  opacity,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease",
                }}
                className={cn(
                  "absolute w-[310px] sm:w-[375px]",
                  !isVisible && "pointer-events-none",
                  !isCenter && isVisible && "cursor-pointer hover:opacity-80"
                )}
              >
                <div
                  className={cn(
                    "rounded-[30px] p-[5px] transition-all duration-500",
                    isCenter
                      ? "border-2 border-[#8b6ce6]/75 bg-background/95 shadow-[0_0_45px_rgba(139,108,230,0.22),0_25px_65px_rgba(0,0,0,0.2)] dark:bg-[#0d0d11]/95 dark:shadow-[0_0_45px_rgba(139,108,230,0.28),0_25px_65px_rgba(0,0,0,0.8)]"
                      : "border border-border bg-background/85 shadow-xl dark:border-white/15 dark:bg-[#0d0d11]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
                  )}
                >
                  <article className="overflow-hidden rounded-[24px] border border-border bg-card p-4 sm:p-5 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#191921] dark:via-[#131319] dark:to-[#0e0e13]">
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

                    <div className="flex items-center justify-between gap-3 pt-4">
                      <h3 className="truncate text-xl font-extrabold text-foreground sm:text-[22px]">
                        {project.title}
                      </h3>
                      <span className="inline-flex shrink-0 items-center rounded-full border border-[#8b6ce6]/35 bg-[#8b6ce6]/10 px-2.5 py-0.5 text-xs font-bold text-[#b18cff]">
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

                    <p className="line-clamp-3 pt-3 text-xs leading-relaxed text-foreground/75 sm:text-[13px]">
                      {project.description}
                    </p>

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

        {len > 1 && (
          <button
            type="button"
            onClick={() => onStepSlide(1)}
            aria-label="Next project"
            className="absolute right-0 top-1/2 z-40 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6]/70 hover:bg-[#8b6ce6]/20 sm:right-2 dark:border-white/15 dark:bg-[#121217]/90 dark:hover:text-white"
          >
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>

      {/* Pagination dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((proj, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={proj.title}
              type="button"
              onClick={() => onSelectSlide(idx)}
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

      {/* Explore All CTA */}
      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={onExploreAll}
          className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-7 text-xs font-bold tracking-wide text-foreground transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6]/65 hover:bg-[#8b6ce6]/10"
        >
          <span>Explore All Projects</span>
          <ArrowRight className="size-3.5 text-[#b18cff] transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCoverflow3D;
