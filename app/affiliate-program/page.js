export const metadata = {
  title: "Affiliate Program · chainapis",
};

export default function AffiliateProgramPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Affiliate Program</h1>
      <p className="mt-3 text-sm text-white/65">
        Share chainapis and earn rewards for referred customers. (Marketing clone demo)
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/70">Affiliate signup and terms will be hosted here.</p>
        <a className="mt-6 inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black" href="/contact-us">
          Apply
        </a>
      </div>
    </div>
  );
}
