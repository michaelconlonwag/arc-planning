import Link from "next/link";

const ICON = { width: 28, height: 28, fill: "none", stroke: "#0E5E5A", strokeWidth: 1.6 } as const;

// Each service card. Add `href` once that service has its own page.
const SERVICES = [
  { title: "Retirement", href: "/services/retirement", body: "When you can retire, how much to save, and how to draw income efficiently.", icon: <svg {...ICON}><path d="M4 22 A10 10 0 0 1 24 22" /><path d="M14 22 L19 14" /></svg> },
  { title: "Tax planning", href: "/services/tax-planning", body: "Roth conversions, smart account placement, and tax-loss harvesting to keep more of what you earn.", icon: <svg {...ICON}><rect x="5" y="4" width="18" height="20" rx="2" /><path d="M9 10h10M9 15h10M9 20h6" /></svg> },
  { title: "Investments", href: "/services/investments", body: "Simple, low-cost portfolios diversified around the world, built around the money you'll need. We can manage them for you, and guide your 401(k) too.", icon: <svg {...ICON}><path d="M4 24V12M11 24V6M18 24V15M25 24V9" /></svg> },
  { title: "Insurance", href: "/services/insurance", body: "Life, disability, and liability coverage reviewed so the right protection is in place. We don't sell insurance or earn commissions, so our only goal is getting you the right coverage.", icon: <svg {...ICON}><path d="M14 4 L23 8 V14 C23 19 19 23 14 25 C9 23 5 19 5 14 V8 Z" /></svg> },
  { title: "Estate", href: "/services/estate", body: "Beneficiary reviews, tax-smart charitable giving, and wills and trusts made simple online.", icon: <svg {...ICON}><path d="M5 12 L14 5 L23 12 V24 H5 Z" /><path d="M11 24v-7h6v7" /></svg> },
  { title: "Your plan, always current", href: "/services/your-plan", body: "Your plan lives online with your accounts, goals, and a clear checklist of what to do next. Your planner is a message away.", icon: <svg {...ICON}><rect x="4" y="5" width="20" height="16" rx="2" /><path d="M4 10h20M9 15l2.5 2.5L17 13" /></svg> },
];

export default function Included() {
  return (
    <section id="included" className="section band-mist grain arcs on-light">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">What&apos;s included</div>
          <h2>Comprehensive planning. Every piece, connected.</h2>
          <p>Your entire financial picture, covered by flat monthly fees.</p>
        </div>
        <div className="features">
          {SERVICES.map((s) => {
            const inner = (
              <>
                {s.icon}
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.href && <span className="feature-more">Learn more <span aria-hidden="true">→</span></span>}
              </>
            );
            return s.href ? (
              <Link href={s.href} className="feature is-link" key={s.title}>{inner}</Link>
            ) : (
              <div className="feature" key={s.title}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
