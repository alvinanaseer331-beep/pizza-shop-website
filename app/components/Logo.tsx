/**
 * Logo mark – suitable for header, social media, and packaging.
 * Maroon + nude palette; scales cleanly at any size.
 */
export default function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {/* Nude circle with maroon border */}
      <circle cx="24" cy="24" r="22" fill="var(--nude)" />
      <circle cx="24" cy="24" r="22" stroke="var(--maroon)" strokeWidth="1.25" fill="none" />
      {/* Single elegant slice (quarter circle) */}
      <path
        d="M24 24 24 6 A18 18 0 0 1 42 24 L24 24 Z"
        fill="var(--maroon)"
      />
    </svg>
  );
}
