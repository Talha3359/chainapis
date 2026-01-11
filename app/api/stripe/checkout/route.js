import Stripe from "stripe";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";

function getProPriceId() {
  return (
    process.env.STRIPE_PRO_PRICE_ID ||
    process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID ||
    process.env.STRIPE_PRICE_PRO ||
    process.env.STRIPE_PRO_PRICE ||
    process.env.STRIPE_PRICE_PRO_MONTHLY ||
    process.env.STRIPE_PRO_PRICEID ||
    process.env.STRIPE_PRICE_ID_PRO ||
    process.env.STRIPE_PRICE_ID ||
    process.env.STRIPE_PRO_PRICE_ID_MONTHLY
  );
}

export async function POST(req) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Missing STRIPE_SECRET_KEY in environment." },
      { status: 500 }
    );
  }

  const url = new URL(req.url);
  const plan = url.searchParams.get("plan") || "pro";

  if (plan !== "pro") {
    return NextResponse.json({ error: "Unknown plan." }, { status: 400 });
  }

  const priceId = getProPriceId();

  const origin = req.headers.get("origin") || url.origin;

  const auth = await getUserFromRequest().catch(() => null);

  const stripe = new Stripe(secretKey, {
    apiVersion: "2024-06-20",
  });

  const session = await stripe.checkout.sessions.create(
    priceId
      ? {
          mode: "subscription",
          line_items: [{ price: priceId, quantity: 1 }],
          success_url: `${origin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/pricing/cancel`,
          allow_promotion_codes: true,
        }
      : {
          mode: "payment",
          line_items: [
            {
              quantity: 1,
              price_data: {
                currency: (process.env.STRIPE_CURRENCY || "usd").toLowerCase(),
                unit_amount: Number(process.env.STRIPE_PRO_AMOUNT_CENTS || 4900),
                product_data: {
                  name: "chainapis Pro",
                  description: "Pro plan checkout (one-time payment fallback).",
                },
              },
            },
          ],
          success_url: `${origin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/pricing/cancel`,
          allow_promotion_codes: true,
        }
  );

  await prisma.payment.create({
    data: {
      userId: auth?.user?.id || null,
      userEmail: auth?.user?.email || null,
      stripeSessionId: session.id,
      stripeCustomerId: typeof session.customer === "string" ? session.customer : null,
      mode: session.mode,
      amountCents:
        typeof session.amount_total === "number" ? session.amount_total : null,
      currency: session.currency || null,
      status: session.status || "created",
    },
  });

  return NextResponse.redirect(session.url, { status: 303 });
}
