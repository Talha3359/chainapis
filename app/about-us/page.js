export const metadata = {
  title: "About Us · chainapis",
};

export default function AboutUsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About chainapis</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Chainapis is a developer-first platform experience for building Web3 applications with consistent UX and production-style tooling.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Developer focus</p>
          <p className="mt-2 text-sm text-white/60">Clear APIs, strong defaults, and reliable infrastructure patterns.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Unified experience</p>
          <p className="mt-2 text-sm text-white/60">Products are designed to feel like one platform.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Security-first</p>
          <p className="mt-2 text-sm text-white/60">Production-style auth, sessions, and input validation included.</p>
        </div>
      </div>
    </div>
  );
}
