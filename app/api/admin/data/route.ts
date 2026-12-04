import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verifySession, SESSION_COOKIE } from "@/lib/session"
import pool from "@/lib/db"

export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token || !await verifySession(token))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const [waitlist, contacts] = await Promise.all([
    pool.query("SELECT * FROM waitlist ORDER BY created_at DESC"),
    pool.query("SELECT * FROM contacts ORDER BY created_at DESC"),
  ])

  return NextResponse.json({ waitlist: waitlist.rows, contacts: contacts.rows })
}
