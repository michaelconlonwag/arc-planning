"use client";
// Get started: client-driven sign-up, one step at a time.
// Saves to Supabase as the client goes (test data only until the security review).
// Falls back to "practice mode" (no saving) if Supabase can't be reached.

import { useEffect, useMemo, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  STEPS, STATES, MARITAL, FILING, EMPLOYMENT, HEARD, type Onboarding, type Person, type Errors,
  emptyOnboarding, emptyPerson, checkStep, formatMoney, formatPhone, formatDate, digits, isEmail,
} from "@/lib/onboarding";
import { getClient, isOffline, loadMine, saveMine, logEvent, friendlyAuthError, loadAccounts, saveAccount, deleteAccount } from "@/lib/onboardingStore";
import type { Account } from "@/lib/accounts";
import AccountsStep from "./AccountsStep";
import { DocsStep, PayStep } from "./Steps45";

const BUILT = 6; // steps 1–6 (accounts part) are built; goals, retirement, and step 7 come next
type Mode = "checking" | "live" | "practice";

export default function OnboardingFlow() {
  const sb = useMemo(getClient, []);
  const [mode, setMode] = useState<Mode>(sb ? "checking" : "practice");
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState(0);
  const [o, setO] = useState<Onboarding>(emptyOnboarding);
  const [errors, setErrors] = useState<Errors>({});
  const [authErr, setAuthErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [saveNote, setSaveNote] = useState("");
  const [loginView, setLoginView] = useState(false);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [checkEmail, setCheckEmail] = useState("");
  const [accounts, setAccounts] = useState<Account[]>([]);
  const started = useRef(false);

  // On load: if they're already signed in (or just clicked their confirmation link), pick up where they left off.
  useEffect(() => {
    if (!sb || started.current) return;
    started.current = true;
    (async () => {
      try {
        const { data } = await sb.auth.getUser();
        if (data.user) await resume(data.user);
        setMode("live");
      } catch (e) {
        setMode(isOffline(e) ? "practice" : "live");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sb]);

  async function resume(u: User) {
    setUser(u);
    const saved = sb ? await loadMine(sb, u).catch(() => null) : null;
    if (saved) { setO(saved.o); setStep(Math.min(saved.step, BUILT)); }
    if (sb) setAccounts(await loadAccounts(sb).catch(() => []));
    else {
      const m = u.user_metadata ?? {};
      setO((prev) => ({ ...prev, you: { ...prev.you, email: u.email ?? prev.you.email, firstName: m.first_name ?? prev.you.firstName, lastName: m.last_name ?? prev.you.lastName } }));
      setStep(1);
    }
  }

  // Once errors are showing, re-check as the client fixes things so messages clear right away.
  useEffect(() => {
    setErrors((prev) => (Object.keys(prev).length ? stepErrors(step, o) : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [o, step]);

  function stepErrors(n: number, data: Onboarding) {
    const e = checkStep(n, data);
    if (n === 0 && user) delete e.password; // already has an account
    return e;
  }

  const set = (patch: Partial<Onboarding>) => setO((prev) => ({ ...prev, ...patch }));
  const setPerson = (who: "you" | "spouse", patch: Partial<Person>) =>
    setO((prev) => ({ ...prev, [who]: { ...prev[who], ...patch } }));

  const save = async (data: Onboarding, n: number, u = user) => {
    if (!sb || !u || mode === "practice") return;
    try { await saveMine(sb, u, data, n); setSaveNote("Saved"); }
    catch { setSaveNote("Couldn't save just now. Your answers are still here."); }
  };
  const log = (event: string, extra?: Parameters<typeof logEvent>[2]) => {
    if (sb && user && mode !== "practice") logEvent(sb, event, extra).catch(() => setSaveNote("Couldn't save just now."));
  };

  const putAccount = (a: Account) => {
    setAccounts((list) => (list.some((x) => x.id === a.id) ? list.map((x) => (x.id === a.id ? a : x)) : [...list, a]));
    if (sb && user && mode !== "practice") saveAccount(sb, a).then(() => setSaveNote("Saved")).catch(() => setSaveNote("Couldn't save just now."));
  };
  const dropAccount = (id: string) => {
    setAccounts((list) => list.filter((x) => x.id !== id));
    if (sb && user && mode !== "practice") deleteAccount(sb, id).catch(() => setSaveNote("Couldn't save just now."));
  };

  const go = (n: number) => { setStep(n); setErrors({}); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const next = async () => {
    const e = stepErrors(step, o);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector(".ob-field.bad input, .ob-field.bad select, .ob-bad")?.scrollIntoView({ behavior: "smooth", block: "center" }));
      return;
    }
    if (step === 0 && !user && sb && mode !== "practice") {
      const ok = await signUp();
      if (!ok) return;
      return;
    }
    await save(o, step + 1);
    go(step + 1);
  };

  async function signUp(): Promise<boolean> {
    if (!sb) return false;
    setBusy(true); setAuthErr("");
    try {
      const { data, error } = await sb.auth.signUp({
        email: o.you.email.trim(),
        password: o.password,
        options: {
          emailRedirectTo: `${window.location.origin}/get-started`,
          data: { first_name: o.you.firstName.trim(), last_name: o.you.lastName.trim() },
        },
      });
      if (error) throw error;
      if (!data.session || !data.user) { setCheckEmail(o.you.email.trim()); return false; } // email confirmation is on
      setUser(data.user);
      await save(o, 1, data.user);
      go(1);
      return true;
    } catch (e) {
      if (isOffline(e)) { setMode("practice"); go(1); return true; }
      setAuthErr(friendlyAuthError(e));
      return false;
    } finally { setBusy(false); }
  }

  async function logIn() {
    if (!sb) return;
    if (!isEmail(login.email) || !login.password) { setAuthErr("Enter your email and password."); return; }
    setBusy(true); setAuthErr("");
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email: login.email.trim(), password: login.password });
      if (error) throw error;
      await resume(data.user);
      setMode("live"); setLoginView(false);
    } catch (e) {
      setAuthErr(isOffline(e) ? "We can't reach our servers right now. Please try again." : friendlyAuthError(e));
    } finally { setBusy(false); }
  }

  async function signOut() {
    if (sb) await sb.auth.signOut().catch(() => {});
    setUser(null); setO(emptyOnboarding()); setAccounts([]); setStep(0); setSaveNote(""); setLogin({ email: "", password: "" });
  }

  const err = (k: string) => errors[k];
  const pct = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <div className="ob">
      <header className="ob-head">
        <a href="/" className="logo" aria-label="Arc Planning home">
          <svg width="32" height="19" viewBox="0 0 34 20" aria-hidden="true"><path d="M3 18 A14 14 0 0 1 31 18" fill="none" stroke="#0E5E5A" strokeWidth="3.5" strokeLinecap="round" /><circle cx="31" cy="18" r="2.6" fill="#D9A441" /></svg>
          <span className="wm-arc">Arc</span>
        </a>
        <div className="ob-head-r">
          <div className="ob-count">Step {Math.min(step + 1, STEPS.length)} of {STEPS.length} · {STEPS[Math.min(step, STEPS.length - 1)]}</div>
          {user && <button type="button" className="ob-signout" onClick={signOut}>Save and sign out</button>}
        </div>
      </header>
      <div className="ob-progress"><i style={{ width: `${pct}%` }} /></div>
      <div className="ob-test">
        {mode === "practice"
          ? "Practice mode: nothing you type here is saved."
          : "Test mode: please use made-up information only."}
        {user && saveNote && <span className="ob-saved"> · {saveNote}</span>}
      </div>

      <main className="ob-main">
        {mode === "checking" && <p className="ob-sub">Loading…</p>}

        {checkEmail && (
          <section>
            <div className="eyebrow">One more thing</div>
            <h1>Check your email.</h1>
            <p className="ob-sub">We sent a link to <b>{checkEmail}</b>. Click it to confirm your email, and you&apos;ll come right back here to keep going.</p>
            <div className="ob-card"><p className="ob-hint" style={{ marginBottom: 14 }}>Don&apos;t see it? Check your spam folder. The email comes from Supabase, our secure sign-in service.</p></div>
            <div className="ob-nav"><button type="button" className="ob-back" onClick={() => { setCheckEmail(""); setLoginView(true); }}>Already confirmed? Log in</button><span /></div>
          </section>
        )}

        {mode !== "checking" && !checkEmail && step === 0 && loginView && (
          <section>
            <div className="eyebrow">Welcome back</div>
            <h1>Log in to keep going.</h1>
            <p className="ob-sub">We saved your progress.</p>
            <div className="ob-card">
              <Text label="Email" type="email" v={login.email} on={(v) => setLogin({ ...login, email: v })} auto="email" />
              <Text label="Password" type="password" v={login.password} on={(v) => setLogin({ ...login, password: v })} auto="current-password" />
              {authErr && <p className="ob-err" style={{ marginTop: -6, marginBottom: 14 }}>{authErr}</p>}
            </div>
            <div className="ob-nav">
              <button type="button" className="ob-back" onClick={() => { setLoginView(false); setAuthErr(""); }}>← New here? Start fresh</button>
              <button type="button" className="btn btn-primary" disabled={busy} onClick={logIn}>{busy ? "Logging in…" : "Log in →"}</button>
            </div>
          </section>
        )}

        {mode !== "checking" && !checkEmail && step === 0 && !loginView && (
          <section>
            <div className="eyebrow">Create your account</div>
            <h1>Let&apos;s get you set up.</h1>
            <p className="ob-sub">A few minutes to start. You can save and come back anytime.</p>
            <div className="ob-card">
              <div className="ob-row">
                <Text label="First name" v={o.you.firstName} on={(v) => setPerson("you", { firstName: v })} e={err("you.firstName")} auto="given-name" />
                <Text label="Last name" v={o.you.lastName} on={(v) => setPerson("you", { lastName: v })} e={err("you.lastName")} auto="family-name" />
              </div>
              {user ? (
                <p className="ob-hint" style={{ marginBottom: 16 }}>Signed in as <b>{user.email}</b>.</p>
              ) : (
                <>
                  <Text label="Email" type="email" v={o.you.email} on={(v) => setPerson("you", { email: v })} e={err("you.email")} auto="email" hint="This is how you'll sign in." />
                  <Text label="Password" type="password" v={o.password} on={(v) => set({ password: v })} e={err("password")} auto="new-password" hint="At least 10 characters." />
                </>
              )}
              {authErr && <p className="ob-err" style={{ marginTop: -6, marginBottom: 14 }}>{authErr}</p>}
            </div>
            <div className="ob-nav">
              {!user && sb && mode === "live" ? <button type="button" className="ob-back" onClick={() => { setLoginView(true); setAuthErr(""); setLogin({ email: o.you.email, password: "" }); }}>Already started? Log in</button> : <span />}
              <button type="button" className="btn btn-primary" disabled={busy} onClick={next}>{busy ? "Creating your account…" : "Continue →"}</button>
            </div>
          </section>
        )}

        {!checkEmail && mode !== "checking" && step === 1 && (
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

        {!checkEmail && mode !== "checking" && step === 2 && (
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

        {!checkEmail && mode !== "checking" && step === 3 && (
          <section>
            <div className="eyebrow">Documents and signature</div>
            <h1>The fine print, made simple.</h1>
            <p className="ob-sub">Review our disclosures, then sign your agreement. It takes about five minutes.</p>
            <DocsStep o={o} set={set} err={err} log={log} />
            <Nav back={() => go(2)} next={next} />
          </section>
        )}

        {!checkEmail && mode !== "checking" && step === 4 && (
          <section>
            <div className="eyebrow">Your first month</div>
            <h1>Start your plan.</h1>
            <p className="ob-sub">One flat price, everything included.</p>
            <PayStep o={o} set={set} err={err} />
            <Nav back={o.paidAt ? undefined : () => go(3)} next={o.paidAt ? next : undefined} />
          </section>
        )}

        {!checkEmail && mode !== "checking" && step === 5 && (
          <AccountsStep o={o} accounts={accounts} onSave={putAccount} onDelete={dropAccount}
            onBack={() => go(4)} onDone={async () => { await save(o, 6); go(6); }} />
        )}

        {!checkEmail && mode !== "checking" && step >= BUILT && (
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
  "Your accounts and balance sheet. Goals and retirement come next.",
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
