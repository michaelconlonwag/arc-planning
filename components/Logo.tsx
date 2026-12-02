import Link from "next/link";

// tone="dark" is for use on dark backgrounds: the arc turns mint so it stays visible.
export function ArcMark({ width = 34, tone = "light" }: { width?: number; tone?: "light" | "dark" }) {
  return (
    <svg width={width} height={(width * 20) / 34} viewBox="0 0 34 20" aria-hidden="true">
      <path d="M3 18 A14 14 0 0 1 31 18" fill="none" stroke={tone === "dark" ? "#8DBFB9" : "#0E5E5A"} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="31" cy="18" r="2.6" fill="#D9A441" />
    </svg>
  );
}

export default function Logo({ size = 34, tone = "light" }: { size?: number; tone?: "light" | "dark" }) {
  return (
    <Link href="/" className="logo" aria-label="Arc Planning home">
      <ArcMark width={size} tone={tone} />
      <span className="wordmark">
        <span className="wm-arc">Arc</span>
        <span className="wm-planning">Planning</span>
      </span>
    </Link>
  );
}
