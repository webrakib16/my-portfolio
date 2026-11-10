"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "cn";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-background/70 shadow-lg shadow-violet-500/5 backdrop-blur-xl"
          : "border-b border-white/5 bg-transparent"
      )}
    >
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-24 lg:px-8">
        {/* Brand — left */}
        <a
          href="#home"
          className="text-lg font-extrabold tracking-[0.12em] uppercase sm:text-xl"
        >
          <span className="text-white">{profile.lastName}</span>
        </a>

        {/* Email — center (desktop) */}
        <a
          href={`mailto:${profile.email}`}
          className="absolute left-1/2 hidden -translate-x-1/2 text-sm font-medium tracking-wide text-foreground/90 transition-colors hover:text-[#c9b8ff] lg:block"
        >
          {profile.email}
        </a>

        {/* Links — right (desktop) */}
        <div className="hidden items-center gap-8 justify-self-end lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-bold tracking-[0.08em] text-foreground uppercase transition-colors hover:text-[#c9b8ff]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-[#b18cff] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            download
            className="rounded-full border border-[#8b6ce6]/60 px-6 py-2.5 text-sm font-bold tracking-[0.08em] text-foreground uppercase shadow-[0_0_16px_rgba(139,108,230,0.25)] transition-all hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/10 hover:shadow-[0_0_24px_rgba(139,108,230,0.45)]"
          >
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:bg-white/5 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-background/90 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-bold tracking-[0.08em] text-foreground/80 uppercase transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex h-11 items-center rounded-full border border-[#8b6ce6]/60 px-6 text-sm font-bold tracking-[0.08em] text-foreground uppercase shadow-[0_0_16px_rgba(139,108,230,0.25)] transition-all hover:bg-[#8b6ce6]/10"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
