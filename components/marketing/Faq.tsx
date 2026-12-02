const QUESTIONS = [
  { q: "Will I work with a real person?", a: "Always. You'll have your own dedicated planner who knows your situation, not a call center or a chatbot. You'll meet by video to build your plan, check in as often as you need, and message them anytime. Our technology handles the paperwork behind the scenes so your planner can focus on you." },
  { q: "Do you manage my investments?", a: "If you choose Arc Plan + Managed, yes. We manage eligible accounts on a discretionary basis for a flat $200 a month on top of your plan, regardless of balance. Your accounts stay in your name at an independent custodian, and we can't transfer money out of them. The only withdrawal we can make is our agreed fee. For accounts we can't manage directly, like most workplace 401(k)s, we give you specific recommendations to put in place yourself." },
  { q: "What does \"fee-only fiduciary\" mean?", a: "We're legally required to act in your best interest. We're paid only by you, never by commissions or product sales, so there's no conflict in what we recommend." },
  { q: "How am I billed?", a: "Monthly, with no long-term contract. Your first month is charged when you sign up, and if you're not happy after your first meeting with your planner, we'll refund it. After that, Plan clients pay by card or bank transfer. If we manage your investments, your fee is deducted monthly from your taxable account at the custodian, never from an IRA or other retirement account. If you only have retirement accounts with us, you'll pay by card or bank transfer instead." },
  { q: "Is there an asset minimum?", a: "No. Arc Planning is built for people at every stage, whether you're paying off student loans or planning your retirement income." },
  { q: "How is my data protected?", a: "Linked outside accounts are read-only and encrypted. Managed accounts are held by an independent custodian, not by us. We never sell your data." },
];

export default function Faq() {
  return (
    <section id="faq" className="section" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">FAQ</div>
          <h2>Questions, answered.</h2>
        </div>
        <div className="faq">
          {QUESTIONS.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
