// Sample visuals for the Insurance page, as clients will see them in their plan.
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const NEEDS = [
  { label: "Replace income until the kids are grown", amount: 900_000 },
  { label: "Pay off the mortgage", amount: 318_000 },
  { label: "College for two children", amount: 280_000 },
  { label: "Final expenses and an emergency cushion", amount: 50_000 },
];
const HAVE = [
  { label: "Savings that could be used", amount: -85_000 },
  { label: "Life insurance through work", amount: -250_000 },
];

export function LifeNeedsCard() {
  const total = [...NEEDS, ...HAVE].reduce((t, r) => t + r.amount, 0);
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Life insurance need · Jordan</div>
        <div className="pill">Needs-based</div>
      </div>
      <ul className="calc">
        {NEEDS.map((r) => <li key={r.label}><span>{r.label}</span><span>{usd(r.amount)}</span></li>)}
        {HAVE.map((r) => <li key={r.label} className="minus"><span>{r.label}</span><span>−{usd(-r.amount)}</span></li>)}
        <li className="total"><span>Additional coverage needed</span><span>{usd(total)}</span></li>
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const EXPOSED = [
  { label: "Joint brokerage", amount: 240_000 },
  { label: "Home equity", amount: 367_000 },
  { label: "Rental property equity", amount: 122_000 },
  { label: "Cash and savings", amount: 85_000 },
];

export function LiabilityCard() {
  const total = EXPOSED.reduce((t, r) => t + r.amount, 0);
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Liability coverage check</div>
        <div className="pill">Add umbrella</div>
      </div>
      <ul className="calc">
        {EXPOSED.map((r) => <li key={r.label}><span>{r.label}</span><span>{usd(r.amount)}</span></li>)}
        <li className="total"><span>Assets exposed to a claim</span><span>{usd(total)}</span></li>
      </ul>
      <div className="lc-compare">
        <div><small>Current liability coverage</small><b>$300,000</b><span className="warn-txt">Short by {usd(total - 300_000)}</span></div>
        <div className="rec"><small>Recommended</small><b>$1M umbrella</b><span>Covers what you could lose</span></div>
      </div>
      <div className="pc-note">Sample. Retirement accounts often have separate legal protection, depending on your state.</div>
    </div>
  );
}

export function AdviceCard() {
  return (
    <div className="dash advice">
      <div className="adv-zero"><b>$0</b><span>in commissions, ever</span></div>
      <ul className="pc-list">
        <li><span className="dot" style={{ background: "#0E5E5A" }} /><span className="nm">Included in your monthly fee<small>No extra cost for insurance advice</small></span></li>
        <li><span className="dot" style={{ background: "#0E5E5A" }} /><span className="nm">We don&apos;t sell policies<small>Buy from any agent or company you choose</small></span></li>
        <li><span className="dot" style={{ background: "#0E5E5A" }} /><span className="nm">No conflicts of interest<small>We&apos;re paid the same whatever you decide</small></span></li>
      </ul>
    </div>
  );
}
