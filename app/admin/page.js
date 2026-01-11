import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import Image from "next/image";

export const metadata = {
  title: "Admin · chainapis",
};

export default async function AdminPage() {
  const auth = await getUserFromRequest();
  if (!auth?.user) redirect("/admin/login");
  if (auth.user.role !== "ADMIN") redirect("/dashboard");

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
    take: 50,
  });

  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image
            src="/admin-logo.png"
            alt="Admin Logo"
            width={60}
            height={60}
            className="rounded-xl"
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-white/60">Manage users and review payments.</p>
          </div>
        </div>
        <form action="/api/auth/logout" method="POST">
          <button
            className="rounded-xl border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10"
            type="submit"
          >
            Logout
          </button>
        </form>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Users</p>
          <p className="mt-1 text-sm text-white/60">Latest 50 accounts</p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-white/70">
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Role</th>
                  <th className="py-2 pr-4">Created</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-white/10">
                    <td className="py-2 pr-4 text-white">{u.email}</td>
                    <td className="py-2 pr-4">{u.name}</td>
                    <td className="py-2 pr-4">{u.role}</td>
                    <td className="py-2 pr-4">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Payments</p>
          <p className="mt-1 text-sm text-white/60">Latest 50 Stripe checkouts</p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-white/70">
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Mode</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">Created</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                {payments.map((p) => (
                  <tr key={p.id} className="border-t border-white/10">
                    <td className="py-2 pr-4 text-white">{p.userEmail || "-"}</td>
                    <td className="py-2 pr-4">{p.mode}</td>
                    <td className="py-2 pr-4">
                      {p.amountCents && p.currency
                        ? `${(p.amountCents / 100).toFixed(2)} ${p.currency.toUpperCase()}`
                        : p.currency
                          ? p.currency.toUpperCase()
                          : "-"}
                    </td>
                    <td className="py-2 pr-4">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/60">Signed in as</p>
        <p className="mt-1 text-lg font-medium text-white">{auth.user.email}</p>
      </div>
    </div>
  );
}
