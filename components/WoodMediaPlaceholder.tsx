"use client";

import { useId } from "react";
import { TreeDeciduous } from "lucide-react";

export type WoodPlaceholderVariant =
  | "hero"
  | "about"
  | "frames"
  | "office"
  | "jewel"
  | "kitchen"
  | "decor"
  | "founder";

const VARIANT_GRADIENT: Record<
  WoodPlaceholderVariant,
  { from: string; via: string; to: string; accent: string }
> = {
  hero: { from: "#2a1a0f", via: "#4a3220", to: "#120c08", accent: "rgba(200,169,106,0.14)" },
  about: { from: "#24180f", via: "#453220", to: "#0f0a06", accent: "rgba(200,169,106,0.12)" },
  frames: { from: "#2d1c12", via: "#4d3624", to: "#140d09", accent: "rgba(200,169,106,0.11)" },
  office: { from: "#1f1610", via: "#3a2a1c", to: "#0c0805", accent: "rgba(200,169,106,0.1)" },
  jewel: { from: "#261811", via: "#422e1f", to: "#100a07", accent: "rgba(200,169,106,0.13)" },
  kitchen: { from: "#22170e", via: "#3f2c1a", to: "#0e0905", accent: "rgba(200,169,106,0.1)" },
  decor: { from: "#281a10", via: "#483424", to: "#110b07", accent: "rgba(200,169,106,0.12)" },
  founder: { from: "#1e1510", via: "#35261a", to: "#0a0705", accent: "rgba(200,169,106,0.09)" },
};

type Props = {
  variant?: WoodPlaceholderVariant;
  /** Short description for assistive tech */
  alt?: string;
  className?: string;
};

/**
 * Local, wood-themed media placeholder (SVG + gradients only — no remote assets).
 */
export default function WoodMediaPlaceholder({
  variant = "hero",
  className = "",
  alt = "Wood texture placeholder",
}: Props) {
  const rawId = useId().replace(/:/g, "");
  const patternId = `wood-pattern-${rawId}`;
  const gradId = `wood-vignette-${rawId}`;
  const g = VARIANT_GRADIENT[variant] ?? VARIANT_GRADIENT.hero;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(145deg, ${g.from} 0%, ${g.via} 48%, ${g.to} 100%)`,
        }}
      />

      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <pattern id={patternId} width="160" height="160" patternUnits="userSpaceOnUse">
            <path
              d="M0 52 C40 28 80 72 160 44"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1.2"
            />
            <path
              d="M0 96 C55 70 105 118 160 88"
              fill="none"
              stroke="rgba(0,0,0,0.2)"
              strokeWidth="1"
            />
            <path
              d="M0 120 C48 100 112 140 160 108"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="0.8"
            />
            <path
              d="M-10 24 C50 8 110 36 170 18"
              fill="none"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="0.9"
            />
          </pattern>
          <radialGradient id={gradId} cx="32%" cy="22%" r="70%">
            <stop offset="0%" stopColor={g.accent} />
            <stop offset="55%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        <rect width="100%" height="100%" fill={`url(#${gradId})`} />
      </svg>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            95deg,
            transparent,
            transparent 1px,
            rgba(0,0,0,0.12) 1px,
            rgba(0,0,0,0.12) 2px
          )`,
        }}
      />

      <TreeDeciduous
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22%] max-h-32 w-[22%] max-w-32 -translate-x-1/2 -translate-y-1/2 text-white/[0.06]"
        strokeWidth={1}
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
    </div>
  );
}
