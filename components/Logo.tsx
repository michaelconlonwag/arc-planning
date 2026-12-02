import Link from "next/link";

export function ArcMark({ width = 34 }: { width?: number }) {
  return (
    <svg width={width} height={(width * 20) / 34} viewBox="0 0 34 20" aria-hidden="true">
      <path d="M3 18 A14 14 0 0 1 31 18" fill="none" stroke="#0E5E5A" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="31" cy="18" r="2.6" fill="#D9A441" />
    </svg>
  );
}

export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <Link href="/" className="logo" aria-label="Arc Planning home">
      <ArcMark width={size} />
      Arc<span>Planning</span>
    </Link>
  );
}
