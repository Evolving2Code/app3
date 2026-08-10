import { NextRequest, NextResponse } from "next/server";
import { getEdition } from "@/lib/editions";
import {
  getNextCopyNumber,
  isEditionSoldOut,
  getReservationsForEdition,
} from "@/lib/store";
import { getStripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { editionSlug, copyNumber: requestedCopy } = body;

    if (!editionSlug) {
      return NextResponse.json(
        { error: "Edition slug is required" },
        { status: 400 }
      );
    }

    const edition = getEdition(editionSlug);
    if (!edition) {
      return NextResponse.json({ error: "Edition not found" }, { status: 404 });
    }

    if (edition.status !== "active") {
      return NextResponse.json(
        { error: "This edition is not available" },
        { status: 400 }
      );
    }

    if (isEditionSoldOut(editionSlug)) {
      return NextResponse.json(
        { error: "This edition is sold out" },
        { status: 400 }
      );
    }

    const nextCopy = getNextCopyNumber(editionSlug);
    if (!nextCopy) {
      return NextResponse.json(
        { error: "No copies remaining" },
        { status: 400 }
      );
    }

    if (requestedCopy && requestedCopy !== nextCopy) {
      return NextResponse.json(
        {
          error: `Copy № ${requestedCopy} is no longer available. Next available is № ${nextCopy}.`,
        },
        { status: 409 }
      );
    }

    const existingCopies = getReservationsForEdition(editionSlug).map(
      (r) => r.copyNumber
    );
    if (existingCopies.includes(nextCopy)) {
      return NextResponse.json(
        { error: "This copy was just claimed. Please try again." },
        { status: 409 }
      );
    }

    const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${edition.title} — Copy № ${nextCopy}`,
              description: `${edition.subtitle}. Letterpress edition of ${edition.totalCopies}. Pickup at Ellis Press Studio.`,
              images: [],
            },
            unit_amount: edition.priceCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        editionSlug: edition.slug,
        editionTitle: edition.title,
        copyNumber: String(nextCopy),
      },
      return_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    });

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error("Checkout error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to create checkout session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
