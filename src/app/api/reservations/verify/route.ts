import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getReservationBySessionId } from "@/lib/store";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json({ error: "session_id is required" }, { status: 400 });
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { confirmed: false, paymentStatus: session.payment_status },
        { status: 402 }
      );
    }

    const reservation = getReservationBySessionId(sessionId);

    if (!reservation) {
      return NextResponse.json({
        confirmed: false,
        paymentStatus: "paid",
        webhookPending: true,
        metadata: session.metadata,
      });
    }

    return NextResponse.json({
      confirmed: true,
      reservation,
    });
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json(
      { error: "Failed to verify session" },
      { status: 500 }
    );
  }
}
