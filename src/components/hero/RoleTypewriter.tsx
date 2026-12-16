"use client";

import { useEffect, useState } from "react";

/**
 * Smooth typewriter cycle for the hero sentences from portfolio.ts.
 */
const RoleTypewriter = ({
  roles,
  className,
}: {
  roles: string[];
  className?: string;
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  const currentRole = roles[roleIndex] ?? "";

  useEffect(() => {
    if (roles.length <= 1) return;

    let delay = deleting ? 22 : 42;

    if (!deleting && charIndex === currentRole.length) {
      delay = 2100;
    } else if (deleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIndex === currentRole.length) {
        setDeleting(true);
      } else if (deleting && charIndex === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setCharIndex((prev) => prev + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, currentRole.length, deleting, roles.length]);

  const text = currentRole.slice(0, charIndex);

  return (
    <span className={className} aria-live="polite">
      <span>{text || "\u00A0"}</span>
      <span
        aria-hidden
        className="animate-blink ml-1 inline-block h-[1em] w-[2.5px] translate-y-[0.12em] rounded-full bg-[#b18cff] shadow-[0_0_12px_rgba(177,140,255,0.95)]"
      />
    </span>
  );
};

export default RoleTypewriter;
