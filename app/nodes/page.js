export const metadata = {
  title: "RPC Nodes · chainapis",
};

export default function NodesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">RPC Nodes. Fast. Reliable. Affordable.</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/60">
        Chainapis gives you fast, reliable, and easy to scale RPC endpoints.
      </p>
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <a href="/signup" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
          Access Nodes
        </a>
      </div>
    </div>
  );
}
