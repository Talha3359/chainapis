import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validators";
import { SESSION_COOKIE_NAME, createSession, createSignedSessionValue } from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "ValidationError", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "InvalidCredentials", message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "InvalidCredentials", message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const session = await createSession(user.id);

    const res = NextResponse.json({ ok: true, redirectTo: "/dashboard" });
    res.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: createSignedSessionValue(session.id, session.expiresAt),
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: session.expiresAt,
    });

    return res;
  } catch (e) {
    return NextResponse.json(
      { error: "ServerError", message: "Something went wrong" },
      { status: 500 }
    );
  }
}
