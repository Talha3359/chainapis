import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validators";
import { SESSION_COOKIE_NAME, createSession, createSignedSessionValue } from "@/lib/auth";

function getAdminEmail() {
  return process.env.ADMIN_EMAIL || "admin@chainapis.com";
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "@Abc123456";
}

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

    const adminEmail = getAdminEmail();
    if (email.toLowerCase() !== adminEmail.toLowerCase()) {
      return NextResponse.json(
        { error: "Forbidden", message: "Not authorized" },
        { status: 403 }
      );
    }

    const expectedPassword = getAdminPassword();

    let user = await prisma.user.findUnique({ where: { email: adminEmail } });

    if (!user) {
      const passwordHash = await bcrypt.hash(expectedPassword, 12);
      user = await prisma.user.create({
        data: {
          name: "Admin",
          email: adminEmail,
          passwordHash,
          role: "ADMIN",
        },
      });
    } else {
      if (user.role !== "ADMIN") {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { role: "ADMIN" },
        });
      }

      const matchesConfigured = await bcrypt.compare(expectedPassword, user.passwordHash);
      if (!matchesConfigured) {
        const passwordHash = await bcrypt.hash(expectedPassword, 12);
        user = await prisma.user.update({
          where: { id: user.id },
          data: { passwordHash },
        });
      }
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "InvalidCredentials", message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const session = await createSession(user.id);

    const res = NextResponse.json({ ok: true, redirectTo: "/admin" });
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
