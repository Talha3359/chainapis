export async function generateMetadata({ params }) {
  const path = (params.slug || []).join("/");
  return { title: `${path} · chainapis` };
}

export default function CatchAllPage({ params }) {
  const path = (params.slug || []).join("/");

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm text-white/60">chainapis.org</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">/{path}</h1>
      <p className="mt-3 text-sm text-white/65">
        This route exists to prevent 404s while the marketing clone is being completed.
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm font-semibold text-white">Next steps</p>
        <ul className="mt-4 space-y-2 text-sm text-white/70">
          <li>Add a dedicated page for this route if it should have custom content.</li>
          <li>Or update navigation to point to an existing page.</li>
        </ul>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a className="inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black" href="/">
            Go Home
          </a>
          <a
            className="inline-flex rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5"
            href="/docs"
          >
            Documentation
          </a>
        </div>
      </div>
    </div>
  );
}
