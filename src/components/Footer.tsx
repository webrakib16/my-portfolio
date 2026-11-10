import { Mail } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "@/components/icons";

const socialLinks = [
  { label: "GitHub", href: socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon },
  { label: "Facebook", href: socials.facebook, Icon: FacebookIcon },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-white/10 bg-[#0d0718]"
    >
      {/* Neon top edge + soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8b6ce6]/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[240px] w-[640px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Upper — brand left, socials + email right */}
        <div className="flex flex-col gap-8 py-14 sm:py-16 md:flex-row md:items-center md:justify-between md:gap-10">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-xl font-extrabold tracking-[0.12em] text-white uppercase"
            >
              {profile.lastName}
            </a>
            <p className="pt-1.5 text-[11px] font-bold tracking-[0.25em] text-[#b18cff] uppercase">
              {profile.role}
            </p>
            <p className="max-w-sm pt-4 text-sm leading-relaxed text-muted-foreground">
              Building modern, responsive web applications with clean code and
              purposeful design — from concept to deployment.
            </p>
          </div>

          {/* Socials + email */}
          <div className="md:text-right">
            <div className="flex items-center gap-3 md:justify-end">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/5 text-[#c9b8ff] transition-all hover:-translate-y-1 hover:border-[#8b6ce6] hover:bg-[#8b6ce6]/15 hover:text-white hover:shadow-[0_0_20px_rgba(139,108,230,0.45)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 pt-5 text-sm font-medium text-muted-foreground transition-colors hover:text-[#c9b8ff]"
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
