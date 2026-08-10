import Link from "next/link";

export default function NotFound() {
  return (
    <div className="paper-texture flex min-h-[60vh] items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-rust">
          404
        </p>
        <h1 className="mt-4 font-display text-5xl text-ink">PAGE NOT FOUND</h1>
        <p className="mt-4 font-serif text-ink/60">
          This edition may have been pulled from the rack.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block border-2 border-ink px-8 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          Return to Press Run
        </Link>
      </div>
    </div>
  );
}
