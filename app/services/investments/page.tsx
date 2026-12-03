import ServiceShell from "@/components/services/ServiceShell";
import { ReserveCard, PortfolioCard, AccountsCard } from "@/components/services/InvestVisuals";

export const metadata = {
  title: "Investments | Arc Planning",
  description: "Simple, low-cost, globally diversified portfolios built around the money you'll need in the next 5 to 8 years.",
};

const ICON = { width: 26, height: 26, fill: "none", stroke: "#0E5E5A", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PROVIDERS = [
  { name: "Vanguard", brand: "Vanguard ETFs", note: "Pioneered low-cost index investing for everyday investors." },
  { name: "BlackRock", brand: "iShares ETFs", note: "The world's largest asset manager, with a deep lineup of core index funds." },
  { name: "State Street", brand: "SPDR ETFs", note: "Launched the first U.S. ETF and still runs some of the most traded funds." },
];

const PRINCIPLES = [
  { title: "Simple first", body: "A small number of broad funds instead of dozens of products. Easy to understand, easy to keep on track.",
    icon: <svg {...ICON}><circle cx="13" cy="13" r="9" /><path d="M9 13h8" /></svg> },
  { title: "Low cost", body: "We favor low-fee index funds, so more of your return stays with you instead of going to fund companies.",
    icon: <svg {...ICON}><path d="M13 3v20M17.5 7.5c-1-1.3-2.6-2-4.5-2-2.5 0-4.5 1.4-4.5 3.4 0 4.6 9 2.6 9 7.2 0 2-2 3.4-4.5 3.4-1.9 0-3.6-.8-4.5-2" /></svg> },
  { title: "Diversified around the world", body: "Spread across the U.S. and international markets, so your future isn't tied to any one country's economy.",
    icon: <svg {...ICON}><circle cx="13" cy="13" r="9.5" /><path d="M3.5 13h19M13 3.5c3 3 3 16 0 19M13 3.5c-3 3-3 16 0 19" /></svg> },
  { title: "Built from your plan", body: "Your mix of stocks and bonds comes from your own withdrawals, not a generic risk score.",
    icon: <svg {...ICON}><path d="M4 21 A10 10 0 0 1 22 21" /><path d="M13 21 L18 13" /></svg> },
];

export default function InvestmentsPage() {
  return (
    <ServiceShell
      eyebrow="Investments"
      title={<>Invested simply, built around the money you&apos;ll <em>need</em>.</>}
      lead="Your portfolio starts with your plan. The money you'll draw over the next several years is kept steady, and the rest is invested to grow."
    >
      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">How we set your allocation</div>
            <h2>Your next 5 to 8 years, kept steady.</h2>
            <p>
              We look at what you&apos;ll withdraw over the next 5 to 8 years and hold that amount in high-quality
              bonds and cash. Everything beyond that is invested in stocks for long-term growth.
            </p>
            <p>
              When markets fall, the money you need soon is already set aside, so you never have to sell stocks at a
              low point to pay the bills. As years pass, we refill that reserve from your long-term investments.
            </p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <ReserveCard />
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Our philosophy</div>
            <h2>Simple, low cost, and diversified around the world.</h2>
          </div>
          <div className="svc-grid">
            {PRINCIPLES.map((p) => (
              <div className="svc-card" key={p.title}>
                {p.icon}
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split reverse">
          <PortfolioCard />
          <div>
            <div className="eyebrow">What you own</div>
            <h2>A few broad funds. Very low costs.</h2>
            <p>
              Most portfolios need only a handful of funds: stocks in the U.S. and around the world, plus bonds and
              short-term reserves for the years ahead.
            </p>
            <p>Each fund holds thousands of companies or bonds, so you&apos;re broadly diversified at a fraction of the cost of actively managed funds.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section band-teal grain arcs left svc-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Who we invest with</div>
            <h2>The largest, lowest-cost fund providers.</h2>
            <p>
              Our portfolios are built with ETFs from the three largest ETF providers in the U.S., which together
              manage most of the money invested in ETFs. Their size lets them offer some of the lowest fees in the
              industry, so more of your return stays with you.
            </p>
          </div>
          <div className="prov-grid">
            {PROVIDERS.map((p) => (
              <div className="prov" key={p.name}>
                <div className="prov-name">{p.name}</div>
                <div className="prov-brand">{p.brand}</div>
                <p>{p.note}</p>
              </div>
            ))}
          </div>
          <p className="prov-foot">
            Arc Planning is independent and is not affiliated with, or compensated by, Vanguard, BlackRock, or State Street.
          </p>
        </div>
      </section>

      <section className="section dark grain arcs svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Every account</div>
            <h2>One strategy across all your accounts.</h2>
            <p>
              We manage your eligible accounts at Altruist, an independent custodian, as part of your flat monthly
              fee. Your money stays in your name.
            </p>
            <p>
              For accounts we can&apos;t manage directly, like your workplace 401(k), we tell you exactly which funds to
              pick from your plan&apos;s menu, so everything works together.
            </p>
          </div>
          <AccountsCard />
        </div>
      </section>

      <section className="svc-fine">
        <div className="wrap">
          <p>
            Investing involves risk, including loss of principal. Diversification and holding reserves do not
            guarantee a profit or protect against loss. Examples are for illustration only.
            [Placeholder: final wording to be reviewed by compliance counsel.]
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
