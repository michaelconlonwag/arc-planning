// Sample visuals for the Tax planning page, as clients will see them in their plan.

export function RothConversionCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Roth conversion opportunity · 2028</div>
        <div className="pill">Recommended</div>
      </div>
      <div className="rc-amount"><b>$42,000</b><small>convert to Roth this year</small></div>
      <div className="rc-bar" aria-hidden="true">
        <i className="inc" style={{ width: "58%" }}><span>Your income</span></i>
        <i className="conv" style={{ width: "27%" }}><span>Convert</span></i>
        <i className="next" style={{ width: "15%" }} />
      </div>
      <div className="rc-scale"><span>$0</span><span className="top">Top of your current tax bracket ▲</span></div>
      <ul className="pc-list" style={{ marginTop: 16 }}>
        <li><span className="dot" style={{ background: "#0E5E5A" }} /><span className="nm">Why this year<small>Retired, but Social Security hasn&apos;t started yet</small></span></li>
        <li><span className="dot" style={{ background: "#D9A441" }} /><span className="nm">What it does<small>Pays tax now at a lower rate, so future withdrawals are tax-free</small></span></li>
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const LOCATIONS = [
  { name: "Taxable brokerage", why: "Taxed every year", holds: ["Broad stock index funds", "Low turnover, few taxable payouts"] },
  { name: "Traditional IRA / 401(k)", why: "Taxed when you withdraw", holds: ["Bonds", "Income-producing investments"] },
  { name: "Roth IRA", why: "Tax-free when you withdraw", holds: ["Highest-growth stock funds", "Left to grow longest"] },
];

export function AssetLocationCard() {
  return (
    <div className="loc-grid">
      {LOCATIONS.map((l, i) => (
        <div className="loc" key={l.name}>
          <div className="loc-n">{String(i + 1).padStart(2, "0")}</div>
          <h3>{l.name}</h3>
          <div className="loc-why">{l.why}</div>
          <ul>{l.holds.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

const FEED = [
  { date: "Mar 12", title: "Harvested a loss in International Stocks", note: "Sold at a loss, bought a similar fund. You stayed invested.", amount: "$3,200" },
  { date: "Aug 5", title: "Harvested a loss in U.S. Small Companies", note: "Swapped into a similar fund for at least 31 days.", amount: "$2,450" },
  { date: "Oct 21", title: "Losses applied to this year's gains", note: "Offsets gains, with up to $3,000 against other income.", amount: "$5,650" },
];

export function HarvestFeed() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Tax-loss harvesting · This year</div>
        <div className="pill">Managed accounts</div>
      </div>
      <ul className="feed">
        {FEED.map((f) => (
          <li key={f.date}>
            <span className="feed-date">{f.date}</span>
            <span className="feed-body"><b>{f.title}</b><small>{f.note}</small></span>
            <span className="feed-amt">{f.amount}</span>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const FILING = [
  { label: "Documents gathered", note: "Pulled from what you've already shared in your plan", state: "done" },
  { label: "Flat-fee quote sent", note: "Based on last year's return and any changes", state: "done" },
  { label: "Prepared by a licensed tax pro", note: "A CPA or enrolled agent through Taxfyle", state: "now" },
  { label: "Reviewed and e-filed", note: "You approve before anything is filed", state: "next" },
];

export function TaxFilingCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Tax filing · 2026 return</div>
        <div className="pill">In progress</div>
      </div>
      <ol className="track">
        {FILING.map((f) => (
          <li key={f.label} className={f.state}>
            <span className="track-dot" aria-hidden="true" />
            <span><b>{f.label}</b><small>{f.note}</small></span>
          </li>
        ))}
      </ol>
      <div className="pc-note">Sample</div>
    </div>
  );
}
