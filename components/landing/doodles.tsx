import type { SVGProps } from "react"

/**
 * Hand-drawn cartoon doodles. Monoline style, currentColor strokes,
 * rounded caps, slight wobble for personality. Works on dark/light bg.
 */

const baseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

/* ---------- MASCOT ---------- */

export function RobotMascot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 180" aria-hidden="true" {...props}>
      {/* antenna */}
      <g {...baseProps} strokeWidth={3}>
        <path d="M80 14 C 79 22, 81 26, 80 32" />
        <circle cx="80" cy="10" r="4" className="fill-brand stroke-brand" />
        {/* head */}
        <path d="M30 56 C 28 38, 132 38, 130 56 L 132 100 C 132 110, 122 116, 110 116 L 50 116 C 38 116, 28 110, 28 100 Z" />
        {/* screen face */}
        <rect x="44" y="60" width="72" height="38" rx="6" />
        {/* eyes */}
        <circle cx="64" cy="79" r="3.5" className="fill-brand stroke-brand" />
        <circle cx="96" cy="79" r="3.5" className="fill-brand stroke-brand" />
        {/* smile */}
        <path d="M70 88 Q 80 94, 90 88" />
        {/* ears */}
        <path d="M30 70 L 22 76 L 22 88 L 30 94" />
        <path d="M130 70 L 138 76 L 138 88 L 130 94" />
        {/* neck */}
        <path d="M70 116 L 72 124 L 88 124 L 90 116" />
        {/* body */}
        <path d="M40 124 C 38 124, 32 130, 32 138 L 32 168 C 32 174, 38 178, 44 178 L 116 178 C 122 178, 128 174, 128 168 L 128 138 C 128 130, 122 124, 120 124 Z" />
        {/* chest light */}
        <circle cx="80" cy="148" r="6" className="fill-brand/30 stroke-brand" />
        <path d="M58 162 L 102 162" />
      </g>
      {/* sparkle */}
      <g {...baseProps} strokeWidth={2} className="text-brand">
        <path d="M150 40 L 150 50 M 145 45 L 155 45" />
      </g>
    </svg>
  )
}

/* ---------- BROWSER WINDOW ---------- */

export function BrowserDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 140" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <rect x="10" y="10" width="180" height="120" rx="6" />
        <path d="M10 32 L 190 32" />
        <circle cx="22" cy="21" r="2.5" />
        <circle cx="32" cy="21" r="2.5" />
        <circle cx="42" cy="21" r="2.5" />
        <rect x="56" y="16" width="120" height="10" rx="4" />
        {/* content lines */}
        <path d="M24 50 L 100 50" />
        <path d="M24 64 L 140 64" />
        <path d="M24 78 L 80 78" />
        {/* button */}
        <rect x="24" y="96" width="44" height="18" rx="4" className="fill-brand/20 stroke-brand" />
      </g>
    </svg>
  )
}

/* ---------- CHAT BUBBLE ---------- */

export function ChatBubbleDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 140 110" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M16 18 C 14 14, 18 8, 24 8 L 116 8 C 122 8, 126 14, 126 20 L 126 64 C 126 70, 122 76, 116 76 L 50 76 L 32 96 L 36 76 L 24 76 C 18 76, 14 70, 14 64 Z" />
        <path d="M30 32 L 100 32" />
        <path d="M30 48 L 80 48" />
        <circle cx="110" cy="48" r="2" className="fill-brand stroke-brand" />
      </g>
    </svg>
  )
}

/* ---------- CURSOR / CLICK ---------- */

export function CursorDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        {/* cursor */}
        <path d="M22 18 L 22 70 L 36 56 L 46 78 L 54 74 L 44 52 L 62 50 Z" className="fill-brand/20" />
        {/* click rings */}
        <path d="M62 22 C 70 22, 70 32, 62 32" className="text-brand" />
        <path d="M64 14 C 76 14, 76 36, 64 36" className="text-brand opacity-60" />
      </g>
    </svg>
  )
}

/* ---------- SPARKLE ---------- */

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2}>
        <path d="M16 4 L 16 14 M 16 18 L 16 28 M 4 16 L 14 16 M 18 16 L 28 16" />
        <path d="M8 8 L 12 12 M 20 20 L 24 24 M 8 24 L 12 20 M 20 12 L 24 8" strokeWidth={1.5} />
      </g>
    </svg>
  )
}

/* ---------- SQUIGGLE / UNDERLINE ---------- */

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 16" aria-hidden="true" {...props}>
      <path
        {...baseProps}
        strokeWidth={2.5}
        d="M2 10 Q 20 2, 38 10 T 76 10 T 114 10 T 152 10 T 190 10"
      />
    </svg>
  )
}

/* ---------- ARROW (curvy) ---------- */

export function CurvyArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M10 14 C 30 8, 80 30, 78 60" />
        <path d="M70 50 L 78 60 L 88 54" />
      </g>
    </svg>
  )
}

/* ---------- STAR (sketchy) ---------- */

export function StarDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <path
        {...baseProps}
        strokeWidth={2}
        d="M20 4 L 24 16 L 36 16 L 26 24 L 30 36 L 20 28 L 10 36 L 14 24 L 4 16 L 16 16 Z"
      />
    </svg>
  )
}

/* ---------- LIGHTNING ---------- */

