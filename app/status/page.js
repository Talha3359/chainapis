export const metadata = {
  title: "Status · chainapis",
};

export default function StatusPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Status</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Platform status and incident history. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { name: "RPC Nodes", status: "Operational" },
          { name: "Notifications", status: "Operational" },
          { name: "Dashboard", status: "Operational" },
        ].map((s) => (
          <div key={s.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-white">{s.name}</p>
            <p className="mt-2 text-sm text-white/60">{s.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
