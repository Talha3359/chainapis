export const metadata = {
  title: "Faucets · chainapis",
};

const networks = [
  { slug: "sepolia", name: "Sepolia" },
  { slug: "holesky", name: "Holesky" },
  { slug: "amoy", name: "Amoy" },
  { slug: "celo", name: "Celo" },
  { slug: "bitcoin", name: "Bitcoin (testnet)" },
  { slug: "bsc", name: "BNB Smart Chain (testnet)" },
];

export default function FaucetsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Testnet Faucets</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Request testnet tokens for supported networks. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {networks.map((n) => (
          <a
            key={n.slug}
            href={`/faucets/${n.slug}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
          >
            <p className="text-sm font-semibold text-white">{n.name}</p>
            <p className="mt-2 text-sm text-white/60">Get testnet funds →</p>
          </a>
        ))}
      </div>
    </div>
  );
}
