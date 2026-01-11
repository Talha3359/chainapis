import { notFound } from "next/navigation";

function titleFromSlug(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }) {
  return { title: `${titleFromSlug(params.slug)} Faucet · chainapis` };
}

export default function FaucetNetworkPage({ params }) {
  const slug = params.slug;
  if (!slug) notFound();

  const name = titleFromSlug(slug);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <a className="text-sm text-white/70 hover:text-white" href="/faucets">
        ← Back to Faucets
      </a>

      <h1 className="mt-8 text-3xl font-semibold tracking-tight">{name} Faucet</h1>
      <p className="mt-3 text-sm text-white/65">
        Request testnet funds to help you test your application. (Marketing clone demo)
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm font-semibold text-white">Request</p>
        <p className="mt-2 text-sm text-white/60">
          In a real faucet, you would enter a wallet address and complete verification.
        </p>

        <div className="mt-6 grid gap-3">
          <input
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/25"
            placeholder="Wallet address"
          />
          <button
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
            type="button"
          >
            Request tokens
          </button>
        </div>

        <p className="mt-4 text-xs text-white/50">Demo UI only. No real blockchain calls are made.</p>
      </div>
    </div>
  );
}
