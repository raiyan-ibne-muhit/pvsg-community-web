export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`liquid-chip-teal inline-flex shrink-0 items-center justify-center rounded-xl border ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" fill="none" className="h-5 w-5">
        <path d="M5 26L11.5 10H16.5L10 26H5Z" fill="var(--text)" />
        <path d="M16.5 10L20.5 20.5L24.5 10H29.5L22.5 26H18.5L11.5 10H16.5Z" fill="var(--teal)" />
      </svg>
    </span>
  );
}
