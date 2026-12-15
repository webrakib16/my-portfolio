"use client";

import { useEffect, useRef } from "react";

const particles = [
  { top: "14%", left: "12%", size: "size-1", delay: "0s" },
  { top: "24%", left: "82%", size: "size-1.5", delay: "1.1s" },
  { top: "42%", left: "26%", size: "size-1", delay: "2.2s" },
  { top: "58%", left: "74%", size: "size-1", delay: "0.7s" },
  { top: "74%", left: "18%", size: "size-1.5", delay: "1.8s" },
  { top: "86%", left: "62%", size: "size-1", delay: "2.9s" },
];

/**
 * Site-wide ambient backdrop: subtle film grain, breathing purple aurora,
 * floating particles, and a cursor-following spotlight on pointer devices.
 */
const AmbientBackdrop = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;

    const apply = () => {
      frame = 0;
      el.style.background = `radial-gradient(640px circle at ${targetX}px ${targetY}px, rgba(139, 108, 230, 0.095), transparent 65%)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Ambient aurora orbs */}
      <div className="animate-pulse-glow absolute -left-40 top-1/4 h-[540px] w-[540px] rounded-full bg-violet-700/12 blur-[155px]" />
      <div className="animate-pulse-glow absolute -right-40 bottom-1/4 h-[500px] w-[500px] rounded-full bg-[#8b6ce6]/12 blur-[155px]" />
      <div className="absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/8 blur-[160px]" />

      {/* Floating ambient starlight motes */}
      {particles.map((p, idx) => (
        <span
          key={idx}
          className={`animate-float-slow absolute rounded-full bg-[#c9b8ff]/50 shadow-[0_0_10px_rgba(201,184,255,0.7)] ${p.size}`}
          style={{ top: p.top, left: p.left, animationDelay: p.delay }}
        />
      ))}

      {/* Cursor-following radial glow */}
      <div ref={glowRef} className="absolute inset-0 transition-opacity duration-500" />

      {/* Ultra-fine SVG noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};

export default AmbientBackdrop;
