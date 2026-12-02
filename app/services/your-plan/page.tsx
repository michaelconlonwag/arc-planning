import ServiceShell from "@/components/services/ServiceShell";
import { DashboardMock, GoalsCard, MessagesCard, LIFE_CHANGES } from "@/components/services/PlanVisuals";

export const metadata = {
  title: "Your plan, always current | Arc Planning",
  description: "A living financial plan online: your accounts, goals, and a clear checklist of what to do next, with your planner a message away.",
};

export default function YourPlanPage() {
  return (
    <ServiceShell
      eyebrow="Your plan, always current"
      title={<>A living plan, not a binder on a <em>shelf</em>.</>}
      lead="Your plan lives online. It updates as your accounts and life change, shows exactly what to do next, and keeps your planner a message away."
    >
      <section className="section svc-section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <DashboardMock />
          <div className="svc-tag" style={{ marginTop: 18 }}>A sample of your plan, as you&apos;ll see it online</div>
        </div>
      </section>

      <section className="section band-teal grain arcs svc-section">
        <div className="wrap svc-split reverse">
          <GoalsCard />
          <div>
            <div className="eyebrow">Your goals</div>
            <h2>Every goal, at a glance.</h2>
            <p>
              Retirement, college, a lake house, a new car. Each goal shows what you&apos;ve saved, when you&apos;ll
              need it, and whether you&apos;re on pace.
            </p>
            <p>If something falls behind, you&apos;ll see it right away, along with what it would take to get back on track.</p>
            <div className="svc-tag">What you&apos;ll see in your plan</div>
          </div>
        </div>
      </section>

      <section className="section svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">Your planner</div>
            <h2>A real person, a message away.</h2>
            <p>
              Have a question about a job offer, a big purchase, or something you read? Send a secure message
              anytime. Your planner knows your plan and can answer with your numbers in front of them.
            </p>
            <p>When a conversation is easier face to face, book a video meeting right from the message.</p>
          </div>
          <MessagesCard />
        </div>
      </section>

      <section className="section dark grain arcs svc-section">
        <div className="wrap svc-split">
          <div>
            <div className="eyebrow">When life changes</div>
            <h2>Your plan changes with it.</h2>
            <p>
              Tell us what happened and your planner updates your plan, so your next steps always reflect where
              you are today. And once a year, we refresh everything together.
            </p>
          </div>
          <div className="life-chips">
            {LIFE_CHANGES.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <section className="svc-fine">
        <div className="wrap">
          <p>Screens shown are samples for illustration. [Placeholder: final wording to be reviewed by compliance counsel.]</p>
        </div>
      </section>
    </ServiceShell>
  );
}
