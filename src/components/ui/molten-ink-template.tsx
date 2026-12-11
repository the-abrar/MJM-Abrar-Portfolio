"use client"

import * as React from "react"

/**
 * Molten Ink Template
 *
 * A one-page studio site in hot yellow and black, built around liquid.
 *
 * - A navy loader: one dot splits into an X mark, then a field of dots grows out
 *   of the centre, its middle melts into wavy stripes and floods the screen yellow.
 * - The hero: a huge wordmark with a script word writing itself after it. Black
 *   ink follows the pointer as a liquid trail, and wherever it crosses the
 *   letters they turn to iridescent chrome. A gadget floats in the middle.
 * - A showreel panel that grows to full bleed as you scroll.
 * - A manifesto under a curved yellow edge, line by line.
 * - A work grid of gadgets where a roaming liquid blob uncovers coloured tiles.
 * - A black footer where yellow ink follows the pointer across the sign-off.
 *
 * Everything liquid is one small WebGL renderer (metaballs) in three modes; the
 * loader is its own shader. React is the only dependency.
 */

const SITE = "https://kedhar-components.pages.dev/molten-ink-template/"
const FONT_HREF = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;800&family=Caveat:wght@700&display=swap"

export type MoltenWork = { image: string; title: string; kind: string; year: string; tile: string; href?: string; tech?: string[]; ink?: string }

export type MoltenInkTemplateProps = {
  /** Height of the hero (and the loader). A definite length. */
  height?: string
  /** The bold half of the wordmark. */
  name?: string
  /** The script word that writes itself after it. */
  script?: string
  /** Short line under the wordmark. */
  tagline?: string
  /** Manifesto lines (one string per line). */
  manifesto?: string[]
  /** Work grid entries. Twelve read best; tiles are the colours the blob uncovers. */
  works?: MoltenWork[]
  /** Contact address in the footer. */
  email?: string
  /** Big footer line. */
  signoff?: string
  /** Skip the navy loader and start on the hero. */
  skipLoader?: boolean
  className?: string
}

const TILES = ["#ff4b3a", "#9ff27a", "#c9a7ff", "#4aa3ff", "#ff6a1a", "#ffc2a1", "#ff8fd0", "#3fe0c5", "#ffb000", "#8ad1ff", "#ff4b3a", "#9ff27a"]

const DEFAULT_WORKS: MoltenWork[] = [
  {
    image: "/repopilot.png",
    title: "RepoPilot AI",
    kind: "AI Codebase Intelligence",
    year: "2026",
    tile: "#ff4b3a",
    href: "https://github.com/the-abrar/Repopilot-AI",
    tech: ["Next.js", "TypeScript", "Python/FastAPI", "PostgreSQL", "Gemini"],
  },
  {
    image: "/invoiceflow.png",
    title: "InvoiceFlow",
    kind: "Multi-Tenant B2B SaaS",
    year: "2026",
    tile: "#9ff27a",
    href: "https://invoiceflow-brown.vercel.app/",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
  },
  {
    image: "/jazstore.png",
    title: "JAz Store",
    kind: "AI Multi-Vendor Marketplace",
    year: "2025",
    tile: "#c9a7ff",
    href: "https://jaz-store.vercel.app/",
    tech: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Gemini"],
  },
  {
    image: "/nexly.png",
    title: "Nexly CRM",
    kind: "Mobile Client & Finance App",
    year: "2025",
    tile: "#4aa3ff",
    href: "https://github.com/the-abrar/Nexly-App",
    tech: ["Flutter", "Dart", "Firebase", "Figma"],
  },
]

const SKILL_ROWS: string[][] = [
  ["React", "Next.js", "TypeScript", "Python", "FastAPI", "UI/UX", "System Design"],
  ["Docker", "PostgreSQL", "JavaScript", "Node.js", "NestJS", "Prisma", "Stripe"],
  ["Tailwind CSS", "Flutter", "Firebase", "Figma", "Git & CI/CD", "REST APIs", "AI / RAG"],
]

