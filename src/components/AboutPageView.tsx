import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Lightbulb,
  MapPin,
  Server,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { about, aboutSections, languages, profile } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";

const currentIcons: Record<string, LucideIcon> = {
  cap: GraduationCap,
  terminal: Terminal,
};

const exploreIcons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  cpu: Cpu,
  code: Code2,
  server: Server,
};

const chapters = [
  { href: "#present", label: "01 Present" },
  { href: "#past", label: "02 Past" },
  { href: "#future", label: "03 Future" },
  { href: "#mindset", label: "04 Mindset" },
];

const AboutPageView = () => {
  return (
    <main className="relative flex-1 pt-28 pb-20 sm:pt-32 sm:pb-28">
      {/* Subtle top ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#8b6ce6]/[0.07] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top bar: Back home + Chapter Quick-Jump */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-muted-foreground transition-all hover:border-[#8b6ce6]/55 hover:bg-[#8b6ce6]/10 hover:text-white"
            >
              <ArrowLeft className="size-3.5 text-[#b18cff] transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to Home
            </Link>

            <nav aria-label="About chapters" className="flex flex-wrap items-center gap-1.5">
              {chapters.map((ch) => (
                <a
                  key={ch.href}
                  href={ch.href}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-bold tracking-wider text-muted-foreground uppercase transition-all hover:border-[#8b6ce6]/55 hover:bg-[#8b6ce6]/12 hover:text-white"
                >
                  {ch.label}
                </a>
              ))}
            </nav>
          </div>
        </Reveal>

        {/* Hero Intro Band (inspired by demo header, elevated with 3D avatar + Currently card) */}
        <section className="grid items-start gap-10 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-20">
          <div className="space-y-5 lg:col-span-7">
            <Reveal variant="blur">
              <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.28em] text-[#b18cff] uppercase">
                <span className="h-px w-8 bg-[#b18cff]/60" aria-hidden />
                {aboutSections.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={70} variant="blur">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
                  {profile.name}
                  <span className="font-serif italic text-[#b18cff]">.</span>
                </h1>
                <p className="pt-2 text-base font-semibold text-[#c9b8ff] sm:text-lg">
                  {profile.role}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
                {about.paragraphs[0]}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {about.paragraphs[1]}
              </p>
            </Reveal>

            {/* Metadata pills */}
            <Reveal delay={260}>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-foreground/85">
                  <MapPin className="size-3.5 text-[#b18cff]" />
                  {profile.location}
                </span>
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-foreground/85"
                  >
                    <Globe className="size-3.5 text-[#b18cff]" />
                    <span>{lang.name}</span>
                    <span className="text-muted-foreground">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: 3D Avatar + CURRENTLY Plaque */}
          <div className="lg:col-span-5">
            <Reveal delay={140} variant="scale">
              <SpotlightCard variant="hud" dotGrid maxTilt={6} className="p-6">
                <div className="relative preserve-3d space-y-5">
                  {/* Mini Profile Row */}
                  <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-white/15">
                      <Image
                        src={profile.avatar}
                        alt={profile.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.24em] text-[#b18cff] uppercase">
                        <span className="size-1.5 rounded-full bg-[#b18cff]" />
                        Currently
                      </span>
                      <p className="truncate pt-1 text-base font-extrabold text-foreground">
                        {profile.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {about.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Currently Items */}
                  <div className="space-y-4">
                    {aboutSections.currently.map((item) => {
                      const Icon = currentIcons[item.icon] ?? Terminal;
                      return (
                        <div key={item.title} className="flex items-start gap-3.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b18cff]">
                            <Icon className="size-4" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-foreground">{item.title}</p>
                            <p className="pt-0.5 text-xs text-muted-foreground">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        <div className="h-px w-full bg-border" />

        {/* 01 / PRESENT */}
        <section id="present" className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-4">
            <Reveal variant="blur">
              <p className="text-[11px] font-bold tracking-[0.26em] text-[#b18cff] uppercase">
                {aboutSections.present.code}
              </p>
              <h2 className="pt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {aboutSections.present.title}
              </h2>
              <p className="pt-4 text-sm leading-relaxed text-muted-foreground">
                {aboutSections.present.summary}
              </p>
            </Reveal>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {aboutSections.present.items.map((item, i) => (
                <Reveal key={item.num} delay={i * 70}>
                  <div className="group border-b border-white/10 pb-4 transition-colors hover:border-[#8b6ce6]/50">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-extrabold tracking-widest text-[#b18cff]">
                        {item.num}
                      </span>
                      <p className="text-sm font-semibold text-foreground/90 transition-colors group-hover:text-white">
                        {item.label}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={240}>
              <SpotlightCard variant="bento" tilt={false} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b18cff]">
                    <Code2 className="size-4" />
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/80">
                    {aboutSections.present.callout}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        <div className="h-px w-full bg-border" />

        {/* 02 / PAST */}
        <section id="past" className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-4">
            <Reveal variant="blur">
              <p className="text-[11px] font-bold tracking-[0.26em] text-[#b18cff] uppercase">
                {aboutSections.past.code}
              </p>
              <h2 className="pt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {aboutSections.past.title}
              </h2>
              <p className="pt-4 text-sm leading-relaxed text-muted-foreground">
                {aboutSections.past.summary}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative pl-8 sm:pl-10">
              {/* Vertical timeline line */}
              <div
                aria-hidden
                className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#b18cff]/60 via-white/15 to-transparent sm:left-2.5"
              />

              <div className="space-y-10">
                {aboutSections.past.steps.map((step, i) => (
                  <Reveal key={step.num} delay={i * 100} variant="left">
                    <div className="relative">
                      {/* Hollow circle node */}
                      <span
                        aria-hidden
                        className="absolute -left-[29px] top-1 grid size-3.5 place-items-center rounded-full border border-[#b18cff] bg-background shadow-[0_0_12px_rgba(177,140,255,0.6)] sm:-left-[35px]"
                      >
                        <span className="size-1 rounded-full bg-[#b18cff]" />
                      </span>

                      <span className="text-[11px] font-extrabold tracking-widest text-[#b18cff]">
                        {step.num}
                      </span>
                      <h3 className="pt-1 text-lg font-extrabold text-foreground">
                        {step.title}
                      </h3>
                      <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="h-px w-full bg-border" />

        {/* 03 / FUTURE */}
        <section id="future" className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-4">
            <Reveal variant="blur">
              <p className="text-[11px] font-bold tracking-[0.26em] text-[#b18cff] uppercase">
                {aboutSections.future.code}
              </p>
              <h2 className="pt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {aboutSections.future.title}
              </h2>
              <p className="pt-4 text-sm leading-relaxed text-muted-foreground">
                {aboutSections.future.summary}
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutSections.future.cards.map((card, i) => {
                const Icon = exploreIcons[card.icon] ?? Sparkles;
                return (
                  <Reveal key={card.title} delay={i * 80} variant="scale">
                    <SpotlightCard variant="bento" dotGrid maxTilt={7} className="h-full p-5">
                      <div className="relative preserve-3d">
                        <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b18cff] transition-colors group-hover:border-[#8b6ce6]/60 group-hover:text-white">
                          <Icon className="size-4" />
                        </span>
                        <h3 className="pt-4 text-base font-extrabold text-foreground">
                          {card.title}
                        </h3>
                        <p className="pt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                          {card.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={280}>
              <p className="text-sm leading-relaxed text-foreground/75">
                {aboutSections.future.closing}
              </p>
            </Reveal>
          </div>
        </section>

        <div className="h-px w-full bg-border" />

        {/* 04 / MINDSET */}
        <section id="mindset" className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="space-y-6 lg:col-span-4">
            <Reveal variant="blur">
              <p className="text-[11px] font-bold tracking-[0.26em] text-[#b18cff] uppercase">
                {aboutSections.personality.code}
              </p>
              <h2 className="pt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {aboutSections.personality.title}
              </h2>
              <p className="pt-4 text-sm leading-relaxed text-muted-foreground">
                {aboutSections.personality.summary}
              </p>
            </Reveal>

            <Reveal delay={140}>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-[#b18cff]" />
                <p className="text-xs leading-relaxed text-foreground/85">
                  {aboutSections.personality.motto}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-8">
            {aboutSections.personality.principles.map((p, i) => (
              <Reveal key={p.num} delay={i * 90}>
                <div className="border-b border-white/10 pb-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-extrabold tracking-widest text-[#b18cff]">
                      {p.num}
                    </span>
                    <h3 className="text-base font-extrabold text-foreground">{p.title}</h3>
                  </div>
                  <p className="pt-2 pl-7 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={260}>
              <div className="flex items-start gap-3.5 pt-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 text-[#b18cff]">
                  <Compass className="size-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-foreground">
                    {aboutSections.personality.outsideFocusTitle}
                  </h3>
                  <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {aboutSections.personality.outsideFocus}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <Reveal>
          <SpotlightCard variant="chamfer" tilt={false} className="mt-4 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#b18cff] uppercase">
                  Next Step
                </p>
                <h2 className="pt-1 text-2xl font-extrabold text-foreground">
                  Want to see what I&apos;ve built or collaborate?
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#projects"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] px-6 text-xs font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_8px_22px_-4px_rgba(139,108,230,0.45)] transition-all hover:-translate-y-0.5 hover:from-[#9779ed] hover:to-[#7452cf]"
                >
                  Explore Projects
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-xs font-bold text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12 hover:text-white"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </main>
  );
};

export default AboutPageView;

