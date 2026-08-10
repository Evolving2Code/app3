"use client";

import { useCallback, useState } from "react";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import type { Edition } from "@/lib/types";
import { formatPrice } from "@/lib/editions";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

interface CheckoutFormProps {
  edition: Edition;
  copyNumber: number;
}

export function CheckoutForm({ edition, copyNumber }: CheckoutFormProps) {
  const [error, setError] = useState<string | null>(null);

  const fetchClientSecret = useCallback(async () => {
    setError(null);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        editionSlug: edition.slug,
        copyNumber,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to start checkout");
      throw new Error(data.error || "Failed to start checkout");
    }
    return data.clientSecret;
  }, [edition.slug, copyNumber]);

  return (
    <div>
      <div className="mb-6 border-2 border-ink/15 bg-paper-warm p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-rust">
          Reservation Summary
        </p>
        <h2 className="mt-2 font-display text-2xl text-ink">{edition.title}</h2>
        <p className="font-serif text-sm italic text-ink/60">{edition.subtitle}</p>
        <div className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4">
          <div>
            <p className="font-mono text-xs text-ink/50">Copy Number</p>
            <p className="font-display text-3xl text-rust">
              № {copyNumber}
              <span className="text-lg text-ink/40"> / {edition.totalCopies}</span>
            </p>
          </div>
          <p className="font-mono text-2xl text-ink">
            {formatPrice(edition.priceCents)}
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4 border-2 border-rust bg-rust/10 p-4 font-mono text-sm text-rust">
          {error}
        </div>
      )}

      <div className="border-2 border-ink/15 bg-white p-4">
        <EmbeddedCheckoutProvider
          stripe={stripePromise}
          options={{ fetchClientSecret }}
        >
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </div>
    </div>
  );
}
