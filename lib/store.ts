export type WaitlistEntry = {
  id: string
  email: string
  joinedAt: string
}

export type ContactEntry = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  sentAt: string
}

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

export function addWaitlist(email: string): WaitlistEntry {
  const entry: WaitlistEntry = { id: uid(), email, joinedAt: new Date().toISOString() }
  const existing = getWaitlist()
  localStorage.setItem("maven_waitlist", JSON.stringify([...existing, entry]))
  return entry
}

export function addContact(data: Omit<ContactEntry, "id" | "sentAt">): ContactEntry {
  const entry: ContactEntry = { id: uid(), ...data, sentAt: new Date().toISOString() }
  const existing = getContacts()
  localStorage.setItem("maven_contacts", JSON.stringify([...existing, entry]))
  return entry
}

export function getWaitlist(): WaitlistEntry[] {
  if (typeof window === "undefined") return []
  try { return JSON.parse(localStorage.getItem("maven_waitlist") || "[]") } catch { return [] }
}

export function getContacts(): ContactEntry[] {
  if (typeof window === "undefined") return []
  try { return JSON.parse(localStorage.getItem("maven_contacts") || "[]") } catch { return [] }
}
