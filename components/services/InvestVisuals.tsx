// Sample visuals for the Investments page, as clients will see them in their plan.
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const YEARS = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034];
const WITHDRAWAL = 40000; // 8 years x $40k = $320k = 20% of $1.6M
const TOTAL = 1_600_000;

export function ReserveCard() {
  const reserve = WITHDRAWAL * YEARS.length;
  const growth = TOTAL - reserve;
  // Allocations are always a multiple of 10%, from 50/50 to 100% stocks.
  const reservePct = Math.min(50, Math.round((reserve / TOTAL) * 10) * 10);
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your allocation · Built from your withdrawals</div>
        <div className="pill">{100 - reservePct}% stocks · {reservePct}% bonds</div>
      </div>
      <div className="rs-years">
        {YEARS.map((y) => (
          <div className="rs-year" key={y}><small>{y}</small><b>{usd(WITHDRAWAL / 1000)}k</b></div>
        ))}
        <div className="rs-year later"><small>2035+</small><b>Growth</b></div>
      </div>
      <div className="rs-bar" aria-hidden="true">
        <i className="bonds" style={{ width: `${reservePct}%` }} />
        <i className="stocks" style={{ width: `${100 - reservePct}%` }} />
      </div>
      <ul className="pc-list" style={{ marginTop: 14 }}>
        <li><span className="dot" style={{ background: "#8DBFB9" }} /><span className="nm">Steady reserve<small>Next 8 years of withdrawals, in bonds and cash</small></span><span className="amt">{usd(reserve)}</span></li>
        <li><span className="dot" style={{ background: "#0E5E5A" }} /><span className="nm">Long-term growth<small>Everything else, in stocks around the world</small></span><span className="amt">{usd(growth)}</span></li>
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const FUNDS = [
  { name: "U.S. stock index fund", pct: 50, color: "#0E5E5A" },
  { name: "International stock index fund", pct: 30, color: "#3E8A84" },
  { name: "U.S. bond index fund", pct: 20, color: "#8DBFB9" },
];

export function PortfolioCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your portfolio</div>
        <div className="pill">80% stocks · 20% bonds</div>
      </div>
      <div className="pc-bar" aria-hidden="true">
        {FUNDS.map((f) => <i key={f.name} style={{ width: `${f.pct}%`, background: f.color }} />)}
      </div>
      <ul className="pc-list">
        {FUNDS.map((f) => (
          <li key={f.name}><span className="dot" style={{ background: f.color }} /><span className="nm">{f.name}</span><span className="amt">{f.pct}%</span></li>
        ))}
      </ul>
      <div className="pf-stats">
        <div><small>Stocks outside the U.S.</small><b>38% of stocks</b></div>
        <div><small>Average fund cost</small><b>0.05% a year</b></div>
      </div>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const ACCOUNTS = [
  { name: "Joint brokerage", where: "Altruist", status: "We manage", managed: true },
  { name: "Roth IRA", where: "Altruist", status: "We manage", managed: true },
  { name: "401(k)", where: "Your employer's plan", status: "Fund picks from your plan's menu", managed: false },
  { name: "Old 403(b)", where: "Previous employer", status: "Reviewed with you", managed: false },
];

export function AccountsCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your accounts</div>
        <div className="pill">One strategy</div>
      </div>
      <ul className="pc-list">
        {ACCOUNTS.map((a) => (
          <li key={a.name}>
            <span className="dot" style={{ background: a.managed ? "#0E5E5A" : "#D9A441" }} />
            <span className="nm">{a.name}<small>{a.where}</small></span>
            <span className={"acct-tag" + (a.managed ? " on" : "")}>{a.status}</span>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}
