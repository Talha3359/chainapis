import Stripe from "stripe";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Payment Successful · chainapis",
};

export default async function PricingSuccessPage({ searchParams }) {
  const sessionId = searchParams?.session_id;

  if (sessionId && process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2024-06-20",
      });
      const s = await stripe.checkout.sessions.retrieve(sessionId);

      await prisma.payment.updateMany({
        where: { stripeSessionId: sessionId },
        data: {
          stripeCustomerId: typeof s.customer === "string" ? s.customer : null,
          amountCents: typeof s.amount_total === "number" ? s.amount_total : null,
          currency: s.currency || null,
          status: s.status || null,
        },
      });
    } catch (e) {
      // ignore
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Payment successful</h1>
      <p className="mt-3 text-sm text-white/65">
        Thanks! Your subscription checkout completed successfully.
      </p>

      {sessionId ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Checkout session</p>
          <p className="mt-2 font-mono text-xs text-white/70">{sessionId}</p>
        </div>
      ) : null}

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black"
        >
          Go to Dashboard
        </a>
        <a
          href="/pricing"
          className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5"
        >
          Back to Pricing
        </a>
      </div>
    </div>
  );
}
