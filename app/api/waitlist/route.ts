import { NextResponse } from "next/server"
import pool from "@/lib/db"
import { sendMail } from "@/lib/mailer"

export async function POST(req: Request) {
  const { email } = await req.json()
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 })

  try {
    await pool.query("INSERT INTO waitlist (email) VALUES ($1)", [email])

    await sendMail(
      "🎉 New Waitlist Signup — Orcavex",
      `
      <d
      iv style="font-family:monospace;background:#0a0a0a;color:#e5e5e5;padding:32px;border-radius:8px;max-width:480px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">
          <div style="background:#c8f135;width:32px;height:32px;border-radius:4px;display:flex;align-items:center;justify-content:center">
            <span style="color:#1a1a1a;font-weight:700;font-size:14px">O</span>
          </div>
          <span style="font-size:16px;font-weight:600;letter-spacing:0.05em">ORCAVEX ADMIN</span>
        </div>
        <div style="border:1px solid #222;border-radius:6px;padding:20px;margin-bottom:16px">
          <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#666;margin:0 0 6px">New waitlist signup</p>
          <p style="font-size:18px;font-weight:600;color:#c8f135;margin:0">${email}</p>
        </div>
        <p style="font-size:11px;color:#444;text-transform:uppercase;letter-spacing:0.08em;margin:0">
          ${new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}
        </p>
      </div>
      `
    )

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "DB error"
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
