import Link from "next/link";
import Logo from "@/components/Logo";

export default function SiteNav() {
  return (
    <nav className="nav">
      <div className="wrap">
        <Logo />
        <div className="nav-links">
          <a href="/#how">How it works</a>
          <a href="/#included">What&apos;s included</a>
          <a href="/#team">Team</a>
          <a href="/#different">Why Arc</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#faq">FAQ</a>
        </div>
        <div className="nav-ctas">
          <Link href="/sample-plan" className="btn btn-ghost btn-sm">Demo</Link>
          <Link href="/get-started" className="btn btn-primary btn-sm">Get started</Link>
        </div>
      </div>
    </nav>
  );
}
