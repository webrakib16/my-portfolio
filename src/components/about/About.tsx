import Image from "next/image";
import { Award, FolderGit2, Globe, Layers, MapPin, Sparkles } from "lucide-react";
import { about, languages, profile, projects, skills } from "@/data/portfolio";
import Reveal from "@/components/shared/Reveal";
import SpotlightCard from "@/components/shared/SpotlightCard";

const highlights = [
  {
    value: `${projects.length} Live`,
    label: "Deployed Projects",
    Icon: FolderGit2,
  },
  {
    value: `${skills.length} Domains`,
    label: "Full-Stack Skillset",
    Icon: Layers,
  },
  {
    value: "5.00 GPA",
    label: "HSC & SSC Honors",
    Icon: Award,
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <article className="order-2 space-y-5 lg:order-1">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 px-4 py-1 text-[11px] font-bold tracking-[0.28em] text-[#d8c7ff] uppercase">
              <Sparkles className="size-3 text-[#b18cff]" />
              {about.label}
            </span>
          </Reveal>

          <Reveal delay={80} variant="blur">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
              {about.titleLead}{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#e2d6ff] to-[#8b6ce6] bg-clip-text text-transparent">
                {about.titleHighlight}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex items-center gap-3 rounded-2xl border border-[#8b6ce6]/25 bg-[#160d2e]/50 px-4 py-3 backdrop-blur-sm">
              <span className="h-6 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#c9b8ff] to-[#8b6ce6]" />
              <p className="text-sm font-semibold text-[#d8c7ff] sm:text-base">
                {about.tagline}
              </p>
            </div>
          </Reveal>

          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={220 + i * 90}>
              <p className="text-sm leading-relaxed text-foreground/75 sm:text-[15px]">
                {paragraph}
              </p>
            </Reveal>
          ))}

          {/* 3D Bento quick-highlights strip */}
          <Reveal delay={360}>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {highlights.map((item) => (
                <SpotlightCard
                  key={item.label}
                  variant="bento"
                  dotGrid
                  maxTilt={10}
                  className="p-3.5"
                >
                  <div className="relative flex items-start gap-2.5 preserve-3d">
                    <span
                      aria-hidden
                      className="mt-0.5 h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#e2d6ff] via-[#a678f0] to-[#8b6ce6]/20"
                    />
                    <div className="min-w-0">
                      <item.Icon
                        aria-hidden
                        className="pointer-events-none absolute -right-1 -bottom-1 size-12 text-[#8b6ce6]/10 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#b18cff]/20"
                      />
                      <p className="text-base font-extrabold text-white sm:text-lg">
                        {item.value}
                      </p>
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          {/* Location & languages metadata pills */}
          <Reveal delay={420}>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-foreground/85 backdrop-blur-sm">
                <MapPin className="size-3.5 text-[#b18cff]" />
                {profile.location}
              </span>
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-foreground/85 backdrop-blur-sm"
                >
                  <Globe className="size-3.5 text-[#b18cff]" />
                  <span>{lang.name}</span>
                  <span className="text-muted-foreground">· {lang.level}</span>
                </span>
              ))}
            </div>
          </Reveal>
        </article>

        {/* Right — interactive 3D avatar showcase */}
        <Reveal
          delay={120}
          variant="scale"
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            {/* Ambient gradient aura */}
            <div className="animate-pulse-glow absolute -inset-8 rounded-full bg-gradient-to-tr from-violet-500/35 via-fuchsia-500/20 to-cyan-400/30 blur-2xl" />

            {/* Decorative dashed frame */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-dashed border-[#8b6ce6]/30"
            />

            <SpotlightCard maxTilt={9} className="p-3">
              <div className="relative size-56 overflow-hidden rounded-2xl sm:size-64 lg:size-72">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 640px) 224px, 288px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160d2e]/55 via-transparent to-transparent"
                />
              </div>
            </SpotlightCard>

            <span className="absolute -bottom-3.5 left-1/2 z-10 -translate-x-1/2 cursor-default rounded-full border border-[#8b6ce6]/55 bg-[#120926]/95 px-4 py-1.5 text-xs font-bold tracking-[0.12em] whitespace-nowrap text-foreground uppercase shadow-[0_6px_24px_rgba(139,108,230,0.4)] backdrop-blur-md">
              {profile.role}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
