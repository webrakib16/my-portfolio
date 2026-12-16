"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { contact, profile, socials } from "@/data/portfolio";
import Reveal from "@/components/shared/Reveal";
import SpotlightCard from "@/components/shared/SpotlightCard";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/shared/icons";

const toInternationalTel = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `+88${digits}`;
  if (digits.startsWith("880")) return `+${digits}`;
  return `+${digits}`;
};

const infoCards = [
  {
    label: "Business Phone",
    channel: "Call",
    value: profile.phone,
    href: `tel:${toInternationalTel(profile.phone)}`,
    Icon: Phone,
    external: false,
    copyable: true,
  },
  {
    label: "WhatsApp",
    channel: "WhatsApp",
    value: profile.phone,
    href: profile.whatsapp,
    Icon: WhatsappIcon,
    external: true,
    copyable: true,
  },
  {
    label: "Email",
    channel: "Inbox",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
    copyable: true,
  },
  {
    label: "LinkedIn",
    channel: "Network",
    value: socials.linkedin.replace(/^https:\/\/www\./, "").replace(/\/$/, ""),
    href: socials.linkedin,
    Icon: LinkedinIcon,
    external: true,
    copyable: false,
  },
  {
    label: "GitHub",
    channel: "Code",
    value: socials.github.replace(/^https:\/\//, "").replace(/\/$/, ""),
    href: socials.github,
    Icon: GithubIcon,
    external: true,
    copyable: false,
  },
];

/**
 * Direct contact channels (Business Phone, WhatsApp, Email, LinkedIn, GitHub).
 */
const ContactInfoList = ({
  copiedLabel,
  onCopy,
}: {
  copiedLabel: string | null;
  onCopy: (label: string, value: string) => void;
}) => {
  return (
    <div>
      <Reveal variant="blur">
        <h2 className="text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Get in{" "}
          <span className="animate-gradient-flow bg-gradient-to-r from-[#a678f0] via-[#e2d6ff] to-[#8b6ce6] bg-clip-text text-transparent">
            Touch
          </span>
        </h2>
      </Reveal>

      <div className="mt-8 space-y-3">
        {infoCards.map((card, i) => {
          const isCopied = copiedLabel === card.label;
          return (
            <Reveal key={card.label} delay={i * 70}>
              <SpotlightCard variant="bento" maxTilt={7} className="hover:-translate-y-0.5">
                <div className="relative flex items-center gap-2 pr-3">
                  <span
                    aria-hidden
                    className="ml-2 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#e2d6ff] via-[#8b6ce6] to-transparent opacity-60 transition-all duration-300 group-hover:h-12 group-hover:opacity-100"
                  />
                  <a
                    href={card.href}
                    {...(card.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex min-w-0 flex-1 items-center gap-4 p-3.5 pl-2 text-left"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 text-[#b18cff] shadow-[0_0_18px_rgba(139,108,230,0.15)] transition-all duration-300 group-hover:border-[#8b6ce6] group-hover:bg-[#8b6ce6]/20 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,108,230,0.45)]">
                      <card.Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                          {card.label}
                        </span>
                        <span className="rounded-md border border-[#8b6ce6]/30 bg-[#8b6ce6]/10 px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-[#c9b8ff] uppercase">
                          {card.channel}
                        </span>
                      </span>
                      <span className="block truncate pt-0.5 text-sm font-semibold text-foreground sm:text-[15px]">
                        {card.value}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c9b8ff]" />
                  </a>

                  {card.copyable && (
                    <button
                      type="button"
                      onClick={() => onCopy(card.label, card.value)}
                      aria-label={`Copy ${card.label}`}
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-[#8b6ce6]/50 hover:bg-[#8b6ce6]/15 hover:text-white"
                    >
                      {isCopied ? (
                        <Check className="size-4 text-emerald-400" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={infoCards.length * 70}>
        <div className="mt-6 flex items-center justify-between gap-3.5 rounded-2xl border border-border bg-card/85 px-5 py-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#121217]/80 dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
          <div className="flex items-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-foreground">
              {contact.status}
            </span>
          </div>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-bold text-[#c9b8ff] transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/15 hover:text-white"
          >
            <WhatsappIcon className="size-3.5 text-[#b18cff]" />
            WhatsApp Active
          </a>
        </div>
      </Reveal>
    </div>
  );
};

export default ContactInfoList;
