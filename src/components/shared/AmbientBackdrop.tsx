"use client";

import { useEffect, useRef } from "react";

/**
 * Clean, minimal site-wide ambient backdrop with a soft cursor-following glow
 * on pointer devices and subtle depth shading.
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
      el.style.background = `radial-gradient(680px circle at ${targetX}px ${targetY}px, rgba(139, 108, 230, 0.05), transparent 65%)`;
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
      {/* Subtle top-down ambient vignette */}
      <div className="absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-[#8b6ce6]/[0.05] blur-[160px]" />

      {/* Cursor-following soft radial glow */}
      <div ref={glowRef} className="absolute inset-0 transition-opacity duration-500" />
    </div>
  );
};

export default AmbientBackdrop;
