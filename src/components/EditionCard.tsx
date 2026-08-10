import Link from "next/link";
import type { Edition } from "@/lib/types";
import { formatPrice } from "@/lib/editions";
import { PosterArt } from "./PosterArt";
import { CropMarks } from "./RegistrationMarks";

interface EditionCardProps {
  edition: Edition;
  remaining: number;
}

export function EditionCard({ edition, remaining }: EditionCardProps) {
  const soldOut = remaining === 0;

  return (
    <article className="group relative">
      <div className="relative overflow-hidden border-2 border-ink/15 bg-paper transition-all duration-300 group-hover:border-rust/40 group-hover:shadow-[8px_8px_0_0_rgba(184,73,43,0.15)]">
        <CropMarks />
        <div className="relative aspect-[4/5] overflow-hidden">
          <PosterArt
            edition={edition}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {soldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-ink/60">
              <span className="rotate-[-8deg] border-4 border-paper px-6 py-2 font-display text-3xl text-paper">
                SOLD OUT
              </span>
            </div>
          )}
        </div>
        <div className="border-t-2 border-ink/10 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rust">
                {edition.releaseDate}
              </p>
              <h3 className="mt-1 font-display text-2xl text-ink">{edition.title}</h3>
              <p className="font-serif text-sm italic text-ink/60">
                {edition.subtitle}
              </p>
            </div>
            <p className="font-mono text-lg text-ink">{formatPrice(edition.priceCents)}</p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="font-mono text-xs text-ink/50">
              {remaining} of {edition.totalCopies} remaining
            </p>
            <div className="h-1.5 flex-1 mx-4 bg-ink/10">
              <div
                className="h-full bg-rust transition-all"
                style={{
                  width: `${((edition.totalCopies - remaining) / edition.totalCopies) * 100}%`,
                }}
              />
            </div>
          </div>
          <Link
            href={soldOut ? "#" : `/edition/${edition.slug}`}
            className={`mt-5 block w-full border-2 py-3 text-center font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
              soldOut
                ? "cursor-not-allowed border-ink/20 text-ink/30"
                : "border-ink bg-ink text-paper hover:bg-rust hover:border-rust"
            }`}
            aria-disabled={soldOut}
          >
            {soldOut ? "Edition Closed" : "Claim Your Copy"}
          </Link>
        </div>
      </div>
    </article>
  );
}