function BrandTechIcon({ name, size = 22 }: { name: string; size?: number }) {
  const uid = React.useId()
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true }
  switch (name) {
    case "Next.js":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="10" fill="#0D0D0D" />
          <path d="M9 16V8l7.5 10.2M15.2 8v5.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case "TypeScript":
      return (
        <svg {...p}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path d="M6.5 11.2h5M9 11.2v6.6M13.6 17c.5.7 1.2 1 2.1 1 1.2 0 2-.7 2-1.7 0-1-.8-1.4-2-1.8-1-.4-1.8-.8-1.8-1.7 0-.9.8-1.6 1.9-1.6.8 0 1.4.3 1.8.8" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case "Python/FastAPI":
      return (
        <svg {...p}>
          <path d="M11.9 2.5c-3.1 0-3.7 1.3-3.7 3.1v2.1h5.6v.9H6.2C4.1 8.6 2.5 9.9 2.5 12.4s1.6 3.8 3.7 3.8h1.5v-2.1c0-1.6 1.2-2.7 2.9-2.7h4.6c1.3 0 2.4-1 2.4-2.4V5.6c0-1.8-1.4-3.1-3.7-3.1h-2z" fill="#3776AB" />
          <path d="M12.1 21.5c3.1 0 3.7-1.3 3.7-3.1v-2.1h-5.6v-.9h7.6c2.1 0 3.7-1.3 3.7-3.8s-1.6-3.8-3.7-3.8h-1.5v2.1c0 1.6-1.2 2.7-2.9 2.7H8.8c-1.3 0-2.4 1-2.4 2.4v3.4c0 1.8 1.4 3.1 3.7 3.1h2z" fill="#FFD43B" />
          <circle cx="9.8" cy="5.5" r=".9" fill="#FFFFFF" />
          <circle cx="14.2" cy="18.5" r=".9" fill="#FFFFFF" />
        </svg>
      )
    case "PostgreSQL":
      return (
        <svg {...p}>
          <path d="M17.2 4.2c-1.7-.9-3.6-.8-5.2.1-1.6-.9-3.5-1-5.2-.1C4.5 5.4 3.5 8.1 4.2 11c.5 2 1.8 3.6 3.5 4.4v3.2c0 1.1.9 1.9 2 1.9h1.2c.9 0 1.6-.7 1.6-1.6v-2.2c.6.1 1.3.1 1.9 0v2.2c0 .9.7 1.6 1.6 1.6h1.1c1.1 0 2-.8 2-1.9v-3.5c1.3-1 2.1-2.5 2.4-4.1.5-2.9-.7-5.6-4.3-6.8z" fill="#4169E1" />
          <circle cx="9.4" cy="9.2" r="1.1" fill="#FFFFFF" />
          <circle cx="14.6" cy="9.2" r="1.1" fill="#FFFFFF" />
          <path d="M11 12.2c0 1.6.4 3.2 1.2 4.3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case "Prisma":
      return (
        <svg {...p}>
          <path d="M12.4 2.5L4.3 16.4c-.3.5 0 1.1.5 1.3l6.8 3.2c.4.2.9.2 1.3 0l6.6-3.2c.5-.2.7-.8.5-1.3L13.5 2.5c-.2-.5-.9-.5-1.1 0z" fill="#5A67D8" />
          <path d="M12.9 3.6v17l6.2-3c.3-.1.4-.5.3-.8L12.9 3.6z" fill="#38B2AC" />
        </svg>
      )
    case "Stripe":
      return (
        <svg {...p}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#635BFF" />
          <path d="M11.7 9.9c0-.7.6-1 1.5-1 1.3 0 2.9.4 4.1 1.1V6.6c-1.4-.5-2.7-.8-4.1-.8-3.3 0-5.5 1.7-5.5 4.5 0 4.4 6 3.7 6 5.6 0 .8-.7 1.1-1.7 1.1-1.5 0-3.3-.6-4.7-1.4v3.5c1.6.7 3.2 1 4.7 1 3.4 0 5.7-1.7 5.7-4.5 0-4.7-6-3.9-6-5.7z" fill="#FFFFFF" />
        </svg>
      )
    case "NestJS":
      return (
        <svg {...p}>
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#E0234E" />
          <path d="M8.5 15.8V8.4l7 7.4V8.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case "Gemini":
      return (
        <svg {...p}>
          <defs>
            <linearGradient id={uid} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4E86F8" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path d="M12 2c1.2 5.4 4.6 8.8 10 10-5.4 1.2-8.8 4.6-10 10-1.2-5.4-4.6-8.8-10-10 5.4-1.2 8.8-4.6 10-10z" fill={`url(#${uid})`} />
        </svg>
      )
    case "Flutter":
      return (
        <svg {...p}>
          <path d="M13.7 2.5L4.5 11.7l2.9 2.9L19.4 2.5h-5.7z" fill="#54C5F8" />
          <path d="M13.7 11.4l-4.9 4.9 2.9 2.9 7.7-7.8h-5.7z" fill="#29B6F6" />
          <path d="M11.7 19.2l2 2h5.7l-4.9-4.9-2.8 2.9z" fill="#02569B" />
        </svg>
      )
    case "Dart":
      return (
        <svg {...p}>
          <path d="M6.2 6.2L15.4 3l5.1 5.1v9.7l-3.4 3.4H8.6L3.5 16.1V8.9l2.7-2.7z" fill="#0175C2" />
          <path d="M6.2 6.2h9.2l5.1 5.1-5.1 5.1H6.2V6.2z" fill="#29B6F6" />
          <path d="M8.6 21.2l-5.1-5.1V8.9l2.7-2.7 9.2 9.2v5.8H8.6z" fill="#01579B" />
        </svg>
      )
    case "Firebase":
      return (
        <svg {...p}>
          <path d="M5.5 18.2L7.8 3.6c.1-.6.9-.8 1.3-.3l3.1 4.4 3.5-3.4c.4-.4 1.1-.2 1.2.4l1.6 13.5-6.5 3.6-6.5-3.6z" fill="#FFA000" />
          <path d="M5.5 18.2l10.2-10.1 2.8 10.1-6.5 3.6-6.5-3.6z" fill="#FFCA28" />
          <path d="M5.5 18.2l6.7-10.5L9.1 3.3c-.4-.5-1.2-.3-1.3.3L5.5 18.2z" fill="#F57C00" />
        </svg>
      )
    case "Figma":
      return (
        <svg {...p}>
          <path d="M8.5 2.5H12v6H8.5a3 3 0 110-6z" fill="#F24E1E" />
          <path d="M12 2.5h3.5a3 3 0 110 6H12v-6z" fill="#FF7262" />
          <path d="M12 8.5h3.5a3 3 0 110 6H12v-6z" fill="#1ABCFE" />
          <path d="M8.5 8.5H12v6H8.5a3 3 0 110-6z" fill="#A259FF" />
          <path d="M8.5 14.5H12v3a3 3 0 11-3.5-3z" fill="#0ACF83" />
        </svg>
      )
    default:
      return <TechIcon name={name} size={size} />
  }
}

function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }
  switch (name) {
    case "React":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      )
    case "Next.js":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 15.5V8.5l7.2 9.4M15 8.5v4.5" />
        </svg>
      )
    case "TypeScript":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h5M10 10.5v6.5M14.5 16c.4.6 1 .9 1.7.9 1 0 1.6-.6 1.6-1.4 0-.9-.7-1.2-1.6-1.6-.9-.4-1.5-.7-1.5-1.6 0-.8.7-1.4 1.6-1.4.7 0 1.2.2 1.5.7" />
        </svg>
      )
    case "JavaScript":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10.5v4.8c0 1.1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8M14 16c.4.6 1 .9 1.7.9 1 0 1.6-.6 1.6-1.4 0-.9-.7-1.2-1.6-1.6-.9-.4-1.5-.7-1.5-1.6 0-.8.7-1.4 1.6-1.4.7 0 1.2.2 1.5.7" />
        </svg>
      )
    case "Python":
    case "Python/FastAPI":
      return (
        <svg {...p}>
          <path d="M12 3c-3 0-3.5 1.4-3.5 3v2h5.5v1H6.5C4.5 9 3 10.2 3 12.5S4.5 16 6.5 16H8v-2c0-1.5 1.2-2.5 2.8-2.5h4.4c1.2 0 2.3-1 2.3-2.3V6c0-1.7-1.3-3-3.5-3z" />
          <path d="M12 21c3 0 3.5-1.4 3.5-3v-2H10v-1h7.5c2 0 3.5-1.2 3.5-3.5S19.5 8 17.5 8H16v2c0 1.5-1.2 2.5-2.8 2.5H8.8C7.6 12.5 6.5 13.5 6.5 14.8V18c0 1.7 1.3 3 3.5 3z" />
          <circle cx="10" cy="5.8" r=".7" fill="currentColor" stroke="none" />
          <circle cx="14" cy="18.2" r=".7" fill="currentColor" stroke="none" />
        </svg>
      )
    case "FastAPI":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M13 6.5L8.5 13h3.8l-1.3 4.5 4.5-6.5h-3.8L13 6.5z" />
        </svg>
      )
    case "PostgreSQL":
      return (
        <svg {...p}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
          <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
        </svg>
      )
    case "Gemini":
    case "AI / RAG":
      return (
        <svg {...p}>
          <path d="M12 2.5c1.2 5.1 4.4 8.3 9.5 9.5-5.1 1.2-8.3 4.4-9.5 9.5-1.2-5.1-4.4-8.3-9.5-9.5 5.1-1.2 8.3-4.4 9.5-9.5z" />
        </svg>
      )
    case "Prisma":
      return (
        <svg {...p}>
          <path d="M12 3L4.5 16.5 12 21l7.5-4.5L12 3z" />
          <path d="M12 3v18" />
        </svg>
      )
    case "Stripe":
      return (
        <svg {...p}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3 10h18M7 15h4" />
        </svg>
      )
    case "NestJS":
      return (
        <svg {...p}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M9 15V9l6 6V9" />
        </svg>
      )
    case "Flutter":
      return (
        <svg {...p}>
          <path d="M13.5 3L5 11.5l2.8 2.8L19.1 3h-5.6zM13.5 12.5L9.2 16.8 13.5 21h5.6l-4.3-4.2 4.3-4.3h-5.6z" />
        </svg>
      )
    case "Dart":
      return (
        <svg {...p}>
          <path d="M6 6h8.5L20 11.5V20h-8.5L6 14.5V6z" />
          <path d="M6 6l8.5 8.5M14.5 6v8.5H20" />
        </svg>
      )
    case "Firebase":
      return (
        <svg {...p}>
          <path d="M6 17.5L8.2 4.5l4.3 5.2L16 6l2 11.5-6 3.5-6-3.5z" />
          <path d="M6 17.5L16 6" />
        </svg>
      )
    case "Figma":
      return (
        <svg {...p}>
          <path d="M9 3h3v6H9a3 3 0 110-6zM12 3h3a3 3 0 110 6h-3V3zM12 9h3a3 3 0 110 6h-3V9zM9 9h3v6H9a3 3 0 110-6zM9 15h3v3a3 3 0 11-3-3z" />
        </svg>
      )
    case "Docker":
      return (
        <svg {...p}>
          <path d="M3 13h16.5c1 0 1.8-.8 1.5-1.8-.3-.9-1.2-1.4-2-1.2-.2-1.5-1.4-2.5-2.8-2.5M6 10h3v3H6zM10 10h3v3h-3zM10 6.5h3V10h-3zM14 10h3v3h-3z" />
          <path d="M3 13c0 4 3.5 7 8.5 7 5.5 0 8.8-2.8 9.5-7" />
        </svg>
      )
    case "Node.js":
      return (
        <svg {...p}>
          <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4l8-4.6z" />
          <path d="M12 8.5v7M9 10.5l3-2 3 2" />
        </svg>
      )
    case "Tailwind CSS":
      return (
        <svg {...p}>
          <path d="M6 10c1-2.5 2.7-3.5 5-3 2 .4 2.8 2 4.3 2.5 1.5.5 2.8 0 3.7-1.5-1 2.5-2.7 3.5-5 3-2-.4-2.8-2-4.3-2.5-1.5-.5-2.8 0-3.7 1.5z" />
          <path d="M5 16c1-2.5 2.7-3.5 5-3 2 .4 2.8 2 4.3 2.5 1.5.5 2.8 0 3.7-1.5-1 2.5-2.7 3.5-5 3-2-.4-2.8-2-4.3-2.5-1.5-.5-2.8 0-3.7 1.5z" />
        </svg>
      )
    case "Git & CI/CD":
      return (
        <svg {...p}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.3A3.5 3.5 0 0116 9.5V10" />
        </svg>
      )
    case "REST APIs":
      return (
        <svg {...p}>
          <path d="M8 7L3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      )
    case "UI/UX":
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      )
    case "System Design":
      return (
        <svg {...p}>
          <rect x="9" y="3" width="6" height="4.5" rx="1" />
          <rect x="3" y="16.5" width="6" height="4.5" rx="1" />
          <rect x="15" y="16.5" width="6" height="4.5" rx="1" />
          <path d="M12 7.5V12M6 16.5V12h12v4.5" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      )
  }
}

