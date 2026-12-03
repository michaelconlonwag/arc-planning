// The "John & Jane Sample" demo client. Everything here is made up, for illustration only.
import CashFlowChart from "@/components/marketing/CashFlowChart";
import { TEAM } from "@/lib/team";
import { usd } from "@/lib/pricing";

const planner = TEAM[0];

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "retirement", label: "Retirement" },
  { id: "goals", label: "Goals" },
  { id: "accounts", label: "Accounts" },
  { id: "investments", label: "Investments" },
  { id: "taxes", label: "Taxes" },
  { id: "protection", label: "Insurance & estate" },
  { id: "next", label: "Next steps" },
];

// Balance sheet
const ASSETS = [
  { group: "Banking", items: [["Joint checking", 18_000], ["High-yield savings", 62_000]] },
  { group: "Retirement", items: [["John's 401(k)", 845_000], ["Jane's 403(b)", 312_000], ["John's Roth IRA", 96_000], ["Jane's Roth IRA", 74_000]] },
  { group: "Investment", items: [["Joint brokerage (Altruist)", 410_000]] },
  { group: "Real estate", items: [["Home", 650_000]] },
] as const;
const DEBTS = [["Mortgage", 168_000], ["Auto loan", 14_000]] as const;
const totalAssets = ASSETS.reduce((s, g) => s + g.items.reduce((t, [, v]) => t + v, 0), 0);
const totalDebts = DEBTS.reduce((s, [, v]) => s + v, 0);
const netWorth = totalAssets - totalDebts;

// Investments: the next several years of withdrawals in bonds, the rest in stocks
const PORTFOLIO = 845_000 + 312_000 + 96_000 + 74_000 + 410_000;
const BONDS = 560_000;
const STOCKS = PORTFOLIO - BONDS;
const pct = (n: number) => Math.round((n / PORTFOLIO) * 100) + "%";

const GOALS = [
  { name: "Retire in 2030", meta: "John at 62, Jane at 60 · $8,300 a month through age 90", pri: "Need", pct: 100, saved: "Spending fully covered", ok: true },
  { name: "Pay off the mortgage", meta: "By 2030 · $168,000 left", pri: "Want", pct: 72, saved: "On schedule with $600 extra a month", ok: true },
  { name: "Big trip · Italy", meta: "Fall 2027 · $15,000", pri: "Want", pct: 60, saved: "$9,000 of $15,000", ok: true },
  { name: "New car", meta: "2028 · $45,000", pri: "Want", pct: 40, saved: "$18,000 of $45,000", ok: true },
  { name: "Help Emma buy a home", meta: "2029 · $50,000 gift", pri: "Wish", pct: 24, saved: "$12,000 of $50,000", ok: false, note: "Add $400 a month" },
  { name: "Charitable giving", meta: "$5,000 a year", pri: "Want", pct: 100, saved: "Funded through a donor-advised fund", ok: true },
];
const PRI_COLOR: Record<string, string> = { Need: "#0E5E5A", Want: "#D9A441", Wish: "#8DBFB9" };

const TODO = [
  { t: "Open your joint brokerage at Altruist", note: "Done Oct 2", done: true },
  { t: "Add a contingent beneficiary to Jane's 403(b)", note: "Five-minute form, link in your messages", done: false },
  { t: "Raise your umbrella policy to $1M", note: "Matches what's exposed to a claim", done: false },
  { t: "Add catch-up contributions to John's 401(k)", note: "Lowers this year's tax bill", done: false },
  { t: "Update your wills (written in 2014)", note: "Through EncorEstate, quoted separately", done: false },
];

const Section = ({ id, title, sub, children }: { id: string; title: string; sub?: string; children: React.ReactNode }) => (
  <section id={id} className="sp-sec">
    <div className="sp-sec-head">
      <h3>{title}</h3>
      {sub && <p>{sub}</p>}
    </div>
    {children}
  </section>
);

