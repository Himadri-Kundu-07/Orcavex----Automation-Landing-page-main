"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { ArrowUp, Check, Loader2, Sparkles, Zap } from "lucide-react"

import {
  ChatBubbleDoodle,
  CurvyArrow,
  DotsTrail,
  RobotMascot,
  Sparkle,
  Squiggle,
} from "@/components/landing/doodles"

type Scenario = {
  chip: string
  prompt: string
  steps: { label: string; detail: string }[]
  result: string
}

const scenarios: Scenario[] = [
  {
    chip: "📰 News digest",
    prompt: "Track top Reuters & Bloomberg stories, summarize the market move, save to Notion.",
    steps: [
      { label: "Opening Reuters", detail: "Collecting top business headlines" },
      { label: "Cross-checking Bloomberg", detail: "Identifying market-moving updates" },
      { label: "Drafting brief", detail: "Pulling key points and sentiment" },
      { label: "Saving to Notion", detail: "Creating today's market digest page" },
    ],
    result: "Market digest saved to Notion · 5 headlines from Reuters + Bloomberg. Post to Discord?",
  },
  {
    chip: "💼 Job apply",
    prompt: "Apply to the top 3 remote React roles on LinkedIn with my resume.",
    steps: [
      { label: "Searching LinkedIn", detail: "Filtering remote React jobs posted today" },
      { label: "Reading job descriptions", detail: "Matching requirements to your profile" },
      { label: "Filling applications", detail: "Auto-filling forms with your resume data" },
      { label: "Submitting", detail: "Confirming submission on all 3 listings" },
    ],
    result: "Applied to 3 roles on LinkedIn · Confirmation emails sent to your inbox.",
  },
  {
    chip: "🛒 Price watch",
    prompt: "Monitor this product on Amazon and buy it when it drops below $49.",
    steps: [
      { label: "Opening Amazon", detail: "Loading product page" },
      { label: "Reading current price", detail: "Price is $54.99 — watching" },
      { label: "Price dropped to $47", detail: "Threshold met — initiating purchase" },
      { label: "Checkout complete", detail: "Order placed with saved payment method" },
    ],
    result: "Bought for $47.00 · Order #112-4857291. Delivery in 2 days.",
  },
]

