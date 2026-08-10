"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Reservation } from "@/lib/types";
import { formatPrice } from "@/lib/editions";
import { getEdition } from "@/lib/editions";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState<"loading" | "confirmed" | "pending" | "error">(
    sessionId ? "loading" : "error"
  );
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [metadata, setMetadata] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    if (!sessionId) return;

    let attempts = 0;
    const maxAttempts = 10;

    const verify = async () => {
      try {
        const res = await fetch(`/api/reservations/verify?session_id=${sessionId}`);
        const data = await res.json();

        if (data.confirmed && data.reservation) {
          setReservation(data.reservation);
          setStatus("confirmed");
          return;
        }

        if (data.webhookPending) {
          setMetadata(data.metadata);
          attempts++;
          if (attempts < maxAttempts) {
            setStatus("pending");
            setTimeout(verify, 2000);
          } else {
            setStatus("pending");
          }
          return;
        }

        if (!res.ok) {
          setStatus("error");
          return;
        }

        setStatus("pending");
      } catch {
        setStatus("error");
      }
    };

    verify();
  }, [sessionId]);

  if (!sessionId) {
    return (
      <div className="text-center">
        <h1 className="font-display text-3xl text-ink">Invalid Session</h1>
        <p className="mt-4 font-serif text-ink/60">
          No payment session found. Please try again.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block border-2 border-ink px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper"
        >
          Return Home
        </Link>
      </div>
    );
  }

  if (status === "loading" || status === "pending") {
    return (
      <div className="text-center">
        <div className="mx-auto h-16 w-16 animate-pulse border-4 border-ink/20 border-t-rust" style={{ borderRadius: "50%" }} />
        <h1 className="mt-8 font-display text-3xl text-ink">
          {status === "pending" ? "CONFIRMING RESERVATION" : "PROCESSING"}
        </h1>
        <p className="mt-4 font-serif text-ink/60">
          {status === "pending"
            ? "Your payment was received. Waiting for confirmation..."
            : "Verifying your payment..."}
        </p>
        {metadata && (
          <p className="mt-4 font-mono text-sm text-ink/40">
            {metadata.editionTitle} · Copy № {metadata.copyNumber}
          </p>
        )}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="text-center">
        <h1 className="font-display text-3xl text-rust">VERIFICATION FAILED</h1>
        <p className="mt-4 font-serif text-ink/60">
          We couldn&apos;t verify your payment. If you were charged, contact
          jordan@ellispress.studio with your receipt.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block border-2 border-ink px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper"
        >
          Return Home
        </Link>
      </div>
    );
  }

  if (!reservation) return null;

  const edition = getEdition(reservation.editionSlug);

  return (
    <div className="text-center">
      {/* Stamp animation */}
      <div className="animate-stamp mx-auto inline-block border-4 border-rust px-8 py-4 rotate-[-2deg]">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
          Confirmed
        </p>
        <p className="font-display text-5xl text-rust">RESERVED</p>
      </div>

      <h1 className="mt-10 font-display text-4xl text-ink">
        YOUR COPY IS CLAIMED
      </h1>
      <p className="mt-4 font-serif text-lg text-ink/60">
        {reservation.editionTitle} — Copy № {reservation.copyNumber}
      </p>

      <div className="mx-auto mt-10 max-w-md border-2 border-ink/20 bg-paper-warm p-8 text-left">
        <div className="space-y-4">
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
              Edition
            </span>
            <span className="font-serif text-ink">{reservation.editionTitle}</span>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
              Copy Number
            </span>
            <span className="font-display text-2xl text-rust">
              № {reservation.copyNumber}
            </span>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
              Amount Paid
            </span>
            <span className="font-mono text-ink">
              {formatPrice(reservation.amountPaidCents)}
            </span>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
              Pickup Code
            </span>
            <span className="font-mono text-lg tracking-widest text-ink">
              {reservation.pickupCode}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
              Confirmation
            </span>
            <span className="font-mono text-xs text-ink/60">
              {reservation.id}
            </span>
          </div>
        </div>
      </div>

      {edition && (
        <p className="mx-auto mt-6 max-w-md font-serif text-sm text-ink/60">
          Your print will be ready for pickup at {edition.pickupLocation}.
          Present your pickup code when you arrive. Jordan will sign and number
          your copy by hand.
        </p>
      )}

      <p className="mt-4 font-mono text-xs text-ink/40">
        A confirmation has been sent to {reservation.customerEmail}
      </p>

      <Link
        href="/"
        className="mt-10 inline-block border-2 border-ink bg-ink px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:bg-rust hover:border-rust"
      >
        Browse More Editions
      </Link>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="paper-texture">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <Suspense
          fallback={
            <div className="text-center">
              <div className="mx-auto h-16 w-16 animate-pulse border-4 border-ink/20 border-t-rust" style={{ borderRadius: "50%" }} />
              <p className="mt-8 font-mono text-sm text-ink/50">Loading...</p>
            </div>
          }
        >
          <SuccessContent />
        </Suspense>
      </div>
    </div>
  );
}
