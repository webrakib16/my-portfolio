import Image from "next/image";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import { GithubIcon } from "@/components/icons";
import { cn } from "cn";

const Projects = () => {
  return (
    <section id="projects" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase shadow-[0_0_20px_rgba(139,108,230,0.2)]">
              <FolderGit2 className="size-3.5 text-[#b18cff]" />
              My Work
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-[#a678f0] to-[#d8c7ff] bg-clip-text text-transparent">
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

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 120} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#8b6ce6]/25 bg-[#160d2e]/60 shadow-[0_0_40px_rgba(139,108,230,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8b6ce6]/60 hover:shadow-[0_0_45px_rgba(139,108,230,0.25)]">
                {/* Bottom-right corner accent */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute right-0 bottom-0 z-10 size-14 [background:linear-gradient(135deg,transparent_49.6%,rgba(139,108,230,0.5)_49.6%,rgba(139,108,230,0.5)_51%,transparent_51%)]"
                />

                {/* Screenshot */}
                <div className="relative aspect-[2/1] shrink-0 overflow-hidden border-b border-[#8b6ce6]/20">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 416px"
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-[1.04]",
                      project.imagePosition
                    )}
                  />
                  {/* Blend the screenshot into the card */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#160d2e] via-[#160d2e]/10 to-transparent"
                  />
                  {/* Index over the image */}
                  <span className="absolute bottom-3 left-5 bg-gradient-to-r from-[#8b6ce6] to-[#c9b8ff] bg-clip-text text-4xl font-extrabold text-transparent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* Live link over the image */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/20 bg-background/60 text-[#c9b8ff] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/20 hover:text-white hover:shadow-[0_0_20px_rgba(139,108,230,0.5)] focus-visible:opacity-100"
                  >
                    <ExternalLink className="size-4" />
                  </a>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-extrabold text-foreground">
                    {project.title}
                  </h3>
                  <p className="flex items-center gap-1.5 pt-1.5 text-[11px] font-bold tracking-[0.18em] text-[#b18cff] uppercase">
                    <span className="size-1.5 rounded-full bg-[#b18cff]" />
                    {project.subtitle}
                  </p>

                  <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-[#8b6ce6]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-dashed border-white/10 pt-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-2 rounded-full bg-gradient-to-r from-[#7c5ce0] to-[#a678f0] px-4 text-xs font-semibold text-white shadow-lg shadow-[#8b6ce6]/30 transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_24px_rgba(139,108,230,0.5)] active:translate-y-0 active:scale-95"
                      >
                        Live Site
                        <ExternalLink className="size-3.5" />
                      </a>
                      <a
                        href={project.clientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} client GitHub repository`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-4 text-xs font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/10 hover:shadow-[0_0_20px_rgba(139,108,230,0.35)] active:translate-y-0 active:scale-95"
                      >
                        <GithubIcon className="size-3.5" />
                        Client
                      </a>
                      {project.serverUrl && (
                        <a
                          href={project.serverUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} server GitHub repository`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-4 text-xs font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/10 hover:shadow-[0_0_20px_rgba(139,108,230,0.35)] active:translate-y-0 active:scale-95"
                        >
                          <GithubIcon className="size-3.5" />
                          Server
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
