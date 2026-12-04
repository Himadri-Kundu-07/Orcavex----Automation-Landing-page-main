import Image from "next/image"
import { Squiggle } from "@/components/landing/doodles"

const cards = [
  {
    img: "/images/shield.png",
    tag: "Security",
    title: "Your credentials, fully encrypted",
    desc: "Logins are AES-256 encrypted and scoped per task. Sensitive steps require explicit approval before the agent proceeds.",
    wide: true,
  },
  {
    img: "/images/isolated.jpg",
    tag: "Isolation",
    title: "Every task runs in isolation",
    desc: "Each agent session is sandboxed. No cross-task data leakage, ever.",
    wide: false,
  },
  {
    img: "/images/permissions.jpg",
    tag: "Permissions",
    title: "Granular permission controls",
    desc: "Decide exactly what Orcavex can touch — per site, per action, per session.",
    wide: false,
  },
  {
    img: "/images/audit.jpg",
    tag: "Audit",
    title: "Full audit trail",
    desc: "Every click, keystroke, and decision is logged. Replay any session in full.",
    wide: false,
  },
  {
    img: "/images/bridge.png",
    tag: "Integration",
    title: "Bridges any gap",
    desc: "No public API? No problem. If a human can do it in a browser, Orcavex can too.",
    wide: false,
  },
  {
    img: "/images/encrypted.jpg",
    tag: "Privacy",
    title: "End-to-end encrypted sessions",
    desc: "All browser sessions are encrypted in transit and at rest. Your data never leaves your control.",
    wide: true,
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              · 04 — Why Orcavex
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
              Built for trust. <span className="italic text-muted-foreground">Designed for scale.</span>
            </h2>
            <Squiggle className="mt-4 h-4 w-44 text-brand/70" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
            Enterprise-grade security and control baked into every layer — not bolted on after.
          </p>
        </div>

        {/* bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className={`group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 ${card.wide ? "md:col-span-2" : "md:col-span-1"}`}
            >
              {/* image */}
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-border bg-card/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
                  {card.tag}
                </span>
              </div>

              {/* text */}
              <div className="p-6">
                <h3 className="font-display text-xl tracking-tight text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
              </div>

              {/* brand accent line on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* whale easter egg */}
        <div className="mt-16 flex items-center gap-6 rounded-xl border border-border bg-card/60 p-6 md:p-8">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
            <Image src="/images/whale.png" alt="Orcavex mascot" fill className="object-contain" />
          </div>
          <div>
            <p className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
              The web is your oyster. <span className="italic text-muted-foreground">Orcavex is your diver.</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              34 platforms. One chat. Zero manual work.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
