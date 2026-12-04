export const SESSION_COOKIE = "maven_admin_session"

const encoder = new TextEncoder()

async function getKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  )
}

export async function signSession(email: string): Promise<string> {
  const payload = btoa(JSON.stringify({ email, iat: Date.now() }))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
  const key = await getKey(process.env.ADMIN_SESSION_SECRET!)
  const sigBuf = await crypto.subtle.sign("HMAC", key, encoder.encode(payload))
  const sig = btoa(String.fromCharCode(...new Uint8Array(sigBuf)))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
  return `${payload}.${sig}`
}

export async function verifySession(token: string): Promise<{ email: string } | null> {
  try {
    const [payload, sig] = token.split(".")
    if (!payload || !sig) return null
    const key = await getKey(process.env.ADMIN_SESSION_SECRET!)
    const sigBuf = Uint8Array.from(atob(sig.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
    const valid = await crypto.subtle.verify("HMAC", key, sigBuf, encoder.encode(payload))
    if (!valid) return null
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")))
  } catch {
    return null
  }
}
