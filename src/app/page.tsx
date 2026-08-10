import Link from "next/link";
import { editions } from "@/lib/editions";
import { getRemainingCopies } from "@/lib/store";
import { EditionCard } from "@/components/EditionCard";
import { RegistrationMarks } from "@/components/RegistrationMarks";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const editionsWithStock = editions.map((edition) => ({
    edition,
    remaining: getRemainingCopies(edition.slug),
  }));

  return (
    <div className="paper-texture">
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink/20">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 49px,
                #1C1814 49px,
                #1C1814 50px
              )`,
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-32">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="animate-fade-up">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
                Ellis Press Studio Presents
              </p>
              <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-ink md:text-7xl">
                CLAIM YOUR
                <br />
                <span className="text-rust">COPY NUMBER</span>
                <br />
                BEFORE THE
                <br />
                PRESS RUNS
              </h1>
              <p className="mt-6 max-w-md font-serif text-lg leading-relaxed text-ink/70">
                Limited letterpress poster editions, 15–30 copies each. Reserve
                your numbered copy with a single payment — no accounts, no
                subscriptions, just printed matter worth waiting for.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#editions"
                  className="inline-block border-2 border-ink bg-ink px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:bg-rust hover:border-rust"
                >
                  View Editions
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-block border-2 border-ink/30 px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:border-rust hover:text-rust"
                >
                  How It Works
                </Link>
              </div>
            </div>

            <div className="relative animate-fade-up-delay-1">
              <div className="relative border-2 border-ink/20 bg-paper-warm p-8">
                <RegistrationMarks className="absolute -top-4 -left-4 h-8 w-8 text-rust opacity-60" />
                <RegistrationMarks className="absolute -bottom-4 -right-4 h-8 w-8 text-rust opacity-60" />

                {/* Hero poster illustration */}
                <svg
                  viewBox="0 0 360 460"
                  className="w-full"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Letterpress press illustration"
                >
                  <rect width="360" height="460" fill="#E8DFD0" />
                  {/* Press bed */}
                  <rect x="40" y="300" width="280" height="120" fill="#2C2824" rx="2" />
                  <rect x="50" y="310" width="260" height="80" fill="#1C1814" />
                  {/* Paper on bed */}
                  <rect x="80" y="280" width="200" height="140" fill="#F2EBE0" stroke="#B8492B" strokeWidth="2" />
                  {/* Type form */}
                  <text x="100" y="340" fontFamily="serif" fontSize="18" fill="#1C1814" fontWeight="bold">PRESS</text>
                  <text x="100" y="365" fontFamily="serif" fontSize="18" fill="#B8492B" fontWeight="bold">RUN</text>
                  {/* Roller */}
                  <rect x="60" y="200" width="240" height="40" fill="#5C6B4F" rx="20" />
                  <rect x="70" y="210" width="220" height="20" fill="#4A5740" rx="10" />
                  {/* Handle */}
                  <rect x="160" y="160" width="40" height="50" fill="#8B7355" />
                  <circle cx="180" cy="150" r="20" fill="#B8492B" />
                  {/* Ink marks */}
                  <circle cx="90" cy="250" r="8" fill="#B8492B" opacity="0.6" />
                  <circle cx="270" cy="260" r="6" fill="#3D5A73" opacity="0.5" />
                  <circle cx="180" cy="245" r="5" fill="#4A1C2E" opacity="0.4" />
                  {/* Decorative type */}
                  <text x="40" y="50" fontFamily="monospace" fontSize="8" fill="#1C1814" opacity="0.4" letterSpacing="3">
                    ELLIS PRESS № 441
                  </text>
                  <text x="40" y="440" fontFamily="monospace" fontSize="8" fill="#B8492B" letterSpacing="2">
                    HAND-SET · TWO-COLOR · COTTON RAG
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b-2 border-ink/20 bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-paper/10 md:grid-cols-4">
          {[
            { label: "Editions Active", value: "3" },
            { label: "Total Copies", value: "70" },
            { label: "Inks Used", value: "6" },
            { label: "Pickup", value: "SF" },
          ].map((stat) => (
            <div key={stat.label} className="bg-ink px-6 py-8 text-center">
              <p className="font-display text-3xl text-rust">{stat.value}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editions */}
      <section id="editions" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 animate-fade-up">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
            Current Press Runs
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink md:text-5xl">
            OPEN EDITIONS
          </h2>
          <p className="mt-4 max-w-xl font-serif text-ink/60">
            Each edition is printed by hand on a 1950s Vandercook proof press.
            Once all copies are claimed, the form is broken — no reprints, ever.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {editionsWithStock.map(({ edition, remaining }, i) => (
            <div
              key={edition.slug}
              className={`animate-fade-up-delay-${Math.min(i + 1, 3)}`}
            >
              <EditionCard edition={edition} remaining={remaining} />
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t-2 border-ink/20 bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
            The Process
          </p>
          <h2 className="mt-2 font-display text-4xl text-ink">HOW IT WORKS</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose Your Edition",
                desc: "Browse active press runs. Each edition has a fixed number of copies — when they're gone, the form is destroyed.",
              },
              {
                step: "02",
                title: "Claim Your Number",
                desc: "Pay to reserve your specific copy number (№ 1 of 25, № 2 of 25, etc.). First paid, first numbered.",
              },
              {
                step: "03",
                title: "Pickup at the Studio",
                desc: "Once the run is complete, you'll get a pickup code. Collect your print at the studio — signed and numbered.",
              },
            ].map((item) => (
              <div key={item.step} className="border-l-2 border-rust pl-6">
                <p className="font-mono text-sm text-rust">{item.step}</p>
                <h3 className="mt-2 font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-ink/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / quote */}
      <section className="border-t-2 border-ink/20">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <blockquote className="font-serif text-2xl italic leading-relaxed text-ink/80 md:text-3xl">
            &ldquo;I used to take deposits over Venmo and track copy numbers in a
            notebook. Three no-shows on the last run cost me $200 in paper.&rdquo;
          </blockquote>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            — Jordan Ellis, Ellis Press Studio
          </p>
        </div>
      </section>
    </div>
  );
}
