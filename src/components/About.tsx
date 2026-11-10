import Image from "next/image";
import { about, profile } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

const About = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <article className="order-2 space-y-5 lg:order-1">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.35em] text-foreground/80 uppercase">
              {about.label}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
              {about.titleLead}{" "}
              <span className="text-[#c9b8ff]">{about.titleHighlight}</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-base font-semibold text-[#c9b8ff] sm:text-lg">
              {about.tagline}
            </p>
          </Reveal>

          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={240 + i * 100}>
              <p className="text-sm leading-relaxed text-foreground/70 sm:text-[15px]">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </article>

        {/* Right — avatar (same style as hero) */}
        <Reveal delay={120} className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-violet-500/40 via-fuchsia-500/20 to-cyan-400/40 blur-2xl" />
            <div className="relative rounded-3xl border border-white/15 bg-white/5 p-3 backdrop-blur-sm">
              <div className="relative size-56 overflow-hidden rounded-2xl sm:size-64 lg:size-72">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 640px) 224px, 288px"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 cursor-default rounded-full border border-white/15 bg-background/80 px-4 py-1.5 text-xs font-bold tracking-[0.08em] whitespace-nowrap text-foreground/90 uppercase backdrop-blur-md transition-all hover:border-[#8b6ce6] hover:text-white hover:shadow-[0_0_22px_rgba(139,108,230,0.45)]">
              {profile.role}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
