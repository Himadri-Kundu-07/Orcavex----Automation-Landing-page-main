import { NextResponse } from "next/server"
import pool from "@/lib/db"
import { sendMail } from "@/lib/mailer"

export async function POST(req: Request) {
  const { name, email, subject, message } = await req.json()
  if (!name || !email || !subject || !message)
    return NextResponse.json({ error: "All fields required" }, { status: 400 })

  try {
    await pool.query(
      "INSERT INTO contacts (name, email, subject, message) VALUES ($1, $2, $3, $4)",
      [name, email, subject, message]
    )

    await sendMail(
      `📩 New Contact Message — ${subject}`,
      `
      <div style="font-family:monospace;background:#0a0a0a;color:#e5e5e5;padding:32px;border-radius:8px;max-width:520px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">
          <div style="background:#c8f135;width:32px;height:32px;border-radius:4px;display:flex;align-items:center;justify-content:center">
            <span style="color:#1a1a1a;font-weight:700;font-size:14px">O</span>
          </div>
          <span style="font-size:16px;font-weight:600;letter-spacing:0.05em">ORCAVEX ADMIN</span>
        </div>

        <div style="border:1px solid #222;border-radius:6px;overflow:hidden;margin-bottom:16px">
          <div style="padding:16px 20px;border-bottom:1px solid #222">
            <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#666;margin:0 0 4px">From</p>
            <p style="font-size:15px;font-weight:600;color:#e5e5e5;margin:0">${name}</p>
            <p style="font-size:13px;color:#888;margin:2px 0 0">${email}</p>
          </div>
          <div style="padding:16px 20px;border-bottom:1px solid #222">
            <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#666;margin:0 0 4px">Subject</p>
            <p style="font-size:15px;font-weight:600;color:#c8f135;margin:0">${subject}</p>
          </div>
          <div style="padding:16px 20px">
            <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#666;margin:0 0 8px">Message</p>
            <p style="font-size:14px;color:#e5e5e5;margin:0;line-height:1.6;white-space:pre-wrap">${message}</p>
          </div>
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
