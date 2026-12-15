"use client";

import { useState } from "react";
import {
  Braces,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Database,
  Layers,
  MonitorSmartphone,
  Server,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "cn";

const icons: Record<string, LucideIcon> = {
  code: Braces,
  layout: MonitorSmartphone,
  server: Server,
  shield: ShieldCheck,
  database: Database,
  wrench: Wrench,
  cloud: CloudUpload,
  users: Users,
};

const techMarqueeTop = skills
  .filter((s) => ["code", "layout", "server"].includes(s.icon))
  .flatMap((s) => s.items);

const techMarqueeBottom = skills
  .filter((s) => ["shield", "database", "wrench", "cloud"].includes(s.icon))
  .flatMap((s) => s.items);

type SkillTab = "all" | "page1" | "page2";

const TechStack = () => {
  const [tab, setTab] = useState<SkillTab>("all");

  const visibleSkills =
    tab === "all"
      ? skills
      : tab === "page1"
        ? skills.slice(0, 4)
        : skills.slice(4, 8);

  const pageNumber = tab === "page2" ? 2 : 1;

  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase">
              <Layers className="size-3.5 text-[#b18cff]" />
              Tech Stack
            </span>
          </Reveal>

          <Reveal delay={80} variant="blur">
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Tools I{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#e2d6ff] to-[#8b6ce6] bg-clip-text text-transparent">
                Work With
              </span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="pt-3 text-sm text-muted-foreground sm:text-base">
              The technologies and practices I use to ship full-stack
              applications end to end.
            </p>
          </Reveal>
        </div>

        {/* Dual counter-scrolling marquee */}
        <Reveal delay={180}>
          <div
            aria-hidden
            className="group relative mt-10 space-y-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          >
            <div className="animate-marquee-left flex w-max gap-3 group-hover:[animation-play-state:paused]">
              {[...techMarqueeTop, ...techMarqueeTop].map((item, idx) => (
                <span
                  key={`top-${item}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-foreground/90 backdrop-blur-sm dark:border-white/15 dark:bg-[#121218]/90"
                >
                  <span className="size-1.5 rounded-full bg-[#b18cff]" />
                  {item}
                </span>
              ))}
            </div>
            <div className="animate-marquee-right flex w-max gap-3 group-hover:[animation-play-state:paused]">
              {[...techMarqueeBottom, ...techMarqueeBottom].map((item, idx) => (
                <span
                  key={`bot-${item}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-muted-foreground backdrop-blur-sm"
                >
                  <span className="size-1.5 rounded-full bg-[#8b6ce6]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Pagination & filter bar */}
        <Reveal delay={220}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/85 p-3 backdrop-blur-md dark:border-white/10 dark:bg-[#111116]/85">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: "all" as const, label: `All Domains (${skills.length})` },
                { key: "page1" as const, label: "01 · Core Stack" },
                { key: "page2" as const, label: "02 · Infra & Soft" },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTab(opt.key)}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-xs font-bold transition-all",
                    tab === opt.key
                      ? "border border-[#a678f0]/40 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.2),0_6px_18px_rgba(139,108,230,0.3)]"
                      : "text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted-foreground">
                {tab === "all" ? "Showing all 8" : `Page 0${pageNumber} / 02`}
              </span>
              <button
                type="button"
                onClick={() => setTab(tab === "page2" ? "page1" : "page2")}
                aria-label="Previous skill page"
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/20"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setTab(tab === "page1" ? "page2" : "page1")}
                aria-label="Next skill page"
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/20"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 3D Bento Module Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill, i) => {
            const Icon = icons[skill.icon] ?? Layers;
            const modIndex = skills.findIndex((s) => s.category === skill.category) + 1;
            return (
              <Reveal
                key={skill.category}
                delay={(i % 4) * 80}
                variant="scale"
                className="h-full"
              >
                <SpotlightCard
                  variant="bento"
                  dotGrid
                  maxTilt={9}
                  className="h-full p-5"
                >
                  <div className="relative flex h-full flex-col preserve-3d">
                    {/* Background watermark icon */}
                    <Icon
                      aria-hidden
                      className="pointer-events-none absolute -right-3 -bottom-3 size-24 text-[#8b6ce6]/[0.06] transition-transform duration-500 group-hover:scale-110 group-hover:text-[#b18cff]/[0.11]"
                      strokeWidth={1.2}
                    />

                    {/* Module header row */}
                    <div className="relative flex items-center justify-between gap-2 pb-4">
                      <span className="text-[10px] font-extrabold tracking-[0.22em] text-[#b18cff] uppercase">
                        MOD // {String(modIndex).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                        {skill.items.length} items
                      </span>
                    </div>

                    {/* Diamond-rotated 3D Icon Badge + Title */}
                    <div className="relative flex items-center gap-3.5">
                      <div className="depth-10 relative grid size-11 shrink-0 rotate-45 place-items-center rounded-xl border border-border bg-card text-[#8b6ce6] shadow-sm transition-all duration-500 group-hover:rotate-[135deg] group-hover:border-[#8b6ce6]/70 group-hover:text-[#8b6ce6] dark:border-white/15 dark:bg-gradient-to-br dark:from-[#8b6ce6]/20 dark:to-[#14141a] dark:text-[#c9b8ff] dark:shadow-[0_6px_20px_rgba(0,0,0,0.45)] dark:group-hover:text-white dark:group-hover:shadow-[0_0_24px_rgba(139,108,230,0.4)]">
                        <Icon className="size-4 -rotate-45 transition-transform duration-500 group-hover:-rotate-[135deg]" />
                      </div>
                      <h3 className="text-base font-extrabold leading-snug text-foreground transition-colors">
                        {skill.category}
                      </h3>
                    </div>

                    {/* Items */}
                    <div className="relative flex flex-wrap gap-1.5 pt-5">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:border-[#8b6ce6]/35 group-hover:text-foreground/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
