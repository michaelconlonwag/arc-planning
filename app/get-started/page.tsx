import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = { title: "Get started | Arc Planning" };

// Placeholder until client sign-up is built (next build step).
export default function GetStartedPage() {
  return (
    <>
      <nav className="nav">
        <div className="wrap"><Logo /></div>
      </nav>
      <main className="simple">
        <div className="wrap">
          <div className="eyebrow">Coming soon</div>
          <h1>Client sign-up is on the way.</h1>
          <p>We&apos;re putting the finishing touches on secure online sign-up. Check back soon to start your plan.</p>
          <Link href="/" className="btn btn-primary">← Back to home</Link>
        </div>
      </main>
    </>
  );
}
