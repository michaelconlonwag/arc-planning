import Link from "next/link";
import CashFlowChart from "./CashFlowChart";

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
            <a href="#how" className="btn btn-ghost">See how it works</a>
          </div>
          <div className="trust">
            <div><i />Dedicated planner</div>
            <div><i />Fee-only fiduciary</div>
            <div><i />No asset-based fees</div>
            <div><i />Cancel anytime</div>
          </div>
        </div>

        <div className="dash">
          <div className="dash-top">
            <div className="t">Retirement cash flow · Ages 62–90</div>
            <div className="pill">Spending goal covered</div>
          </div>
          <div className="cf-stats">
            <div><small>Year-one spending</small><b>$100k / yr</b></div>
            <div><small>Retire at</small><b>62</b></div>
            <div><small>Shortfall years</small><b>0</b></div>
          </div>
          <CashFlowChart />
          <div className="legend">
            <span><i style={{ background: "#0E5E5A" }} />Portfolio</span>
            <span><i style={{ background: "#D9A441" }} />Social Security</span>
            <span><i style={{ background: "#8DBFB9" }} />Part-time income</span>
            <span><i className="ln" />Spending goal</span>
          </div>
          <div className="float">
            <b>From your planner</b>
            <span>Claim Social Security at 67 to cut portfolio withdrawals by about $42k a year (today&apos;s dollars).</span>
          </div>
        </div>
      </div>
    </header>
  );
}