export function HeroSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const [stepIndex, setStepIndex] = useState(-1)
  const [done, setDone] = useState(false)
  const [typed, setTyped] = useState("")
  const scenario = scenarios[activeIdx]

  useEffect(() => {
    const s = scenarios[activeIdx]
    let cancelled = false
    const timeouts: ReturnType<typeof setTimeout>[] = []
    const q = (fn: () => void, ms: number) => {
      const t = setTimeout(() => { if (!cancelled) fn() }, ms)
      timeouts.push(t)
    }

    setTyped("")
    setStepIndex(-1)
    setDone(false)

    for (let i = 0; i <= s.prompt.length; i++) {
      q(() => setTyped(s.prompt.slice(0, i)), 22 * i + 300)
    }
    const promptDone = 22 * s.prompt.length + 700
    s.steps.forEach((_, i) => q(() => setStepIndex(i), promptDone + i * 850))
    const allDone = promptDone + s.steps.length * 850 + 400
    q(() => setDone(true), allDone)

    return () => { cancelled = true; timeouts.forEach(clearTimeout) }
  }, [activeIdx])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-background via-background/60 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute left-4 top-32 hidden text-muted-foreground/65 lg:block" aria-hidden="true">
        <RobotMascot className="h-24 w-24 doodle-float" />
      </div>
      <div className="pointer-events-none absolute right-10 top-28 hidden text-brand/75 md:block" aria-hidden="true">
        <Sparkle className="h-8 w-8 doodle-pop" />
      </div>
      <div className="pointer-events-none absolute left-8 bottom-16 hidden text-muted-foreground/70 xl:block" aria-hidden="true">
        <DotsTrail className="h-4 w-24" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* LEFT */}
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            MVP . Now in private beta
          </span>

          <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            Just chat. <span className="italic text-muted-foreground">We automate</span> the rest.
          </h1>
          <Squiggle className="mt-4 h-4 w-44 text-brand/75" />

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Orcavex is your AI agent that operates <span className="text-foreground">34 websites and apps</span>
            {" "}on your behalf. Tell it what you need in plain English — publishing, research, monitoring,
            applications, and form fills — then watch it click, type, and submit while you sleep.
          </p>

          {submitted ? (
            <div className="mt-10 flex items-start gap-4 rounded-md border border-brand/30 bg-brand/5 p-5">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-brand">
                <Check className="h-5 w-5 text-brand-foreground" />
              </span>
              <div>
                <p className="font-display text-lg tracking-tight text-foreground">You&apos;re on the list.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  We&apos;ll reach out to <span className="font-medium text-foreground">{email}</span> when your early access seat opens up.
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-brand">
                  · Early access · No spam · Invite only
                </p>
              </div>
            </div>
          ) : (
            <form
            id="waitlist"
            onSubmit={handleSubmit}
            className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            aria-label="Join the waitlist"
          >
            <label htmlFor="hero-email" className="sr-only">Work email</label>
            <input
              id="hero-email"
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="min-h-[64px] sm:min-h-0 h-16 sm:h-11 w-full flex-1 rounded-sm border border-border bg-card px-4 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-16 sm:h-11 items-center justify-center gap-2 rounded-sm bg-brand px-5 text-base sm:text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Join waitlist<ArrowUp className="h-4 w-4 rotate-45" /></>}
            </button>
          </form>
          )}

          {!submitted && (
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              No spam. Early access invites only.
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
            <Stat label="Platforms supported" value="34" />
            <Stat label="Avg task time" value="42s" />
            <Stat label="Hands-free" value="100%" />
          </div>
        </div>

        {/* RIGHT — interactive demo */}
        <div className="relative flex flex-col justify-center">
          <div className="pointer-events-none absolute -top-6 -right-6 hidden text-muted-foreground/70 xl:block" aria-hidden="true">
            <ChatBubbleDoodle className="h-20 w-20 doodle-drift" />
          </div>
          <div className="pointer-events-none absolute -left-10 top-12 hidden text-brand/70 lg:block" aria-hidden="true">
            <CurvyArrow className="h-14 w-14" />
          </div>

          {/* chip row */}
          <div className="mb-3 flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <Zap className="h-3 w-3 text-brand" /> Try it
            </span>
            {scenarios.map((s, i) => (
              <button
                key={s.chip}
                onClick={() => setActiveIdx(i)}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-all ${
                  i === activeIdx
                    ? "border-brand bg-brand/10 text-brand"
                    : "border-border bg-card/60 text-muted-foreground hover:border-brand/50 hover:text-foreground"
                }`}
              >
                {s.chip}
              </button>
            ))}
          </div>

          <div className="relative rounded-md border border-border bg-card shadow-2xl glow-brand">
            {/* title bar */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <Sparkles className="h-3 w-3 text-brand" />
                orcavex . live
              </div>
              <span className="w-12" />
            </div>

            <div className="flex flex-col gap-4 p-5">
              {/* user bubble */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-md rounded-tr-sm bg-secondary px-4 py-3 text-sm text-foreground">
                  <span>{typed}</span>
                  {typed.length < scenario.prompt.length && (
                    <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] bg-foreground align-middle animate-pulse" />
                  )}
                </div>
              </div>

              {typed.length === scenario.prompt.length && (
                <div className="message-in flex items-start gap-3">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-sm bg-brand text-brand-foreground">
                    <span className="font-mono text-[11px] font-semibold">O</span>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="rounded-md border border-border bg-background/60 p-3">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Agent steps</span>
                        <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                          {done ? (
                            <><span className="h-1.5 w-1.5 rounded-full bg-brand" />done</>
                          ) : (
                            <><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-brand" />running</>
                          )}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {scenario.steps.map((step, i) => {
                          const visible = i <= stepIndex
                          const current = i === stepIndex && !done
                          const complete = done || i < stepIndex
                          return (
                            <li key={step.label} className={`flex items-start gap-3 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-25"}`}>
                              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center">
                                {complete ? (
                                  <Check className="h-3.5 w-3.5 text-brand" />
                                ) : current ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" />
                                ) : (
                                  <span className="h-1.5 w-1.5 rounded-full border border-muted-foreground/40" />
                                )}
                              </span>
                              <span className="flex-1">
                                <span className="block text-sm leading-tight text-foreground">{step.label}</span>
                                <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">{step.detail}</span>
                              </span>
                            </li>
                          )
                        })}
                        {stepIndex === -1 && (
                          <li className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" />
                            Spinning up agent...
                          </li>
                        )}
                      </ul>
                    </div>

                    {done && (
                      <div className="message-in rounded-md border border-brand/30 bg-brand/5 p-3 text-sm text-foreground">
                        {scenario.result}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">msg</span>
                <span className="flex-1 text-sm text-muted-foreground/60">Ask Orcavex anything...</span>
                <span className="grid h-7 w-7 place-items-center rounded-sm bg-brand text-brand-foreground">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden rounded-sm border border-border bg-card px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground shadow-xl md:block">
            <span className="text-brand">.</span> agent.run() &mdash; 1 of 34 platforms
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-display text-2xl text-foreground">{value}</span>
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  )
}
