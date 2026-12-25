import Link from "next/link";

export default function NotFound() {
  return (
    <div className="liquid-surface mx-auto max-w-xl rounded-3xl p-10 text-center">
      <p className="tabular-nums liquid-chip liquid-chip-teal px-3 py-1 text-xs font-semibold">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        That route does not exist in PvsG Community. Head back to the home page or pick a game hub.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="liquid-btn liquid-btn-primary rounded-full px-5 py-2.5 text-sm">
          Back Home
        </Link>
        <Link
          href="/games"
          className="liquid-btn liquid-btn-secondary rounded-full px-5 py-2.5 text-sm"
        >
          Browse Games
        </Link>
      </div>
    </div>
  );
}
