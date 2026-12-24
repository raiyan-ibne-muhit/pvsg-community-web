export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="6"
        className="fill-surface stroke-border-strong"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 9V23M23.5 9V23M8.5 16H17"
        stroke="var(--text)"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M17 16H23.5"
        stroke="var(--teal)"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <circle cx="17" cy="16" r="2.1" fill="var(--teal)" />
    </svg>
  );
}
