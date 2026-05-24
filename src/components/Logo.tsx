import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? 44 : size === "sm" ? 28 : 36;
  const text = size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-xl";
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <span
        className="relative inline-flex items-center justify-center rounded-xl glow-violet"
        style={{ width: dim, height: dim }}
      >
        <svg viewBox="0 0 40 40" className="absolute inset-1" aria-hidden>
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="60%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#d946ef" />
            </linearGradient>
          </defs>
          <path
            d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M14 14 L20 22 L26 14 M20 22 L20 28"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`${text} font-display font-bold tracking-wider neon-text uppercase whitespace-nowrap`}>
        Legendary <span className="text-magenta neon-text-magenta">Arena</span>
      </span>
    </Link>
  );
}
