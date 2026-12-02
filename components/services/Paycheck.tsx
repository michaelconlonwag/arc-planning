// Sample "retirement paycheck" card, as clients will see it in the app.
const SOURCES = [
  { label: "Social Security", note: "Starts at 67", amount: 3500, color: "#D9A441" },
  { label: "Joint brokerage", note: "Drawn first", amount: 2900, color: "#0E5E5A" },
  { label: "Traditional IRA", note: "Drawn second", amount: 1933, color: "#3E8A84" },
  { label: "Roth IRA", note: "Saved for later years", amount: 0, color: "#8DBFB9" },
];

export default function Paycheck() {
  const total = SOURCES.reduce((t, s) => t + s.amount, 0);
  return (
    <div className="dash paycheck">
      <div className="dash-top">
        <div className="t">Your retirement paycheck · Age 68</div>
        <div className="pill">Monthly</div>
      </div>
      <div className="pc-total"><b>${total.toLocaleString("en-US")}</b><small>a month in retirement</small></div>
      <div className="pc-bar" aria-hidden="true">
        {SOURCES.filter((s) => s.amount).map((s) => (
          <i key={s.label} style={{ width: `${(s.amount / total) * 100}%`, background: s.color }} />
        ))}
      </div>
      <ul className="pc-list">
        {SOURCES.map((s) => (
          <li key={s.label}>
            <span className="dot" style={{ background: s.color }} />
            <span className="nm">{s.label}<small>{s.note}</small></span>
            <span className="amt">{s.amount ? "$" + s.amount.toLocaleString("en-US") : "—"}</span>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample in today&apos;s dollars</div>
    </div>
  );
}