const DEFAULT_MANIFESTO = [
  "I focus on writing maintainable code, building secure and reliable systems,",
  "and communicating clearly. I am currently studying Electrical and Computer",
  "Engineering at the Open University of Sri Lanka and am seeking a remote",
  "full-stack developer role where I can contribute to real products",
  "and continue to grow as an engineer.",
]

// #region timeline
// Seconds from the moment the page has its pictures. Read off the reference at 60 fps.
const T = {
  dot: [0.0, 0.28],
  split: [0.3, 0.8],
  markYellow: [0.82, 1.0],
  markOut: [1.05, 1.35],
  field: [1.2, 2.25],
  flood: [1.95, 2.45],
  loaderOut: [2.35, 2.75],
  heroIn: 2.4,
  scriptWrite: [2.75, 3.6],
  swoosh: [2.7, 3.9],
  gadgetIn: [2.9, 3.5],
}
const LOADER_END = T.loaderOut[1]

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)
const span = (t: number, ab: number[]) => clamp01((t - ab[0]) / (ab[1] - ab[0]))
const easeOut3 = (x: number) => 1 - Math.pow(1 - x, 3)
const easeInOut3 = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

/** Point on the intro ink swoosh (0..1): x as a fraction of the hero width, y in name heights from the top of the name (0 = top, 1 = bottom), so it tracks the letters at any aspect ratio: it leaves the hanging drop, sweeps right across the script, loops back left through the middle of the name and leaves at the left edge. */
function swooshAt(u: number) {
  const P = [
    [0.3, 0.08],
    [0.55, 0.42],
    [0.86, 0.58],
    [0.76, 0.96],
    [0.46, 0.69],
    [0.2, 0.58],
    [0.03, 0.85],
  ]
  const s = clamp01(u) * (P.length - 1)
  const i = Math.min(P.length - 2, Math.floor(s))
  const f = s - i
  const p0 = P[Math.max(0, i - 1)]
  const p1 = P[i]
  const p2 = P[i + 1]
  const p3 = P[Math.min(P.length - 1, i + 2)]
  // Catmull-Rom through the control points
  const cr = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f)
  return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])]
}

/** Trail radius multiplier after `age` seconds: ink thins, then dries. */
function inkLife(age: number, hold: number) {
  if (age < hold) return 1
  // keep full width, then shrink fast: neighbours are close in age, so the stroke
  // retracts from its start with a short tapered tip instead of beading along its length
  const k = (age - hold) / 0.3
  return k >= 1 ? 0 : 1 - k * k
}
// #endregion

// ---------------------------------------------------------------------------
// WebGL: one metaball renderer, three modes.

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"

const INK_FRAG = [
  "precision highp float;",
  "uniform vec2 uRes;uniform float uDpr;uniform vec3 uPts[64];uniform int uCount;uniform float uTime;",
  "uniform vec3 uInk;uniform int uMode;uniform sampler2D uTex;uniform float uHasTex;",
  "float field(vec2 q){float f=0.;for(int i=0;i<64;i++){if(i>=uCount)break;vec3 b=uPts[i];vec2 d=q-b.xy;float k=clamp(1.-dot(d,d)/(4.*b.z*b.z+.001),0.,1.);f+=2.37*k*k*k;}return f;}",
  "void main(){",
  " vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;",
  " float f=field(q);",
  " float w=fwidth(f)*1.2+0.02;",
  " float a=smoothstep(1.-w,1.+w,f);",
  " vec2 uv=gl_FragCoord.xy/uRes;",
  " vec4 tex=uHasTex>0.5?texture2D(uTex,uv):vec4(0.);",
  " vec3 col;",
  " if(uMode==1){",
  // reveal: the tiles inside, a dark rim just inside the edge offset down-left
  "  float fs=field(q+vec2(26.,-30.));",
  "  float rim=1.-smoothstep(1.,1.6,fs);",
  "  col=mix(tex.rgb,vec3(0.05),rim*0.92);",
  " }else{",
  // ink: flat ink, but where it crosses the text it turns to thin-film chrome
  "  vec3 irid=0.55+0.45*cos(6.2832*(f*0.22+q.x*0.0016-q.y*0.001+uTime*0.12+vec3(0.,0.33,0.67)));",
  "  float edge=1.-smoothstep(1.,2.4,f);",
  "  vec3 chrome=mix(vec3(.97,.97,.95),irid,.18+.82*edge);",
  "  col=mix(uInk,chrome,tex.r);",
  " }",
  " gl_FragColor=vec4(col*a,a);",
  "}",
].join("\n")

// Loader: an X mark of five dots, then a 45-degree dot field that grows out of
// the centre, melts into stripes and floods yellow. The background is navy.
const LOADER_FRAG = [
  "precision highp float;",
  "uniform vec2 uRes;uniform float uDpr;uniform float uT;",
  "float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}",
  "float cl(float x){return clamp(x,0.,1.);}",
  "float sp(float t,float a,float b){return cl((t-a)/(b-a));}",
  "float eo(float x){return 1.-pow(1.-x,3.);}",
  "float markSdf(vec2 q,float t){",
  " float grow=eo(sp(t,0.,.28));float sp2=eo(sp(t,.3,.8));",
  " float r=7.*grow+2.*sp2;float d=length(q)-r*(1.-sp2*.25);",
  " float s=14.*sp2;",
  " for(int i=0;i<4;i++){float a=.7854+1.5708*float(i);vec2 c=vec2(cos(a),sin(a))*s;d=smin(d,length(q-c)-r*.8,8.*sp2+.01);}",
  " return d;}",
  "float fieldSdf(vec2 q,float t,float maxD){",
  " float g=34.;mat2 R=mat2(.7071,-.7071,.7071,.7071);vec2 p=R*q;",
  " vec2 cell=floor(p/g);float d=1e5;",
  " float front=eo(sp(t,1.2,2.25))*maxD*1.15;float flood=sp(t,1.95,2.45);",
  // dots in one diagonal row melt together first (wavy stripes), rows only join in the flood
  " for(int j=-1;j<=1;j++){float dr=1e5;float kr=.01;",
  "  for(int i=-1;i<=1;i++){",
  "   vec2 c=(cell+vec2(float(i),float(j))+.5)*g;vec2 cw=c*R;float D=length(cw);",
  "   float on=cl((front-D)/(maxD*.12));",
  "   float core=cl(1.-D/(maxD*.6))*cl((t-1.4)/.55);",
  "   float r=g*(.13*on+.27*core*on)+g*1.2*flood*flood;",
  "   if(on<=0.)continue;",
  "   kr=max(kr,g*.55*core+g*.9*flood);",
  "   dr=smin(dr,length(p-c)-r,g*.55*core+g*.9*flood+.01);",
  "  }",
  "  d=smin(d,dr,g*.9*flood+.01);",
  " }",
  " return d;}",
  "void main(){",
  " vec2 q=(vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr)-(uRes/uDpr)*vec2(.5,.5);",
  " float maxD=length(uRes/uDpr)*.5;",
  " vec3 navy=mix(vec3(.02,.05,.15),vec3(.09,.2,.48),cl(.5-q.y/(uRes.y/uDpr)+.2));",
  " vec3 yel=vec3(.97,.84,0.);",
  " float t=uT;vec3 col=navy;",
  // the mark
  " float md=markSdf(q,t);float mA=(1.-smoothstep(-.8,.8,md))*(1.-sp(t,1.05,1.35));",
  " vec3 mCol=mix(vec3(1.),yel,sp(t,.82,1.));col=mix(col,mCol,mA);",
  // the field, with a small colour split at its edges
  " float fa=1.-smoothstep(-.8,.8,fieldSdf(q,t,maxD));",
  " float fr=1.-smoothstep(-.8,.8,fieldSdf(q+vec2(1.6,0.),t,maxD));",
  " float fb=1.-smoothstep(-.8,.8,fieldSdf(q-vec2(1.6,0.),t,maxD));",
  " float toY=sp(t,1.8,2.3);",
  " vec3 dotCol=mix(vec3(1.),yel,toY);",
  " vec3 fcol=vec3(mix(col.r,dotCol.r,fr),mix(col.g,dotCol.g,fa),mix(col.b,dotCol.b,fb));",
  " col=fcol;",
  " gl_FragColor=vec4(col,1.);",
  "}",
].join("\n")

type Gl = { gl: WebGLRenderingContext; prog: WebGLProgram; u: (n: string) => WebGLUniformLocation | null; tex: WebGLTexture | null }

