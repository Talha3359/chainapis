export const metadata = {
  title: "Payment Cancelled · chainapis",
};

export default function PricingCancelPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout cancelled</h1>
      <p className="mt-3 text-sm text-white/65">
        No worries — you can try again anytime.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="/pricing"
          className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black"
        >
          Back to Pricing
        </a>
        <a
          href="/get-in-touch"
          className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5"
        >
          Contact Sales
        </a>
      </div>
    </div>
  );
}
