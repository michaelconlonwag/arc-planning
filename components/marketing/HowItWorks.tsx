const STEPS = [
  { n: "01", title: "Connect", body: "Securely link your accounts and answer a short, guided questionnaire about your goals. About 20 minutes. Your planner reviews everything before you meet." },
  { n: "02", title: "Meet your planner", body: "Build your plan together by video. Each goal gets a target, a timeline, and a monthly savings amount, so you know exactly where every dollar goes." },
  { n: "03", title: "Stay on track", body: "Your planner keeps your plan current as life changes. Message them anytime, and they'll reach out when something needs attention." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section">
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
