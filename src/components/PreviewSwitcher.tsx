"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export type PreviewId = 1 | 2 | 3;

export const PREVIEW_OPTIONS: readonly {
  id: PreviewId;
  short: string;
  label: string;
  vibe: string;
}[] = [
  { id: 1, short: "01", label: "Sunlit Denison", vibe: "Warm Editorial" },
  { id: 2, short: "02", label: "Morning Lantern", vibe: "Airy Botanical" },
  { id: 3, short: "03", label: "Roast & Radiance", vibe: "Golden Craft" },
];

interface PreviewSwitcherProps {
  active: PreviewId;
  onSelect: (id: PreviewId) => void;
}

export function PreviewSwitcher({ active, onSelect }: PreviewSwitcherProps) {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-3 w-full max-w-fit">
      <nav
        aria-label="Website design preview switcher"
        className="flex items-center gap-1 rounded-full border border-white/20 bg-[#1B1511]/88 p-1.5 text-[#FBF8F3] shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
      >
        <span className="hidden items-center gap-1.5 pl-3 pr-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DDA14A] sm:inline-flex">
          <Sparkles className="h-3 w-3" />
          Previews
        </span>
        {PREVIEW_OPTIONS.map((opt) => {
          const isActive = opt.id === active;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              aria-pressed={isActive}
              className={`tactile-press relative rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4 ${
                isActive ? "text-[#16120F]" : "text-[#E6DACB] hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activePreviewPill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#F5EFE6]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-mono text-[10px] opacity-65">{opt.short}</span>
                <span>{opt.label}</span>
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
