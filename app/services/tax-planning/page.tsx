import ServiceShell from "@/components/services/ServiceShell";
import { RothConversionCard, AssetLocationCard, HarvestFeed, TaxFilingCard } from "@/components/services/TaxVisuals";

export const metadata = {
  title: "Tax planning | Arc Planning",
  description: "Roth conversions, smart account placement, and tax-loss harvesting to keep more of what you earn.",
};

export default function TaxPlanningPage() {
  return (
    <ServiceShell
      eyebrow="Tax planning"
      title={<>Keep more of what you earn, <em>now</em> and in retirement.</>}
      lead="We plan your taxes years ahead, not just at filing time: when to pay tax, which accounts hold which investments, and how to turn market dips into tax savings."
    >
      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Roth conversions</div>
            <h2>Pay tax when it&apos;s cheapest.</h2>
            <p>
              Money in a traditional IRA or 401(k) will be taxed when it comes out. Some years, often early in
              retirement before Social Security starts, your income is low enough to move some of it into a Roth IRA
              at a lower tax rate.
            </p>
            <p>We find those years, figure out how much to convert without jumping into a higher bracket, and tell you exactly when to do it. After that, the money grows and comes out tax-free.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <RothConversionCard />
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Account location</div>
            <h2>The right investment in the right account.</h2>
            <p>
              Each type of account is taxed differently. Placing each investment where it&apos;s taxed least can add
              up to real savings over time, without taking on any extra risk.
            </p>
          </div>
          <AssetLocationCard />
          <div className="svc-tag" style={{ marginTop: 22 }}>A typical setup. Yours is built around your accounts and goals.</div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split reverse">
          <HarvestFeed />
          <div>
            <div className="eyebrow">Tax-loss harvesting</div>
            <h2>Turn market dips into tax savings.</h2>
            <p>
              When an investment in a taxable account drops in value, we can sell it to lock in a loss and buy a
              similar fund right away, so you stay invested.
            </p>
            <p>That loss can offset gains elsewhere and reduce your taxes. We watch for these opportunities all year in the accounts we manage for you.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section dark grain arcs left svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Optional add-on</div>
            <h2>Want your taxes filed, too?</h2>
            <p>
              Add tax preparation and we&apos;ll have your return prepared and filed by a licensed CPA or enrolled agent
              through our partner, Taxfyle.
            </p>
            <p>
              Most of your documents are already in your plan, so there&apos;s little to gather. Each tax season you&apos;ll
              get a flat-fee quote based on last year&apos;s return and any changes, and nothing is filed until you approve it.
            </p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
          <TaxFilingCard />
        </div>
      </section>

      <section className="svc-fine">
        <div className="wrap">
          <p>
            Tax planning is based on current tax law and your situation, and works best alongside your tax
            professional. Tax preparation is provided by Taxfyle, an independent company, for a separate fee.
            Examples are for illustration only. [Placeholder: final wording, including any compensation
            arrangement with Taxfyle, to be reviewed by compliance counsel.]
          </p>
        </div>
      </section>
    </ServiceShell>
  );
}
