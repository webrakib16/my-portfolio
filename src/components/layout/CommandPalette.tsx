"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Search,
  User,
  X,
} from "lucide-react";
import { profile, projects, socials } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/shared/icons";

type PaletteItem = {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint: string;
  Icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
};

/**
 * Interactive Ctrl+K / ⌘K command palette for fast portfolio navigation & actions.
 */
const CommandPalette = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const jumpTo = (id: string) => {
    setOpen(false);
    setQuery("");
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(id === "home" ? "/" : `/#${id}`);
    }
  };

  const goToAbout = () => {
    setOpen(false);
    setQuery("");
    router.push("/about");
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  if (!open) return null;

  const items: PaletteItem[] = [
    { id: "sec-home", group: "Sections", label: "Hero / Home", hint: "01", Icon: Home, onSelect: () => jumpTo("home") },
    { id: "sec-about", group: "Sections", label: "About Me (Dedicated Page)", hint: "/about", Icon: User, onSelect: goToAbout },
    { id: "sec-projects", group: "Sections", label: "Featured Projects", hint: "02", Icon: FolderGit2, onSelect: () => jumpTo("projects") },
    { id: "sec-skills", group: "Sections", label: "Tech Stack & Skills", hint: "03", Icon: Layers, onSelect: () => jumpTo("skills") },
    { id: "sec-education", group: "Sections", label: "Education Timeline", hint: "04", Icon: GraduationCap, onSelect: () => jumpTo("education") },
    { id: "sec-contact", group: "Sections", label: "Contact & Get in Touch", hint: "05", Icon: Mail, onSelect: () => jumpTo("contact") },
    ...projects.map((p) => ({
      id: `proj-${p.title}`,
      group: "Projects" as const,
      label: `${p.title} — Live Demo`,
      hint: p.subtitle,
      Icon: ArrowUpRight,
      onSelect: () => {
        window.open(p.liveUrl, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    })),
    {
      id: "act-resume",
      group: "Actions",
      label: "Download Resume (PDF)",
      hint: "Resume",
      Icon: FileText,
      onSelect: () => {
        const link = document.createElement("a");
        link.href = profile.resumeUrl;
        link.download = "";
        link.click();
        setOpen(false);
      },
    },
    {
      id: "act-email",
      group: "Actions",
      label: copiedKey === "email" ? "Email Copied!" : `Copy Email (${profile.email})`,
      hint: "Clipboard",
      Icon: copiedKey === "email" ? Check : Copy,
      onSelect: () => copyText("email", profile.email),
    },
    {
      id: "act-whatsapp",
      group: "Actions",
      label: `Chat on WhatsApp (${profile.phone})`,
      hint: "Business",
      Icon: WhatsappIcon,
      onSelect: () => {
        window.open(profile.whatsapp, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    },
    {
      id: "act-github",
      group: "Actions",
      label: "Open GitHub Profile",
      hint: "External",
      Icon: GithubIcon,
      onSelect: () => {
        window.open(socials.github, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    },
    {
      id: "act-linkedin",
      group: "Actions",
      label: "Open LinkedIn Profile",
      hint: "External",
      Icon: LinkedinIcon,
      onSelect: () => {
        window.open(socials.linkedin, "_blank", "noopener,noreferrer");
        setOpen(false);
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
    : items;

  const groups: Array<PaletteItem["group"]> = ["Sections", "Projects", "Actions"];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation menu"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md sm:pt-28"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-card/95 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#111116]/95 dark:shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(139,108,230,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="size-4 shrink-0 text-[#b18cff]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open /about, or run action..."
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-7 shrink-0 place-items-center rounded-lg border border-white/10 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (!groupItems.length) return null;
              return (
                <div key={group} className="mb-3 last:mb-0">
                  <p className="px-3 pb-1.5 text-[10px] font-bold tracking-[0.22em] text-[#b18cff] uppercase">
                    {group}
                  </p>
                  <div className="space-y-1">
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.onSelect}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-all hover:bg-[#8b6ce6]/15"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-[#c9b8ff] transition-colors group-hover:border-[#8b6ce6]/60 group-hover:bg-[#8b6ce6]/20 group-hover:text-white">
                            <item.Icon className="size-4" />
                          </span>
                          <span className="truncate text-sm font-semibold text-foreground group-hover:text-white">
                            {item.label}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                          {item.hint}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-[11px] text-muted-foreground">
          <span>{profile.name} — Portfolio Explorer</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
