import Link from "next/link";
import { PRICING, usd } from "@/lib/pricing";

const PLANNING = [
  "Your own dedicated planner",
  "A complete plan: retirement, taxes, insurance, and estate",
  "Specific recommendations for every account",
  "Unlimited secure messaging and video meetings",
  "Your plan online, always current",
];
const INVESTING = [
  "We manage your eligible accounts for you",
  "Your 5–8 year reserve kept steady and refilled",
  "Rebalancing and tax-loss harvesting",
  "Fund picks for your workplace 401(k)",
  "Never a percentage of your assets",
];

export default function Pricing() {
  const { householdAssets, typicalAdvisorRate } = PRICING.compare;
  const typicalYearly = householdAssets * typicalAdvisorRate;
  const arcYearly = PRICING.monthly * 12;
  const savings = typicalYearly - arcYearly;
  const arcBarWidth = Math.round((arcYearly / typicalYearly) * 100);

  return (
    <section id="pricing" className="section">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Pricing</div>
          <h2>One price. <br />Everything included.</h2>
          <p>Planning and investment management together, for one flat monthly fee. No tiers to compare, nothing extra to unlock.</p>
        </div>

        <div className="one-price">
          <div className="op-left">
            <div className="eyebrow">Arc Planning</div>
            <div className="price">{usd(PRICING.monthly)}<small> / month</small></div>
            <div className="term">Month-to-month · Cancel anytime</div>
            <p className="op-sub">That&apos;s {usd(arcYearly)} a year, no matter how much you have invested.</p>
            <Link href="/get-started" className="btn btn-primary btn-block">Start your plan →</Link>
            <div className="op-note">
              <b>Business owners and complex situations:</b> {usd(PRICING.complexMonthly)} / month. We&apos;ll let you know in your intro call.
            </div>
          </div>
          <div className="op-right">
            <div>
              <h3>Planning</h3>
              <ul>{PLANNING.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>Investing</h3>
              <ul>{INVESTING.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>

        <div className="op-extras">
          <div className="guarantee">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="#0E5E5A" strokeWidth="1.8" aria-hidden="true">
              <path d="M14 4 L23 8 V14 C23 19 19 23 14 25 C9 23 5 19 5 14 V8 Z" /><path d="M10 14l3 3 5-6" />
            </svg>
            <span><b>First-meeting guarantee.</b> Not happy after your first meeting with your planner? We&apos;ll refund your first month.</span>
          </div>
          <div className="addons">
            <b>Optional add-ons:</b> tax preparation and filing, and wills and trusts, each quoted separately.
          </div>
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
            <div className="cmp-label">Arc Planning<small>Flat fee, any balance</small></div>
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
