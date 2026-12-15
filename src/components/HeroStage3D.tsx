"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { MapPin, Sparkles } from "lucide-react";

/**
 * Interactive 3D parallax portrait stage with multi-depth Z layers
 * for the neon ring, cutout portrait, and floating glass badges.
 */
const HeroStage3D = ({
  bannerImage,
  name,
  location,
}: {
  bannerImage: string;
  name: string;
  location: string;
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 10).toFixed(2);
    const ry = (px * 12).toFixed(2);

    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      className="relative flex h-[420px] w-72 items-end justify-center transition-transform duration-300 ease-out sm:h-[480px] sm:w-80 lg:h-[648px] lg:w-[592px]"
    >
      {/* Soft halo — deep background layer */}
      <div
        aria-hidden
        style={{ transform: "translateZ(-24px)" }}
        className="animate-pulse-glow absolute left-[46%] top-[52%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,108,230,0.44),rgba(139,108,230,0.14)_55%,transparent_78%)] blur-3xl sm:h-[380px] sm:w-[380px] lg:h-[640px] lg:w-[640px]"
      />

      {/* Slow rotating outer orbital accent ring */}
      <div
        aria-hidden
        className="animate-orbit-spin absolute left-[45%] top-[302px] size-[322px] rounded-full border border-dashed border-[#a678f0]/30 [mask-image:linear-gradient(to_bottom,black_55%,transparent_85%)] sm:top-[349px] sm:size-[358px] lg:top-[405px] lg:size-[648px]"
      >
        <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-[#e2d6ff] shadow-[0_0_16px_rgba(226,214,255,0.95)]" />
        <span className="absolute right-4 top-1/4 size-2 rounded-full bg-[#8b6ce6] shadow-[0_0_12px_rgba(139,108,230,0.95)]" />
      </div>

      {/* Neon ring behind the subject */}
      <div
        aria-hidden
        className="absolute left-[45%] top-[302px] size-[292px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#a678f0]/80 shadow-[0_0_60px_rgba(139,108,230,0.58),inset_0_0_60px_rgba(139,108,230,0.28)] [mask-image:linear-gradient(to_bottom,black_45%,transparent_80%)] sm:top-[349px] sm:size-[324px] lg:top-[405px] lg:size-[600px]"
      />

      {/* Floor glow under the chair */}
      <div
        aria-hidden
        className="absolute bottom-2 left-[44.7%] h-20 w-[380px] -translate-x-1/2 rounded-[100%] bg-[#8b6ce6]/32 blur-3xl sm:w-[420px] lg:h-24 lg:w-[460px]"
      />
      {/* Contact shadow */}
      <div
        aria-hidden
        className="absolute bottom-1 left-[45%] h-9 w-[400px] -translate-x-1/2 rounded-[100%] bg-black/70 blur-2xl sm:w-[440px] lg:h-12 lg:w-[520px]"
      />

      {/* Portrait cutout — mid-front 3D Z layer */}
      <div
        style={{ transform: "translateZ(26px)" }}
        className="pointer-events-none relative size-full"
      >
        <Image
          src={bannerImage}
          alt={name}
          fill
          priority
          sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 592px"
          className="object-contain object-bottom drop-shadow-[0_20px_38px_rgba(0,0,0,0.6)]"
        />
      </div>

      {/* Floating glass status badge — elevated 3D Z layer */}
      <div
        aria-hidden
        style={{ transform: "translateZ(54px)" }}
        className="animate-float-slow pointer-events-none absolute left-0 top-14 hidden items-center gap-2 rounded-2xl border border-border bg-card/90 px-3.5 py-2 shadow-[0_14px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:flex lg:-left-2 lg:top-24 dark:border-white/15 dark:bg-[#121217]/85 dark:shadow-[0_14px_36px_rgba(0,0,0,0.6)]"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-[#8b6ce6]/15 text-[#8b6ce6] dark:bg-[#8b6ce6]/20 dark:text-[#c9b8ff]">
          <Sparkles className="size-3.5" />
        </span>
        <div className="leading-tight">
          <span className="block text-[10px] font-bold tracking-[0.18em] text-[#b18cff] uppercase">
            Stack
          </span>
          <span className="text-xs font-semibold text-foreground">
            Next.js • Node.js
          </span>
        </div>
      </div>

      {/* Floating location badge — elevated 3D Z layer */}
      <div
        aria-hidden
        style={{ transform: "translateZ(48px)" }}
        className="animate-float-delayed pointer-events-none absolute bottom-12 right-0 hidden items-center gap-2 rounded-2xl border border-border bg-card/90 px-3.5 py-2 shadow-[0_14px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:flex lg:bottom-20 lg:right-2 dark:border-white/15 dark:bg-[#121217]/85 dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
      >
        <MapPin className="size-3.5 text-[#b18cff]" />
        <span className="text-xs font-semibold text-foreground/90">{location}</span>
      </div>
    </div>
  );
};

export default HeroStage3D;
