import Link from "next/link";
import { PRICING, planPlusManagedMonthly, usd } from "@/lib/pricing";

export default function Pricing() {
  const { householdAssets, typicalAdvisorRate } = PRICING.compare;
  const typicalYearly = householdAssets * typicalAdvisorRate;
  const arcYearly = planPlusManagedMonthly * 12;
  const savings = typicalYearly - arcYearly;
  const arcBarWidth = Math.round((arcYearly / typicalYearly) * 100);

  return (
    <section id="pricing" className="section">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Pricing</div>
          <h2>Flat fees. <br />Nothing hidden.</h2>
          <p>Traditional advisors charge a percentage of your assets every year. As your wealth grows, so does their fee. Ours doesn&apos;t.</p>
        </div>

        <div className="plans">
          <div className="price-card">
            <div className="eyebrow">Arc Plan</div>
            <div className="price">{usd(PRICING.planMonthly)}<small> / month</small></div>
            <div className="term">Month-to-month · Cancel anytime</div>
            <div className="plan-sub">Comprehensive planning. You make the trades.</div>
            <ul>
              <li>Complete, goals-based financial plan</li>
              <li>Retirement cash-flow and tax planning</li>
              <li>Specific recommendations for every account</li>
              <li>Your own dedicated planner</li>
              <li>Unlimited secure messaging with your planner</li>
              <li>Video meetings whenever you need them</li>
            </ul>
            <Link href="/get-started" className="btn btn-ghost btn-block">Start with Plan</Link>
          </div>

          <div className="price-card featured">
            <div className="eyebrow">Arc Plan + Managed <span className="tag">Most complete</span></div>
            <div className="price">{usd(planPlusManagedMonthly)}<small> / month</small></div>
            <div className="term">Month-to-month · Cancel anytime</div>
            <div className="plan-sub">Everything in Plan, plus we manage your investments.</div>
            <ul>
              <li>Everything in Arc Plan</li>
              <li>Discretionary management of eligible accounts</li>
              <li>Ongoing rebalancing and tax-aware trading</li>
              <li>Portfolio built around your goals and cash-flow needs</li>
              <li>Management adds a flat {usd(PRICING.managementMonthly)} / month. Never a percentage of your assets.</li>
            </ul>
            <Link href="/get-started?plan=managed" className="btn btn-primary btn-block">Start with Plan + Managed</Link>
          </div>
        </div>

        <div className="guarantee">
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="#0E5E5A" strokeWidth="1.8" aria-hidden="true">
            <path d="M14 4 L23 8 V14 C23 19 19 23 14 25 C9 23 5 19 5 14 V8 Z" /><path d="M10 14l3 3 5-6" />
          </svg>
          <span><b>First-meeting guarantee.</b> Not happy after your first meeting with your planner? We&apos;ll refund your first month.</span>
        </div>

        <div className="compare">
          <div className="cmp-head">
            <h3>What a household with $2M invested pays each year</h3>
            <div className="save">You save <b>{usd(savings)}</b> every year</div>
          </div>
          <div className="cmp-row">
            <div className="cmp-label">Typical advisor<small>{(typicalAdvisorRate * 100).toFixed(2)}% of assets</small></div>
            <div className="cmp-track"><div className="cmp-bar them" style={{ width: "100%" }} /></div>
            <div className="cmp-val">{usd(typicalYearly)}</div>
          </div>
          <div className="cmp-row">
            <div className="cmp-label">Arc Plan + Managed<small>Flat fee, any balance</small></div>
            <div className="cmp-track"><div className="cmp-bar us" style={{ width: `${arcBarWidth}%` }} /></div>
            <div className="cmp-val us">{usd(arcYearly)}</div>
          </div>
          <p className="cmp-foot">
            Typical fee based on the median advisory fee for a $2M portfolio reported in Kitces Research advisor fee
            studies. Individual advisor fees vary. [Placeholder: final wording to be reviewed by compliance counsel.]
          </p>
        </div>
      </div>
    </section>
  );
}
