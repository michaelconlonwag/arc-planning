import Link from "next/link";
import SiteNav from "@/components/marketing/SiteNav";
import Footer from "@/components/marketing/Footer";

// Shared frame for every service page: nav, back link, closing call to action, footer.
export default function ServiceShell({ eyebrow, title, lead, children }: {
  eyebrow: string; title: React.ReactNode; lead: string; children: React.ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <header className="svc-hero band-sand grain">
        <div className="wrap">
          <Link href="/#included" className="svc-back">← All services</Link>
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </header>
      {children}
      <section className="section">
        <div className="wrap">
          <div className="cta">
            <h2>Ready to see your own plan?</h2>
            <p>Share your picture online in under an hour, then meet your planner to walk through it.</p>
            <Link href="/get-started" className="btn">Start your plan →</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
