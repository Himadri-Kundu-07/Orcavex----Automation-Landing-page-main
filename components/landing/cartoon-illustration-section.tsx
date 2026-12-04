import type { ComponentType, SVGProps } from "react"
import {
  BrowserDoodle,
  ChatBubbleDoodle,
  CurvyArrow,
  CursorDoodle,
  DotsTrail,
  LoopDoodle,
  RobotMascot,
  RocketDoodle,
  Sparkle,
  StarDoodle,
  Squiggle,
} from "@/components/landing/doodles"

type DoodleIcon = ComponentType<SVGProps<SVGSVGElement>>

type Highlight = {
  title: string
  description: string
  icon: DoodleIcon
}

const highlights: Highlight[] = [
  {
    title: "Chat-first control",
    description: "Type one instruction and watch the agent orchestrate actions visually.",
    icon: ChatBubbleDoodle,
  },
  {
    title: "Browser execution",
    description: "Your workflows run on real websites and apps, not simulated mock screens.",
    icon: BrowserDoodle,
  },
  {
    title: "Guided clicks",
    description: "Cursor trails and doodle cues make each step easy to follow at a glance.",
    icon: CursorDoodle,
  },
  {
    title: "Human-friendly UX",
    description: "Playful cartoonic styling keeps complex automation approachable and clear.",
    icon: Sparkle,
  },
]

export function CartoonIllustrationSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-card/30 py-20 md:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 15% 20%, oklch(0.89 0.19 125 / 0.12), transparent 50%), radial-gradient(480px circle at 85% 75%, oklch(0.89 0.19 125 / 0.08), transparent 52%)",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute left-6 top-12 hidden text-brand/70 md:block" aria-hidden="true">
        <StarDoodle className="h-8 w-8 doodle-pop" />
      </div>
      <div className="pointer-events-none absolute right-8 bottom-12 hidden text-muted-foreground/70 lg:block" aria-hidden="true">
        <LoopDoodle className="h-10 w-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Cartoonic Illustration Layer
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            Visual storytelling that feels <span className="italic text-muted-foreground">alive</span>.
          </h2>
          <p className="mt-5 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            We added a playful illustration band with hand-drawn doodles to make the product feel friendlier
            without sacrificing clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <article className="relative overflow-hidden rounded-md border border-border bg-card p-6 md:p-8">
            <div className="pointer-events-none absolute -right-3 -top-3 text-brand/70">
              <Sparkle className="h-8 w-8 doodle-pop" />
            </div>
            <div className="pointer-events-none absolute -left-4 bottom-6 text-muted-foreground/70">
              <DotsTrail className="h-4 w-24" />
            </div>
            <div className="pointer-events-none absolute right-6 bottom-8 hidden text-brand/60 md:block">
              <RocketDoodle className="h-14 w-14 doodle-float" />
            </div>

            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
              <div className="grid h-44 w-44 shrink-0 place-items-center rounded-md border border-border bg-background/60 text-foreground">
                <RobotMascot className="h-32 w-32 doodle-float" />
              </div>

              <div className="flex-1">
                <h3 className="font-display text-3xl leading-tight tracking-tight text-foreground">
                  A mascot-led, cartoonic vibe
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  The illustration style gives your landing page character while keeping the message focused
                  on automation and speed.
                </p>
                <Squiggle className="mt-4 h-4 w-44 text-brand/80" />
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div className="rounded-sm border border-border bg-background/60 p-3 text-muted-foreground">
                <ChatBubbleDoodle className="h-16 w-full doodle-drift" />
              </div>
              <CurvyArrow className="hidden h-10 w-12 text-brand sm:block" />
              <div className="rounded-sm border border-border bg-background/60 p-3 text-muted-foreground">
                <BrowserDoodle className="h-16 w-full doodle-drift" />
              </div>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="group rounded-sm border border-border bg-card p-5 transition-colors hover:bg-accent"
              >
                <item.icon className="h-10 w-14 text-muted-foreground transition-colors group-hover:text-brand" />
                <h3 className="mt-4 font-display text-2xl leading-tight tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}