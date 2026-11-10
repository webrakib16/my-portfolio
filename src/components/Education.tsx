import {
  BookOpen,
  GraduationCap,
  Landmark,
  ScrollText,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import { education } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

const icons: Record<string, LucideIcon> = {
  cap: GraduationCap,
  book: BookOpen,
  scroll: ScrollText,
};

const Education = () => {
  return (
    <section id="education" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase shadow-[0_0_20px_rgba(139,108,230,0.2)]">
              <GraduationCap className="size-3.5 text-[#b18cff]" />
              My Journey
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Educa
              <span className="bg-gradient-to-r from-[#a678f0] to-[#d8c7ff] bg-clip-text text-transparent">
                tion
              </span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="pt-3 text-sm text-muted-foreground sm:text-base">
              Academic foundations that shaped the way I think and build.
            </p>
          </Reveal>
        </div>

        {/* Decorative dashed path */}
        <Reveal delay={220}>
          <div className="relative mx-auto mt-6 hidden max-w-4xl lg:block" aria-hidden>
            <svg viewBox="0 0 1000 60" fill="none" className="h-14 w-full">
              <defs>
                <linearGradient id="edu-dash" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#8b6ce6" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#8b6ce6" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#8b6ce6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 8 C 220 8, 330 46, 500 46 C 670 46, 780 8, 1000 8"
                stroke="url(#edu-dash)"
                strokeWidth="1.5"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
            </svg>
            <Sparkle
              className="absolute left-1/2 top-[72%] size-4 -translate-x-1/2 -translate-y-1/2 fill-[#b18cff] text-[#b18cff] drop-shadow-[0_0_10px_rgba(177,140,255,0.9)]"
              fill="currentColor"
            />
          </div>
        </Reveal>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-8">
          {education.map((edu, i) => {
            const Icon = icons[edu.icon] ?? GraduationCap;
            return (
              <Reveal
                key={edu.title}
                delay={i * 120}
                className={i === 1 ? "h-full lg:mt-16" : "h-full"}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#8b6ce6]/25 bg-[#160d2e]/60 p-5 shadow-[0_0_40px_rgba(139,108,230,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8b6ce6]/60 hover:shadow-[0_0_45px_rgba(139,108,230,0.25)] sm:p-6">
                  {/* Bottom-right corner accent */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-0 bottom-0 size-14 [background:linear-gradient(135deg,transparent_49.6%,rgba(139,108,230,0.5)_49.6%,rgba(139,108,230,0.5)_51%,transparent_51%)]"
                  />

                  <p className="text-sm font-bold text-foreground">{edu.year}</p>
                  <p className="flex items-center gap-1.5 pt-1.5 text-[11px] font-bold tracking-[0.22em] text-[#b18cff] uppercase">
                    <span className="size-1.5 rounded-full bg-[#b18cff]" />
                    {edu.tag}
                  </p>

                  {/* Icon */}
                  <div className="relative mx-auto my-5 flex size-24 items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,108,230,0.35),transparent_70%)] blur-xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-80" />
                    <span className="absolute inset-2 rounded-full border border-[#8b6ce6]/20" />
                    <Icon
                      className="relative size-12 text-[#b18cff] drop-shadow-[0_0_18px_rgba(139,108,230,0.8)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                      strokeWidth={1.4}
                    />
                  </div>

                  <h3 className="text-lg font-extrabold text-foreground">
                    {edu.title}
                  </h3>
                  <p className="flex items-center gap-1.5 pt-1.5 text-sm text-[#c9b8ff]">
                    <Landmark className="size-3.5 shrink-0 text-[#b18cff]" />
                    {edu.institution}
                  </p>

                  <p className="pt-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 px-3.5 py-1.5 text-xs font-semibold text-foreground/90 transition-colors group-hover:border-[#8b6ce6] group-hover:bg-[#8b6ce6]/15">
                      <span className="size-1.5 rounded-full bg-[#b18cff]" />
                      {edu.badge}
                    </span>
                  </p>

                  <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-auto pt-6">
                    <div className="relative flex items-center justify-center border-t border-dashed border-white/10 pt-3.5">
                      <span className="absolute left-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#b18cff] shadow-[0_0_10px_rgba(177,140,255,0.9)]" />
                      <span className="text-[11px] font-bold tracking-[0.3em] text-[#a678f0] uppercase">
                        {edu.footer}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
