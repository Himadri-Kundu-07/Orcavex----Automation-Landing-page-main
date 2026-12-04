"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import {
  Users, Mail, ArrowLeft, Trash2, Download,
  TrendingUp, Clock, Inbox, Sparkles, LayoutDashboard, RefreshCw, LogOut, X,
} from "lucide-react"

type Tab = "overview" | "waitlist" | "contacts"
type WaitlistRow = { id: string; email: string; created_at: string }
type ContactRow = { id: string; name: string; email: string; subject: string; message: string; created_at: string }

export default function AdminPage() {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>("overview")
  const [waitlist, setWaitlist] = useState<WaitlistRow[]>([])
  const [contacts, setContacts] = useState<ContactRow[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedContact, setSelectedContact] = useState<ContactRow | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    const res = await fetch("/api/admin/data")
    if (res.status === 401) { router.push("/admin/login"); return }
    const data = await res.json()
    setWaitlist(data.waitlist ?? [])
    setContacts(data.contacts ?? [])
    setLoading(false)
  }, [router])

  useEffect(() => { fetchData() }, [fetchData])

  async function handleClear(table: "waitlist" | "contacts") {
    await fetch("/api/admin/clear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ table }),
    })
    if (table === "waitlist") setWaitlist([])
    else setContacts([])
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/admin/login")
  }

  function downloadCSV(type: "waitlist" | "contacts") {
    if (type === "waitlist") {
      triggerDownload([["ID", "Email", "Joined At"], ...waitlist.map(e => [e.id, e.email, e.created_at])], "waitlist.csv")
    } else {
      triggerDownload([["ID", "Name", "Email", "Subject", "Message", "Sent At"],
        ...contacts.map(e => [e.id, e.name, e.email, e.subject, e.message.replace(/\n/g, " "), e.created_at])], "contacts.csv")
    }
  }

  function triggerDownload(rows: string[][], filename: string) {
    const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a"); a.href = url; a.download = filename; a.click()
    URL.revokeObjectURL(url)
  }

  function fmt(iso: string) {
    return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  type AnyEntry = (WaitlistRow & { _t: "waitlist" }) | (ContactRow & { _t: "contact" })
  const allEntries: AnyEntry[] = [
    ...waitlist.map(e => ({ ...e, _t: "waitlist" as const })),
    ...contacts.map(e => ({ ...e, _t: "contact" as const })),
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const todaySignups = waitlist.filter(e => new Date(e.created_at).toDateString() === new Date().toDateString()).length
  const latestAt = allEntries.length ? fmt(allEntries[0].created_at) : "—"

  const navItems = [
    { id: "overview" as Tab, label: "Overview", icon: LayoutDashboard },
    { id: "waitlist" as Tab, label: "Waitlist", icon: Users, count: waitlist.length },
    { id: "contacts" as Tab, label: "Contacts", icon: Mail, count: contacts.length },
  ]

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* SIDEBAR */}
      <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-card">
        <div className="flex items-center gap-2.5 border-b border-border px-5 py-5">
          <div className="grid h-8 w-8 place-items-center rounded-sm bg-brand">
            <Sparkles className="h-4 w-4 text-brand-foreground" />
          </div>
          <div>
            <p className="font-display text-base leading-none tracking-tight">Orcavex</p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 p-3">
          <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">Menu</p>
          {navItems.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-sm transition-all ${
                tab === id ? "bg-brand/10 text-brand" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              {count !== undefined && (
                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                  tab === id ? "bg-brand/20 text-brand" : "bg-border text-muted-foreground"
                }`}>
                  {count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="space-y-0.5 border-t border-border p-3">
          <button
            onClick={() => router.push("/")}
            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to site
          </button>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-950/30 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-border bg-card/60 px-8 py-4 backdrop-blur-sm">
          <div>
            <h1 className="font-display text-xl tracking-tight">
              {tab === "overview" ? "Overview" : tab === "waitlist" ? "Waitlist Signups" : "Contact Messages"}
            </h1>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {tab === "overview" ? "All activity at a glance" : tab === "waitlist" ? `${waitlist.length} total entries` : `${contacts.length} total messages`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              className="flex items-center gap-1.5 rounded-sm border border-border bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              Live
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <RefreshCw className="h-6 w-6 animate-spin text-brand" />
            </div>
          ) : (
            <>
              {tab === "overview" && (
                <>
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[
                      { icon: Users, label: "Waitlist signups", value: waitlist.length },
                      { icon: Mail, label: "Contact messages", value: contacts.length },
                      { icon: TrendingUp, label: "Today's signups", value: todaySignups },
                      { icon: Clock, label: "Latest activity", value: latestAt },
                    ].map((s) => (
                      <div key={s.label} className="rounded-md border border-border bg-card p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</span>
                          <s.icon className="h-4 w-4 text-brand" />
                        </div>
                        <p className="mt-2 font-display text-3xl tracking-tight text-brand">{s.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-md border border-border bg-card overflow-hidden">
                    <div className="border-b border-border px-5 py-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Recent activity</span>
                    </div>
                    {allEntries.length === 0 ? <EmptyState label="No activity yet" /> : (
                      <ul className="divide-y divide-border/50">
                        {allEntries.slice(0, 10).map((e) => (
                          <li key={e.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-accent/20 transition-colors">
                            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-sm ${e._t === "waitlist" ? "bg-brand/10" : "bg-muted"}`}>
                              {e._t === "waitlist"
                                ? <Users className="h-3.5 w-3.5 text-brand" />
                                : <Mail className="h-3.5 w-3.5 text-muted-foreground" />}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-foreground truncate">
                                {e._t === "waitlist" ? (e as WaitlistRow).email : `${(e as ContactRow).name} — ${(e as ContactRow).subject}`}
                              </p>
                              <p className="font-mono text-[11px] text-muted-foreground capitalize">{e._t}</p>
                            </div>
                            <span className="font-mono text-[11px] text-muted-foreground shrink-0">{fmt(e.created_at)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}

              {tab === "waitlist" && (
                <TableCard
                  title="All signups"
                  onExport={() => downloadCSV("waitlist")}
                  onClear={() => handleClear("waitlist")}
                  empty={waitlist.length === 0}
                  emptyLabel="No waitlist signups yet"
                >
                  <thead>
                    <tr className="border-b border-border bg-background/40">
                      <Th>#</Th><Th>Email</Th><Th>Joined</Th><Th>ID</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {waitlist.map((e, i) => (
                      <tr key={e.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                        <Td><span className="text-muted-foreground">{i + 1}</span></Td>
                        <Td><span className="font-medium text-foreground">{e.email}</span></Td>
                        <Td><span className="font-mono text-[11px] text-muted-foreground">{fmt(e.created_at)}</span></Td>
                        <Td><span className="font-mono text-[11px] text-muted-foreground/60">{e.id}</span></Td>
                      </tr>
                    ))}
                  </tbody>
                </TableCard>
              )}

              {tab === "contacts" && (
                <TableCard
                  title="All messages"
                  onExport={() => downloadCSV("contacts")}
                  onClear={() => handleClear("contacts")}
                  empty={contacts.length === 0}
                  emptyLabel="No contact messages yet"
                >
                  <thead>
                    <tr className="border-b border-border bg-background/40">
                      <Th>#</Th><Th>Name</Th><Th>Email</Th><Th>Subject</Th><Th>Message</Th><Th>Sent</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((e, i) => (
                      <tr
                        key={e.id}
                        onClick={() => setSelectedContact(e)}
                        className="border-b border-border/50 hover:bg-accent/30 transition-colors cursor-pointer"
                      >
                        <Td><span className="text-muted-foreground">{i + 1}</span></Td>
                        <Td><span className="font-medium text-foreground">{e.name}</span></Td>
                        <Td><span className="text-muted-foreground">{e.email}</span></Td>
                        <Td><span className="text-foreground">{e.subject}</span></Td>
                        <Td><span className="block max-w-xs truncate text-muted-foreground">{e.message}</span></Td>
                        <Td><span className="font-mono text-[11px] text-muted-foreground">{fmt(e.created_at)}</span></Td>
                      </tr>
                    ))}
                  </tbody>
                </TableCard>
              )}
            </>
          )}
        </main>
      </div>

      {/* Contact detail modal */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSelectedContact(null)} />
          <div className="relative w-full max-w-lg rounded-md border border-border bg-card shadow-2xl">
            {/* header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-sm bg-muted">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Contact message</span>
              </div>
              <button
                onClick={() => setSelectedContact(null)}
                className="grid h-7 w-7 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* body */}
            <div className="space-y-4 p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Name</p>
                  <p className="text-sm font-medium text-foreground">{selectedContact.name}</p>
                </div>
                <div>
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="text-sm text-foreground">{selectedContact.email}</p>
                </div>
              </div>

              <div>
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Subject</p>
                <p className="text-sm font-medium text-foreground">{selectedContact.subject}</p>
              </div>

              <div>
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Message</p>
                <div className="max-h-60 overflow-y-auto rounded-sm border border-border bg-background/60 p-3">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{selectedContact.message}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Received</span>
                <span className="font-mono text-[11px] text-muted-foreground">{fmt(selectedContact.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function TableCard({ title, onExport, onClear, empty, emptyLabel, children }: {
  title: string; onExport: () => void; onClear: () => void
  empty: boolean; emptyLabel: string; children: React.ReactNode
}) {
  return (
    <div className="rounded-md border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{title}</span>
        <div className="flex items-center gap-2">
          <button onClick={onExport} className="flex items-center gap-1.5 rounded-sm border border-border bg-background px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-brand/50 hover:text-brand">
            <Download className="h-3 w-3" /> Export CSV
          </button>
          <button onClick={onClear} className="flex items-center gap-1.5 rounded-sm border border-red-900/40 bg-red-950/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-red-400 transition-colors hover:bg-red-950/40">
            <Trash2 className="h-3 w-3" /> Clear all
          </button>
        </div>
      </div>
      {empty ? <EmptyState label={emptyLabel} /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">{children}</table>
        </div>
      )}
    </div>
  )
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 text-left font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{children}</th>
}
function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-5 py-3.5">{children}</td>
}
function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
      <Inbox className="h-8 w-8 opacity-40" />
      <span className="font-mono text-[11px] uppercase tracking-wider">{label}</span>
    </div>
  )
}
