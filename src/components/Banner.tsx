import Image from "next/image";
import { ArrowRight, Code, FileText } from "lucide-react";
import { coreSkills, profile } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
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
        <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute left-[10%] top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[120px]" />
        {/* subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_1px,transparent_65%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-8 lg:px-8 lg:pt-[148px] lg:pb-0">
        {/* Left — cutout portrait with neon ring */}
        <div className="order-2 flex items-end justify-center lg:order-1 lg:-mt-6">
          <Reveal>
            <div className="relative flex h-[420px] w-72 items-end justify-center sm:h-[480px] sm:w-80 lg:h-[648px] lg:w-[592px]">
              {/* Soft halo — centered on the person, sized to the ring */}
              <div
                aria-hidden
                className="absolute left-[46%] top-[52%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,108,230,0.4),rgba(139,108,230,0.14)_55%,transparent_78%)] blur-3xl sm:h-[380px] sm:w-[380px] lg:h-[640px] lg:w-[640px]"
              />
              {/* Neon ring behind the subject — matches the reference proportions:
                  diameter ≈ 0.97× the character height, centered on the seated figure
                  (45% x = chair center), center ≈ 62.5% down from the head top so the
                  top arc passes behind the head at mask level (hair pokes out above it)
                  and the bottom fades out behind the chair (mask fade), keeping the ring
                  visually centered on the composition. Positioned against the cutout
                  image, which is bottom-anchored (object-bottom), so y offsets include
                  the image top gap on < lg screens. */}
              <div
                aria-hidden
                className="absolute left-[45%] top-[302px] size-[292px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#a678f0]/70 shadow-[0_0_60px_rgba(139,108,230,0.55),inset_0_0_60px_rgba(139,108,230,0.25)] [mask-image:linear-gradient(to_bottom,black_45%,transparent_80%)] sm:top-[349px] sm:size-[324px] lg:top-[405px] lg:size-[600px]"
              />
              {/* Floor glow under the chair */}
              <div
                aria-hidden
                className="absolute bottom-2 left-[44.7%] h-20 w-[380px] -translate-x-1/2 rounded-[100%] bg-[#8b6ce6]/30 blur-3xl sm:w-[420px] lg:h-24 lg:w-[460px]"
              />
              {/* Contact shadow — grounds the chair and legs on the floor */}
              <div
                aria-hidden
                className="absolute bottom-1 left-[45%] h-9 w-[400px] -translate-x-1/2 rounded-[100%] bg-black/70 blur-2xl sm:w-[440px] lg:h-12 lg:w-[520px]"
              />
              <Image
                src={profile.bannerImage}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 430px"
                className="object-contain object-bottom"
              />
            </div>
          </Reveal>
        </div>

        {/* Right — intro text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-foreground uppercase sm:text-xs">
              <span className="size-2 rounded-full bg-[#a678f0] shadow-[0_0_10px_rgba(166,120,240,0.9)]" />
              Available for projects
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="pt-5 text-5xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-[3.5rem]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-[#8b5cf6] to-[#a678f0] bg-clip-text italic text-transparent">
                {profile.lastName}.
              </span>
              <span className="block pt-1">
                {profile.role}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex gap-4 pt-6 sm:gap-5">
              <div
                aria-hidden
                className="w-1 shrink-0 rounded-full bg-gradient-to-b from-[#a678f0] to-[#8b6ce6]/50"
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
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              {coreSkills.map((skill) => {
                const Icon = skillIcons[skill.icon];
                return (
                  <div
                    key={skill.name}
                    className="flex min-w-[86px] flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 backdrop-blur-sm transition-colors hover:border-[#8b6ce6]/50 hover:bg-[#8b6ce6]/10"
                  >
                    <Icon className="size-8" />
                    <span className="text-xs font-medium text-muted-foreground">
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
                className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7c5ce0] to-[#a678f0] px-6 text-sm font-semibold text-white shadow-lg shadow-[#8b6ce6]/40 transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_28px_rgba(139,108,230,0.55)] active:translate-y-0 active:scale-95"
              >
                <Code className="size-4" />
                View Projects
                <span className="grid size-6 place-items-center rounded-full border border-white/40">
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex h-11 items-center gap-2.5 rounded-full border border-[#8b6ce6]/50 bg-[#8b6ce6]/5 px-6 shadow-[0_0_16px_rgba(139,108,230,0.2)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/10 hover:shadow-[0_0_28px_rgba(139,108,230,0.4)] active:translate-y-0 active:scale-95"
              >
                <FileText className="size-4 text-[#b18cff]" />
                <span className="text-sm font-bold tracking-wide text-foreground">
                  RESUME
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Banner;
