export const metadata = {
  title: "Partner Program · chainapis",
};

export default function PartnerProgramPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Partner Program</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Partner with chainapis to build and scale Web3 applications.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {["Integration partners", "Agencies", "Infrastructure partners"].map((t) => (
          <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-white">{t}</p>
            <p className="mt-2 text-sm text-white/60">Co-marketing, referrals, and technical enablement.</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <a className="inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black" href="/get-in-touch">
          Contact Sales
        </a>
      </div>
    </div>
  );
}
