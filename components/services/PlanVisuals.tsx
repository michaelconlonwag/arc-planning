// Sample screens for the "Your plan, always current" page.
import CashFlowChart from "@/components/marketing/CashFlowChart";
import { TEAM } from "@/lib/team";

// Replace with the real address once it's set up.
export const PLANNER_EMAIL = "michael@arcplanning.co";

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
            <div className="am-ph">Your planner</div>
            <PlannerContact />
          </div>
        </div>
      </div>
    </div>
  );
}

// Contact card used inside the app screens: email your planner or book a meeting.
export function PlannerContact() {
  const p = TEAM[0];
  return (
    <div className="pl-contact">
      <div className="pl-who">
        <img src={p.photo} alt="" />
        <div><b>{p.name}</b><small>{p.title}</small></div>
      </div>
      <a className="pl-email" role="link" tabIndex={0}>{PLANNER_EMAIL}</a>
      {/* Will become the planner's Google Calendar booking link (Google Meet). */}
      <a className="pl-book" role="link" tabIndex={0}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
        Book a video meeting <span aria-hidden="true">↗</span>
      </a>
      <small className="pl-note">Questions anytime by email. Answered with your plan in front of us.</small>
    </div>
  );
}

// A sample email exchange with your planner.
export function EmailCard() {
  return (
    <div className="dash">
      <div className="dash-top">
        <div className="t">Email with your planner</div>
        <div className="pill">Sample</div>
      </div>
      <div className="em">
        <div className="em-h"><b>You</b><span>to {PLANNER_EMAIL}</span></div>
        <div className="em-s">Job offer and old pension</div>
        <p>I just got a job offer with a bigger 401(k) match. Should I take the pension buyout from my old job?</p>
      </div>
      <div className="em reply">
        <div className="em-h"><b>{TEAM[0].name}</b><span>Re: Job offer and old pension</span></div>
        <p>Congratulations! I&apos;ve updated your plan with the new salary and match, and I&apos;ll compare the buyout to the monthly pension. Want to talk it through by video Thursday? Here&apos;s my calendar.</p>
      </div>
    </div>
  );
}

export const LIFE_CHANGES = ["New job", "New baby", "Getting married", "Inheritance", "Buying a home", "Retiring sooner", "Selling a business", "Moving states"];

const GOALS = [
  { name: "Retire at 62", meta: "$8,500 a month through age 90", pct: 100, saved: "Spending fully covered", ok: true },
  { name: "College · Ava", meta: "2032 · $35,000 a year for 4 years", pct: 41, saved: "$58,000 of $140,000", ok: true },
  { name: "College · Leo", meta: "2035 · $35,000 a year for 4 years", pct: 18, saved: "$25,000 of $140,000", ok: true },
  { name: "Lake house", meta: "2029 · $100,000 down payment", pct: 22, saved: "$22,000 of $100,000", ok: false, note: "Add $350 a month" },
  { name: "New car", meta: "Every 8 years · $45,000", pct: 60, saved: "$27,000 of $45,000", ok: true },
];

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
              <span className="gl-name">{g.name}</span>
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
