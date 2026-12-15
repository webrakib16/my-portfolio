"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "cn";
import { Menu, Search, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const navContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", "projects", "skills", "education", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveHash(visible.target.id === "home" ? "" : `#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (pathname !== "/") return false;
    const hash = href.startsWith("/#") ? href.slice(1) : href;
    return activeHash === hash;
  };

  const activeNavKey =
    navLinks.find((link) => isLinkActive(link.href))?.href ?? null;
  const targetKey = hoveredKey ?? activeNavKey;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (!targetKey) {
        setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
        return;
      }
      const el = tabRefs.current[targetKey];
      if (!el) return;
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: 1,
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [targetKey]);

  const openPalette = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 shadow-[0_8px_32px_rgba(0,0,0,0.16)] backdrop-blur-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* Subtle bottom neon hairline when scrolled */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8b6ce6]/50 to-transparent transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />

      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-24 lg:grid lg:grid-cols-3 lg:px-8">
        {/* Brand — left */}
        <div className="justify-self-start">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-lg font-extrabold tracking-[0.14em] text-foreground uppercase sm:text-xl"
          >
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b18cff] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#8b6ce6] shadow-[0_0_10px_rgba(139,108,230,0.9)]" />
            </span>
            <span className="transition-colors group-hover:text-[#8b6ce6] dark:group-hover:text-[#d8c7ff]">
              {profile.lastName}
            </span>
          </Link>
        </div>

        {/* Centered Glass Navigation Capsule (About, Work, Contact, Search Me) */}
        <div className="hidden justify-self-center lg:block">
          <div
            ref={navContainerRef}
            onMouseLeave={() => setHoveredKey(null)}
            className="relative flex items-center gap-1 rounded-full border border-border bg-card/75 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:bg-[#121218]/80 dark:shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
          >
            {/* Sliding fluid hover/active pill */}
            <span
              aria-hidden
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
              className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 rounded-full border border-[#8b6ce6]/45 bg-[#8b6ce6]/15 shadow-[0_0_20px_rgba(139,108,230,0.22)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              const isHighlighted = targetKey === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    tabRefs.current[link.href] = el;
                  }}
                  onMouseEnter={() => setHoveredKey(link.href)}
                  onFocus={() => setHoveredKey(link.href)}
                  onBlur={() => setHoveredKey(null)}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors duration-200",
                    isHighlighted || active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#8b6ce6] to-transparent"
                    />
                  )}
                </Link>
              );
            })}

            <span aria-hidden className="mx-1 h-4 w-px bg-border" />

            <button
              type="button"
              ref={(el) => {
                tabRefs.current["search-me"] = el;
              }}
              onMouseEnter={() => setHoveredKey("search-me")}
              onFocus={() => setHoveredKey("search-me")}
              onBlur={() => setHoveredKey(null)}
              onClick={openPalette}
              aria-label="Search Me"
              className={cn(
                "relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase transition-colors duration-200",
                hoveredKey === "search-me"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Search className="size-3.5 text-[#8b6ce6] dark:text-[#b18cff]" />
              <span>Search Me</span>
            </button>
          </div>
        </div>

        {/* Right — Dark/Light Toggle (desktop) + Mobile controls */}
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />

          <button
            type="button"
            onClick={openPalette}
            aria-label="Search Me"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-[#8b6ce6]/55 hover:bg-[#8b6ce6]/10 lg:hidden"
          >
            <Search className="size-4 text-[#8b6ce6] dark:text-[#b18cff]" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-[#8b6ce6]/55 hover:bg-[#8b6ce6]/10 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold tracking-[0.08em] uppercase transition-colors",
                      active
                        ? "bg-[#8b6ce6]/15 text-[#8b6ce6] dark:text-[#d8c7ff]"
                        : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                    )}
                  >
                    <span>{link.label}</span>
                    {active && <span className="size-1.5 rounded-full bg-[#8b6ce6]" />}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={openPalette}
                className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-bold tracking-[0.08em] text-foreground/80 uppercase transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                <Search className="size-4 text-[#8b6ce6] dark:text-[#b18cff]" />
                <span>Search Me</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
