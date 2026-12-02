import Link from "next/link";
import Logo from "@/components/Logo";

export function ClosingCta() {
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="cta">
          <h2>Start your arc.</h2>
          <p>A complete financial plan, optional investment management, and a planner in your corner. All at flat fees.</p>
          <Link href="/get-started" className="btn">Get started →</Link>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <Logo size={30} />
          <div className="foot-links">
            <a href="#">Form ADV</a><a href="#">Form CRS</a><a href="#">Privacy</a><a href="#">Contact</a>
          </div>
        </div>
        <p className="disclose">
          Arc Planning, LLC is a registered investment adviser. Registration does not imply a certain level of skill or
          training. Information on this site is for general educational purposes and is not personalized investment,
          tax, or legal advice. [Placeholder: final disclosure language to be reviewed by compliance counsel.]
        </p>
        <p style={{ marginTop: 16 }}>© {new Date().getFullYear()} Arc Planning, LLC · arcplanning.co</p>
      </div>
    </footer>
  );
}
