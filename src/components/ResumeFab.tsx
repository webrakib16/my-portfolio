import { Save } from "lucide-react";
import { cn } from "cn";
import { profile } from "@/data/portfolio";

/**
 * Fixed resume button.
 * - Small devices: vertical tab on the right edge (centered), reading bottom-to-top.
 * - Tablet/laptop/big screens: horizontal at the bottom-right, aligned with the navbar width.
 * Visible on every page while scrolling.
 */
const ResumeFab = () => {
  return (
    <a
      href={profile.resumeUrl}
      download
      aria-label="Download Resume"
      className={cn(
        "group fixed z-40 inline-flex items-center gap-2 text-[20px] font-bold tracking-[0.3em] text-muted-foreground uppercase transition-all duration-300",
        // Mobile — vertical tab, right edge, centered
        "right-1.5 top-1/2 -translate-y-1/2 flex-col rounded-xl border border-white/10 bg-background/60 px-1.5 py-3 backdrop-blur-md",
        // sm+ — horizontal, bottom-right, aligned with navbar content
        "sm:top-auto sm:bottom-5 sm:right-6 sm:translate-y-0 sm:flex-row sm:rounded-lg sm:border-transparent sm:bg-transparent sm:px-2 sm:py-1.5",
        "lg:right-[max(1.5rem,calc((100vw_-_80rem)/2_+_2rem))] lg:bottom-6",
        // Hover states
        "hover:text-[#c9b8ff] hover:border-[#8b6ce6]/40 hover:bg-[#8b6ce6]/5 sm:hover:bg-[#8b6ce6]/5 sm:hover:shadow-[0_4px_18px_rgba(139,108,230,0.25)] sm:hover:-translate-y-0.5 sm:active:translate-y-0"
      )}
    >
      {/* Icon on top for the vertical (mobile) layout */}
      <Save
        className="size-3.5 shrink-0 sm:hidden"
        strokeWidth={2.4}
      />
      <span className="[writing-mode:vertical-rl] rotate-180 sm:[writing-mode:horizontal-tb] sm:rotate-0">
        RESUME
      </span>
      {/* Icon after the text for the horizontal (desktop) layout */}
      <Save
        className="hidden size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5 sm:block"
        strokeWidth={2.4}
      />
    </a>
  );
};

export default ResumeFab;
