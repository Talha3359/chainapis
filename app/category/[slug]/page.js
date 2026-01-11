export async function generateMetadata({ params }) {
  return { title: `${params.slug} · Category · chainapis` };
}

export default function CategoryPage({ params }) {
  const title = params.slug.replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Category: {title}</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Posts tagged under {title}. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <a
            key={i}
            href="/blog"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
          >
            <p className="text-xs font-semibold text-white/60">{title}</p>
            <p className="mt-2 text-sm font-semibold text-white">
              Example post headline #{i}
            </p>
            <p className="mt-4 text-xs text-white/50">Read more →</p>
          </a>
        ))}
      </div>
    </div>
  );
}
