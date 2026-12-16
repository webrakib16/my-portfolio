"use client";

import Image from "next/image";
import { ExternalLink, Eye, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import Reveal from "@/components/shared/Reveal";
import SpotlightCard from "@/components/shared/SpotlightCard";
import { GithubIcon } from "@/components/shared/icons";

type ProjectItem = (typeof projects)[number];

const getProjectCategory = (project: ProjectItem) =>
  project.serverUrl ? "Full-Stack" : "Frontend";

/**
 * Horizontal list-card layout shown when "Explore All Projects" or "All Projects" is active.
 */
const ProjectGrid = ({
  items,
  onBackToCarousel,
}: {
  items: ProjectItem[];
  onBackToCarousel: () => void;
}) => {
  return (
    <div className="mt-8 space-y-5 sm:mt-10">
      {items.map((project, i) => (
        <Reveal key={project.title} delay={i * 80} variant="up">
          <SpotlightCard
            variant="hud"
            tilt={false}
            className="border-[#8b6ce6]/45 p-4 transition-all hover:border-[#a678f0]/80 sm:p-5"
          >
            <article className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Left Thumbnail */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-border bg-[#09090d] sm:w-56 md:w-64 dark:border-white/10">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 256px"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full border border-[#a678f0]/50 bg-black/75 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#d8c7ff] backdrop-blur-md">
                  {getProjectCategory(project)}
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live site`}
                  className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition-all hover:scale-110 hover:border-[#8b6ce6]"
                >
                  <ExternalLink className="size-3" />
                </a>
              </div>

              {/* Right Content */}
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#b18cff] uppercase">
                    <span>{getProjectCategory(project)}</span>
                    <span className="text-muted-foreground/40">|</span>
                    <span className="text-muted-foreground">{project.subtitle}</span>
                  </p>

                  <h3 className="pt-1 text-xl font-extrabold text-foreground sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Metadata + Action Row */}
                <div className="flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-border bg-secondary/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground dark:border-white/10 dark:bg-white/[0.04]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 5 && (
                        <span className="rounded-lg border border-border bg-secondary/40 px-2 py-0.5 text-[10px] font-semibold text-[#b18cff] dark:border-white/10">
                          +{project.tech.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 pl-1 text-xs font-semibold text-muted-foreground">
                      <a
                        href={project.clientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                      >
                        <GithubIcon className="size-3.5 text-[#b18cff]" />
                        Client
                      </a>
                      {project.serverUrl && (
                        <a
                          href={project.serverUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                        >
                          <GithubIcon className="size-3.5 text-[#b18cff]" />
                          Server
                        </a>
                      )}
                    </div>
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] px-5 text-xs font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_6px_20px_-4px_rgba(139,108,230,0.4)] transition-all hover:-translate-y-0.5 hover:from-[#9779ed] hover:to-[#7452cf]"
                  >
                    <Eye className="size-3.5" />
                    <span>View Live Site</span>
                  </a>
                </div>
              </div>
            </article>
          </SpotlightCard>
        </Reveal>
      ))}

      <div className="pt-4 flex justify-center">
        <button
          type="button"
          onClick={onBackToCarousel}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-7 text-xs font-bold tracking-wide text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12"
        >
          <Sparkles className="size-3.5 text-[#b18cff]" />
          <span>Back to 3D Carousel</span>
        </button>
      </div>
    </div>
  );
};

export default ProjectGrid;
