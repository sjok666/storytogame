"use client";

// Casefile brand marks: the folder-and-lens logo and the owl detective mascot.

import { useI18n } from "@/lib/i18n/client";
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="7" width="22" height="18" rx="2.5" fill="#e7a94b" />
      <path d="M2 10.5C2 9.1 3.1 8 4.5 8H10l2 2.5h9.5c1.4 0 2.5 1.1 2.5 2.5V23" stroke="#1b1408" strokeOpacity=".35" strokeWidth="1.2" />
      <rect x="5" y="14" width="10" height="1.6" rx=".8" fill="#1b1408" fillOpacity=".45" />
      <rect x="5" y="18" width="7" height="1.6" rx=".8" fill="#1b1408" fillOpacity=".45" />
      <circle cx="21.5" cy="18.5" r="6" fill="#10161d" stroke="#f2e8d5" strokeWidth="2.2" />
      <path d="M25.8 22.8 30 27" stroke="#f2e8d5" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="21.5" cy="18.5" r="2.2" fill="#c8463d" />
    </svg>
  );
}

type Mood = "calm" | "think" | "wow";

/**
 * Owl detective mascot. Uses the illustrated asset when present and falls back to an inline SVG,
 * so the UI never shows a broken image.
 */
export function Mascot({ size = 96, mood = "calm", className = "" }: { size?: number; mood?: Mood; className?: string }) {
  const { t } = useI18n();
  const tilt = mood === "think" ? -6 : mood === "wow" ? 4 : 0;
  return (
    <span
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size, transform: `rotate(${tilt}deg)` }}
      role="img"
      aria-label={t("common.mascot")}
    >
      <svg viewBox="0 0 96 96" width={size} height={size} className="absolute inset-0" aria-hidden="true">
        {/* hat */}
        <path d="M22 30c2-12 13-19 26-19s24 7 26 19z" fill="#8a6a3c" />
        <path d="M18 31h60c0 3-2 5-5 5H23c-3 0-5-2-5-5z" fill="#6e5330" />
        {/* body */}
        <ellipse cx="48" cy="60" rx="27" ry="28" fill="#33425a" />
        <ellipse cx="48" cy="68" rx="17" ry="17" fill="#f2e8d5" />
        {/* coat collar */}
        <path d="M24 66c6 4 14 6 24 6s18-2 24-6l-2 14c-6 5-13 7-22 7s-16-2-22-7z" fill="#c98a2c" />
        {/* eyes */}
        <circle cx="37" cy="47" r="10" fill="#f2e8d5" />
        <circle cx="59" cy="47" r="10" fill="#f2e8d5" />
        <circle cx={mood === "think" ? 39 : 37} cy={mood === "wow" ? 46 : 48} r={mood === "wow" ? 5 : 4} fill="#10161d" />
        <circle cx={mood === "think" ? 61 : 59} cy={mood === "wow" ? 46 : 48} r={mood === "wow" ? 5 : 4} fill="#10161d" />
        <path d="M44 55l4 5 4-5z" fill="#e7a94b" />
        {/* magnifier */}
        <circle cx="78" cy="70" r="8" fill="none" stroke="#f2e8d5" strokeWidth="3" />
        <path d="M72 76l-6 7" stroke="#f2e8d5" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <span
        className="absolute inset-0 bg-contain bg-center bg-no-repeat drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
        style={{ backgroundImage: "url(/art/mascot.webp)" }}
        aria-hidden="true"
      />
    </span>
  );
}
