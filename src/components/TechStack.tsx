import {
  Braces,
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

const TechStack = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-5 py-1.5 text-xs font-bold tracking-[0.25em] text-foreground uppercase shadow-[0_0_20px_rgba(139,108,230,0.2)]">
              <Layers className="size-3.5 text-[#b18cff]" />
              Tech Stack
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="pt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Tools I{" "}
              <span className="bg-gradient-to-r from-[#a678f0] to-[#d8c7ff] bg-clip-text text-transparent">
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

        {/* Category cards */}
        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = icons[skill.icon] ?? Layers;
            return (
              <Reveal key={skill.category} delay={(i % 4) * 100} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-[#8b6ce6]/25 bg-[#160d2e]/60 p-5 shadow-[0_0_40px_rgba(139,108,230,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8b6ce6]/60 hover:shadow-[0_0_45px_rgba(139,108,230,0.25)]">
                  {/* Bottom-right corner accent */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-0 bottom-0 size-14 [background:linear-gradient(135deg,transparent_49.6%,rgba(139,108,230,0.5)_49.6%,rgba(139,108,230,0.5)_51%,transparent_51%)]"
                  />

                  {/* Icon badge */}
                  <div className="grid size-11 place-items-center rounded-xl border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 text-[#b18cff] shadow-[0_0_18px_rgba(139,108,230,0.2)] transition-all duration-300 group-hover:border-[#8b6ce6] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,108,230,0.5)]">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="pt-4 text-base font-extrabold text-foreground">
                    {skill.category}
                  </h3>

                  {/* Items */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-[#8b6ce6]/30"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