export function LightningDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 60" aria-hidden="true" {...props}>
      <path
        {...baseProps}
        strokeWidth={2.5}
        d="M22 4 L 8 32 L 18 32 L 14 56 L 32 26 L 22 26 Z"
        className="fill-brand/20"
      />
    </svg>
  )
}

/* ---------- LOOP / SWIRL ---------- */

export function LoopDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 60" aria-hidden="true" {...props}>
      <path
        {...baseProps}
        strokeWidth={2.5}
        d="M6 30 C 6 12, 28 12, 28 30 C 28 48, 6 48, 6 30 M 28 30 C 28 12, 50 12, 50 30 C 50 48, 28 48, 28 30 M 50 30 C 50 12, 72 12, 72 30 C 72 48, 50 48, 50 30"
      />
    </svg>
  )
}

/* ---------- DOTS ---------- */

export function DotsTrail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 12" aria-hidden="true" {...props}>
      <g fill="currentColor">
        <circle cx="6" cy="6" r="2" />
        <circle cx="20" cy="6" r="2" opacity="0.8" />
        <circle cx="34" cy="6" r="2" opacity="0.6" />
        <circle cx="48" cy="6" r="2" opacity="0.45" />
        <circle cx="62" cy="6" r="2" opacity="0.3" />
        <circle cx="76" cy="6" r="2" opacity="0.2" />
      </g>
    </svg>
  )
}

/* ---------- HAND POINTING ---------- */

export function HandDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M30 88 L 30 50 C 30 46, 36 46, 36 50 L 36 30 C 36 26, 42 26, 42 30 L 42 50 L 42 26 C 42 22, 48 22, 48 26 L 48 50 L 48 32 C 48 28, 54 28, 54 32 L 54 56 C 54 76, 50 88, 44 88 Z" />
        <path d="M30 60 C 22 60, 18 66, 22 74" />
      </g>
    </svg>
  )
}

/* ---------- ROCKET ---------- */

export function RocketDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M50 8 C 70 28, 74 60, 70 92 L 30 92 C 26 60, 30 28, 50 8 Z" />
        <circle cx="50" cy="46" r="8" className="fill-brand/30 stroke-brand" />
        <path d="M30 76 L 16 92 L 30 92 Z" />
        <path d="M70 76 L 84 92 L 70 92 Z" />
        <path d="M38 92 L 34 110 L 42 104 L 46 116 L 50 104 L 54 116 L 58 104 L 66 110 L 62 92" className="text-brand" />
      </g>
    </svg>
  )
}

/* ---------- BRAIN ---------- */

export function BrainDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M60 14 C 40 14, 30 28, 32 42 C 22 46, 22 60, 30 66 C 28 80, 42 88, 56 84 L 56 16 C 56 14, 58 14, 60 14 Z" />
        <path d="M60 14 C 80 14, 90 28, 88 42 C 98 46, 98 60, 90 66 C 92 80, 78 88, 64 84 L 64 16 C 64 14, 62 14, 60 14 Z" />
        <path d="M44 36 C 50 38, 52 44, 48 50" />
        <path d="M76 36 C 70 38, 68 44, 72 50" />
        <path d="M44 62 C 50 64, 52 70, 48 74" />
        <path d="M76 62 C 70 64, 68 70, 72 74" />
      </g>
    </svg>
  )
}

/* ---------- LOCK ---------- */

export function LockDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 80" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M16 36 L 16 22 C 16 12, 24 6, 30 6 C 36 6, 44 12, 44 22 L 44 36" />
        <rect x="8" y="36" width="44" height="38" rx="4" />
        <circle cx="30" cy="52" r="4" className="fill-brand/30 stroke-brand" />
        <path d="M30 56 L 30 64" />
      </g>
    </svg>
  )
}

/* ---------- CALENDAR ---------- */

export function CalendarDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <rect x="8" y="14" width="64" height="58" rx="4" />
        <path d="M8 28 L 72 28" />
        <path d="M22 8 L 22 20" />
        <path d="M58 8 L 58 20" />
        <circle cx="24" cy="44" r="3" />
        <circle cx="40" cy="44" r="3" className="fill-brand stroke-brand" />
        <circle cx="56" cy="44" r="3" />
        <circle cx="24" cy="58" r="3" />
        <circle cx="40" cy="58" r="3" />
      </g>
    </svg>
  )
}

/* ---------- EYE ---------- */

export function EyeDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 60" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M6 30 C 22 6, 78 6, 94 30 C 78 54, 22 54, 6 30 Z" />
        <circle cx="50" cy="30" r="12" />
        <circle cx="50" cy="30" r="5" className="fill-brand stroke-brand" />
        <circle cx="46" cy="26" r="1.5" fill="currentColor" stroke="none" className="text-background" />
      </g>
    </svg>
  )
}

/* ---------- MEGAPHONE ---------- */

export function MegaphoneDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" {...props}>
      <g {...baseProps} strokeWidth={2.5}>
        <path d="M10 32 L 10 48 L 26 48 L 70 64 L 70 16 L 26 32 Z" className="fill-brand/20" />
        <path d="M26 32 L 26 48" />
        <path d="M76 24 L 86 20" />
        <path d="M76 40 L 88 40" />
        <path d="M76 56 L 86 60" />
      </g>
    </svg>
  )
}
