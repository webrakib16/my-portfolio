import { ArrowDown, ArrowRight, Code, FileText } from "lucide-react";
import { coreSkills, profile } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import RoleTypewriter from "@/components/RoleTypewriter";
import HeroStage3D from "@/components/HeroStage3D";
import {
  ExpressIcon,
  MongodbIcon,
  NextjsIcon,
  NodejsIcon,
  ReactIcon,
  TypescriptIcon,
} from "@/components/icons";

const skillIcons: Record<string, (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  nextjs: NextjsIcon,
  typescript: TypescriptIcon,
  nodejs: NodejsIcon,
  mongodb: MongodbIcon,
  express: ExpressIcon,
  react: ReactIcon,
};

const Banner = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16 lg:items-start lg:pt-2"
    >
      {/* Glow background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-pulse-glow absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute left-[10%] top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[120px]" />
        {/* subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_1px,transparent_65%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-8 lg:px-8 lg:pt-[148px] lg:pb-14">
        {/* Left — interactive 3D cutout portrait stage */}
        <div className="order-2 flex items-end justify-center lg:order-1 lg:-mt-6">
          <Reveal variant="scale">
            <HeroStage3D
              bannerImage={profile.bannerImage}
              name={profile.name}
              location={profile.location}
            />
          </Reveal>
        </div>

        {/* Right — intro text */}
        <div className="order-1 lg:order-2">
          <Reveal variant="blur">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#8b6ce6]/45 bg-[#8b6ce6]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-foreground uppercase shadow-[0_0_24px_rgba(139,108,230,0.2)] backdrop-blur-sm sm:text-xs">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b18cff] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#a678f0] shadow-[0_0_10px_rgba(166,120,240,0.9)]" />
              </span>
              Available for projects
            </p>
          </Reveal>

          <Reveal delay={80} variant="blur">
            <h1 className="pt-5 text-5xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-[3.55rem]">
              Hi, I&apos;m{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#8b5cf6] via-[#d8c7ff] to-[#a678f0] bg-clip-text font-serif italic font-bold text-transparent">
                {profile.lastName}.
              </span>
              <span className="block pt-1.5">{profile.role}</span>
            </h1>
          </Reveal>

          <Reveal delay={130}>
            <div className="mt-4 flex min-h-[2.75rem] items-center gap-2.5 rounded-xl border border-border bg-card/70 px-3.5 py-2 text-xs font-semibold tracking-wide text-foreground backdrop-blur-sm sm:text-sm dark:border-white/10 dark:bg-white/[0.03]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#8b6ce6] shadow-[0_0_8px_rgba(139,108,230,0.85)] dark:bg-[#b18cff]" />
              <RoleTypewriter roles={profile.typingRoles} className="font-semibold text-foreground" />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="flex gap-4 pt-6 sm:gap-5">
              <div
                aria-hidden
                className="w-1 shrink-0 rounded-full bg-gradient-to-b from-[#c9b8ff] via-[#a678f0] to-[#8b6ce6]/30 shadow-[0_0_12px_rgba(166,120,240,0.5)]"
              />
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {profile.intro}
              </p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex items-center gap-4 pt-8">
              <p className="text-lg font-extrabold text-foreground sm:text-xl">
                Core Skills
              </p>
              <div className="h-px flex-1 bg-gradient-to-r from-[#8b6ce6]/40 via-white/10 to-transparent" />
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              {coreSkills.map((skill) => {
                const Icon = skillIcons[skill.icon] ?? Code;
                return (
                  <div
                    key={skill.name}
                    className="group relative flex min-w-[88px] flex-col items-center gap-1.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8b6ce6]/65 hover:bg-[#8b6ce6]/15 hover:shadow-[0_12px_28px_rgba(139,108,230,0.32)]"
                  >
                    <Icon className="size-8 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <a
                href="#projects"
                className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#7c5ce0] via-[#9870ef] to-[#a678f0] px-7 text-sm font-semibold text-white shadow-lg shadow-[#8b6ce6]/40 transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_32px_rgba(139,108,230,0.65)] active:translate-y-0 active:scale-95"
              >
                <span
                  aria-hidden
                  className="group-hover:animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <Code className="size-4" />
                View Projects
                <span className="grid size-6 place-items-center rounded-full border border-white/40 transition-transform duration-300 group-hover:bg-white/15">
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-7 shadow-[0_0_16px_rgba(139,108,230,0.2)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/15 hover:shadow-[0_0_28px_rgba(139,108,230,0.45)] active:translate-y-0 active:scale-95"
              >
                <FileText className="size-4 text-[#b18cff] transition-transform duration-300 group-hover:scale-110" />
                <span className="text-sm font-bold tracking-wide text-foreground">
                  RESUME
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Subtle scroll cue on desktop */}
      <a
        href="#projects"
        aria-label="Scroll to Projects section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-bold tracking-[0.28em] text-muted-foreground/75 uppercase transition-colors hover:text-[#c9b8ff] lg:inline-flex"
      >
        <span>Scroll</span>
        <span className="grid size-7 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-colors group-hover:border-[#8b6ce6]/50 group-hover:bg-[#8b6ce6]/10">
          <ArrowDown className="size-3.5 animate-bounce" />
        </span>
      </a>
    </section>
  );
};

export default Banner;
