import { redirect } from "next/navigation";
import { getUserFromRequest } from "@/lib/auth";
import Image from "next/image";

export const metadata = {
  title: "Dashboard · chainapis",
};

export default async function DashboardPage() {
  const auth = await getUserFromRequest();
  if (!auth?.user) redirect("/login");

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image
            src="/admin-logo.png"
            alt="Chainapis Logo"
            width={60}
            height={60}
            className="rounded-xl"
          />
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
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

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/60">Signed in as</p>
        <p className="mt-1 text-lg font-medium">{auth.user.name}</p>
        <p className="mt-1 text-sm text-white/70">{auth.user.email}</p>
      </div>
    </div>
  );
}
