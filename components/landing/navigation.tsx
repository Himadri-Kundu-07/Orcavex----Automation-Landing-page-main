"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { ArrowUp, Check, Loader2, Menu, X } from "lucide-react"

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#features", label: "Features" },
  { href: "#sites", label: "Supported platforms" },
  { href: "#contact", label: "Contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [modal, setModal] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [modal])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3 text-foreground" aria-label="Orcavex home">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span className="h-3 w-1 rounded-full bg-brand/60" />
              <span className="h-2 w-2 rounded-full bg-brand/40" />
            </div>
            <span className="font-display text-xl tracking-tight text-foreground">Orcavex</span>
            <span className="rounded-sm border border-brand/30 bg-brand/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand">
              Beta
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setModal(true)}
              className="inline-flex h-9 items-center rounded-sm bg-brand px-4 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              Join waitlist
            </button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-sm border border-border text-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
            <ul className="flex flex-col gap-1 p-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <button
                  onClick={() => { setOpen(false); setModal(true) }}
                  className="flex h-10 w-full items-center justify-center rounded-sm bg-brand px-4 text-sm font-medium text-brand-foreground"
                >
                  Join waitlist
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>

      {modal && <WaitlistModal onClose={() => setModal(false)} />}
    </>
  )
}

function WaitlistModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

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
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* panel */}
      <div className="relative w-full max-w-md rounded-md border border-border bg-card shadow-2xl">
        {/* close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center gap-5 px-8 py-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-brand bg-brand/10">
              <Check className="h-8 w-8 text-brand" />
            </span>
            <div>
              <p className="font-display text-2xl tracking-tight text-foreground">You&apos;re on the list.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                We&apos;ll send your invite to{" "}
                <span className="font-medium text-foreground">{email}</span> when your seat opens up.
              </p>
            </div>
            <div className="w-full rounded-sm border border-border bg-background/60 p-4 text-left">
              {[
                ["Early access", "You're in the private beta queue"],
                ["No spam", "One email when your invite is ready"],
                ["Invite only", "50 new users onboarded every week"],
              ].map(([title, desc]) => (
                <div key={title} className="flex items-start gap-3 py-2 first:pt-0 last:pb-0 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-border">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={onClose}
              className="inline-flex h-10 w-full items-center justify-center rounded-sm border border-border bg-background text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="px-8 py-8">
            {/* header */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Private beta</span>
              </div>
              <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground">Join the waitlist</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
              Get early access to Orcavex — the AI agent that automates 34 websites on your behalf.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="modal-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Work email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  autoFocus
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="h-11 w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-brand text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
              >
                {loading
                  ? <Loader2 className="h-4 w-4 animate-spin" />
                  : <><span>Join waitlist</span><ArrowUp className="h-4 w-4 rotate-45" /></>}
              </button>
            </form>

            <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              No spam · Early access invites only
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
