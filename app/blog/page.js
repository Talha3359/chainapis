export const metadata = {
  title: "Blog · chainapis",
};

const posts = [
  {
    slug: "throughput-migration",
    title: "Chainapis delivers faster throughput after migrating infrastructure",
    category: "Company",
    date: "Sep 29, 2025",
  },
  {
    slug: "notification-upgrades",
    title: "Notification upgrades: year to date",
    category: "Notifications",
    date: "Sep 9, 2025",
  },
  {
    slug: "ethereum-pectra",
    title: "Ethereum Pectra: what you need to know",
    category: "Protocols",
    date: "Feb 6, 2025",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Product updates, deep-dives, and tutorials.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {posts.map((p) => (
          <a
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
          >
            <p className="text-xs font-semibold text-white/60">{p.category}</p>
            <p className="mt-2 text-sm font-semibold text-white">{p.title}</p>
            <p className="mt-4 text-xs text-white/50">{p.date}</p>
          </a>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/60">
          More categories:
          <span className="ml-2">
            <a className="underline" href="/category/company">Company</a>
          </span>
          <span className="ml-2">
            <a className="underline" href="/category/notifications">Notifications</a>
          </span>
          <span className="ml-2">
            <a className="underline" href="/category/protocols">Protocols</a>
          </span>
        </p>
      </div>
    </div>
  );
}
