import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, deleteSessionById, verifySignedSessionValue } from "@/lib/auth";

export async function POST(req) {
  const url = new URL("/login", req.url);
  const res = NextResponse.redirect(url, { status: 303 });

  try {
    const cookieVal = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    const parsed = verifySignedSessionValue(cookieVal);
    if (parsed?.sessionId) {
      await deleteSessionById(parsed.sessionId);
    }
  } catch (e) {
  }

  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
  });

  return res;
}
