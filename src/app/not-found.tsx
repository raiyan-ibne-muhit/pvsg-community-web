import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start justify-center gap-4 px-5 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs font-medium tracking-[0.14em] text-teal uppercase">
        404 · Not Found
      </p>
      <h1 className="font-display text-3xl font-bold text-text sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-[50ch] text-sm leading-relaxed text-muted">
        The route you requested does not exist in this community site.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex h-10 items-center rounded-md bg-teal px-4 text-sm font-semibold text-bg transition-colors hover:bg-teal-hover"
      >
        Back to Home
      </Link>
    </div>
  );
}
