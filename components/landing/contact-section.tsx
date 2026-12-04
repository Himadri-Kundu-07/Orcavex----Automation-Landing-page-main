"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUpRight, Check, Mail, MessageSquareText } from "lucide-react"
import { ChatBubbleDoodle, CurvyArrow, DotsTrail, Sparkle, Squiggle } from "@/components/landing/doodles"

export function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !subject || !message) return
    setLoading(true)
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden border-y border-border bg-card/35 py-24 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
      <div className="pointer-events-none absolute left-8 top-14 hidden text-brand/70 md:block" aria-hidden="true">
        <Sparkle className="h-8 w-8 doodle-pop" />
      </div>
      <div className="pointer-events-none absolute right-10 bottom-12 hidden text-muted-foreground/70 lg:block" aria-hidden="true">
        <DotsTrail className="h-4 w-24" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            · 05 — Contact
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            Let&apos;s build your <span className="italic text-muted-foreground">automation stack</span>.
          </h2>
          <Squiggle className="mt-4 h-4 w-44 text-brand/75" />

          <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Share your workflow goals and we&apos;ll help map the best setup across your supported platforms.
          </p>

          <div className="mt-8 grid gap-3">
            <a
              href="mailto:support@orcavex.app"
              className="group flex items-start gap-3 rounded-sm border border-border bg-background/60 p-4 transition-colors hover:bg-accent"
            >
              <span className="grid h-9 w-9 place-items-center rounded-sm border border-border bg-background text-muted-foreground transition-colors group-hover:text-brand">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-xl tracking-tight text-foreground">General inquiries</span>
                <span className="mt-1 block text-sm text-muted-foreground">support@orcavex.app</span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
            </a>

            <a
              href="mailto:sales@orcavex.app"
              className="group flex items-start gap-3 rounded-sm border border-border bg-background/60 p-4 transition-colors hover:bg-accent"
            >
              <span className="grid h-9 w-9 place-items-center rounded-sm border border-border bg-background text-muted-foreground transition-colors group-hover:text-brand">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-xl tracking-tight text-foreground">Partnerships & sales</span>
                <span className="mt-1 block text-sm text-muted-foreground">sales@orcavex.app</span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
            </a>
          </div>

          <div className="pointer-events-none mt-5 hidden items-center gap-2 text-muted-foreground/70 md:flex" aria-hidden="true">
            <CurvyArrow className="h-9 w-11" />
            <ChatBubbleDoodle className="h-9 w-14 doodle-drift" />
          </div>
        </div>

        <div className="rounded-md border border-border bg-card p-6 md:p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-6 py-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-brand bg-brand/10">
                <Check className="h-8 w-8 text-brand" />
              </span>
              <div>
                <p className="font-display text-2xl tracking-tight text-foreground">Message received.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Thanks <span className="font-medium text-foreground">{name}</span>. We&apos;ve got your message and will reply to{" "}
                  <span className="font-medium text-foreground">{email}</span> within one business day.
                </p>
              </div>
              <div className="w-full rounded-sm border border-border bg-background/60 p-4 text-left">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Your message</p>
                <p className="mt-1.5 text-sm font-medium text-foreground">{subject}</p>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-3">{message}</p>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brand">
                · Orcavex team will be in touch soon
              </p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  placeholder="Alex Rivera"
                  className="h-11 w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  placeholder="alex@company.com"
                  className="h-11 w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                disabled={loading}
                placeholder="What do you want to automate?"
                className="h-11 w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
                placeholder="Tell us what you want to automate and which platforms matter most."
                className="w-full rounded-sm border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 sm:h-11 items-center justify-center gap-2 rounded-sm bg-brand px-5 text-base sm:text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-foreground border-t-transparent" /> Sending...</span>
              ) : "Send message"}
            </button>

            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Response time: usually within one business day.
            </p>
          </form>
          )}
        </div>
      </div>
    </section>
  )
}