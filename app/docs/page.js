export const metadata = {
  title: "Documentation · chainapis",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Documentation</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/60">
        This is a local marketing clone. For live docs, point this page to your own docs domain.
      </p>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/70">Common entry points</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/nodes">
            RPC Nodes
          </a>
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/blockchain-api">
            Blockchain Data API
          </a>
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/notifications">
            Notifications
          </a>
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/sdk">
            JavaScript SDK
          </a>
        </div>
      </div>
    </div>
  );
}