export default function SampleClient() {
  return (
    <div className="app-mock sp">
      <div className="am-bar"><span /><span /><span /><div className="am-url">app.arcplanning.co</div></div>
      <div className="sp-ribbon">Sample client · John &amp; Jane Sample are made up, for illustration only</div>
      <div className="sp-grid">
        <nav className="sp-nav" aria-label="Sample plan sections">
          <div className="sp-who"><b>John &amp; Jane Sample</b><small>Ages 58 and 56</small></div>
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>

        <div className="sp-main">
          <Section id="overview" title="Good morning, John & Jane">
            <div className="am-stats">
              <div><small>Net worth</small><b>{usd(netWorth)}</b><span className="up">+$18,400 this month</span></div>
              <div><small>Retirement in 2030</small><b>On track</b><span>Spending covered through 90</span></div>
              <div><small>Goals</small><b>5 of 6 on pace</b><span>Emma&apos;s home gift needs a boost</span></div>
              <div><small>Next meeting</small><b>Jan 14</b><span>Annual plan refresh</span></div>
            </div>
            <div className="sp-planner">
              <img src={planner.photo} alt="" />
              <div>
                <small>Your planner</small>
                <b>{planner.name}</b>
                <span>Message anytime, or book a video meeting.</span>
              </div>
            </div>
          </Section>

          <Section id="retirement" title="Retirement" sub="Monthly spending in today's dollars, planned through age 90 for both of you.">
            <div className="am-panel">
              <div className="am-ph-row">
                <div className="am-ph">Retirement cash flow · Ages 62–90</div>
                <div className="pill">Spending goal covered</div>
              </div>
              <div className="cf-wide"><CashFlowChart wide /></div>
              <div className="cf-narrow"><CashFlowChart /></div>
              <div className="legend">
                <span><i style={{ background: "#0E5E5A" }} />Portfolio</span>
                <span><i style={{ background: "#D9A441" }} />Social Security</span>
                <span><i style={{ background: "#8DBFB9" }} />John&apos;s part-time consulting</span>
                <span><i className="ln" />Spending goal</span>
              </div>
            </div>
            <div className="sp-facts">
              <div><small>Spending</small><b>$8,300 / mo</b><span>Today&apos;s dollars</span></div>
              <div><small>Social Security</small><b>Both at 67</b><span>$3,500 a month combined</span></div>
              <div><small>Part-time work</small><b>Through 64</b><span>John, about $1,700 a month</span></div>
            </div>
          </Section>

          <Section id="goals" title="Goals" sub="Everything you're planning for, and whether you're on pace.">
            <ul className="goal-list sp-goals">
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
          </Section>

          <Section id="accounts" title="Accounts" sub="Your balance sheet, kept up to date.">
            <div className="sp-bs">
              <div className="am-panel">
                <div className="am-ph-row"><div className="am-ph">What you own</div><b className="sp-sum">{usd(totalAssets)}</b></div>
                {ASSETS.map((g) => (
                  <div key={g.group} className="sp-grp">
                    <div className="sp-grp-h">{g.group}</div>
                    {g.items.map(([n, v]) => <div key={n} className="sp-row"><span>{n}</span><span>{usd(v)}</span></div>)}
                  </div>
                ))}
              </div>
              <div>
                <div className="am-panel">
                  <div className="am-ph-row"><div className="am-ph">What you owe</div><b className="sp-sum">{usd(totalDebts)}</b></div>
                  {DEBTS.map(([n, v]) => <div key={n} className="sp-row"><span>{n}</span><span>{usd(v)}</span></div>)}
                </div>
                <div className="sp-nw">
                  <small>Net worth</small>
                  <b>{usd(netWorth)}</b>
                </div>
              </div>
            </div>
          </Section>

          <Section id="investments" title="Investments" sub="Simple, low-cost, and globally diversified, managed as one portfolio across your accounts.">
            <div className="sp-alloc">
              <div className="sp-alloc-bar">
                <i style={{ width: pct(BONDS), background: "#8DBFB9" }} />
                <i style={{ width: pct(STOCKS), background: "#0E5E5A" }} />
              </div>
              <div className="sp-alloc-legend">
                <div><i style={{ background: "#8DBFB9" }} /><span><b>Bonds · {usd(BONDS)} ({pct(BONDS)})</b><small>Covers your withdrawals from 62 through 68, so a market drop never forces you to sell stocks.</small></span></div>
                <div><i style={{ background: "#0E5E5A" }} /><span><b>Stocks · {usd(STOCKS)} ({pct(STOCKS)})</b><small>U.S. and international, for the years further out.</small></span></div>
              </div>
            </div>
            <div className="sp-facts">
              <div><small>Total managed</small><b>{usd(PORTFOLIO)}</b><span>Across 5 accounts</span></div>
              <div><small>Average fund cost</small><b>0.05%</b><span>A year, paid to the funds</span></div>
              <div><small>Last rebalanced</small><b>Nov 18</b><span>Checked every month</span></div>
            </div>
          </Section>

          <Section id="taxes" title="Taxes" sub="Ways your planner is lowering your lifetime tax bill.">
            <div className="sp-list">
              <div><b>Roth conversions, 2030–2034</b><span>About $60,000 a year in the low-tax years between retiring and Social Security.</span><em className="acct-tag on">Planned</em></div>
              <div><b>Bonds in your 401(k)s, stocks in your brokerage</b><span>Puts each investment where it&apos;s taxed least.</span><em className="acct-tag on">Done</em></div>
              <div><b>Tax-loss harvesting</b><span>$8,400 in losses captured this year to offset future gains.</span><em className="acct-tag on">Ongoing</em></div>
              <div><b>Giving through a donor-advised fund</b><span>Bunches two years of gifts so you can itemize.</span><em className="acct-tag on">Done</em></div>
            </div>
          </Section>

          <Section id="protection" title="Insurance & estate" sub="Reviewed with no commissions, so the advice is just advice.">
            <div className="sp-list">
              <div><b>Life insurance</b><span>Your savings already cover Jane&apos;s needs. No new policy needed.</span><em className="acct-tag on">Covered</em></div>
              <div><b>Umbrella liability</b><span>$500,000 today; about $1M is exposed to a claim.</span><em className="acct-tag">Raise to $1M</em></div>
              <div><b>Beneficiaries</b><span>All accounts reviewed. Jane&apos;s 403(b) is missing a contingent beneficiary.</span><em className="acct-tag">1 to fix</em></div>
              <div><b>Wills and trust</b><span>Written in 2014, before you moved states.</span><em className="acct-tag">Update</em></div>
            </div>
          </Section>

          <Section id="next" title="Next steps">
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
                <div className="msg me"><b>Jane</b>We&apos;re thinking about moving the Italy trip up to spring. Is that okay?</div>
                <div className="msg them"><b>{planner.name}</b>Yes! I moved it in your plan. You&apos;re still on pace, and it doesn&apos;t touch your retirement.</div>
                <div className="msg me"><b>John</b>Great news. See you in January.</div>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
