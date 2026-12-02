"use client";

import React from "react";

export type LogoVariant = "full" | "seal" | "mark";
export type LogoTheme = "warm" | "dark" | "botanical";

interface BrandLogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const PALETTES: Record<
  LogoTheme,
  {
    ringBg: string;
    ringStroke: string;
    lanternStroke: string;
    cupFill: string;
    cupStroke: string;
    flameFill: string;
    leafFill: string;
    saltFill: string;
    wordmark: string;
    subtext: string;
  }
> = {
  warm: {
    ringBg: "#231B15",
    ringStroke: "#D4943A",
    lanternStroke: "#FBF8F3",
    cupFill: "#E9B96E",
    cupStroke: "#FBF8F3",
    flameFill: "#D4943A",
    leafFill: "#7E9A84",
    saltFill: "#FBF8F3",
    wordmark: "#231B15",
    subtext: "#6E5B4B",
  },
  botanical: {
    ringBg: "#1F2E33",
    ringStroke: "#C86D4B",
    lanternStroke: "#FDFCF9",
    cupFill: "#E2A689",
    cupStroke: "#FDFCF9",
    flameFill: "#E9B96E",
    leafFill: "#88A895",
    saltFill: "#FDFCF9",
    wordmark: "#1F2E33",
    subtext: "#5A6C72",
  },
  dark: {
    ringBg: "#231B15",
    ringStroke: "#DDA14A",
    lanternStroke: "#F5EFE6",
    cupFill: "#DDA14A",
    cupStroke: "#F5EFE6",
    flameFill: "#F4CA7E",
    leafFill: "#8EA993",
    saltFill: "#F5EFE6",
    wordmark: "#F5EFE6",
    subtext: "#C8B8A2",
  },
};

/**
 * Original Salt & Light Café brand logo:
 * Botanical Coffee-Cup & Lantern Seal crafted specifically for Kingston, Tasmania.
 */
export function BrandLogo({
  variant = "full",
  theme = "warm",
  className = "",
  size = "md",
}: BrandLogoProps) {
  const c = PALETTES[theme];
  const markSize = size === "sm" ? 36 : size === "lg" ? 68 : 46;

  const emblem = (
    <svg
      width={markSize}
      height={markSize}
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Outer organic seal */}
      <circle cx="36" cy="36" r="34" fill={c.ringBg} />
      <circle
        cx="36"
        cy="36"
        r="30"
        stroke={c.ringStroke}
        strokeWidth="1.25"
        strokeDasharray="2.5 2.5"
        opacity="0.72"
      />

      {/* Radiant morning light rays around lantern crown */}
      <path
        d="M36 9.5V13.2M24.2 14.5L26.8 17.2M47.8 14.5L45.2 17.2M19.5 22.5L22.5 23.6M52.5 22.5L49.5 23.6"
        stroke={c.flameFill}
        strokeWidth="1.45"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Lantern finial & cap */}
      <path
        d="M29.5 14.8H42.5L40.4 19H31.6L29.5 14.8Z"
        stroke={c.flameFill}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Arched lantern frame */}
      <path
        d="M22.5 27.5C22.5 21.8 28.4 19 36 19C43.6 19 49.5 21.8 49.5 27.5V44.2C49.5 48.2 46 51.5 41.8 51.5H30.2C26 51.5 22.5 48.2 22.5 44.2V27.5Z"
        stroke={c.lanternStroke}
        strokeWidth="1.65"
      />

      {/* Glowing flame / aromatic steam tear */}
      <path
        d="M35.4 24.4C37.5 27 37.5 30 35.4 32.1C33.3 30 33.3 27 35.4 24.4Z"
        fill={c.flameFill}
      />

      {/* Handcrafted ceramic coffee cup nestled inside the lantern */}
      <path
        d="M28.2 35.2H42.2V40.6C42.2 43.9 39.5 46.5 36.2 46.5H34.2C30.9 46.5 28.2 43.9 28.2 40.6V35.2Z"
        fill={c.cupFill}
        stroke={c.cupStroke}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M42.2 37.2H44.2C45.5 37.2 46.5 38.2 46.5 39.5C46.5 40.8 45.5 41.8 44.2 41.8H42.2"
        stroke={c.cupStroke}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <line
        x1="27.2"
        y1="48.5"
        x2="44.8"
        y2="48.5"
        stroke={c.lanternStroke}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Tasmanian eucalyptus & coffee-leaf botanical sprigs */}
      <path
        d="M19.5 48.5C15.5 44.5 14.3 38.2 16.5 33C19.2 36.4 20.6 42.2 19.5 48.5Z"
        fill={c.leafFill}
      />
      <path
        d="M16.5 33C17.4 38.2 18.2 43.5 19.5 48.5"
        stroke={c.ringBg}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M52.5 48.5C56.5 44.5 57.7 38.2 55.5 33C52.8 36.4 51.4 42.2 52.5 48.5Z"
        fill={c.leafFill}
      />
      <path
        d="M55.5 33C54.6 38.2 53.8 43.5 52.5 48.5"
        stroke={c.ringBg}
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Subtle crystalline salt facet at base */}
      <path
        d="M36 55L39 58L36 61L33 58L36 55Z"
        fill={c.saltFill}
        opacity="0.92"
      />
      <circle cx="29.5" cy="58" r="1.2" fill={c.ringStroke} opacity="0.8" />
      <circle cx="42.5" cy="58" r="1.2" fill={c.ringStroke} opacity="0.8" />
    </svg>
  );

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {emblem}
      </span>
    );
  }

  if (variant === "seal") {
    return (
      <div className={`inline-flex flex-col items-center gap-2.5 text-center ${className}`}>
        {emblem}
        <div>
          <span
            className="block font-serif text-lg font-semibold tracking-tight leading-none"
            style={{ color: c.wordmark }}
          >
            Salt &amp; Light
          </span>
          <span
            className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em]"
            style={{ color: c.subtext }}
          >
            Café · Kingston TAS
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {emblem}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-tight ${
            size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg sm:text-xl"
          }`}
          style={{ color: c.wordmark }}
        >
          Salt <span className="italic font-normal opacity-80">&amp;</span> Light
        </span>
        <span
          className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: c.subtext }}
        >
          Kingston Café · TAS
        </span>
      </div>
    </div>
  );
}
