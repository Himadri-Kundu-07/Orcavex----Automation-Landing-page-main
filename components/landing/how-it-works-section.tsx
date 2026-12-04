"use client"

import { MessageSquare, Cpu, CheckCircle2 } from "lucide-react"
import { Squiggle } from "@/components/landing/doodles"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "You chat",
    description: "Describe your task in plain English. No flows to build, no scripts to write. Orcavex understands intent, context, and constraints from a single message.",
    example: '"Apply to 20 SDE roles on LinkedIn matching my resume"',
    color: "from-brand/20 to-transparent",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Agent runs",
    description: "Orcavex spins up a real browser agent, navigates the right site, fills forms, handles logins, and adapts to UI changes in real time — autonomously.",
    example: "Browser opens · types · clicks · waits · retries",
    color: "from-blue-500/10 to-transparent",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Result delivered",
    description: "Get a clean summary, screenshots, and the final outcome back in chat. Approve checkpoints when sensitive actions are needed.",
    example: "18 applied · 2 paused for your approval",
    color: "from-emerald-500/10 to-transparent",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            · 02 — How it works
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
            Three steps. <span className="italic text-muted-foreground">Zero clicks</span> from you.
          </h2>
          <div className="mt-4 flex justify-center">
            <Squiggle className="h-4 w-40 text-brand/75" />
          </div>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Orcavex turns the chatbox into a remote control for the entire web. We do the boring part — you get the outcome.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-brand/30"
            >
              {/* gradient bg */}
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

              <div className="relative">
                {/* number + icon */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl font-bold leading-none text-border group-hover:text-brand/20 transition-colors duration-300">
                    {step.number}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition-colors group-hover:border-brand/40 group-hover:text-brand">
                    <step.icon className="h-5 w-5" />
                  </span>
                </div>

                {/* content */}
                <h3 className="mt-6 font-display text-2xl tracking-tight text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>

                {/* example */}
                <div className="mt-6 rounded-lg border border-border bg-background/60 px-4 py-3">
                  <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">{step.example}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* connector line desktop */}
        <div className="pointer-events-none mt-8 hidden items-center justify-center gap-0 md:flex" aria-hidden="true">
          {steps.map((s, i) => (
            <div key={s.number} className="flex items-center">
              <div className="h-px w-24 bg-gradient-to-r from-border to-brand/30" />
              {i < steps.length - 1 && <div className="h-2 w-2 rounded-full bg-brand/40" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
