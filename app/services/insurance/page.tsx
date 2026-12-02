import ServiceShell from "@/components/services/ServiceShell";
import { AdviceCard, LifeNeedsCard, LiabilityCard } from "@/components/services/InsuranceVisuals";

export const metadata = {
  title: "Insurance | Arc Planning",
  description: "Unbiased insurance advice included in your monthly fee. We don't sell insurance or earn commissions.",
};

const ICON = { width: 26, height: 26, fill: "none", stroke: "#0E5E5A", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const COVERAGE = [
  { title: "Life", body: "Sized to what your family would need, minus what you already have.", icon: <svg {...ICON}><path d="M13 22s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 21 11c0 6.4-8 11-8 11z" /></svg> },
  { title: "Disability", body: "Protecting your paycheck if you can't work, including what your employer already provides.", icon: <svg {...ICON}><rect x="3" y="7" width="20" height="13" rx="2" /><path d="M3 11h20" /></svg> },
  { title: "Long-term care", body: "Whether to insure it, self-fund it, or plan for it another way.", icon: <svg {...ICON}><path d="M4 12 L13 5 L22 12 V22 H4 Z" /><path d="M13 11v6M10 14h6" /></svg> },
  { title: "Home and auto", body: "Liability limits that match what you own, and deductibles that fit your savings.", icon: <svg {...ICON}><path d="M4 17h18v-4l-2.5-5h-13L4 13z" /><circle cx="8" cy="18" r="1.8" /><circle cx="18" cy="18" r="1.8" /></svg> },
  { title: "Umbrella", body: "Extra liability coverage sized to the assets you could lose in a lawsuit.", icon: <svg {...ICON}><path d="M3 12a10 10 0 0 1 20 0z" /><path d="M13 12v8a2 2 0 0 1-4 0" /></svg> },
];

export default function InsurancePage() {
  return (
    <ServiceShell
      eyebrow="Insurance"
      title={<>The right protection, from advice you can <em>trust</em>.</>}
      lead="We review every policy you have and tell you what you actually need. We don't sell insurance or earn commissions, so the advice is included in your monthly fee, with no conflicts of interest."
    >
      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Advice, not sales</div>
            <h2>We&apos;re never paid to sell you a policy.</h2>
            <p>
              Many insurance recommendations come from someone who earns a commission when you buy. We don&apos;t.
              Insurance advice is part of the planning you already pay for each month.
            </p>
            <p>
              We&apos;re paid the same whether you buy more coverage, less, or none at all, so our only goal is getting
              you the right protection. When you&apos;re ready to buy, you can use any agent or company you choose.
            </p>
          </div>
          <AdviceCard />
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap svc-split reverse">
          <LifeNeedsCard />
          <div>
            <div className="eyebrow">Life insurance</div>
            <h2>Based on what your family would need.</h2>
            <p>
              We add up what your family would need if you weren&apos;t here: replacing your income, paying off the
              mortgage, college, and other goals.
            </p>
            <p>Then we subtract what you already have, like savings and coverage through work. The difference is how much you need, no more and no less.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Liability and umbrella</div>
            <h2>Sized to what you could lose.</h2>
            <p>
              If you&apos;re sued after a car accident or an injury at your home, your coverage pays first. Beyond that,
              your savings, home equity, and other assets could be at risk.
            </p>
            <p>
              We add up the assets exposed to a claim, like taxable investments, home equity, and rental property, and
              recommend home, auto, and umbrella coverage to match.
            </p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <LiabilityCard />
        </div>
      </section>

      <section className="section dark grain arcs left svc-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">What we review</div>
            <h2>Every policy, in one place.</h2>
          </div>
          <div className="cov-grid">
            {COVERAGE.map((c) => (
              <div className="svc-card" key={c.title}>
                {c.icon}
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-fine">
        <div className="wrap">
          <p>
            Arc Planning does not sell insurance or receive commissions. Recommendations are based on the information
            you provide. Laws protecting assets from claims vary by state; consult an attorney for legal advice.
            Examples are for illustration only. [Placeholder: final wording to be reviewed by compliance counsel.]
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
