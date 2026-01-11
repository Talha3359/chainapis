import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "./db";

export const SESSION_COOKIE_NAME = "chainapis_session";

function requireSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set");
  return secret;
}

function base64url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function signSessionId(sessionId) {
  const secret = requireSessionSecret();
  const sig = crypto.createHmac("sha256", secret).update(sessionId).digest();
  return base64url(sig);
}

function signSessionPayload(sessionId, expiresAtMs) {
  const secret = requireSessionSecret();
  const payload = `${sessionId}.${expiresAtMs}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest();
  return base64url(sig);
}

export function createSignedSessionValue(sessionId, expiresAt) {
  const expiresAtMs = new Date(expiresAt).getTime();
  const sig = signSessionPayload(sessionId, expiresAtMs);
  return `${sessionId}.${expiresAtMs}.${sig}`;
}

export function verifySignedSessionValue(value) {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3) return null;

  const sessionId = parts[0];
  const expiresAtMsRaw = parts[1];
  const sig = parts[2];

  const expiresAtMs = Number(expiresAtMsRaw);
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= 0) return null;

  const expected = signSessionPayload(sessionId, expiresAtMs);

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;

  return { sessionId, expiresAt: new Date(expiresAtMs) };
}

export async function createSession(userId) {
  const id = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);

  await prisma.session.create({
    data: {
      id,
      userId,
      expiresAt,
    },
  });

  return { id, expiresAt };
}

export async function deleteSessionById(sessionId) {
  if (!sessionId) return;
  await prisma.session.deleteMany({ where: { id: sessionId } });
}

export async function getUserFromRequest() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const parsed = verifySignedSessionValue(raw);
  if (!parsed) return null;
  if (parsed.expiresAt <= new Date()) return null;

  const session = await prisma.session.findFirst({
    where: {
      id: parsed.sessionId,
      expiresAt: { gt: new Date() },
    },
    include: {
      user: true,
    },
  });

  if (!session) return null;

  return {
    user: session.user,
    session,
  };
}
