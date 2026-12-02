import { TEAM } from "@/lib/team";

export default function Team() {
  const lead = TEAM[0];
  return (
    <section id="team" className="section band-sand grain">
      <div className="wrap team">
        <div className="team-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.photo} alt={`${lead.name}, ${lead.title}`} width={900} height={900} />
          <svg className="team-arc" viewBox="0 0 34 20" aria-hidden="true">
            <path d="M3 18 A14 14 0 0 1 31 18" fill="none" stroke="#0E5E5A" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="31" cy="18" r="1.8" fill="#D9A441" />
          </svg>
        </div>
        <div>
          <div className="eyebrow">Meet your planner</div>
          <h2>A real person, in your corner.</h2>
          <div className="team-name">
            {lead.name}{lead.credentials.length ? `, ${lead.credentials.join(", ")}` : ""}
            <small>{lead.title}</small>
          </div>
          <p className="team-bio">{lead.bio}</p>
          <div className="team-chips">
            <span>Fee-only fiduciary</span>
            <span>No commissions</span>
            <span>Meets by video, anywhere</span>
          </div>
        </div>
      </div>
    </section>
  );
}
