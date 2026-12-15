"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Landmark,
  ScrollText,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import { education, languages } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "cn";

const icons: Record<string, LucideIcon> = {
  cap: GraduationCap,
  book: BookOpen,
  scroll: ScrollText,
};

const getProgressInfo = (badge: string, tag: string) => {
  if (badge.includes("5.00")) {
    return { width: "100%", label: "Academic Distinction · 100%" };
  }
  if (tag === "Current") {
    return { width: "85%", label: "Final-Year Progress · Ongoing" };
  }
  return { width: "100%", label: "Completed" };
};

const Education = () => {
  const [selected, setSelected] = useState(0);
  const activeEdu = education[selected] ?? education[0];
  const ActiveIcon = icons[activeEdu.icon] ?? GraduationCap;
  const activeProgress = getProgressInfo(activeEdu.badge, activeEdu.tag);

  const step = (delta: number) => {
    setSelected((prev) => (prev + delta + education.length) % education.length);
  };

  return (
    <section id="education" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-pulse-glow absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/12 blur-[145px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase">
              <GraduationCap className="size-3.5 text-[#b18cff]" />
              My Journey
            </span>
          </Reveal>

          <Reveal delay={80} variant="blur">
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Academic{" "}
              <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#e2d6ff] to-[#8b6ce6] bg-clip-text text-transparent">
                Education
              </span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="pt-3 text-sm text-muted-foreground sm:text-base">
              Academic foundations that shaped the way I think, analyze, and build.
            </p>
          </Reveal>
        </div>

        {/* Split Sidebar + 3D Timeline Stage */}
        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12">
          {/* Left Academic Sidebar (Sticky on desktop) */}
          <Reveal delay={120} className="lg:sticky lg:top-28 lg:col-span-4">
            <SpotlightCard variant="hud" dotGrid maxTilt={5} className="p-5 sm:p-6">
              <div className="relative preserve-3d space-y-6">
                {/* Sidebar header + pagination controls */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.24em] text-[#b18cff] uppercase">
                      Milestone Explorer
                    </p>
                    <p className="pt-0.5 text-sm font-extrabold text-foreground">
                      {String(selected + 1).padStart(2, "0")} /{" "}
                      {String(education.length).padStart(2, "0")} Selected
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous milestone"
                      className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/20"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next milestone"
                      className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/20"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Milestone selector buttons */}
                <div className="space-y-2.5">
                  {education.map((edu, idx) => {
                    const ItemIcon = icons[edu.icon] ?? GraduationCap;
                    const isActive = idx === selected;
                    return (
                      <button
                        key={edu.title}
                        type="button"
                        onClick={() => setSelected(idx)}
                        className={cn(
                          "flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-300",
                          isActive
                            ? "border-[#a678f0]/75 bg-gradient-to-r from-[#8b6ce6]/25 to-[#a678f0]/10 shadow-[0_0_24px_rgba(139,108,230,0.28)]"
                            : "border-white/10 bg-white/[0.02] hover:border-[#8b6ce6]/40 hover:bg-white/[0.05]"
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-10 shrink-0 place-items-center rounded-xl border transition-colors",
                            isActive
                              ? "border-[#c9b8ff]/60 bg-[#8b6ce6]/30 text-white"
                              : "border-white/10 bg-white/[0.04] text-[#b18cff]"
                          )}
                        >
                          <ItemIcon className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.18em] text-[#b18cff] uppercase">
                            <span>{edu.year}</span>
                            <span>{edu.tag}</span>
                          </span>
                          <span className="block truncate pt-0.5 text-xs font-bold text-foreground sm:text-sm">
                            {edu.title}
                          </span>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {edu.institution}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Academic credentials & languages summary */}
                <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#c9b8ff] uppercase">
                    <Award className="size-3.5 text-[#b18cff]" />
                    <span>Credentials & Languages</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl border border-border bg-secondary/50 p-2.5 dark:border-white/10 dark:bg-[#111116]/90">
                      <span className="block text-[10px] text-muted-foreground uppercase">
                        HSC &amp; SSC
                      </span>
                      <span className="font-extrabold text-foreground">5.00 / 5.00</span>
                    </div>
                    <div className="rounded-xl border border-border bg-secondary/50 p-2.5 dark:border-white/10 dark:bg-[#111116]/90">
                      <span className="block text-[10px] text-muted-foreground uppercase">
                        Degree
                      </span>
                      <span className="font-extrabold text-foreground">B.Sc. Chemistry</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#8b6ce6]/30 bg-[#8b6ce6]/10 px-3 py-1 text-[11px] font-semibold text-foreground/90"
                      >
                        <Globe className="size-3 text-[#b18cff]" />
                        {lang.name} · {lang.level}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Column: Featured 3D Milestone Inspector + Vertical Plasma Timeline */}
          <div className="space-y-8 lg:col-span-8">
            {/* Active 3D Milestone Spotlight */}
            <Reveal delay={160} variant="scale">
              <SpotlightCard variant="hud" dotGrid maxTilt={6} className="p-6 sm:p-8">
                <div className="relative preserve-3d">
                  <ActiveIcon
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-2 size-28 text-[#8b6ce6]/[0.06]"
                    strokeWidth={1}
                  />
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      {/* 3D floating orb crest */}
                      <div className="depth-20 relative grid size-16 shrink-0 place-items-center rounded-2xl border border-border bg-secondary/70 shadow-md dark:border-white/15 dark:bg-gradient-to-br dark:from-[#8b6ce6]/25 dark:to-[#14141a] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                        <ActiveIcon className="size-8 text-[#8b6ce6] dark:text-[#d8c7ff]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#8b6ce6]/45 bg-[#8b6ce6]/15 px-3 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#d8c7ff] uppercase">
                            {activeEdu.year}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#b18cff] uppercase">
                            {activeEdu.tag === "Current" && (
                              <span className="relative flex size-2" aria-hidden>
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b18cff] opacity-80" />
                                <span className="relative inline-flex size-2 rounded-full bg-[#b18cff]" />
                              </span>
                            )}
                            {activeEdu.tag}
                          </span>
                        </div>
                        <h3 className="pt-2 text-xl font-extrabold text-foreground sm:text-2xl">
                          {activeEdu.title}
                        </h3>
                        <p className="flex items-center gap-1.5 pt-1 text-sm text-[#c9b8ff]">
                          <Landmark className="size-3.5 text-[#b18cff]" />
                          {activeEdu.institution}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/12 px-4 py-1.5 text-xs font-bold text-foreground shadow-sm sm:self-center dark:text-white dark:shadow-[0_0_20px_rgba(139,108,230,0.25)]">
                      <Sparkle className="size-3.5 text-[#8b6ce6] dark:text-[#c9b8ff]" />
                      {activeEdu.badge}
                    </span>
                  </div>

                  <p className="pt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {activeEdu.description}
                  </p>

                  {/* Achievement / progress bar */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#d8c7ff]">{activeProgress.label}</span>
                      <span className="tracking-widest text-[#b18cff] uppercase">
                        {activeEdu.footer}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7c5ce0] via-[#b18cff] to-[#e2d6ff] shadow-[0_0_12px_rgba(177,140,255,0.8)] transition-all duration-700"
                        style={{ width: activeProgress.width }}
                      />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Vertical Plasma Timeline Cards */}
            <div className="relative pl-7 sm:pl-10">
              {/* Vertical plasma spine */}
              <div
                aria-hidden
                className="absolute top-3 bottom-3 left-2.5 w-px overflow-hidden bg-gradient-to-b from-[#8b6ce6]/70 via-[#a678f0]/40 to-transparent sm:left-3.5"
              >
                <span className="animate-spine-beam absolute inset-x-0 h-20 w-full bg-gradient-to-b from-transparent via-[#e2d6ff] to-transparent" />
              </div>

              <div className="space-y-5">
                {education.map((edu, i) => {
                  const Icon = icons[edu.icon] ?? GraduationCap;
                  const isActive = i === selected;
                  return (
                    <Reveal key={edu.title} delay={i * 110} variant="left">
                      <div className="relative">
                        {/* Timeline node dot */}
                        <button
                          type="button"
                          onClick={() => setSelected(i)}
                          aria-label={`Select ${edu.title}`}
                          className={cn(
                            "absolute -left-[25px] top-7 grid size-5 place-items-center rounded-full border transition-all sm:-left-[33px]",
                            isActive
                              ? "scale-110 border-[#e2d6ff] bg-[#8b6ce6] shadow-[0_0_18px_rgba(177,140,255,0.95)]"
                              : "border-[#8b6ce6]/60 bg-[#120926] hover:border-[#c9b8ff]"
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-white" />
                        </button>

                        <SpotlightCard
                          variant="hud"
                          maxTilt={5}
                          className={cn(
                            "cursor-pointer p-5 transition-all",
                            isActive && "border-[#a678f0]/75 shadow-[0_14px_45px_rgba(139,108,230,0.3)]"
                          )}
                        >
                          <div
                            onClick={() => setSelected(i)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelected(i);
                              }
                            }}
                            className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-start gap-4">
                              <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#8b6ce6]/40 bg-[#8b6ce6]/12 text-[#b18cff] shadow-[0_0_20px_rgba(139,108,230,0.2)] transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
                                <Icon className="size-6" strokeWidth={1.6} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded bg-[#8b6ce6]/20 px-1.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#d8c7ff] uppercase">
                                    EDU-{String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-xs font-extrabold text-foreground">
                                    {edu.year}
                                  </span>
                                  <span className="text-white/20">•</span>
                                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#b18cff] uppercase">
                                    {edu.tag}
                                  </span>
                                </div>
                                <h4 className="pt-1 text-base font-extrabold text-foreground sm:text-lg">
                                  {edu.title}
                                </h4>
                                <p className="flex items-center gap-1.5 pt-0.5 text-xs text-[#c9b8ff] sm:text-sm">
                                  <Landmark className="size-3.5 text-[#b18cff]" />
                                  {edu.institution}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                              <span className="rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 px-3 py-1 text-xs font-semibold text-foreground/90">
                                {edu.badge}
                              </span>
                              <span className="text-[10px] font-bold tracking-[0.24em] text-[#a678f0] uppercase">
                                {edu.footer}
                              </span>
                            </div>
                          </div>
                        </SpotlightCard>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
