// Sample screens for the "Your plan, always current" page.
import CashFlowChart from "@/components/marketing/CashFlowChart";

const TODO = [
  { t: "Update beneficiaries on your Roth IRA", note: "Done Nov 14", done: true },
  { t: "Raise your 401(k) to 10%", note: "Captures your full employer match", done: false },
  { t: "Add a $1M umbrella policy", note: "Covers assets exposed to a claim", done: false },
  { t: "Convert $42,000 to Roth in January", note: "Your lower-tax window", done: false },
];

export function DashboardMock() {
  return (
    <div className="app-mock">
      <div className="am-bar"><span /><span /><span /><div className="am-url">app.arcplanning.co</div></div>
      <div className="am-body">
        <div className="am-head">
          <div><small>Good morning, Jordan</small><h3>Your plan</h3></div>
          <div className="am-sync">● Accounts updated today</div>
        </div>
        <div className="am-stats">
          <div><small>Net worth</small><b>$1,824,500</b><span className="up">+$14,200 this month</span></div>
          <div><small>Retirement at 62</small><b>On track</b><span>Spending covered through 90</span></div>
          <div><small>Goals</small><b>4 of 5 on pace</b><span>Lake house needs attention</span></div>
          <div><small>Next meeting</small><b>Jan 14</b><span>Annual plan refresh</span></div>
        </div>
        <div className="am-panel am-report">
          <div className="am-ph-row">
            <div className="am-ph">Retirement cash flow · Ages 62–90</div>
            <div className="pill">Spending goal covered</div>
          </div>
          <div className="cf-wide"><CashFlowChart wide /></div>
          <div className="cf-narrow"><CashFlowChart /></div>
          <div className="legend">
            <span><i style={{ background: "#0E5E5A" }} />Portfolio</span>
            <span><i style={{ background: "#D9A441" }} />Social Security</span>
            <span><i style={{ background: "#8DBFB9" }} />Part-time income</span>
            <span><i className="ln" />Spending goal</span>
          </div>
        </div>
        <div className="am-cols">
          <div className="am-panel">
            <div className="am-ph">What to do next</div>
            <ul className="todo">
              {TODO.map((x) => (
                <li key={x.t} className={x.done ? "done" : ""}>
                  <span className="todo-box" aria-hidden="true" />
                  <span><b>{x.t}</b><small>{x.note}</small></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="am-panel">
            <div className="am-ph">Messages</div>
            <div className="msg them"><b>Your planner</b>Your Roth conversion window opens in January. I&apos;ve added it to your checklist.</div>
            <div className="msg me"><b>You</b>Perfect, thank you! Anything I need to sign?</div>
            <div className="msg them"><b>Your planner</b>Nope, I&apos;ll send the steps that week.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MessagesCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Messages with your planner</div>
        <div className="pill">Secure messaging</div>
      </div>
      <div className="msg me"><b>You</b>I just got a job offer with a bigger 401(k) match. Should I take the pension buyout from my old job?</div>
      <div className="msg them"><b>Your planner</b>Congratulations! Let&apos;s look at both. I&apos;ve updated your plan with the new salary and match, and I&apos;ll compare the buyout to the monthly pension.</div>
      <div className="msg them"><b>Your planner</b>Want to talk it through by video Thursday? Here&apos;s my calendar.</div>
      <div className="pc-note">Sample</div>
    </div>
  );
}

export const LIFE_CHANGES = ["New job", "New baby", "Getting married", "Inheritance", "Buying a home", "Retiring sooner", "Selling a business", "Moving states"];

const GOALS = [
  { name: "Retire at 62", meta: "$8,500 a month through age 90", pri: "Need", pct: 100, saved: "Spending fully covered", ok: true },
  { name: "College · Ava", meta: "2032 · $35,000 a year for 4 years", pri: "Want", pct: 41, saved: "$58,000 of $140,000", ok: true },
  { name: "College · Leo", meta: "2035 · $35,000 a year for 4 years", pri: "Want", pct: 18, saved: "$25,000 of $140,000", ok: true },
  { name: "Lake house", meta: "2029 · $100,000 down payment", pri: "Wish", pct: 22, saved: "$22,000 of $100,000", ok: false, note: "Add $350 a month" },
  { name: "New car", meta: "Every 8 years · $45,000", pri: "Want", pct: 60, saved: "$27,000 of $45,000", ok: true },
];
const PRI_COLOR: Record<string, string> = { Need: "#0E5E5A", Want: "#D9A441", Wish: "#8DBFB9" };

export function GoalsCard() {
  const onPace = GOALS.filter((g) => g.ok).length;
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Your goals</div>
        <div className="pill">{onPace} of {GOALS.length} on pace</div>
      </div>
      <ul className="goal-list">
        {GOALS.map((g) => (
          <li key={g.name}>
            <div className="gl-top">
              <span className="gl-name"><i style={{ background: PRI_COLOR[g.pri] }} />{g.name}<em>{g.pri}</em></span>
              <span className={"acct-tag" + (g.ok ? " on" : "")}>{g.ok ? "On pace" : g.note}</span>
            </div>
            <div className="gl-meta">{g.meta}</div>
            <div className="gl-bar"><i style={{ width: `${g.pct}%`, background: g.ok ? "#0E5E5A" : "#D9A441" }} /></div>
            <div className="gl-saved">{g.saved}</div>
          </li>
        ))}
      </ul>
      <div className="pc-note">Sample</div>
    </div>
  );
}
