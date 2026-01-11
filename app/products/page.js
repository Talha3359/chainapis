export const metadata = {
  title: "Products · chainapis",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">The chainapis Product Suite</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/60">
        Reliable RPC nodes, webhooks, and easy-to-use APIs. Everything you need to power your blockchain application.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href="/signup" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
          Get Started
        </a>
        <a href="/docs" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white">
          Read Docs
        </a>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <a href="/blockchain-api" className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
          <p className="text-sm font-semibold text-white">Blockchain Data API</p>
          <p className="mt-2 text-sm text-white/60">Read and write APIs to access blockchain data efficiently.</p>
          <p className="mt-6 text-sm font-semibold text-white">Learn More →</p>
        </a>
        <a href="/nodes" className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
          <p className="text-sm font-semibold text-white">Powerful RPC Gateway</p>
          <p className="mt-2 text-sm text-white/60">A powerful orchestration layer for your RPC traffic.</p>
          <p className="mt-6 text-sm font-semibold text-white">Learn More →</p>
        </a>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Solutions that Extend Our Product</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <a href="/sdk" className="rounded-2xl border border-white/10 bg-black/30 p-5 hover:bg-black/40">
            <p className="text-sm font-semibold text-white">JavaScript SDK</p>
            <p className="mt-2 text-sm text-white/60">Convenient extension to ship products faster.</p>
          </a>
          <a href="/virtual-accounts" className="rounded-2xl border border-white/10 bg-black/30 p-5 hover:bg-black/40">
            <p className="text-sm font-semibold text-white">Virtual Accounts</p>
            <p className="mt-2 text-sm text-white/60">Handle thousands of users through an off-chain ledger.</p>
          </a>
          <a href="/kms" className="rounded-2xl border border-white/10 bg-black/30 p-5 hover:bg-black/40">
            <p className="text-sm font-semibold text-white">KMS</p>
            <p className="mt-2 text-sm text-white/60">Safely handle private keys externally.</p>
          </a>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">The chainapis Dashboard</h2>
        <p className="mt-2 text-sm text-white/60">Track and manage all products.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Overview", href: "/dashboard" },
            { label: "Notifications", href: "/dashboard" },
            { label: "Blockchains", href: "/dashboard" },
            { label: "Virtual Accounts", href: "/dashboard" },
            { label: "Faucets", href: "/faucets" },
            { label: "Usage", href: "/dashboard" },
            { label: "Error Logs", href: "/dashboard" },
          ].map((l) => (
            <a key={l.label} href={l.href} className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/80 hover:bg-black/40">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
