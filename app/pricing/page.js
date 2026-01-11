export const metadata = {
  title: "Pricing · chainapis",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600/35 via-fuchsia-500/20 to-cyan-400/20 blur-3xl" />
        </div>

        <div className="relative">
          <h1 className="text-4xl font-semibold tracking-tight">Pricing</h1>
          <p className="mt-3 max-w-3xl text-sm text-white/65">
            From API calls (credits) to blockchain fees and rate limits, choose the plan that fits your stage.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Free</p>
          <p className="mt-3 text-3xl font-semibold text-white">$0</p>
          <p className="mt-2 text-sm text-white/60">For testing and early prototypes.</p>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            <li>2 API Keys</li>
            <li>3 req/s on Full Nodes</li>
            <li>2 req/min on Archive Nodes</li>
            <li>100 notifications / month</li>
            <li>100K lifetime credits</li>
            <li>Community support</li>
          </ul>
          <a
            href="/signup"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
          >
            Get Started
          </a>
        </div>

        <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-6">
          <div className="absolute -top-3 right-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/80">
            Most popular
          </div>
          <p className="text-sm font-semibold text-white">Pro</p>
          <p className="mt-3 text-3xl font-semibold text-white">$49</p>
          <p className="mt-2 text-sm text-white/60">For production apps and growing teams.</p>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            <li>10 API Keys</li>
            <li>200 req/s on Full Nodes</li>
            <li>Archive access (higher limits)</li>
            <li>10,000 notifications / month</li>
            <li>Monthly credit pool</li>
            <li>Email support</li>
          </ul>
          <form action="/api/stripe/checkout?plan=pro" method="POST" className="mt-6">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Start Pro
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Enterprise</p>
          <p className="mt-3 text-3xl font-semibold text-white">Custom</p>
          <p className="mt-2 text-sm text-white/60">For high-scale infrastructure and SLAs.</p>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            <li>Unlimited API Keys</li>
            <li>Custom RPS + burst limits</li>
            <li>Dedicated support + SLA</li>
            <li>Security reviews</li>
            <li>Custom contracts + invoicing</li>
          </ul>
          <a
            href="/get-in-touch"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/0 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5"
          >
            Contact Sales
          </a>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Compare plans</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="text-white/70">
                <th className="py-3 pr-4">Feature</th>
                <th className="py-3 pr-4">Free</th>
                <th className="py-3 pr-4">Pro</th>
                <th className="py-3 pr-4">Enterprise</th>
              </tr>
            </thead>
            <tbody className="text-white/70">
              {[
                ["API Keys", "2", "10", "Unlimited"],
                ["Full Nodes", "3 req/s", "200 req/s", "Custom"],
                ["Archive Nodes", "2 req/min", "Higher limits", "Custom"],
                ["Notifications", "100/mo", "10,000/mo", "Custom"],
                ["Support", "Community", "Email", "Dedicated + SLA"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-white/10">
                  <td className="py-3 pr-4 font-medium text-white">{row[0]}</td>
                  <td className="py-3 pr-4">{row[1]}</td>
                  <td className="py-3 pr-4">{row[2]}</td>
                  <td className="py-3 pr-4">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Some of the most frequently asked questions</h2>
        <div className="mt-6 space-y-4 text-sm text-white/70">
          <div>
            <p className="font-semibold text-white">How can I pay for a Plan?</p>
            <p className="mt-1 text-white/60">Bank transfer and card (crypto payments can be added later).</p>
          </div>
          <div>
            <p className="font-semibold text-white">Are plans monthly or annual?</p>
            <p className="mt-1 text-white/60">Monthly and yearly subscriptions.</p>
          </div>
          <div>
            <p className="font-semibold text-white">Do unused credits roll over?</p>
            <p className="mt-1 text-white/60">No, credits do not roll over.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
