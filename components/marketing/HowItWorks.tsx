const STEPS = [
  { n: "01", title: "Share your picture", body: "Add your accounts, upload a few documents, and tell us your goals, all online in under an hour. Your planner reviews everything before you meet." },
  { n: "02", title: "Meet your planner", body: "One focused video meeting to confirm your goals, walk through your plan, and get specific recommendations for every piece of your financial life. Not happy after it? Your first month is refunded." },
  { n: "03", title: "Put it to work", body: "Follow your personal action checklist, or let us manage your investments for you. Your planner keeps your plan current and is a message away." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section band-teal grain arcs">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">How it works</div>
          <h2>Advice that fits into your life, not the other way around.</h2>
          <p>A real planner who knows you, without the office visits or sales pitches. Meet online, on your schedule.</p>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="n">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
