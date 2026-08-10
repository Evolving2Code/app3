import Link from "next/link";

export function Header() {
  return (
    <header className="border-b-2 border-ink/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="font-display text-2xl tracking-tight text-ink transition-colors group-hover:text-rust">
            PRESS RUN
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50 sm:inline">
            Edition Reservations
          </span>
        </Link>
        <nav className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
          <Link
            href="/#editions"
            className="text-ink/60 transition-colors hover:text-rust"
          >
            Editions
          </Link>
          <Link
            href="/#how-it-works"
            className="text-ink/60 transition-colors hover:text-rust"
          >
            Process
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink/20 bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl">PRESS RUN</p>
            <p className="mt-2 font-serif text-sm leading-relaxed text-paper/70">
              Limited letterpress edition reservations for independent printers.
              Pay to claim your copy number before the press run begins.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
              Studio
            </p>
            <p className="mt-2 font-serif text-sm text-paper/80">
              Ellis Press Studio
              <br />
              441 Clement St
              <br />
              San Francisco, CA 94118
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
              Contact
            </p>
            <p className="mt-2 font-serif text-sm text-paper/80">
              jordan@ellispress.studio
              <br />
              Pickup by appointment
            </p>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-paper/10 pt-6">
          <p className="font-mono text-[10px] text-paper/40">
            © 2026 Ellis Press Studio
          </p>
          <p className="font-mono text-[10px] text-paper/40">
            Printed matter deserves a reservation system
          </p>
        </div>
      </div>
    </footer>
  );
}