function makeGl(canvas: HTMLCanvasElement, frag: string): Gl | null {
  // a lost or blocked context paints the canvas white, so a canvas without working GL hides itself
  const off = () => {
    canvas.style.display = "none"
    return null
  }
  canvas.addEventListener("webglcontextlost", off)
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false })
  if (!gl || gl.isContextLost()) return off()
  gl.getExtension("OES_standard_derivatives")
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)
    if (!s) return null
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  const fragSrc = "#extension GL_OES_standard_derivatives : enable\n" + frag
  const vs = sh(gl.VERTEX_SHADER, VERT)
  const fs = sh(gl.FRAGMENT_SHADER, fragSrc)
  if (!vs || !fs) return off()
  const prog = gl.createProgram()
  if (!prog) return off()
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return off()
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "p")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const cache: Record<string, WebGLUniformLocation | null> = {}
  const u = (n: string) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(prog, n)))
  return { gl, prog, u, tex: null }
}

function uploadTex(g: Gl, src: HTMLCanvasElement) {
  const { gl } = g
  if (!g.tex) g.tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, g.tex)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
}

type Blob = { x: number; y: number; r: number; born: number; hold: number }

/** Draw an element's text into a mask canvas at its on-screen place, in white. */
function paintText(ctx: CanvasRenderingContext2D, el: HTMLElement, origin: DOMRect, dpr: number) {
  const cs = getComputedStyle(el)
  const r = el.getBoundingClientRect()
  ctx.save()
  ctx.scale(dpr, dpr)
  ctx.fillStyle = "#fff"
  ctx.textBaseline = "alphabetic"
  ctx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily
  const ls = parseFloat(cs.letterSpacing)
  const c = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
  if ("letterSpacing" in c) c.letterSpacing = (isNaN(ls) ? 0 : ls) + "px"
  const m = ctx.measureText("Hg")
  const ascent = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8
  const descent = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2
  const lh = ascent + descent
  const pad = (r.height - lh) / 2
  const raw = el.textContent || ""
  const txt = cs.textTransform === "uppercase" ? raw.toUpperCase() : cs.textTransform === "lowercase" ? raw.toLowerCase() : raw
  ctx.fillText(txt, r.left - origin.left, r.top - origin.top + pad + ascent)
  ctx.restore()
}

// ---------------------------------------------------------------------------

const CSS =
  ".mit-root{position:relative;width:100%;background:#f6d400;color:#0d0d0d;font-family:'Inter Tight',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;overflow-x:clip}" +
  ".mit-root *{box-sizing:border-box}" +
  ".mit-root img{max-width:none}" +
  ".mit-hero{position:relative;overflow:hidden;isolation:isolate}" +
  ".mit-loader{position:absolute;inset:0;z-index:30;pointer-events:none}" +
  ".mit-loader canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
  ".mit-nav{position:absolute;left:0;right:0;top:0;z-index:20;display:flex;align-items:center;justify-content:flex-end;padding:clamp(14px,2vw,26px) clamp(16px,2.4vw,34px);pointer-events:none}" +
  ".mit-nav a{pointer-events:auto}" +
  ".mit-x{width:22px;height:22px;display:block;color:#0d0d0d}" +
  ".mit-orb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:24px;color:#0d0d0d}" +
  ".mit-pills{display:flex;gap:6px}" +
  ".mit-pill{font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#0d0d0d;text-decoration:none;border:1.5px solid #0d0d0d;border-radius:999px;padding:6px 12px;transition:background .25s,color .25s}" +
  ".mit-pill:hover{background:#0d0d0d;color:#f6d400}" +
  ".mit-pill:focus-visible{outline:2px solid #0d0d0d;outline-offset:3px}" +
  ".mit-head{position:absolute;z-index:1;left:clamp(16px,2.4vw,34px);right:clamp(16px,2.4vw,34px);top:18%;display:flex;flex-direction:column;align-items:flex-start}" +
  ".mit-mark{margin:0;display:flex;align-items:baseline;gap:.08em;line-height:.86;white-space:nowrap}" +
  ".mit-name{font-weight:800;font-size:clamp(64px,15vw,250px);letter-spacing:-.065em}" +
  ".mit-script{font-family:Caveat,'Segoe Script','Brush Script MT',cursive;font-weight:700;font-size:clamp(70px,15.5vw,260px);letter-spacing:-.02em;line-height:.7;padding:0 .14em;margin:0 -.14em;-webkit-mask-image:linear-gradient(90deg,#000 var(--w,0%),transparent calc(var(--w,0%) + 6%));mask-image:linear-gradient(90deg,#000 var(--w,0%),transparent calc(var(--w,0%) + 6%))}" +
  ".mit-tag{margin:calc(clamp(64px,15vw,250px) * .26 + 8px) 0 0;font-size:clamp(15px,1.25vw,20px);font-weight:600;letter-spacing:.04em;line-height:1.4;max-width:440px;text-transform:uppercase;opacity:.78}" +
  ".mit-inkc{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;display:block}" +
  ".mit-gadget-wrap{position:absolute;left:48%;bottom:0;top:auto !important;transform:translateX(-50%);height:72vh !important;width:auto !important;max-width:none !important;max-height:none !important;z-index:2;pointer-events:none}" +
  ".mit-gadget{position:relative;width:100%;height:100%;object-fit:contain;object-position:bottom center;display:block}" +
  ".mit-gadget-blur{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:bottom center;filter:blur(16px);opacity:0;pointer-events:none;z-index:1}" +
  ".mit-cue{position:absolute;z-index:3;left:50%;bottom:4%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;font-size:9px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}" +
  ".mit-reel{position:relative;height:200svh}" +
  ".mit-reel-pin{position:sticky;top:0;height:100svh;display:flex;align-items:center;justify-content:center;overflow:hidden}" +
  ".mit-reel-card{position:relative;width:100%;height:100%;overflow:hidden;background:#0a2bd8;will-change:clip-path}" +
  ".mit-reel-card img{position:absolute;left:50%;top:50%;width:120%;height:120%;object-fit:cover;transform:translate(-50%,-50%)}" +
  ".mit-reel-cap{position:absolute;left:clamp(16px,2.4vw,34px);right:clamp(16px,2.4vw,34px);bottom:clamp(16px,3vw,40px);max-width:min(820px,100%);color:#fff;display:flex;flex-direction:column;gap:10px}" +
  ".mit-reel-cap p{margin:0;font-size:clamp(18px,2.3vw,32px);font-weight:700;letter-spacing:-.025em;line-height:1.25;text-shadow:0 2px 16px rgba(0,0,0,.35)}" +
  ".mit-about{position:relative;z-index:2;margin-top:-14svh;padding:calc(14svh + clamp(40px,7vw,110px)) clamp(16px,2.4vw,34px) clamp(40px,6vw,90px)}" +
  ".mit-about-edge{position:absolute;left:0;top:0;width:100%;height:14svh;display:block}" +
  ".mit-about-body{position:relative;background:#f6d400}" +
  ".mit-kicker{font-size:clamp(32px,3.5vw,52px);font-weight:900;letter-spacing:.04em;text-transform:uppercase;margin:0 0 20px;display:block;color:#0d0d0d}" +
  ".mit-manifesto{margin:0;font-weight:500;font-size:clamp(20px,2.1vw,30px);line-height:1.35;letter-spacing:-.02em;text-transform:uppercase}" +
  ".mit-manifesto span{display:block;overflow:hidden;padding-bottom:.04em}" +
  ".mit-manifesto span i{display:block;font-style:normal;will-change:transform}" +
  ".mit-works{position:relative;padding:clamp(20px,4vw,60px) clamp(16px,2.4vw,34px) clamp(60px,8vw,120px);isolation:isolate}" +
  ".mit-works-c{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block}" +
  ".mit-grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;list-style:none;margin:0;padding:0}" +
  ".mit-card{position:relative;aspect-ratio:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8% 6% 22%}" +
  ".mit-card img{width:62%;height:62%;object-fit:contain;transition:transform .6s cubic-bezier(.2,.8,.2,1)}" +
  ".mit-card:hover img{transform:scale(1.06) rotate(-3deg)}" +
  ".mit-card a{position:absolute;inset:0;z-index:1;border-radius:4px}" +
  ".mit-card a:focus-visible{outline:2px solid #0d0d0d;outline-offset:-6px}" +
  ".mit-card-foot{position:absolute;left:8%;right:8%;bottom:6%;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:6px;pointer-events:none}" +
  ".mit-meta{display:flex;flex-direction:column;align-items:flex-start;gap:4px}" +
  ".mit-meta span:first-child{font-size:clamp(22px,2vw,28px);font-weight:700;letter-spacing:-.02em;color:#0d0d0d;line-height:1.1}" +
  ".mit-meta span:last-child{font-size:14px;font-weight:500;color:#0d0d0d;opacity:.8;text-align:left}" +
  ".mit-techs{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:4px;pointer-events:auto;width:fit-content}" +
  ".mit-tech-ic{width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.65);box-shadow:0 4px 10px rgba(0,0,0,.1);display:inline-flex;align-items:center;justify-content:center;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}" +
  ".mit-tech-ic:hover{transform:translateY(-2px) scale(1.06);background:rgba(255,255,255,.55);box-shadow:0 8px 16px rgba(0,0,0,.15)}" +
  ".mit-skills-wrap{position:relative;z-index:5;margin:clamp(44px,6vw,84px) calc(-1 * clamp(16px,2.4vw,34px)) 0;padding:clamp(20px,3vw,36px) 0;background:transparent;color:#0d0d0d;overflow:hidden}" +
  ".mit-skills-head{padding:0 clamp(16px,2.4vw,34px) clamp(20px,3vw,32px);display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 20px}" +
  ".mit-skills-title{margin:0;font-weight:800;font-size:clamp(24px,3.2vw,42px);letter-spacing:-.03em;line-height:1.05;color:#0d0d0d}" +
  ".mit-skills-title span{display:inline-block;background:#0d0d0d;color:#f6d400;padding:2px 14px 4px;border-radius:9999px}" +
  ".mit-skills-sub{margin:0;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgba(13,13,13,.7)}" +
  ".mit-marquee-rows{display:flex;flex-direction:column;gap:4px;width:100%}" +
  ".mit-marquee-vp{width:100%;overflow:hidden;padding:10px 0;-webkit-mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)}" +
  ".mit-marquee-track{display:flex;width:max-content;gap:14px;padding-right:14px;will-change:transform}" +
  ".mit-marquee-left{animation:mit-scroll-l 42s linear infinite}" +
  ".mit-marquee-right{animation:mit-scroll-r 48s linear infinite}" +
  ".mit-marquee-vp:hover .mit-marquee-track{animation-play-state:paused}" +
  ".mit-skill-pill{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:rgba(255,255,255,.32);backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);border:1px solid rgba(255,255,255,.65);border-radius:9999px;box-shadow:0 8px 20px rgba(0,0,0,.12),inset 0 1px 1px rgba(255,255,255,.85),inset 0 -2px 4px rgba(0,0,0,.08);font-size:13px;font-weight:600;letter-spacing:.01em;color:#0d0d0d;white-space:nowrap;transition:transform .25s ease,background .25s ease,box-shadow .25s ease}" +
  ".mit-skill-pill:hover{transform:translateY(-3px) scale(1.04);background:rgba(255,255,255,.55);box-shadow:0 14px 28px rgba(0,0,0,.18),inset 0 1px 2px rgba(255,255,255,.95)}" +
  "@keyframes mit-scroll-l{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}" +
  "@keyframes mit-scroll-r{0%{transform:translate3d(-50%,0,0)}100%{transform:translate3d(0,0,0)}}" +
  ".mit-foot{position:relative;background:#0d0d0d;color:#f6d400;isolation:isolate;overflow:hidden;min-height:clamp(340px,58svh,620px);display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(20px,3vw,40px) clamp(16px,2.4vw,34px)}" +
  ".mit-foot-c{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;display:block}" +
  ".mit-sign{position:relative;margin:0 0 calc(clamp(64px,9.4vw,170px) * 1.06 - clamp(48px,11vw,190px) * .42 + 18px);display:flex;justify-content:center}" +
  ".mit-sign b{font-weight:800;font-size:clamp(48px,11vw,190px);letter-spacing:-.045em;line-height:.85;white-space:nowrap;text-transform:uppercase}" +
  ".mit-gl{position:relative;display:inline-block}" +
  ".mit-glove{position:absolute;z-index:2;left:50%;top:50%;width:clamp(64px,9.4vw,170px);max-width:none;height:auto;transform:translate(-50%,-46%) rotate(-6deg);pointer-events:none;filter:drop-shadow(0 18px 24px rgba(0,0,0,.45))}" +
  ".mit-foot-row{position:relative;z-index:10;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px 24px;font-size:11px;font-weight:600;letter-spacing:.12em;line-height:1.4;text-transform:uppercase}" +
  ".mit-foot-row > :first-child{justify-self:start}" +
  ".mit-foot-row > :last-child{justify-self:end}" +
  ".mit-foot-links{display:flex;flex-wrap:wrap;gap:6px;position:relative;z-index:10}" +
  ".mit-foot-pill{position:relative;z-index:10;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#f6d400;text-decoration:none;border:1.5px solid rgba(246,212,0,.45);border-radius:999px;padding:6px 12px;transition:background .25s,color .25s,border-color .25s}" +
  ".mit-foot-pill:hover{background:#f6d400;color:#0d0d0d;border-color:#f6d400}" +
  ".mit-foot-pill:focus-visible{outline:2px solid #f6d400;outline-offset:3px}" +
  "@media (max-width:900px){.mit-foot-row{grid-template-columns:1fr}.mit-foot-row > :last-child{justify-self:start}}" +
  "@media (max-width:720px){.mit-grid{grid-template-columns:1fr}.mit-pills{display:none}.mit-manifesto span:first-child i{padding-left:0}.mit-gadget-wrap{height:56vh !important}.mit-gadget-blur{filter:blur(8px)}}" +
  "@media (max-width:720px) and (orientation:portrait){.mit-head{top:13%}.mit-name{font-size:24vw}.mit-script{font-size:25vw}.mit-mark{flex-wrap:wrap;row-gap:0}.mit-name{line-height:1.22}.mit-script{line-height:1.28}.mit-tag{margin-top:calc(24vw * .12 + 8px)}}" +
  "@media (prefers-reduced-motion:reduce){.mit-card img{transition:none}.mit-marquee-track{animation:none}}"

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

