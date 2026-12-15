"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant = "up" | "scale" | "blur" | "left" | "right";

const hiddenTransform: Record<RevealVariant, string> = {
  up: "translateY(28px)",
  scale: "translateY(18px) scale(0.96)",
  blur: "translateY(20px)",
  left: "translateX(-28px)",
  right: "translateX(28px)",
};

/**
 * Fades/slides/unblurs content in the first time it scrolls into view.
 */
const Reveal = ({
  children,
  delay = 0,
  variant = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0,0,0) scale(1)" : hiddenTransform[variant],
        filter: variant === "blur" ? (visible ? "blur(0px)" : "blur(6px)") : undefined,
        transition: `opacity 0.75s ${easing} ${delay}ms, transform 0.75s ${easing} ${delay}ms, filter 0.75s ${easing} ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
