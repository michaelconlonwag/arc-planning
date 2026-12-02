import ServiceShell from "@/components/services/ServiceShell";
import RetirementCard from "@/components/marketing/RetirementCard";
import Paycheck from "@/components/services/Paycheck";

export const metadata = {
  title: "Retirement planning | Arc Planning",
  description: "Know when you can retire and what your monthly paycheck will be, mapped year by year through age 90.",
};

const ICON = { width: 26, height: 26, fill: "none", stroke: "#0E5E5A", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const HELP = [
  { title: "When you can retire", body: "We find the earliest age you can comfortably stop working, and how much to save each month to stay on pace.",
    icon: <svg {...ICON}><circle cx="13" cy="13" r="9" /><path d="M13 8v5l3.5 2" /></svg> },
  { title: "Your retirement paycheck", body: "We turn your savings, Social Security, and any pension or part-time work into a steady monthly paycheck, and decide which accounts to draw from first to keep taxes low.",
    icon: <svg {...ICON}><rect x="3" y="7" width="20" height="13" rx="2" /><path d="M3 11h20M7 16h4" /></svg> },
  { title: "Social Security and pensions", body: "When to claim, how to coordinate benefits with your spouse, and which pension payout option fits your plan.",
    icon: <svg {...ICON}><path d="M13 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9.5 12.5l2.5 2.5 4.5-5" /></svg> },
  { title: "Taxes and healthcare", body: "Roth conversions in lower-tax years, required withdrawals later in life, and planning for Medicare and health costs before and after 65.",
    icon: <svg {...ICON}><path d="M13 22s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 21 11c0 6.4-8 11-8 11z" /><path d="M13 10v6M10 13h6" /></svg> },
];

export default function RetirementPage() {
  return (
    <ServiceShell
      eyebrow="Retirement planning"
      title={<>Know when you can retire, and what your <em>paycheck</em> will be.</>}
      lead="We map your retirement year by year, from today through age 90: what you'll spend, and exactly where the money will come from."
    >
      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <h2>Every year, mapped out.</h2>
            <p>
              Your plan shows each year of retirement as a bar. The dashed line is what you want to spend, rising
              with inflation. Each bar shows where that money comes from: Social Security, part-time work, pensions,
              and your savings.
            </p>
            <p>When every bar reaches the line, your spending is covered. If a year falls short, we&apos;ll see it years ahead, while there&apos;s still time to adjust.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <RetirementCard />
        </div>
      </section>

      <section className="section band-sand grain svc-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">How we help</div>
            <h2>Everything that goes into a confident retirement.</h2>
          </div>
          <div className="svc-grid">
            {HELP.map((h) => (
              <div className="svc-card" key={h.title}>
                {h.icon}
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split reverse">
          <Paycheck />
          <div>
            <h2>A paycheck, not a pile of accounts.</h2>
            <p>
              In retirement, the question isn&apos;t how much you have. It&apos;s how much you can spend each month, and
              which account it should come from.
            </p>
            <p>
              We set the order: which accounts to draw from first, which to leave growing, and when to make Roth
              conversions, so more of your money goes to you and less to taxes.
            </p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">How your savings are invested</div>
            <h2>Simple, low cost, and diversified around the world.</h2>
          </div>
          <div className="svc-points">
            <p><b>Simple first.</b> A small number of broad funds instead of dozens of products. Easy to understand, easy to keep on track.</p>
            <p><b>Low cost.</b> We favor low-fee index funds, so more of your return stays with you.</p>
            <p><b>Diversified around the world.</b> Spread across the U.S. and international markets, not tied to any one country&apos;s economy.</p>
            <p><b>Matched to your timeline.</b> Money you&apos;ll need in the next few years stays steady. Money for later is invested to grow.</p>
          </div>
        </div>
      </section>
    </ServiceShell>
  );
}
