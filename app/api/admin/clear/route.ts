import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verifySession, SESSION_COOKIE } from "@/lib/session"
import pool from "@/lib/db"

export async function POST(req: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token || !await verifySession(token))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { table } = await req.json()
  if (!["waitlist", "contacts"].includes(table))
    return NextResponse.json({ error: "Invalid table" }, { status: 400 })

  await pool.query(`DELETE FROM ${table}`)
  return NextResponse.json({ success: true })
}
