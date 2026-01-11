import { notFound } from "next/navigation";

const known = {
  ethereum: {
    name: "Ethereum",
    desc: "Fast, reliable RPC endpoints with smart routing and caching.",
  },
  bitcoin: {
    name: "Bitcoin",
    desc: "Reliable Bitcoin RPC access and indexed data patterns for apps.",
  },
  solana: {
    name: "Solana",
    desc: "High-throughput Solana RPC access for real-time applications.",
  },
  polygon: {
    name: "Polygon",
    desc: "Polygon RPC and data API endpoints designed for scale.",
  },
  base: {
    name: "Base",
    desc: "Low-latency Base RPC with uptime-focused failover.",
  },
  bsc: {
    name: "BNB Smart Chain",
    desc: "BSC RPC endpoints with rate limits that fit production workloads.",
  },
};

function titleFromSlug(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }) {
  const chain = known[params.slug];
  const name = chain?.name || titleFromSlug(params.slug);
  return { title: `${name} · Chains · chainapis` };
}

export default function ChainPage({ params }) {
  const slug = params.slug;
  if (!slug) notFound();

  const chain = known[slug];
  const name = chain?.name || titleFromSlug(slug);
  const desc =
    chain?.desc ||
    "Access production-grade endpoints, request routing, and developer-friendly defaults.";

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm text-white/60">Supported Blockchain Protocols</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{name}</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">{desc}</p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">RPC Access</p>
          <p className="mt-2 text-sm text-white/60">
            JSON-RPC endpoints with caching, failover, and smart routing.
          </p>
          <a className="mt-6 inline-flex text-sm font-semibold text-white" href="/nodes">
            Learn more →
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Get Access</p>
          <p className="mt-2 text-sm text-white/60">
            Create an account to generate keys and start testing requests.
          </p>
          <a
            className="mt-6 inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
            href="/signup"
          >
            Get Started
          </a>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/70">
          Looking for docs references? Visit the <a className="underline" href="/docs">documentation</a>.
        </p>
      </div>
    </div>
  );
}
