import { Squiggle } from "@/components/landing/doodles"

const allPlatforms = [
  "Twitter/X", "Reddit", "Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube", "Discord",
  "Pixiv", "Steam", "Coupang", "ChatWise", "Yollomi", "Bloomberg", "Yahoo Finance", "Barchart",
  "BBC", "Reuters", "StackOverflow", "Dev.to", "Lobsters", "Medium", "Substack", "ArXiv",
  "HuggingFace", "Wikipedia", "Cursor", "Codex", "ChatGPT", "Notion", "Grok", "Google",
  "Apple Podcasts", "Dictionary",
]

const platformGroups = [
  { title: "Social & Content", note: "Publishing, engagement & community", platforms: ["Twitter/X", "Reddit", "Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube", "Discord"] },
  { title: "Finance & News", note: "Market intelligence & trusted news", platforms: ["Bloomberg", "Reuters", "Yahoo Finance", "BBC", "Barchart"] },
  { title: "Developer & Writing", note: "Technical learning & long-form writing", platforms: ["StackOverflow", "Dev.to", "ArXiv", "HuggingFace", "Medium", "Substack", "Lobsters", "Wikipedia"] },
  { title: "AI & Productivity", note: "AI copilots & productivity stack", platforms: ["Cursor", "Codex", "ChatGPT", "Notion", "Grok", "ChatWise", "Yollomi"] },
  { title: "Creative & Community", note: "Creative communities & gamer ecosystems", platforms: ["Pixiv", "Steam"] },
  { title: "General", note: "Everyday communication & utility", platforms: ["Google", "Apple Podcasts", "Dictionary", "Coupang"] },
]

export function SitesSection() {
  return (
    <section id="sites" className="relative overflow-hidden border-y border-border py-24 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-15" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">· 01 — Coverage</span>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
              {allPlatforms.length} platforms.
              <span className="italic text-muted-foreground"> One control layer.</span>
            </h2>
            <Squiggle className="mt-4 h-4 w-44 text-brand/70" />
          </div>
          <div className="flex items-center gap-3">
            {[["34", "Platforms"], ["8", "Categories"], ["100%", "Web-native"]].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-border bg-card px-4 py-3 text-center">
                <p className="font-display text-2xl text-brand">{v}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* marquee strip */}
        <div className="relative mb-14 overflow-hidden rounded-xl border border-border bg-card/60 py-4">
          <div className="flex animate-[marquee_30s_linear_infinite] gap-3 whitespace-nowrap">
            {[...allPlatforms, ...allPlatforms].map((p, i) => (
              <span key={i} className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-brand/70" />{p}
              </span>
            ))}
          </div>
        </div>

        {/* category grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {platformGroups.map((group) => (
            <div key={group.title} className="group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:border-brand/30 hover:bg-card/80">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl tracking-tight text-foreground">{group.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
                </div>
                <span className="shrink-0 rounded-lg border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground">
                  {group.platforms.length}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.platforms.map((p) => (
                  <span key={p} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-border/80">
                    <span className="h-1 w-1 rounded-full bg-brand/50" />{p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Need another platform? Request it during onboarding — we prioritize additions weekly.
        </p>
      </div>
    </section>
  )
}
