export async function generateMetadata({ params }) {
  const title = params.slug.replace(/-/g, " ");
  return { title: `${title} · Use case · chainapis` };
}

export default function UseCasePage({ params }) {
  const title = params.slug.replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm text-white/60">Use case</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Build {title} experiences using chainapis products like RPC Gateway, Data API, and Notifications.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <a href="/nodes" className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
          <p className="text-sm font-semibold text-white">RPC Nodes</p>
          <p className="mt-2 text-sm text-white/60">Low-latency endpoints across major chains.</p>
        </a>
        <a href="/blockchain-api" className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
          <p className="text-sm font-semibold text-white">Blockchain Data API</p>
          <p className="mt-2 text-sm text-white/60">Indexed and normalized data for apps.</p>
        </a>
        <a href="/notifications" className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
          <p className="text-sm font-semibold text-white">Notifications</p>
          <p className="mt-2 text-sm text-white/60">Webhooks for transfers, events, and activity.</p>
        </a>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Get started</h2>
        <p className="mt-2 text-sm text-white/60">
          Sign up and try a simple call on any supported chain.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="/signup" className="inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black">
            Sign Up
          </a>
          <a href="/pricing" className="inline-flex rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5">
            View Pricing
          </a>
        </div>
      </div>
    </div>
  );
}
