function base64urlFromBytes(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  const base64 = btoa(binary);
  return base64.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function hmacSha256Base64Url(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return base64urlFromBytes(new Uint8Array(sig));
}

export async function verifySignedSessionValueEdge(value, secret) {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3) return null;

  const sessionId = parts[0];
  const expiresAtMsRaw = parts[1];
  const sig = parts[2];

  const expiresAtMs = Number(expiresAtMsRaw);
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= 0) return null;

  if (expiresAtMs <= Date.now()) return null;

  const payload = `${sessionId}.${expiresAtMs}`;
  const expected = await hmacSha256Base64Url(payload, secret);
  if (!safeEqual(sig, expected)) return null;

  return { sessionId, expiresAt: new Date(expiresAtMs) };
}
