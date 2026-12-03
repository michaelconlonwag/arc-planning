import Link from "next/link";
import SiteNav from "@/components/marketing/SiteNav";
import Footer from "@/components/marketing/Footer";
import SampleClient from "@/components/demo/SampleClient";

export const metadata = {
  title: "See a sample plan | Arc Planning",
  description: "Look around a sample Arc Planning client plan: retirement, goals, accounts, investments, taxes, insurance, and next steps.",
};

export default function SamplePlanPage() {
  return (
    <>
      <SiteNav />
      <header className="svc-hero band-sand grain">
        <div className="wrap">
          <Link href="/" className="svc-back">← Home</Link>
          <div className="eyebrow">Sample plan</div>
          <h1>Meet John &amp; Jane <em>Sample</em>.</h1>
          <p className="lead">
            They&apos;re made up, but their plan looks just like yours will. Click around to see what you get:
            your whole financial picture in one place, a clear plan, and a real planner keeping it current.
          </p>
        </div>
      </header>

      <section className="section band-teal grain arcs sp-wrap">
        <div className="wrap">
          <SampleClient />
          <p className="sp-disclose">
            Hypothetical example for illustration only. John and Jane Sample are not real clients, and their numbers
            are not a projection or guarantee of any result. Your plan will be based on your own situation.
            [Placeholder: compliance review of hypothetical illustration disclosure.]
          </p>
        </div>
      </section>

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
