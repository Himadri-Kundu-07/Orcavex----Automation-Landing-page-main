"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUp, Check, Loader2, Sparkles, Users } from "lucide-react"
import { CurvyArrow, DotsTrail, RocketDoodle, Sparkle, Squiggle } from "@/components/landing/doodles"

export function CtaSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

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
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
      {/* brand glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute left-8 top-20 hidden text-brand/70 md:block" aria-hidden="true">
        <Sparkle className="h-8 w-8 doodle-pop" />
      </div>
      <div className="pointer-events-none absolute right-8 bottom-14 hidden text-muted-foreground/65 lg:block" aria-hidden="true">
        <RocketDoodle className="h-16 w-16 doodle-float" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Limited early access
        </span>

        <h2 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl">
          Stop clicking. <span className="italic text-muted-foreground">Start chatting.</span>
        </h2>
        <div className="mt-4 flex items-center justify-center">
          <Squiggle className="h-4 w-44 text-brand/70" />
        </div>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Get on the waitlist for the Orcavex private beta. We&apos;re onboarding 50 new users every week.
        </p>

        {submitted ? (
          <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-5">
            {/* icon */}
            <div className="relative">
              <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-brand bg-brand/10">
                <Check className="h-9 w-9 text-brand" />
              </div>
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-brand">
                <Sparkles className="h-3.5 w-3.5 text-brand-foreground" />
              </span>
            </div>

            {/* message */}
            <div className="space-y-1">
              <p className="font-display text-2xl tracking-tight text-foreground">You&apos;re on the list.</p>
              <p className="text-sm text-muted-foreground">
                We&apos;ll send your invite to{" "}
                <span className="font-medium text-foreground">{email}</span>.
              </p>
            </div>

            {/* detail card */}
            <div className="w-full rounded-md border border-border bg-card p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-brand/10">
                  <Users className="h-4 w-4 text-brand" />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">Early access seat reserved</p>
                  <p className="font-mono text-[11px] text-muted-foreground">50 invites go out every week · you&apos;re in the queue</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3">
                {["Free during beta", "No credit card", "Cancel anytime"].map((t) => (
                  <div key={t} className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0 text-brand" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-wider text-brand">
              · Orcavex private beta · invite only
            </p>
          </div>
        ) : (
          <>
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              aria-label="Join the waitlist"
            >
              <label htmlFor="cta-email" className="sr-only">Work email</label>
              <input
                id="cta-email"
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
                {loading
                  ? <Loader2 className="h-4 w-4 animate-spin" />
                  : <><span>Get early access</span><ArrowUp className="h-4 w-4 rotate-45" /></>}
              </button>
            </form>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Free during beta . No credit card . Cancel anytime
            </p>
            <div className="pointer-events-none mt-3 flex items-center justify-center gap-2 text-muted-foreground/70" aria-hidden="true">
              <DotsTrail className="h-4 w-24" />
              <CurvyArrow className="h-8 w-10" />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
