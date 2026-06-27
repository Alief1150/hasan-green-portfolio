export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Hasan Green leaf and energy mark"
      fill="none"
    >
      {/* Leaf body */}
      <path
        d="M8 32C8 18 20 8 36 8c4 0 4 0 4 4 0 16-10 28-24 28-4 0-4 0-4-4 0-1 0-2 .1-3"
        fill="var(--leaf)"
        opacity="0.95"
      />
      {/* Vein */}
      <path
        d="M10 38C18 30 26 22 38 12"
        stroke="var(--background)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Energy spark / step */}
      <path
        d="M22 24l4-6-1.5 5h4l-6 9 1.5-6h-4l2-2z"
        fill="var(--cream)"
      />
    </svg>
  );
}
