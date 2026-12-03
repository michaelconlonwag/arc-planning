"use client";
// Get started: client-driven sign-up, one step at a time.
// TEST MODE: nothing typed here is saved or sent anywhere yet.

import { useEffect, useState } from "react";
import {
  STEPS, STATES, MARITAL, FILING, EMPLOYMENT, HEARD, type Onboarding, type Person, type Errors,
  emptyOnboarding, emptyPerson, checkStep, formatMoney, formatPhone, formatDate, digits,
} from "@/lib/onboarding";
import { DocsStep, PayStep } from "./Steps45";

const BUILT = 5; // steps 1–5 are built; 6–7 come next

export default function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [o, setO] = useState<Onboarding>(emptyOnboarding);
  const [errors, setErrors] = useState<Errors>({});

  // Once errors are showing, re-check as the client fixes things so messages clear right away.
  useEffect(() => {
    setErrors((prev) => (Object.keys(prev).length ? checkStep(step, o) : prev));
  }, [o, step]);

  const set = (patch: Partial<Onboarding>) => setO((prev) => ({ ...prev, ...patch }));
  const setPerson = (who: "you" | "spouse", patch: Partial<Person>) =>
    setO((prev) => ({ ...prev, [who]: { ...prev[who], ...patch } }));

  const go = (n: number) => { setStep(n); setErrors({}); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const next = () => {
    const e = checkStep(step, o);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector(".ob-field.bad input, .ob-field.bad select, .ob-bad")?.scrollIntoView({ behavior: "smooth", block: "center" }));
      return;
    }
    go(step + 1);
  };

  const err = (k: string) => errors[k];
  const pct = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <div className="ob">
      <header className="ob-head">
        <a href="/" className="logo" aria-label="Arc Planning home">
          <svg width="32" height="19" viewBox="0 0 34 20" aria-hidden="true"><path d="M3 18 A14 14 0 0 1 31 18" fill="none" stroke="#0E5E5A" strokeWidth="3.5" strokeLinecap="round" /><circle cx="31" cy="18" r="2.6" fill="#D9A441" /></svg>
          <span className="wm-arc">Arc</span>
        </a>
        <div className="ob-count">Step {Math.min(step + 1, STEPS.length)} of {STEPS.length} · {STEPS[Math.min(step, STEPS.length - 1)]}</div>
      </header>
      <div className="ob-progress"><i style={{ width: `${pct}%` }} /></div>
      <div className="ob-test">Test mode: nothing you type here is saved.</div>

      <main className="ob-main">
        {step === 0 && (
          <section>
            <div className="eyebrow">Create your account</div>
            <h1>Let&apos;s get you set up.</h1>
            <p className="ob-sub">A few minutes to start. You can save and come back anytime.</p>
            <div className="ob-card">
              <div className="ob-row">
                <Text label="First name" v={o.you.firstName} on={(v) => setPerson("you", { firstName: v })} e={err("you.firstName")} auto="given-name" />
                <Text label="Last name" v={o.you.lastName} on={(v) => setPerson("you", { lastName: v })} e={err("you.lastName")} auto="family-name" />
              </div>
              <Text label="Email" type="email" v={o.you.email} on={(v) => setPerson("you", { email: v })} e={err("you.email")} auto="email" hint="This is how you'll sign in." />
              <Text label="Password" type="password" v={o.password} on={(v) => set({ password: v })} e={err("password")} auto="new-password" hint="At least 10 characters." />
            </div>
            <Nav next={next} />
          </section>
        )}

        {step === 1 && (
          <section>
            <div className="eyebrow">About you</div>
            <h1>Tell us about your household.</h1>
            <p className="ob-sub">The basics your planner needs. We never ask for your Social Security number here.</p>

            <div className="ob-card">
              <div className="ob-label">You</div>
              <div className="ob-row">
                <Text label="Date of birth" v={o.you.dob} on={(v) => setPerson("you", { dob: formatDate(v) })} e={err("you.dob")} ph="MM/DD/YYYY" mode="numeric" auto="bday" />
                <Text label="Mobile phone" type="tel" v={o.phone} on={(v) => set({ phone: formatPhone(v) })} e={err("phone")} ph="(555) 555-0123" auto="tel-national" />
              </div>
              <Text label="Street address" v={o.street} on={(v) => set({ street: v })} e={err("street")} auto="address-line1" />
              <Text label="Apartment, suite, etc. (optional)" v={o.unit} on={(v) => set({ unit: v })} auto="address-line2" />
              <div className="ob-row three">
                <Text label="City" v={o.city} on={(v) => set({ city: v })} e={err("city")} auto="address-level2" />
                <Select label="State" v={o.state} on={(v) => set({ state: v })} e={err("state")} options={STATES} ph="State" />
                <Text label="ZIP code" v={o.zip} on={(v) => set({ zip: digits(v).slice(0, 5) })} e={err("zip")} mode="numeric" auto="postal-code" />
              </div>
              <Choice label="Are you a U.S. citizen?" v={o.you.citizen} on={(v) => setPerson("you", { citizen: v as Person["citizen"] })} e={err("you.citizen")}
                options={[["yes", "Yes"], ["no", "No"]]} />
              {o.you.citizen === "no" && <div className="ob-note">No problem. Your planner will ask a few questions about your Social Security eligibility.</div>}
              <Select label="Marital status" v={o.maritalStatus} on={(v) => set({ maritalStatus: v, household: v === "Married" || v === "Domestic partnership" ? "couple" : o.household })} e={err("maritalStatus")} options={MARITAL} ph="Choose one" />
            </div>

            <div className="ob-card">
              <Choice label="Who's this plan for?" v={o.household} on={(v) => set({ household: v as Onboarding["household"] })}
                options={[["single", "Just me"], ["couple", "Me and my spouse or partner"]]} />
              {o.household === "couple" && (
                <div className="ob-sub-card">
                  <div className="ob-label">Your spouse or partner</div>
                  <div className="ob-row">
                    <Text label="First name" v={o.spouse.firstName} on={(v) => setPerson("spouse", { firstName: v })} e={err("spouse.firstName")} />
                    <Text label="Last name" v={o.spouse.lastName} on={(v) => setPerson("spouse", { lastName: v })} e={err("spouse.lastName")} />
                  </div>
                  <div className="ob-row">
                    <Text label="Date of birth" v={o.spouse.dob} on={(v) => setPerson("spouse", { dob: formatDate(v) })} e={err("spouse.dob")} ph="MM/DD/YYYY" mode="numeric" />
                    <Text label="Email" type="email" v={o.spouse.email} on={(v) => setPerson("spouse", { email: v })} e={err("spouse.email")} />
                  </div>
                  <div className="ob-hint" style={{ marginTop: -6, marginBottom: 14 }}>We&apos;ll email them an invite to set up their own login.</div>
                  <Choice label="Are they a U.S. citizen?" v={o.spouse.citizen} on={(v) => setPerson("spouse", { citizen: v as Person["citizen"] })} e={err("spouse.citizen")}
                    options={[["yes", "Yes"], ["no", "No"]]} />
                </div>
              )}

              <div className="ob-label" style={{ marginTop: 6 }}>Children or other dependents</div>
              {o.dependents.length === 0 && <p className="ob-hint" style={{ marginBottom: 10 }}>None added.</p>}
              {o.dependents.map((d, i) => (
                <div className="ob-dep" key={i}>
                  <Text label="First name" v={d.name} e={err(`dep.${i}.name`)} on={(v) => set({ dependents: o.dependents.map((x, j) => (j === i ? { ...x, name: v } : x)) })} />
                  <Text label="Age" v={d.age} mode="numeric" e={err(`dep.${i}.age`)} on={(v) => set({ dependents: o.dependents.map((x, j) => (j === i ? { ...x, age: digits(v).slice(0, 2) } : x)) })} />
                  <button type="button" className="ob-x" aria-label="Remove" onClick={() => set({ dependents: o.dependents.filter((_, j) => j !== i) })}>×</button>
                </div>
              ))}
              <button type="button" className="ob-add" onClick={() => set({ dependents: [...o.dependents, { name: "", age: "" }] })}>+ Add a dependent</button>
            </div>
            <Nav back={() => go(0)} next={next} />
          </section>
        )}

        {step === 2 && (
          <section>
            <div className="eyebrow">Work and income</div>
            <h1>What you do for work.</h1>
            <p className="ob-sub">Rough numbers are fine. You can update them anytime.</p>
            <WorkCard title="You" p={o.you} k="you" err={err} on={(patch) => setPerson("you", patch)} />
            {o.household === "couple" && (
              <WorkCard title={o.spouse.firstName || "Your spouse or partner"} p={o.spouse} k="spouse" err={err} on={(patch) => setPerson("spouse", patch)} />
            )}
            <div className="ob-card">
              <Select label="Tax filing status" v={o.filingStatus} on={(v) => set({ filingStatus: v })} e={err("filingStatus")} options={FILING} ph="Choose one" hint="From your most recent tax return." />
              <Select label="How did you hear about us? (optional)" v={o.heardFrom} on={(v) => set({ heardFrom: v })} options={HEARD} ph="Choose one" />
            </div>
            <Nav back={() => go(1)} next={next} />
          </section>
        )}

        {step === 3 && (
          <section>
            <div className="eyebrow">Documents and signature</div>
            <h1>The fine print, made simple.</h1>
            <p className="ob-sub">Review our disclosures, then sign your agreement. It takes about five minutes.</p>
            <DocsStep o={o} set={set} err={err} />
            <Nav back={() => go(2)} next={next} />
          </section>
        )}

        {step === 4 && (
          <section>
            <div className="eyebrow">Your first month</div>
            <h1>Start your plan.</h1>
            <p className="ob-sub">One flat price, everything included.</p>
            <PayStep o={o} set={set} err={err} />
            <Nav back={o.paidAt ? undefined : () => go(3)} next={o.paidAt ? next : undefined} />
          </section>
        )}

        {step >= BUILT && (
          <section>
            <div className="eyebrow">Nice work, {o.you.firstName || "there"}</div>
            <h1>That&apos;s the first part done.</h1>
            <p className="ob-sub">Here&apos;s what comes next. These steps are being built now.</p>
            <ol className="ob-next">
              {STEPS.map((s, i) => (
                <li key={s} className={i < BUILT ? "done" : ""}>
                  <span className="n">{i < BUILT ? "✓" : i + 1}</span>
                  <span>
                    <b>{s}</b>
                    <small>{NEXT_NOTES[i]}</small>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>
    </div>
  );
}

const NEXT_NOTES = [
  "Name, email, and password",
  "Birthday, address, household",
  "Jobs, income, and tax filing status",
  "Review Form CRS, Form ADV, and our privacy notice, then e-sign your client agreement",
  "Pay your first month. Refunded if your first meeting isn't a fit.",
  "Your accounts, goals, and retirement, in under an hour",
  "Book your first video meeting",
];

/* ---------- Small building blocks ---------- */

function Nav({ back, next }: { back?: () => void; next?: () => void }) {
  return (
    <div className="ob-nav">
      {back ? <button type="button" className="ob-back" onClick={back}>← Back</button> : <span />}
      {next && <button type="button" className="btn btn-primary" onClick={next}>Continue →</button>}
    </div>
  );
}

function Text({ label, v, on, e, type = "text", ph, hint, mode, auto }: {
  label: string; v: string; on: (v: string) => void; e?: string; type?: string; ph?: string; hint?: string;
  mode?: "numeric" | "decimal"; auto?: string;
}) {
  return (
    <label className={"ob-field" + (e ? " bad" : "")}>
      <span className="ob-l">{label}</span>
      <input type={type} value={v} placeholder={ph} inputMode={mode} autoComplete={auto} onChange={(ev) => on(ev.target.value)} />
      {e ? <span className="ob-err">{e}</span> : hint && <span className="ob-hint">{hint}</span>}
    </label>
  );
}

function Money({ label, v, on, e }: { label: string; v: string; on: (v: string) => void; e?: string }) {
  return (
    <label className={"ob-field" + (e ? " bad" : "")}>
      <span className="ob-l">{label}</span>
      <span className="ob-money"><i>$</i><input value={v} inputMode="numeric" onChange={(ev) => on(formatMoney(ev.target.value))} /></span>
      {e && <span className="ob-err">{e}</span>}
    </label>
  );
}

function Select({ label, v, on, e, options, ph, hint }: {
  label: string; v: string; on: (v: string) => void; e?: string; options: readonly string[]; ph: string; hint?: string;
}) {
  return (
    <label className={"ob-field" + (e ? " bad" : "")}>
      <span className="ob-l">{label}</span>
      <select value={v} onChange={(ev) => on(ev.target.value)}>
        <option value="">{ph}</option>
        {options.map((x) => <option key={x} value={x}>{x}</option>)}
      </select>
      {e ? <span className="ob-err">{e}</span> : hint && <span className="ob-hint">{hint}</span>}
    </label>
  );
}

function Choice({ label, v, on, e, options }: {
  label: string; v: string; on: (v: string) => void; e?: string; options: [string, string][];
}) {
  return (
    <div className={"ob-field" + (e ? " bad ob-bad" : "")} role="radiogroup" aria-label={label}>
      <span className="ob-l">{label}</span>
      <div className="ob-choices">
        {options.map(([val, text]) => (
          <button type="button" key={val} role="radio" aria-checked={v === val} className={"ob-choice" + (v === val ? " on" : "")} onClick={() => on(val)}>
            {text}
          </button>
        ))}
      </div>
      {e && <span className="ob-err">{e}</span>}
    </div>
  );
}

function WorkCard({ title, p, k, err, on }: {
  title: string; p: Person; k: "you" | "spouse"; err: (k: string) => string | undefined; on: (patch: Partial<Person>) => void;
}) {
  const working = p.employment === "Employed" || p.employment === "Self-employed";
  return (
    <div className="ob-card">
      <div className="ob-label">{title}</div>
      <Choice label="Work status" v={p.employment} on={(v) => on({ employment: v as Person["employment"] })} e={err(`${k}.employment`)}
        options={EMPLOYMENT.map((x) => [x, x])} />
      {working && (
        <>
          <div className="ob-row">
            <Text label={p.employment === "Self-employed" ? "Business name" : "Employer"} v={p.employer} on={(v) => on({ employer: v })} e={err(`${k}.employer`)} />
            <Text label="Job title" v={p.jobTitle} on={(v) => on({ jobTitle: v })} e={err(`${k}.jobTitle`)} />
          </div>
          <Money label="Yearly income before taxes" v={p.income} on={(v) => on({ income: v })} e={err(`${k}.income`)} />
        </>
      )}
    </div>
  );
}
