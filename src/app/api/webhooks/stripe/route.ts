import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createReservation, getReservationBySessionId } from "@/lib/store";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status !== "paid") {
      return NextResponse.json({ received: true, skipped: "not paid" });
    }

    const { editionSlug, editionTitle, copyNumber } = session.metadata || {};

    if (!editionSlug || !editionTitle || !copyNumber) {
      console.error("Missing metadata in checkout session:", session.id);
      return NextResponse.json(
        { error: "Missing session metadata" },
        { status: 400 }
      );
    }

    const existing = getReservationBySessionId(session.id);
    if (existing) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    const customerEmail =
      session.customer_details?.email || session.customer_email || "unknown";
    const customerName = session.customer_details?.name || "Collector";

    createReservation({
      editionSlug,
      editionTitle,
      copyNumber: parseInt(copyNumber, 10),
      customerEmail,
      customerName,
      stripeSessionId: session.id,
      amountPaidCents: session.amount_total || 0,
    });

    console.log(
      `Reservation confirmed: ${editionTitle} copy № ${copyNumber} for ${customerEmail}`
    );
  }

  return NextResponse.json({ received: true });
}