function useFonts() {
  React.useEffect(() => {
    if (document.querySelector('link[data-mit-font="1"]')) return
    const l = document.createElement("link")
    l.rel = "stylesheet"
    l.href = FONT_HREF
    l.setAttribute("data-mit-font", "1")
    document.head.appendChild(l)
  }, [])
}

export function MoltenInkTemplate({
  height = "100svh",
  name = "ABRAR",
  script = "portfolio",
  tagline = "I design and build full-stack web apps and AI tools that solve real problems.",
  manifesto = DEFAULT_MANIFESTO,
  works = DEFAULT_WORKS,
  email = "jabirabrar000@gmail.com",
  signoff = "Reach out",
  skipLoader = false,
  className,
}: MoltenInkTemplateProps) {
  useFonts()
  const signWords = signoff.split(" ")
  const signFirst = signWords[0] || ""
  const signRest = signWords.slice(1).join(" ")
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const heroRef = React.useRef(null as HTMLElement | null)
  const loaderRef = React.useRef(null as HTMLDivElement | null)
  const loaderCanvasRef = React.useRef(null as HTMLCanvasElement | null)
  const inkRef = React.useRef(null as HTMLCanvasElement | null)
  const nameRef = React.useRef(null as HTMLSpanElement | null)
  const scriptRef = React.useRef(null as HTMLSpanElement | null)
  const markRef = React.useRef(null as HTMLHeadingElement | null)
  const tagRef = React.useRef(null as HTMLParagraphElement | null)
  const gadgetRef = React.useRef(null as HTMLImageElement | null)
  const gadgetWrapRef = React.useRef(null as HTMLDivElement | null)
  const gadgetBlurRef = React.useRef(null as HTMLImageElement | null)
  const reelRef = React.useRef(null as HTMLElement | null)
  const reelCardRef = React.useRef(null as HTMLDivElement | null)
  const reelImgRef = React.useRef(null as HTMLImageElement | null)
  const aboutRef = React.useRef(null as HTMLElement | null)
  const edgeRef = React.useRef(null as SVGPathElement | null)
  const worksRef = React.useRef(null as HTMLElement | null)
  const worksCanvasRef = React.useRef(null as HTMLCanvasElement | null)
  const footRef = React.useRef(null as HTMLElement | null)
  const footCanvasRef = React.useRef(null as HTMLCanvasElement | null)
  const signRef = React.useRef(null as HTMLElement | null)

  React.useEffect(() => {
    const root = rootRef.current
    const hero = heroRef.current
    if (!root || !hero) return
    const still = reduced()
    const skip = skipLoader || still
    let alive = true

    // ---- the clock (starts once the hero pictures are in, 4 s at most) ----
    let t0 = -1
    const now = () => performance.now() / 1000
    const clock = () => (t0 < 0 ? 0 : skip ? 99 : now() - t0)
    const pics = [gadgetRef.current, reelImgRef.current].filter(Boolean) as HTMLImageElement[]
    const ready = Promise.all(
      pics.map((im) => (im.complete ? Promise.resolve() : new Promise<void>((r) => ((im.onload = () => r()), (im.onerror = () => r()))))),
    )
    Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]).then(() => {
      if (alive) t0 = now()
    })

    // ---- loader ----
    const loaderEl = loaderRef.current
    const lc = loaderCanvasRef.current
    const lg = !skip && lc ? makeGl(lc, LOADER_FRAG) : null
    if ((skip || !lg) && loaderEl) loaderEl.style.display = "none"

    // ---- ink renderers ----
    const inkGl = inkRef.current ? makeGl(inkRef.current, INK_FRAG) : null
    const worksGl = worksCanvasRef.current ? makeGl(worksCanvasRef.current, INK_FRAG) : null
    const footGl = footCanvasRef.current ? makeGl(footCanvasRef.current, INK_FRAG) : null
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const sizeCanvas = (c: HTMLCanvasElement | null, box: HTMLElement | null) => {
      if (!c || !box) return { w: 1, h: 1 }
      const r = box.getBoundingClientRect()
      const w = Math.max(1, Math.round(r.width))
      const h = Math.max(1, Math.round(r.height))
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      }
      return { w, h }
    }

    // masks and tiles are painted to 2D canvases and uploaded as textures
    const paintHeroMask = () => {
      if (!inkGl || !inkRef.current) return
      const c = document.createElement("canvas")
      c.width = inkRef.current.width
      c.height = inkRef.current.height
      const x = c.getContext("2d")
      if (!x) return
      const o = hero.getBoundingClientRect()
      for (const el of [nameRef.current, scriptRef.current]) if (el) paintText(x, el, o, dpr)
      uploadTex(inkGl, c)
    }
    const paintSignMask = () => {
      if (!footGl || !footCanvasRef.current || !footRef.current || !signRef.current) return
      const c = document.createElement("canvas")
      c.width = footCanvasRef.current.width
      c.height = footCanvasRef.current.height
      const x = c.getContext("2d")
      if (!x) return
      paintText(x, signRef.current, footRef.current.getBoundingClientRect(), dpr)
      uploadTex(footGl, c)
    }
    const paintTiles = () => {
      const sec = worksRef.current
      const cv = worksCanvasRef.current
      if (!worksGl || !sec || !cv) return
      const c = document.createElement("canvas")
      c.width = cv.width
      c.height = cv.height
      const x = c.getContext("2d")
      if (!x) return
      const o = sec.getBoundingClientRect()
      x.scale(dpr, dpr)
      x.fillStyle = "#f6d400"
      x.fillRect(0, 0, c.width, c.height)
      const cards = Array.from(sec.querySelectorAll("[data-card]")) as HTMLElement[]
      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const w = works[i]
        x.fillStyle = (w && w.tile) || TILES[i % TILES.length]
        x.fillRect(r.left - o.left, r.top - o.top, r.width + 1, r.height + 1)
        const tile = (w && w.tile) || TILES[i % TILES.length]
        const ink = TILES[(i + 4) % TILES.length]
        x.save()
        x.beginPath()
        x.rect(r.left - o.left, r.top - o.top, r.width, r.height)
        x.clip()
        x.fillStyle = ink.toLowerCase() === tile.toLowerCase() ? "#0d0d0d" : ink
        x.font = "800 " + Math.round(r.width * 0.2) + "px 'Inter Tight', system-ui, sans-serif"
        x.textBaseline = "middle"
        x.fillText((w && w.title) || "", r.left - o.left - r.width * 0.04, r.top - o.top + r.height * 0.5)
        x.restore()
      })
      uploadTex(worksGl, c)
    }

    let heroBox = { w: 1, h: 1 }
    let nameBox = { top: 1, h: 1 }
    let worksBox = { w: 1, h: 1 }
    let footBox = { w: 1, h: 1 }
    const placeGadget = () => {}
    const layout = () => {
      placeGadget()
      heroBox = sizeCanvas(inkRef.current, hero)
      if (nameRef.current) {
        const nr = nameRef.current.getBoundingClientRect()
        nameBox = { top: nr.top - hero.getBoundingClientRect().top, h: Math.max(1, nr.height) }
      }
      sizeCanvas(lc, hero)
      worksBox = sizeCanvas(worksCanvasRef.current, worksRef.current)
      footBox = sizeCanvas(footCanvasRef.current, footRef.current)
      paintHeroMask()
      paintSignMask()
      paintTiles()
    }
    layout()
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts && fonts.ready) fonts.ready.then(() => alive && layout())
    const ro = new ResizeObserver(() => layout())
    ro.observe(root)

    // ---- pointer ----
    let px = -1e4
    let py = -1e4
    let lastPx = -1e4
    let lastPy = -1e4
    const onMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
    }
    window.addEventListener("pointermove", onMove, { passive: true })

    // ---- hero photo scroll transition (blur + scale + lift + dim) ----
    const onScroll = () => {
      if (scrollRaf || still) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        const wrap = gadgetWrapRef.current
        const heroEl = heroRef.current
        if (!wrap || !heroEl) return
        const rect = heroEl.getBoundingClientRect()
        const heroH = Math.max(1, rect.height || window.innerHeight)
        const p = clamp01(window.scrollY / heroH)
        const inView = rect.bottom > 0 && rect.top < window.innerHeight
        if (!inView) return
        const bp = p < 0.1 ? 0 : clamp01((p - 0.1) / 0.9)
        const s = 1 + 0.06 * p
        const ty = -40 * p
        const op = 1 - 0.65 * p
        wrap.style.transform = `translateX(-50%) translateY(${ty}px) scale(${s.toFixed(4)})`
        wrap.style.opacity = op.toFixed(3)
        const blur = gadgetBlurRef.current
        if (blur) blur.style.opacity = bp.toFixed(3)
        const mark = markRef.current
        const tag = tagRef.current
        const tp = clamp01(p / 0.8)
        if (mark) {
          mark.style.transform = `translateY(${-60 * tp}px)`
          mark.style.opacity = (1 - tp).toFixed(3)
        }
        if (tag) tag.style.opacity = clamp01(1 - p / 0.4).toFixed(3)
        const reel = reelRef.current
        if (reel) {
          const ov = reel.style
          if (p <= 1) {
            if (!reel.dataset.ovl) {
              reel.dataset.ovl = "1"
              ov.position = "fixed"
              ov.left = "0"
              ov.width = "100%"
              ov.top = "0"
              ov.zIndex = "4"
              ov.borderRadius = "30px 30px 0 0"
              ov.overflow = "hidden"
            }
            ov.transform = `translateY(${heroH * (1 - p)}px)`
          } else if (reel.dataset.ovl) {
            delete reel.dataset.ovl
            ov.position = ""
            ov.left = ""
            ov.width = ""
            ov.top = ""
            ov.zIndex = ""
            ov.borderRadius = ""
            ov.overflow = ""
            ov.transform = ""
          }
        }
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    // ---- trails ----
    const heroTrail: Blob[] = []
    const footTrail: Blob[] = []
    const pushTrail = (trail: Blob[], x: number, y: number, r: number, hold: number, born = now()) => {
      trail.push({ x, y, r, born, hold })
      if (trail.length > 50) trail.shift()
    }
    // the works blob: a short chain that follows a target with lag
    const chain = Array.from({ length: 9 }, () => ({ x: 0, y: 0 }))
    let chainInit = false

    const pts = new Float32Array(64 * 3)
    const draw = (g: Gl | null, box: { w: number; h: number }, blobs: { x: number; y: number; r: number }[], mode: number, ink: number[], t: number) => {
      if (!g) return
      const { gl } = g
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const n = Math.min(64, blobs.length)
      pts.fill(0)
      for (let i = 0; i < n; i++) {
        pts[i * 3] = blobs[i].x
        pts[i * 3 + 1] = blobs[i].y
        pts[i * 3 + 2] = blobs[i].r
      }
      gl.uniform2f(g.u("uRes"), gl.canvas.width, gl.canvas.height)
      gl.uniform1f(g.u("uDpr"), dpr)
      gl.uniform3fv(g.u("uPts"), pts)
      gl.uniform1i(g.u("uCount"), n)
      gl.uniform1f(g.u("uTime"), t)
      gl.uniform3f(g.u("uInk"), ink[0], ink[1], ink[2])
      gl.uniform1i(g.u("uMode"), mode)
      gl.uniform1f(g.u("uHasTex"), g.tex ? 1 : 0)
      if (g.tex) {
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, g.tex)
        gl.uniform1i(g.u("uTex"), 0)
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const inView = (el: Element | null) => {
      if (!el) return false
      const r = el.getBoundingClientRect()
      return r.bottom > -50 && r.top < window.innerHeight + 50
    }

    let raf = 0
    let wander = 0
    let scrollRaf = 0
    let swooshU = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      const t = clock()
      const tn = now()
      const vh = window.innerHeight

      // loader
      if (lg && loaderEl) {
        if (t < LOADER_END + 0.05) {
          const g = lg.gl
          g.viewport(0, 0, g.canvas.width, g.canvas.height)
          g.uniform2f(lg.u("uRes"), g.canvas.width, g.canvas.height)
          g.uniform1f(lg.u("uDpr"), dpr)
          g.uniform1f(lg.u("uT"), t)
          g.drawArrays(g.TRIANGLES, 0, 3)
          loaderEl.style.opacity = String(1 - easeOut3(span(t, T.loaderOut)))
        } else if (loaderEl.style.display !== "none") loaderEl.style.display = "none"
      }

      // hero entrance
      const sk = scriptRef.current
      if (sk) sk.style.setProperty("--w", (still ? 100 : easeInOut3(span(t, T.scriptWrite)) * 100).toFixed(1) + "%")
      const gd = gadgetRef.current
      if (gd) {
        const k = still ? 1 : easeOut3(span(t, T.gadgetIn))
        gd.style.opacity = k.toFixed(3)
      }

      // hero ink: a hanging drop over the wordmark, the scripted swoosh, then the pointer
      if (inkGl && inView(hero)) {
        const hr = hero.getBoundingClientRect()
        const blobs: { x: number; y: number; r: number }[] = []
        // ink scales with the letters it crosses
        const unit = nameBox.h / 180
        if (!still && t >= T.heroIn) {
          // the drop: a fat blob that sags and wobbles above the name
          const dropK = easeOut3(span(t, [T.heroIn, T.heroIn + 0.5]))
          // a tadpole: a fat head over the name, its tail thinning up and to the right
          // fourteen close blobs so the thin tail stays one piece instead of beading
          for (let j = 0; j < 14; j++) {
            const u = j / 13
            const wob = Math.sin(tn * 1.7 - u * 4) * 6 * (1 - u)
            blobs.push({ x: heroBox.w * (0.3 + 0.14 * u) + wob, y: nameBox.top + nameBox.h * (0.04 - 0.38 * u + 0.11 * u * u) + Math.sin(tn * 2.1 - u * 3) * 3 * u, r: Math.max(14, 42 * (1 - u)) * unit * dropK })
          }
          // the swoosh lays a trail behind its head
          if (t < T.swoosh[1] + 0.05) {
            // walk the path from where the head was last frame, laying a blob
            // every few pixels so a fast stroke stays one continuous stroke
            const u = easeInOut3(span(t, T.swoosh))
            const step = 38 * unit
            while (swooshU < u) {
              const p = swooshAt(swooshU)
              const hx = p[0] * heroBox.w
              const hy = nameBox.top + p[1] * nameBox.h
              const last = heroTrail[heroTrail.length - 1]
              if (!last || Math.hypot(last.x - hx, last.y - hy) >= step) pushTrail(heroTrail, hx, hy, 31 * unit * (0.88 + 0.2 * Math.sin(swooshU * 9)), 1.2, tn - (t - T.swoosh[0]) + swooshU * 1.6)
              swooshU += 0.004
            }
          }
        }
        // pointer over the hero
        const lx = px - hr.left
        const ly = py - hr.top
        if (!still && t > T.heroIn + 0.4 && lx > 0 && ly > 0 && lx < heroBox.w && ly < heroBox.h) {
          const d = Math.hypot(px - lastPx, py - lastPy)
          if (d > 14) {
            const speed = Math.min(1, d / 60)
            const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 22))
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps
              pushTrail(heroTrail, lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f), lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f), (20 + 12 * speed) * unit, 0.35)
            }
            lastPx = px
            lastPy = py
          }
        }
        for (let i = heroTrail.length - 1; i >= 0; i--) {
          const b = heroTrail[i]
          const k = inkLife(tn - b.born, b.hold)
          if (k <= 0) {
            heroTrail.splice(i, 1)
            continue
          }
          blobs.push({ x: b.x, y: b.y + (1 - k) * 18 * unit, r: b.r * Math.sqrt(k) })
        }
        draw(inkGl, heroBox, blobs.slice(-64), 0, [0.05, 0.05, 0.05], tn)
      }

      // showreel: the panel grows from an inset card to full bleed
      const reel = reelRef.current
      const card = reelCardRef.current
      if (reel && card) {
        const r = reel.getBoundingClientRect()
        const k = still ? 1 : easeInOut3(clamp01(-r.top / (vh * 0.7)))
        const ix = (1 - k) * 12
        const iy = (1 - k) * 34
        card.style.clipPath = "inset(" + iy.toFixed(2) + "% " + ix.toFixed(2) + "% 0% " + ix.toFixed(2) + "%)"
        const im = reelImgRef.current
        if (im) im.style.transform = "translate(-50%,-50%) scale(" + (1.14 - k * 0.1 + (still ? 0 : Math.sin(tn * 0.5) * 0.02)).toFixed(4) + ")"
      }

      // manifesto: the yellow edge bulges with the scroll, lines rise in
      const about = aboutRef.current
      if (about) {
        const r = about.getBoundingClientRect()
        const k = clamp01((vh - r.top) / (vh * 0.9))
        const edge = edgeRef.current
        if (edge) {
          const bulge = (1 - k) * 100
          edge.setAttribute("d", "M0," + bulge.toFixed(1) + " C25," + (bulge * 0.15).toFixed(1) + " 75," + (bulge * 0.15).toFixed(1) + " 100," + bulge.toFixed(1) + " L100,101 L0,101 Z")
        }
        const lines = Array.from(about.querySelectorAll("[data-line]")) as HTMLElement[]
        lines.forEach((el, i) => {
          const p = still ? 1 : easeOut3(clamp01((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.25) - i * 0.05))
          el.style.transform = "translateY(" + ((1 - p) * 105).toFixed(1) + "%)"
        })
      }

      // works: a liquid blob that follows the pointer, or wanders on its own
      const sec = worksRef.current
      if (worksGl && sec && inView(sec)) {
        const r = sec.getBoundingClientRect()
        const inside = px > r.left && px < r.right && py > r.top && py < r.bottom
        if (!still) wander += 0.004
        const tw = still ? 0 : tn
        const tx = inside ? px - r.left : worksBox.w * (0.5 + 0.36 * Math.sin(wander * 2.1))
        const ty = inside
          ? py - r.top
          : clamp01((vh * 0.5 - r.top) / Math.max(1, worksBox.h)) * worksBox.h + Math.sin(wander * 3.3) * worksBox.h * 0.08
        if (!chainInit) {
          chain.forEach((c) => ((c.x = tx), (c.y = ty)))
          chainInit = true
        }
        chain.forEach((c, i) => {
          const lead = i === 0 ? { x: tx, y: ty } : chain[i - 1]
          const k = still ? 1 : i === 0 ? 0.06 : 0.2
          c.x += (lead.x - c.x) * k
          c.y += (lead.y - c.y) * k
        })
        const base = Math.min(worksBox.w, 1400) * 0.155
        const blobs = chain.map((c, i) => ({ x: c.x, y: c.y, r: base * (1 - i * 0.08) * (1 + 0.12 * Math.sin(tw * 2.3 + i * 1.7)) }))
        // two droplets orbit the head so the edge keeps changing shape
        const head = chain[0]
        for (let j = 0; j < 2; j++) {
          const a2 = tw * (0.9 + j * 0.5) + j * 2.4
          blobs.push({ x: head.x + Math.cos(a2) * base * 0.75, y: head.y + Math.sin(a2) * base * 0.6, r: base * (0.42 - j * 0.08) })
        }
        draw(worksGl, worksBox, blobs, 1, [0, 0, 0], tn)
      }

      // footer: yellow ink under the pointer, plus a drip that runs in when it arrives
      const foot = footRef.current
      if (footGl && foot && inView(foot)) {
        const r = foot.getBoundingClientRect()
        const lx = px - r.left
        const ly = py - r.top
        if (!still && lx > 0 && ly > 0 && lx < footBox.w && ly < footBox.h) {
          const d = Math.hypot(px - lastPx, py - lastPy)
          if (d > 14) {
            const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 24))
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps
              pushTrail(footTrail, lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f), lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f), 26 + Math.min(1, d / 60) * 16, 0.6)
            }
            lastPx = px
            lastPy = py
          }
        }
        // the works blob pours down into the footer as it arrives, pools and spreads into a wide smear
        const blobs: { x: number; y: number; r: number }[] = []
        const tw = still ? 0 : tn
        const enter = still ? 1 : clamp01((vh - r.top) / Math.max(1, Math.min(footBox.h, vh * 0.6)))
        const sx = Math.min(footBox.w * 0.8, Math.max(footBox.w * 0.2, chainInit ? chain[0].x : footBox.w * 0.5))
        const poolY = footBox.h * 0.36
        const p1 = clamp01(enter / 0.45)
        const p2 = easeOut3(clamp01((enter - 0.3) / 0.7))
        if (p1 > 0 && p2 < 0.85) {
          const len = p1 * poolY
          const sr = 14 + 12 * (1 - p2 / 0.85)
          for (let y = -20; y < len; y += sr * 1.2) blobs.push({ x: sx + Math.sin(y * 0.02 + tw * 2) * 4, y, r: sr })
        }
        if (p2 > 0) {
          const spread = 30 + p2 * footBox.w * 0.5
          const n = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)))
          for (let j = 0; j <= n; j++) {
            const u = j / n
            const bx = sx - spread + u * 2 * spread + Math.sin(tw * 0.3) * 40
            const taper = Math.sin(Math.PI * u)
            blobs.push({ x: bx, y: poolY + Math.sin(bx * 0.008 + tw * 0.8) * 12 + (u - 0.5) * 30, r: (26 + 18 * taper) * (0.7 + 0.3 * p2) })
          }
        }
        const room = 64 - blobs.length
        for (let i = footTrail.length - 1; i >= 0; i--) {
          const b = footTrail[i]
          const k = inkLife(tn - b.born, b.hold)
          if (k <= 0) {
            footTrail.splice(i, 1)
            continue
          }
          if (footTrail.length - i <= room) blobs.push({ x: b.x, y: b.y + (1 - k) * 22, r: b.r * Math.sqrt(k) })
        }
        draw(footGl, footBox, blobs.slice(0, 64), 0, [0.965, 0.83, 0], tn)
      }
    }
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      cancelAnimationFrame(scrollRaf)
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", onScroll)
      // the contexts are left alive on purpose: a remount (React runs effects
      // twice in development) gets the same canvas back and must reuse them
      for (const g of [lg, inkGl, worksGl, footGl]) if (g && g.tex) g.gl.deleteTexture(g.tex)
    }
    // the copy is read once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skipLoader])

  return (
    <div ref={rootRef} className={"mit-root" + (className ? " " + className : "")}>
      <style>{CSS}</style>

      <header ref={heroRef} className="mit-hero" style={{ height }}>
        <div ref={loaderRef} className="mit-loader" aria-hidden="true">
          <canvas ref={loaderCanvasRef} />
        </div>
        <nav className="mit-nav" aria-label="Primary">
          <div className="mit-pills">
            <a className="mit-pill" href="#mit-works">
              Work
            </a>
            <a className="mit-pill" href="#mit-about">
              Profile
            </a>
            <a className="mit-pill" href="#mit-contact">
              Contact
            </a>
          </div>
        </nav>
        <div className="mit-head">
        <h1 ref={markRef} className="mit-mark" aria-label={name + " " + script}>
          <span ref={nameRef} className="mit-name" aria-hidden="true">
            {name}
          </span>
          <span ref={scriptRef} className="mit-script" aria-hidden="true">
            {script}
          </span>
        </h1>
        <p ref={tagRef} className="mit-tag">{tagline}</p>
        </div>
        <canvas ref={inkRef} className="mit-inkc" aria-hidden="true" />
        <div ref={gadgetWrapRef} className="mit-gadget-wrap">
          <img ref={gadgetRef} className="mit-gadget" src="/hero.png" alt="" width={560} height={895} style={{ opacity: 0 }} />
          <img ref={gadgetBlurRef} className="mit-gadget-blur" src="/hero.png" alt="" width={560} height={895} />
        </div>
        <div className="mit-cue" aria-hidden="true">
          <svg width="40" height="70" viewBox="0 0 40 70">
            <line x1="20" y1="0" x2="20" y2="44" stroke="#0d0d0d" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
            <path d="M20 44 C34 48 38 60 28 66 C22 70 12 69 8 63 C3 55 9 47 20 44 Z" fill="#0d0d0d" />
          </svg>
          Scroll
        </div>
      </header>

      <section ref={reelRef} className="mit-reel" aria-label="Showreel">
        <div className="mit-reel-pin">
          <div ref={reelCardRef} className="mit-reel-card">
            <img ref={reelImgRef} src={SITE + "reel.webp"} alt="" width={1536} height={1024} />
            <div className="mit-reel-cap">
              <p>
                I am a full-stack developer based in Sri Lanka, specialising in Next.js, TypeScript, FastAPI, and PostgreSQL. My project work includes AI-powered code search, multi-tenant SaaS, and e-commerce platforms, from database design through to the user interface.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section ref={aboutRef} id="mit-about" className="mit-about" aria-label="About">
        <svg className="mit-about-edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path ref={edgeRef} d="M0,100 C25,15 75,15 100,100 L100,101 L0,101 Z" fill="#f6d400" />
        </svg>
        <div className="mit-about-body">
          <p className="mit-kicker">INTRO</p>
          <p className="mit-manifesto">
            {manifesto.map((l, i) => (
              <span key={i}>
                <i data-line="">{l}</i>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section ref={worksRef} id="mit-works" className="mit-works" aria-label="Selected work">
        <canvas ref={worksCanvasRef} className="mit-works-c" aria-hidden="true" />
        <ul className="mit-grid">
          {works.map((w, i) => (
            <li key={i} className="mit-card" data-card="">
              <img src={w.image} alt={w.title} width={640} height={640} loading="lazy" />
              <div className="mit-card-foot">
                <div className="mit-meta">
                  <span>{w.title}</span>
                  <span>{w.kind}</span>
                </div>
                {w.tech && w.tech.length > 0 && (
                  <div className="mit-techs">
                    {w.tech.map((t) => (
                      <span key={t} className="mit-tech-ic" title={t} aria-label={t}>
                        <BrandTechIcon name={t} size={22} />
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <a
                href={w.href || "#work-" + (i + 1)}
                target={w.href ? "_blank" : undefined}
                rel={w.href ? "noopener noreferrer" : undefined}
                aria-label={w.title + ", " + w.kind + ", " + w.year}
              />
            </li>
          ))}
        </ul>

        <div className="mit-skills-wrap" aria-label="Tech Stack and Skills">
          <div className="mit-skills-head">
            <h3 className="mit-skills-title">
              Tech Stack &amp; <span>Skills</span>
            </h3>
            <p className="mit-skills-sub">Technologies I work with every day</p>
          </div>
          <div className="mit-marquee-rows">
            {SKILL_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="mit-marquee-vp">
                <div className={"mit-marquee-track " + (rIdx % 2 === 1 ? "mit-marquee-right" : "mit-marquee-left")}>
                  {[...row, ...row, ...row, ...row].map((skill, sIdx) => (
                    <span key={skill + "-" + sIdx} className="mit-skill-pill">
                      <TechIcon name={skill} size={16} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer ref={footRef} id="mit-contact" className="mit-foot">
        <canvas ref={footCanvasRef} className="mit-foot-c" aria-hidden="true" />
        <h2 className="mit-sign">
          <b ref={signRef}>
            {signFirst.slice(0, -1)}
            <span className="mit-gl">
              {signFirst.slice(-1)}
              <img className="mit-glove" src={SITE + "glove.webp"} alt="" width={433} height={848} loading="lazy" />
            </span>
            {signRest ? " " + signRest : ""}
          </b>
        </h2>
        <div className="mit-foot-row">
          <div className="mit-foot-links">
            <a className="mit-foot-pill" href="https://github.com/the-abrar" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="mit-foot-pill" href="https://www.linkedin.com/in/mohammed-abrar-dev" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="mit-foot-pill" href="https://www.instagram.com/_the.jaz/?__pwa=1#" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a className="mit-foot-pill" href={"mailto:" + email}>
              Email
            </a>
          </div>
          <span>Full-Stack Web Apps · AI Tools</span>
          <span>© 2027 M.J. Mohammed Abrar</span>
        </div>
      </footer>
    </div>
  )
}

export default MoltenInkTemplate
