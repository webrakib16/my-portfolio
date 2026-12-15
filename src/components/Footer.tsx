import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import { FacebookIcon, GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons";

const socialLinks = [
  { label: "GitHub", href: socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", href: socials.whatsapp, Icon: WhatsappIcon },
  { label: "Facebook", href: socials.facebook, Icon: FacebookIcon },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary/40 dark:border-white/10 dark:bg-[#0b0b0f]">
      {/* Subtle top edge + soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8b6ce6]/50 to-transparent"
      />
      <div
        aria-hidden
        className="animate-pulse-glow pointer-events-none absolute left-1/2 top-0 h-[240px] w-[640px] -translate-x-1/2 rounded-full bg-[#8b6ce6]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Upper — brand left, socials + email right */}
        <div className="flex flex-col gap-8 py-14 sm:py-16 md:flex-row md:items-center md:justify-between md:gap-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-[0.12em] text-foreground uppercase transition-colors hover:text-[#8b6ce6] dark:hover:text-[#d8c7ff]"
            >
              <span className="size-2 rounded-full bg-[#b18cff] shadow-[0_0_10px_rgba(177,140,255,0.9)]" />
              {profile.lastName}
            </Link>
            <p className="pt-1.5 text-[11px] font-bold tracking-[0.25em] text-[#b18cff] uppercase">
              {profile.role}
            </p>
            <p className="max-w-sm pt-4 text-sm leading-relaxed text-muted-foreground">
              Building modern, responsive web applications with clean code and
              purposeful design — from concept to deployment.
            </p>
          </div>

          {/* Socials + email + back-to-top */}
          <div className="flex flex-col items-start gap-4 md:items-end md:text-right">
            <div className="flex items-center gap-3 md:justify-end">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/5 text-[#c9b8ff] transition-all duration-300 hover:-translate-y-1 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/20 hover:text-white hover:shadow-[0_0_22px_rgba(139,108,230,0.5)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
              <a
                href="#"
                aria-label="Back to top"
                className="group ml-1 inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs font-semibold text-muted-foreground transition-all hover:-translate-y-1 hover:border-[#8b6ce6]/50 hover:bg-[#8b6ce6]/10 hover:text-[#d8c7ff]"
              >
                <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Top</span>
              </a>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#c9b8ff]"
            >
              <Mail className="size-4 text-[#b18cff]" />
              {profile.email}
            </a>
          </div>
        </div>

        {/* Bottom bar — flush left/right; extra bottom padding on sm+ keeps the
            row clear of the fixed ResumeFab in the corner */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:pb-20 sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with <span className="text-[#c9b8ff]">Passion</span>,
            Crafted with <span className="text-[#c9b8ff]">Purpose</span>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
