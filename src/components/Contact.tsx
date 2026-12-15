"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { contact, profile, socials } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons";
import { cn } from "cn";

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

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-[#8b6ce6]/70 focus:bg-[#8b6ce6]/[0.06] focus:shadow-[0_0_0_3px_rgba(139,108,230,0.18)]";

const labelClass =
  "block pb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground";

type SubmittedData = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
};

const Contact = () => {
  const [topic, setTopic] = useState(contact.topics[0] ?? "Project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => {
        setCopiedLabel((current) => (current === label ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildWhatsappUrl = (data: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const lines = [
      `Hi Akib Rakib (${data.topic})`,
      data.message ? `\n${data.message}` : "\nI'd like to connect with you regarding an opportunity.",
      data.name || data.email
        ? `\n— ${data.name || "Visitor"}${data.email ? ` (${data.email})` : ""}`
        : "",
    ].join("");
    return `${profile.whatsapp}?text=${encodeURIComponent(lines)}`;
  };

  const buildMailtoUrl = (data: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const subject = `[${data.topic}] Message from ${data.name || "portfolio visitor"}`;
    const body = `${data.message}\n\n— ${data.name}${data.email ? ` (${data.email})` : ""}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error ?? "Unable to send right now. Try WhatsApp or Email.");
        return;
      }

      setSubmitted({
        id: payload.id ?? "SENT",
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Network error. You can send directly on WhatsApp or Email below.");
    } finally {
      setSubmitting(false);
    }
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
                        {/* Left docked neon bar */}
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
                            onClick={() => copyValue(card.label, card.value)}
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
                <div className="flex items-center gap-3">
                  <span className="relative flex size-2.5 shrink-0" aria-hidden>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b18cff] opacity-70" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-[#b18cff]" />
                  </span>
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

          {/* Right — active conversation form */}
          <Reveal delay={200} variant="scale" className="h-full">
            <SpotlightCard tilt={false} className="h-full">
              {submitted ? (
                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-5">
                    <div className="inline-flex size-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.25)]">
                      <CheckCircle2 className="size-7" />
                    </div>
                    <div>
                      <span className="rounded-full border border-[#8b6ce6]/40 bg-[#8b6ce6]/15 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#d8c7ff] uppercase">
                        Ref: {submitted.id}
                      </span>
                      <h3 className="pt-3 text-2xl font-extrabold text-white sm:text-3xl">
                        Message Ready &amp; Logged!
                      </h3>
                      <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                        Thanks, <strong className="text-white">{submitted.name}</strong>. Your{" "}
                        <span className="text-[#c9b8ff]">{submitted.topic}</span> inquiry has been
                        received. For instant reply, send it directly to WhatsApp or open in your
                        mail client:
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-muted-foreground">
                      <p className="font-semibold text-foreground/90">{submitted.message}</p>
                      <p className="pt-2 text-[11px] text-[#b18cff]">Reply to: {submitted.email}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={buildWhatsappUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] px-5 text-xs font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_8px_22px_-4px_rgba(139,108,230,0.45)] transition-all hover:-translate-y-0.5 hover:from-[#9779ed] hover:to-[#7452cf]"
                    >
                      <WhatsappIcon className="size-4" />
                      Send on WhatsApp ({profile.phone})
                    </a>
                    <a
                      href={buildMailtoUrl(submitted)}
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-xs font-bold text-white transition-all hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12"
                    >
                      <Mail className="size-4 text-[#b18cff]" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="ml-auto text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-white hover:underline"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative flex h-full flex-col p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                      Start a conversation.
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#c9b8ff] uppercase">
                      <span className="size-1.5 rounded-full bg-[#b18cff]" />
                      Live Form
                    </span>
                  </div>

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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                              ? "border-[#8b6ce6]/80 bg-[#8b6ce6]/20 text-[#e2d6ff] shadow-[0_0_18px_rgba(139,108,230,0.35)]"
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
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a little about what you want to build, discuss, or explore."
                      className={cn(fieldClass, "min-h-[110px] flex-1 resize-none")}
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl border border-[#a678f0]/45 bg-gradient-to-b from-[#8b6ce6] to-[#6847c2] px-6 text-sm font-bold text-white shadow-[0_1px_0_inset_rgba(255,255,255,0.22),0_10px_24px_-4px_rgba(139,108,230,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#9779ed] hover:to-[#7452cf] hover:shadow-[0_1px_0_inset_rgba(255,255,255,0.28),0_14px_30px_-4px_rgba(139,108,230,0.6)] active:translate-y-0 active:scale-95 disabled:pointer-events-none disabled:opacity-60"
                    >
                      <span
                        aria-hidden
                        className="group-hover:animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      />
                      {submitting ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                      {submitting ? "Sending..." : "Send Message"}
                    </button>

                    <a
                      href={buildWhatsappUrl({ name, email, topic, message })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 hover:border-[#8b6ce6]/60 hover:bg-[#8b6ce6]/12 hover:text-white"
                    >
                      <WhatsappIcon className="size-4 text-[#b18cff]" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
