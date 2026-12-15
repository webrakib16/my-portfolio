"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "cn";

export type CardVariant = "default" | "chamfer" | "hud" | "bento";

const variantClasses: Record<CardVariant, string> = {
  default: "rounded-3xl",
  chamfer: "rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl",
  hud: "rounded-2xl",
  bento: "rounded-2xl rounded-tr-[28px] rounded-bl-[28px]",
};

/**
 * Interactive 3D glass card with mouse-tracking tilt, specular sheen,
 * holographic border reveal, and bespoke architectural variants.
 */
const SpotlightCard = ({
  children,
  className,
  spotlightColor = "rgba(166, 120, 240, 0.2)",
  tilt = true,
  maxTilt = 7,
  variant = "default",
  dotGrid = false,
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  maxTilt?: number;
  variant?: CardVariant;
  dotGrid?: boolean;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);

    if (!tilt || window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale3d(1.012, 1.012, 1.012)`;
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (tilt) {
      el.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transformStyle: "preserve-3d", willChange: tilt ? "transform" : undefined }}
      className={cn(
        "group relative overflow-hidden border border-border bg-card/90 shadow-[0_12px_36px_rgba(20,19,26,0.06)] backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-[#8b6ce6]/55 hover:shadow-[0_20px_50px_rgba(139,108,230,0.14)] dark:border-white/10 dark:bg-gradient-to-b dark:from-[#18181f]/90 dark:via-[#121217]/92 dark:to-[#0d0d11]/95 dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)] dark:hover:shadow-[0_20px_55px_rgba(0,0,0,0.65),0_0_36px_rgba(139,108,230,0.18)]",
        variantClasses[variant],
        className
      )}
    >
      {/* Optional micro blueprint dot-grid revealed by hover */}
      {dotGrid && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(20,19,26,0.08)_1px,transparent_1px)] [background-size:14px_14px] opacity-35 transition-opacity duration-300 group-hover:opacity-70 dark:bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]"
        />
      )}

      {/* Top specular highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent opacity-60 transition-opacity duration-300 group-hover:via-[#8b6ce6]/50 group-hover:opacity-100 dark:via-white/25 dark:group-hover:via-[#c9b8ff]/50"
      />

      {/* Architectural HUD corner brackets */}
      {variant === "hud" && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute top-2.5 left-2.5 size-3 rounded-tl border-t-2 border-l-2 border-[#a678f0]/40 transition-colors duration-300 group-hover:border-[#e2d6ff]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-2.5 bottom-2.5 size-3 rounded-br border-r-2 border-b-2 border-[#a678f0]/40 transition-colors duration-300 group-hover:border-[#e2d6ff]"
          />
        </>
      )}

      {/* Mouse-tracking radial spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 65%)`,
        }}
      />

      {/* Specular 3D rim glare */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-white/15 transition-opacity duration-300 group-hover:opacity-100",
          variantClasses[variant]
        )}
      />

      {children}
    </div>
  );
};

export default SpotlightCard;
