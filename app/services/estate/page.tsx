import ServiceShell from "@/components/services/ServiceShell";
import { BeneficiaryCard, GivingCard, EstateTrackCard } from "@/components/services/EstateVisuals";

export const metadata = {
  title: "Estate planning | Arc Planning",
  description: "Beneficiary reviews, tax-smart charitable giving, and wills and trusts made simple online.",
};

export default function EstatePage() {
  return (
    <ServiceShell
      eyebrow="Estate planning"
      title={<>Make sure everything goes where you <em>want</em> it to.</>}
      lead="We review your beneficiaries, plan your charitable giving, and help you put a will or trust in place online, without the usual hassle."
    >
      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Beneficiary review</div>
            <h2>The forms that matter most.</h2>
            <p>
              Your retirement accounts and life insurance go to whoever is named on the beneficiary form, even if
              your will says something different. Outdated forms are one of the most common estate mistakes.
            </p>
            <p>We check every account and policy, flag anything missing or out of date, and walk you through fixing it.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <BeneficiaryCard />
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap svc-split reverse">
          <GivingCard />
          <div>
            <div className="eyebrow">Charitable giving</div>
            <h2>Give more, and pay less in taxes.</h2>
            <p>
              How you give can matter as much as how much. Giving investments instead of cash, grouping gifts into a
              donor-advised fund, or giving straight from your IRA later in life can stretch every dollar further.
            </p>
            <p>We build giving into your plan, so the causes you care about get more and the IRS gets less.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Wills and trusts · Optional add-on</div>
            <h2>Your estate plan, done online.</h2>
            <p>
              When you&apos;re ready for a will or trust, we can have it prepared through our partner, EncorEstate
              Plans, for a separate one-time fee. You answer guided questions online and your documents are
              prepared for your state. Every document is reviewed by estate planning specialists, and an attorney is
              available if your situation needs one.
            </p>
            <p>
              Your planner guides you through signing and funding your trust, including moving your home and
              accounts into it, so the plan actually works when it&apos;s needed.
            </p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <EstateTrackCard />
        </div>
      </section>

      <section className="svc-fine">
        <div className="wrap">
          <p>
            Arc Planning is not a law firm and does not provide legal advice. Estate documents are prepared through
            EncorEstate Plans, an independent company, for a separate fee not included in your monthly planning fee.
            Examples are for illustration only. [Placeholder: final wording, including any compensation
            arrangement with EncorEstate Plans, to be reviewed by compliance counsel.]
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
