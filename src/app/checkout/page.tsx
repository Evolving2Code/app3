import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getEdition } from "@/lib/editions";
import { getNextCopyNumber, isEditionSoldOut } from "@/lib/store";
import { CheckoutForm } from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

interface CheckoutPageProps {
  searchParams: Promise<{ edition?: string; copy?: string }>;
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { edition: editionSlug, copy } = await searchParams;

  if (!editionSlug) {
    redirect("/#editions");
  }

  const edition = getEdition(editionSlug);
  if (!edition) {
    notFound();
  }

  if (isEditionSoldOut(editionSlug)) {
    redirect(`/edition/${editionSlug}`);
  }

  const nextCopy = getNextCopyNumber(editionSlug);
  if (!nextCopy) {
    redirect(`/edition/${editionSlug}`);
  }

  const copyNumber = copy ? parseInt(copy, 10) : nextCopy;
  if (copyNumber !== nextCopy) {
    redirect(`/checkout?edition=${editionSlug}&copy=${nextCopy}`);
  }

  return (
    <div className="paper-texture">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <Link
          href={`/edition/${edition.slug}`}
          className="font-mono text-xs uppercase tracking-widest text-ink/50 transition-colors hover:text-rust"
        >
          ← Back to {edition.title}
        </Link>

        <div className="mt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
            Secure Checkout
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink">
            RESERVE YOUR COPY
          </h1>
          <p className="mt-2 font-serif text-ink/60">
            Payment confirms your copy number. The press run begins once all
            copies are claimed or the edition closes.
          </p>
        </div>

        <div className="mt-8">
          <CheckoutForm edition={edition} copyNumber={copyNumber} />
        </div>

        <p className="mt-6 text-center font-mono text-[10px] text-ink/40">
          Secured by Stripe · Your copy number is assigned upon payment
        </p>
      </div>
    </div>
  );
}
