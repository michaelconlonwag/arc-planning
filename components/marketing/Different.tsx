import { ArcMark } from "@/components/Logo";
import { PRICING, planPlusManagedMonthly, usd } from "@/lib/pricing";

// Arc vs. typical traditional wealth management.
// Keep claims general and fair (SEC Marketing Rule): describe what's typical, not every firm.
const ROWS = [
  {
    label: "How you pay",
    arc: `A flat monthly fee: ${usd(PRICING.planMonthly)} for planning, ${usd(planPlusManagedMonthly)} with investment management`,
    them: "A percentage of your investments, often around 1% a year",
  },
  {
    label: "As your wealth grows",
    arc: "Your fee stays the same",
    them: "Your fee grows with your balance",
  },
  {
    label: "Who can work with us",
    arc: "Anyone. No asset minimum",
    them: "Often requires a minimum investment",
  },
  {
    label: "How advice is paid for",
    arc: "Fee-only fiduciary. Paid only by you, never by commissions",
    them: "Some advisors also earn commissions on products they sell",
  },
  {
    label: "What's covered",
    arc: "Every piece of your financial life: retirement, taxes, insurance, estate, and goals",
    them: "Often centered on managing your investments",
  },
  {
    label: "How you meet",
    arc: "By video, from anywhere, on your schedule",
    them: "Usually in person, at the advisor's office",
  },
  {
    label: "Your time",
    arc: "Share your information online in under an hour. Meetings are spent on decisions",
    them: "Meetings often spent gathering paperwork and numbers",
  },
  {
    label: "Commitment",
    arc: "Month-to-month. Cancel anytime",
    them: "Varies by firm",
  },
];

export default function Different() {
  return (
    <section id="different" className="section dark grain arcs left">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">How we&apos;re different</div>
          <h2>Wealth management, rebuilt around you.</h2>
          <p>Advice on every part of your financial life, from a fiduciary with nothing to sell, on your schedule.</p>
        </div>

        <div className="diff" role="table" aria-label="Arc Planning compared with traditional wealth management">
          <div className="diff-row diff-head" role="row">
            <div role="columnheader" />
            <div className="diff-arc" role="columnheader">
              <span className="diff-brand"><ArcMark width={26} />Arc Planning</span>
            </div>
            <div className="diff-them" role="columnheader">Traditional wealth management</div>
          </div>
          {ROWS.map((r) => (
            <div className="diff-row" role="row" key={r.label}>
              <div className="diff-label" role="rowheader">{r.label}</div>
              <div className="diff-arc" role="cell">
                <span className="diff-mobile">Arc Planning</span>
                <span className="diff-check" aria-hidden="true" />
                {r.arc}
              </div>
              <div className="diff-them" role="cell">
                <span className="diff-mobile">Traditional</span>
                {r.them}
              </div>
            </div>
          ))}
        </div>

        <p className="diff-foot">
          Describes typical practices at traditional wealth management firms. Individual firms vary.
          [Placeholder: final wording to be reviewed by compliance counsel.]
        </p>
      </div>
    </section>
  );
}
