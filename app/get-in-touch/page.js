export const metadata = {
  title: "Contact Sales · chainapis",
};

export default function GetInTouchPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact Sales</h1>
      <p className="mt-3 text-sm text-white/65">
        Get help choosing the right plan and scaling your infrastructure.
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm font-semibold text-white">Quick links</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/pricing">
            Pricing
          </a>
          <a className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 hover:bg-black/40" href="/docs">
            Documentation
          </a>
        </div>
      </div>
    </div>
  );
}
