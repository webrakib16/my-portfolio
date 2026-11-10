"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { contact, profile, socials } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { cn } from "cn";

const infoCards = [
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
    Icon: Phone,
    external: false,
    download: false,
  },
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
    download: false,
  },
  {
    label: "LinkedIn",
    value: socials.linkedin.replace(/^https:\/\/www\./, "").replace(/\/$/, ""),
    href: socials.linkedin,
    Icon: LinkedinIcon,
    external: true,
    download: false,
  },
  {
    label: "GitHub",
    value: socials.github.replace(/^https:\/\//, "").replace(/\/$/, ""),
    href: socials.github,
    Icon: GithubIcon,
    external: true,
    download: false,
  },
  {
    label: "Location",
    value: profile.location,
    href: null,
    Icon: MapPin,
    external: false,
    download: false,
  },
  {
    label: "Resume",
    value: "View professional profile",
    href: profile.resumeUrl,
    Icon: ArrowUpRight,
    external: false,
    download: true,
  },
];

const cardClass =
  "group flex w-full items-center gap-4 rounded-2xl border border-[#8b6ce6]/20 bg-[#160d2e]/50 p-4 text-left shadow-[0_0_30px_rgba(139,108,230,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/[0.07] hover:shadow-[0_0_35px_rgba(139,108,230,0.2)]";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-[#8b6ce6]/60 focus:bg-[#8b6ce6]/[0.05] focus:shadow-[0_0_0_3px_rgba(139,108,230,0.15)]";

const labelClass =
  "block pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground";

const Contact = () => {
  const [topic, setTopic] = useState(contact.topics[0] ?? "Project");

  // No backend — opens the visitor's mail client with the message prefilled
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `[${topic}] Message from ${name || "portfolio visitor"}`;
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      {/* Soft glow behind the section */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left — heading, info cards, status */}
          <div>
            <Reveal>
              <h2 className="text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Get in Touch
              </h2>
            </Reveal>

            <div className="mt-8 space-y-3.5">
              {infoCards.map((card, i) => (
                <Reveal key={card.label} delay={i * 80}>
                  {card.href ? (
                    <a
                      href={card.href}
                      {...(card.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      {...(card.download ? { download: true } : {})}
                      className={cardClass}
                    >
                      <CardInner card={card} />
                    </a>
                  ) : (
                    <div className={cardClass}>
                      <CardInner card={card} />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            <Reveal delay={infoCards.length * 80}>
              <div className="mt-7 flex items-center gap-3.5 rounded-2xl border border-[#8b6ce6]/20 bg-[#160d2e]/50 px-5 py-4 backdrop-blur-sm">
                <span className="relative flex size-2.5 shrink-0" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b18cff] opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-[#b18cff]" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-foreground">
                  {contact.status}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right — conversation form */}
          <Reveal delay={200} className="h-full">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col rounded-3xl border border-[#8b6ce6]/25 bg-[#160d2e]/60 p-6 shadow-[0_0_50px_rgba(139,108,230,0.1)] backdrop-blur-sm sm:p-8"
            >
              <h3 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Start a conversation.
              </h3>

              <div className="grid gap-4 pt-6 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <fieldset className="pt-5">
                <legend className={cn(labelClass, "pb-0")}>Topic</legend>
                <div className="flex flex-wrap gap-2 pt-3">
                  {contact.topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      aria-pressed={topic === t}
                      className={cn(
                        "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300",
                        topic === t
                          ? "border-[#8b6ce6]/70 bg-[#8b6ce6]/15 text-[#d8c7ff] shadow-[0_0_16px_rgba(139,108,230,0.3)]"
                          : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-[#8b6ce6]/40 hover:text-foreground"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-1 flex-col pt-5">
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me a little about what you want to build, discuss, or explore."
                  className={cn(fieldClass, "min-h-[110px] flex-1 resize-none")}
                />
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#7c5ce0] to-[#a678f0] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#8b6ce6]/30 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_24px_rgba(139,108,230,0.5)] active:translate-y-0 active:scale-95"
                >
                  <Send className="size-4" />
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

type InfoCard = (typeof infoCards)[number];

const CardInner = ({ card }: { card: InfoCard }) => (
  <>
    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#8b6ce6]/40 bg-[#8b6ce6]/10 text-[#b18cff] shadow-[0_0_18px_rgba(139,108,230,0.15)] transition-all duration-300 group-hover:border-[#8b6ce6] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,108,230,0.45)]">
      <card.Icon className="size-5" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
        {card.label}
      </span>
      <span className="block truncate pt-1 text-sm font-semibold text-foreground sm:text-[15px]">
        {card.value}
      </span>
    </span>
    {card.href && (
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c9b8ff]" />
    )}
  </>
);

export default Contact;
