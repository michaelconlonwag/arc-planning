import Link from "next/link";
import RetirementCard from "./RetirementCard";

export default function Hero() {
  return (
    <header className="hero grain">
      <svg className="bg-arc" viewBox="0 0 760 760" fill="none" aria-hidden="true">
        <circle cx="380" cy="380" r="300" stroke="#0E5E5A" strokeOpacity=".12" />
        <circle cx="380" cy="380" r="220" stroke="#0E5E5A" strokeOpacity=".1" />
        <circle cx="380" cy="380" r="370" stroke="#D9A441" strokeOpacity=".18" />
      </svg>
      <div className="wrap">
        <div>
          <div className="eyebrow">Real planners · Flat fees · Fully online</div>
          <h1>Start with your goals. <em>Plan</em> everything around them.</h1>
          <p className="lead">
            Work one-on-one with your own financial planner, by video, from anywhere. Your planner builds your
            complete plan and can manage your investments, all for a flat monthly fee. Our technology handles the
            paperwork, so their time goes to you, and you pay a fraction of what traditional advisors charge.
          </p>
          <div className="ctas">
            <Link href="/get-started" className="btn btn-primary">Start your plan →</Link>
            <Link href="/sample-plan" className="btn btn-ghost">See a sample plan</Link>
          </div>
          <div className="trust">
            <div><i />Dedicated planner</div>
            <div><i />Fee-only fiduciary</div>
            <div><i />No asset-based fees</div>
            <div><i />Cancel anytime</div>
          </div>
        </div>

        <RetirementCard>
          <div className="float">
            <b>From your planner</b>
            <span>Claim Social Security at 67 to cut portfolio withdrawals by about $42k a year (today&apos;s dollars).</span>
          </div>
        </RetirementCard>
      </div>
    </header>
  );
}
