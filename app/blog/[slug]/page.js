import { notFound } from "next/navigation";

const posts = {
  "throughput-migration": {
    title: "Chainapis delivers faster throughput after migrating infrastructure",
    category: "Company",
    date: "Sep 29, 2025",
    body:
      "Learn how chainapis improved performance and reliability after upgrading core infrastructure. This article is part of the marketing clone demo.",
  },
  "notification-upgrades": {
    title: "Notification upgrades: year to date",
    category: "Notifications",
    date: "Sep 9, 2025",
    body:
      "A quick look at notification improvements and performance upgrades year to date. This article is part of the marketing clone demo.",
  },
  "ethereum-pectra": {
    title: "Ethereum Pectra: what you need to know",
    category: "Protocols",
    date: "Feb 6, 2025",
    body:
      "Ethereum Pectra is the first 2025 upgrade to the largest blockchain network. This article is part of the marketing clone demo.",
  },
};

export async function generateMetadata({ params }) {
  const post = posts[params.slug];
  if (!post) return { title: "Blog · chainapis" };
  return { title: `${post.title} · chainapis` };
}

export default function BlogPostPage({ params }) {
  const post = posts[params.slug];
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <a className="text-sm text-white/70 hover:text-white" href="/blog">
        ← Back to Blog
      </a>

      <p className="mt-8 text-xs font-semibold text-white/60">{post.category}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-3 text-sm text-white/50">{post.date}</p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm leading-7 text-white/75">{post.body}</p>
      </div>
    </div>
  );
}
