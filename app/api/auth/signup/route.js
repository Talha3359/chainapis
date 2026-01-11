import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { signupSchema } from "@/lib/validators";
import { SESSION_COOKIE_NAME, createSession, createSignedSessionValue } from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "ValidationError", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "EmailTaken", message: "Email is already registered" },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });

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
