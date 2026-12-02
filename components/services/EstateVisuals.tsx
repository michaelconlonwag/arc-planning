// Sample visuals for the Estate page, as clients will see them in their plan.

const BENES = [
  { acct: "Term life insurance", who: "Primary: Sam · Backup: Children's trust", ok: true, status: "Up to date" },
  { acct: "Roth IRA", who: "Primary: Sam · Backup: none", ok: false, status: "Add a backup" },
  { acct: "Old 403(b)", who: "No beneficiary on file", ok: false, status: "Needs update" },
  { acct: "Joint brokerage", who: "No transfer-on-death set", ok: false, status: "Add one" },
];

export function BeneficiaryCard() {
  const open = BENES.filter((b) => !b.ok).length;
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Beneficiary check</div>
        <div className="pill warn-pill">{open} to fix</div>
      </div>
      <ul className="pc-list">
        {BENES.map((b) => (
          <li key={b.acct}>
            <span className="dot" style={{ background: b.ok ? "#0E5E5A" : "#D9A441" }} />
            <span className="nm">{b.acct}<small>{b.who}</small></span>
            <span className={"acct-tag" + (b.ok ? " on" : "")}>{b.status}</span>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const GIVING = [
  { title: "Give investments, not cash", note: "Donate funds that have grown, and skip the capital gains tax", tag: "This year" },
  { title: "Bunch gifts with a donor-advised fund", note: "Give two years at once to get the tax deduction, then grant it out over time", tag: "Next year" },
  { title: "Give straight from your IRA", note: "After 70½, gifts from your IRA can lower your taxable income", tag: "Age 70½" },
];

export function GivingCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your giving plan · $10,000 a year</div>
        <div className="pill">Tax-smart</div>
      </div>
      <ul className="pc-list">
        {GIVING.map((g) => (
          <li key={g.title}>
            <span className="dot" style={{ background: "#0E5E5A" }} />
            <span className="nm">{g.title}<small>{g.note}</small></span>
            <span className="acct-tag on">{g.tag}</span>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}

const STEPS = [
  { label: "Guided questions answered online", note: "With your planner's help along the way", state: "done" },
  { label: "Will and trust drafted for your state", note: "Through EncorEstate Plans", state: "done" },
  { label: "Reviewed by estate planning specialists", note: "Every document is checked by a person", state: "now" },
  { label: "Signed and notarized", note: "Step-by-step signing instructions", state: "next" },
  { label: "Trust funded", note: "Home deed and accounts moved into your trust", state: "next" },
];

export function EstateTrackCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your estate plan</div>
        <div className="pill">In progress</div>
      </div>
      <ol className="track">
        {STEPS.map((s) => (
          <li key={s.label} className={s.state}>
            <span className="track-dot" aria-hidden="true" />
            <span><b>{s.label}</b><small>{s.note}</small></span>
          </li>
        ))}
      </ol>
      <div className="pc-note">Sample</div>
    </div>
  );
}
