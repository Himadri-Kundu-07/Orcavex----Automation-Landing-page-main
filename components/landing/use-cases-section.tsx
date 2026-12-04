"use client"

import { useState } from "react"
import { Briefcase, Code2, Globe2, Megaphone, Newspaper, Sparkles, ArrowRight } from "lucide-react"
import { Squiggle } from "@/components/landing/doodles"

const useCases = [
  {
    icon: Megaphone,
    tag: "Social",
    title: "Publish once, distribute everywhere",
    description: "Draft one update and orchestrate posting across Twitter/X, Instagram, Facebook, TikTok, LinkedIn, YouTube, Reddit, and Discord.",
    sites: ["Twitter/X", "LinkedIn", "Instagram", "Discord"],
    sample: "Publish this product launch post to X, LinkedIn, and Discord at 9:00 AM.",
    accent: "brand",
  },
  {
    icon: Globe2,
    tag: "Community",
    title: "Run cross-platform community workflows",
    description: "Coordinate creator and community operations across Reddit, Discord, Pixiv, Steam, and YouTube from a single thread.",
    sites: ["Reddit", "Discord", "Pixiv", "Steam"],
    sample: "Post this teaser to Reddit and Discord, then collect the top comments.",
    accent: "blue",
  },
  {
    icon: Briefcase,
    tag: "Careers",
    title: "Streamline hiring and learning loops",
    description: "Track openings, prep resources, and organize applications across LinkedIn, Dev.to, Medium, and Substack.",
    sites: ["LinkedIn", "Dev.to", "Medium", "Substack"],
    sample: "Find backend roles on LinkedIn and save my top 10 matches.",
    accent: "purple",
  },
  {
    icon: Newspaper,
    tag: "Finance",
    title: "Monitor markets and breaking news",
    description: "Build watchlists and daily briefings from Bloomberg, Reuters, Yahoo Finance, BBC, and Barchart.",
    sites: ["Bloomberg", "Reuters", "Yahoo Finance", "BBC"],
    sample: "Summarize overnight market movers from Reuters and Bloomberg by 7 AM.",
    accent: "emerald",
  },
  {
    icon: Code2,
    tag: "Developer",
    title: "Research and draft technical writing",
    description: "Collect references and shape drafts using StackOverflow, Dev.to, ArXiv, HuggingFace, and Wikipedia.",
    sites: ["StackOverflow", "Dev.to", "ArXiv", "HuggingFace"],
    sample: "Draft a deep-dive using ArXiv papers and StackOverflow discussions.",
    accent: "orange",
  },
  {
    icon: Sparkles,
    tag: "AI + Productivity",
    title: "Orchestrate your AI workspace",
    description: "Connect Cursor, Codex, ChatGPT, Notion, Grok, ChatWise, and Yollomi into one repeatable execution flow.",
    sites: ["Cursor", "Codex", "ChatGPT", "Notion"],
    sample: "Turn this idea into a Notion brief and a reusable ChatGPT prompt pack.",
    accent: "pink",
  },
]

const accentMap: Record<string, string> = {
  brand: "border-brand/40 bg-brand/5 text-brand",
  blue: "border-blue-500/40 bg-blue-500/5 text-blue-400",
  purple: "border-purple-500/40 bg-purple-500/5 text-purple-400",
  emerald: "border-emerald-500/40 bg-emerald-500/5 text-emerald-400",
  orange: "border-orange-500/40 bg-orange-500/5 text-orange-400",
  pink: "border-pink-500/40 bg-pink-500/5 text-pink-400",
}

export function UseCasesSection() {
  const [active, setActive] = useState(0)
  const current = useCases[active]
  const Icon = current.icon
  const accent = accentMap[current.accent]

  return (
    <section id="use-cases" className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              · 03 — Use cases
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
              Built for the <span className="italic text-muted-foreground">tasks you keep postponing.</span>
            </h2>
            <Squiggle className="mt-4 h-4 w-48 text-brand/70" />
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-base">
            Pick a category and preview how Orcavex executes across supported platforms.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* sidebar tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {useCases.map((u, i) => {
              const isActive = active === i
              const ItemIcon = u.icon
              return (
                <button
                  key={u.tag}
                  onClick={() => setActive(i)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 lg:w-full ${
                    isActive
                      ? "border-brand/40 bg-brand/5 text-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${isActive ? "border-brand/40 bg-brand/10 text-brand" : "border-border bg-background text-muted-foreground"}`}>
                    <ItemIcon className="h-4 w-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-medium">{u.tag}</span>
                  </span>
                  {isActive && <ArrowRight className="ml-auto h-4 w-4 text-brand" />}
                </button>
              )
            })}
          </div>

          {/* content panel */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-card p-8 md:p-10">
            {/* top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

            <div className="flex items-center gap-3">
              <span className={`grid h-10 w-10 place-items-center rounded-lg border ${accent}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{current.tag}</span>
            </div>

            <h3 className="mt-6 font-display text-3xl leading-tight tracking-tight md:text-4xl">
              {current.title}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {current.description}
            </p>

            {/* sample prompt */}
            <div className="mt-8 rounded-xl border border-border bg-background/60 p-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Try saying</span>
              <p className="mt-2 font-display text-xl italic text-foreground md:text-2xl">
                &ldquo;{current.sample}&rdquo;
              </p>
            </div>

            {/* platforms */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Touches</span>
              {current.sites.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand/60" />
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
