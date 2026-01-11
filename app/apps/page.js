export const metadata = {
  title: "Example Apps · chainapis",
};

export default function ExampleAppsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Example Apps</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Reference implementations and templates. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {["Portfolio Tracker", "NFT Marketplace", "Web3 Game", "Crypto Wallet"].map((a) => (
          <div key={a} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-white">{a}</p>
            <p className="mt-2 text-sm text-white/60">Demo listing page.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
