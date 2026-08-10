import { notFound } from "next/navigation";
import Link from "next/link";
import { getEdition, formatPrice } from "@/lib/editions";
import { getRemainingCopies, getNextCopyNumber } from "@/lib/store";
import { PosterArt } from "@/components/PosterArt";
import { CropMarks } from "@/components/RegistrationMarks";

export const dynamic = "force-dynamic";

interface EditionPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditionPage({ params }: EditionPageProps) {
  const { slug } = await params;
  const edition = getEdition(slug);

  if (!edition) {
    notFound();
  }

  const remaining = getRemainingCopies(slug);
  const nextCopy = getNextCopyNumber(slug);
  const soldOut = remaining === 0;

  return (
    <div className="paper-texture">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <Link
          href="/#editions"
          className="font-mono text-xs uppercase tracking-widest text-ink/50 transition-colors hover:text-rust"
        >
          ← All Editions
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Poster */}
          <div className="relative">
            <div className="relative overflow-hidden border-2 border-ink/20 bg-paper-warm">
              <CropMarks />
              <PosterArt edition={edition} className="w-full" />
            </div>
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">
              Actual print may vary slightly — that&apos;s the point
            </p>
          </div>

          {/* Details */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
              {edition.releaseDate} · {edition.artist}
            </p>
            <h1 className="mt-2 font-display text-5xl text-ink">{edition.title}</h1>
            <p className="mt-1 font-serif text-xl italic text-ink/60">
              {edition.subtitle}
            </p>

            <p className="mt-6 font-serif leading-relaxed text-ink/70">
              {edition.description}
            </p>

            {/* Specs */}
            <div className="mt-8 border-2 border-ink/15">
              <div className="grid grid-cols-2 divide-x divide-ink/10 border-b border-ink/10">
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Dimensions
                  </p>
                  <p className="mt-1 font-serif text-ink">{edition.dimensions}</p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Paper
                  </p>
                  <p className="mt-1 font-serif text-sm text-ink">
                    {edition.paperStock}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-ink/10">
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Inks
                  </p>
                  <p className="mt-1 font-serif text-ink">
                    {edition.inkColors.join(" + ")}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Edition Size
                  </p>
                  <p className="mt-1 font-serif text-ink">
                    {edition.totalCopies} copies
                  </p>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-8 border-2 border-ink bg-ink p-6 text-paper">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">
                    Price per copy
                  </p>
                  <p className="font-display text-4xl text-rust">
                    {formatPrice(edition.priceCents)}
                  </p>
                </div>
                {!soldOut && nextCopy && (
                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">
                      Next Available
                    </p>
                    <p className="font-display text-4xl">
                      № {nextCopy}
                      <span className="text-lg text-paper/40">
                        {" "}
                        / {edition.totalCopies}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 h-2 bg-paper/10">
                <div
                  className="h-full bg-rust transition-all"
                  style={{
                    width: `${((edition.totalCopies - remaining) / edition.totalCopies) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-2 font-mono text-xs text-paper/50">
                {remaining} copies remaining
              </p>

              {soldOut ? (
                <div className="mt-6 border-2 border-paper/20 py-4 text-center font-mono text-sm uppercase tracking-widest text-paper/50">
                  Edition Sold Out
                </div>
              ) : (
                <Link
                  href={`/checkout?edition=${edition.slug}&copy=${nextCopy}`}
                  className="mt-6 block w-full border-2 border-rust bg-rust py-4 text-center font-mono text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  Reserve Copy № {nextCopy}
                </Link>
              )}
            </div>

            <p className="mt-4 font-mono text-[10px] text-ink/40">
              Pickup: {edition.pickupLocation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
