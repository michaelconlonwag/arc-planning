"use client";
// Onboarding steps 4 (documents and signature) and 5 (first month).
// TEST MODE: sample documents, simulated e-signature record, simulated Stripe payment.

import { useEffect, useState } from "react";
import { type Onboarding, fullName, sameName } from "@/lib/onboarding";
import { DISCLOSURES, AGREEMENT_VERSION, agreementText, type ClientDoc } from "@/lib/documents";
import { PRICING, usd } from "@/lib/pricing";

type Props = { o: Onboarding; set: (p: Partial<Onboarding>) => void; err: (k: string) => string | undefined };
type Log = (event: string, extra?: { doc_id?: string; doc_version?: string; detail?: Record<string, unknown> }) => void;

export const stamp = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
const day = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/* ---------------- Step 4 ---------------- */

export function DocsStep({ o, set, err, log = () => {} }: Props & { log?: Log }) {
  const [open, setOpen] = useState<ClientDoc | null>(null);
  const [typed, setTyped] = useState(o.signatureName);
  const [signErr, setSignErr] = useState("");
  const you = fullName(o.you);
  const couple = o.household === "couple";
  const clients = couple ? `${you} and ${fullName(o.spouse)}` : you;
  const address = [o.street, o.unit, `${o.city}, ${o.state} ${o.zip}`].filter(Boolean).join(", ");
  const today = day(new Date());
  const agreement = agreementText({ clients, address, date: today, fee: usd(PRICING.monthly) });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openDoc = (d: ClientDoc) => {
    setOpen(d);
    if (!o.viewed[d.id]) {
      set({ viewed: { ...o.viewed, [d.id]: new Date().toISOString() } });
      log("document_opened", { doc_id: d.id, doc_version: d.version });
    }
  };
  const sign = () => {
    if (!typed.trim()) return setSignErr("Type your full name to sign");
    if (!sameName(typed, you)) return setSignErr(`Type your name exactly as entered: ${you}`);
    setSignErr("");
    set({ signatureName: you, signedAt: new Date().toISOString() });
    log("agreement_signed", { doc_id: "client_agreement", doc_version: AGREEMENT_VERSION, detail: { typed_name: typed.trim(), clients } });
  };

  return (
    <>
      <div className={"ob-card" + (err("eDelivery") ? " ob-bad" : "")}>
        <div className="ob-label">Getting your documents</div>
        <Check on={o.eDelivery} set={(v) => { set({ eDelivery: v }); log(v ? "e_delivery_consent" : "e_delivery_withdrawn"); }}>
          I agree to receive my agreement, disclosures, and other account documents electronically, by email and in my
          Arc account. I can ask for paper copies anytime, free.
        </Check>
        {err("eDelivery") && <span className="ob-err" style={{ marginBottom: 14 }}>{err("eDelivery")}</span>}
      </div>

      <div className={"ob-card" + (err("acknowledged") ? " ob-bad" : "")}>
        <div className="ob-label">Please review</div>
        <div className="ob-docs">
          {DISCLOSURES.map((d) => (
            <div className="ob-doc" key={d.id}>
              <div><b>{d.title}</b><small>{d.short}</small></div>
              {o.viewed[d.id] && <span className="ob-viewed">✓ Opened</span>}
              <button type="button" className="ob-open" onClick={() => openDoc(d)}>Open</button>
            </div>
          ))}
        </div>
        <Check on={o.acknowledged} set={(v) => { set({ acknowledged: v }); log(v ? "disclosures_acknowledged" : "acknowledgment_withdrawn", { detail: { versions: Object.fromEntries(DISCLOSURES.map((d) => [d.id, d.version])) } }); }}>
          I received Form CRS, Form ADV Parts 2A and 2B, and the Privacy Notice.
        </Check>
        {err("acknowledged") && <span className="ob-err" style={{ marginBottom: 14 }}>{err("acknowledged")}</span>}
      </div>

      <div className={"ob-card" + (err("signature") ? " ob-bad" : "")}>
        <div className="ob-label">Your client agreement</div>
        <div className="ob-agree" tabIndex={0} aria-label="Client agreement">
          <div className="ob-sample">Sample document · not a real agreement</div>
          <h3>Investment Advisory and Financial Planning Agreement</h3>
          {agreement.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {!o.signedAt ? (
          <>
            <label className={"ob-field" + (signErr || err("signature") ? " bad" : "")} style={{ marginTop: 16 }}>
              <span className="ob-l">Type your full name to sign</span>
              <input value={typed} placeholder={you} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sign()} />
              {(signErr || err("signature")) && <span className="ob-err">{signErr || err("signature")}</span>}
            </label>
            <button type="button" className="btn btn-primary ob-sign-btn" onClick={sign}>Sign agreement</button>
            <p className="ob-hint" style={{ marginBottom: 16 }}>By signing, you agree to this agreement. Your typed name is your legal electronic signature.</p>
          </>
        ) : (
          <div className="ob-signed">
            <div className="ob-sig">{o.signatureName}</div>
            <div className="ob-sig-meta">
              <span>✓ Signed electronically · {stamp(o.signedAt)}</span>
              <button type="button" onClick={() => { set({ signedAt: "", signatureName: "" }); setTyped(""); log("signature_withdrawn", { doc_id: "client_agreement", doc_version: AGREEMENT_VERSION }); }}>Undo</button>
            </div>
            {couple && (
              <div className="ob-note" style={{ margin: "12px 0 0" }}>
                {o.spouse.firstName || "Your spouse"} will get an email to review and sign too. You can keep going in the meantime.
              </div>
            )}
          </div>
        )}
      </div>

      <details className="ob-record">
        <summary>What we keep on file</summary>
        <p className="ob-hint">A record of what you received and signed, for your protection and ours.</p>
        <ul>
          <li><span>Electronic delivery consent</span><span>{o.eDelivery ? "Agreed" : "Not yet"}</span></li>
          {DISCLOSURES.map((d) => (
            <li key={d.id}><span>{d.title} · version {d.version}</span><span>{o.viewed[d.id] ? `Opened ${stamp(o.viewed[d.id])}` : "Not opened"}</span></li>
          ))}
          <li><span>Receipt of disclosures</span><span>{o.acknowledged ? "Confirmed" : "Not yet"}</span></li>
          <li><span>Client agreement · version {AGREEMENT_VERSION}</span><span>{o.signedAt ? `Signed ${stamp(o.signedAt)}` : "Not signed"}</span></li>
        </ul>
      </details>

      {open && (
        <div className="ob-modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="ob-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="ob-modal-head">
              <b>{open.title}</b>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close">×</button>
            </div>
            <div className="ob-modal-body">
              <div className="ob-sample">Sample document · version {open.version} · not a real disclosure</div>
              {open.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="ob-modal-foot">
              <button type="button" className="btn btn-primary" onClick={() => setOpen(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------------- Step 5 ---------------- */

export function PayStep({ o, set, err }: Props) {
  const [busy, setBusy] = useState(false);
  const fee = usd(PRICING.monthly);

  const pay = () => {
    if (!o.payMethod) return;
    setBusy(true);
    setTimeout(() => { set({ paidAt: new Date().toISOString() }); setBusy(false); }, 1200); // simulated Stripe charge
  };

  if (o.paidAt) {
    const next = new Date(o.paidAt); next.setMonth(next.getMonth() + 1);
    return (
      <div className="ob-card ob-paid">
        <div className="ob-paid-ic">✓</div>
        <div className="ob-label" style={{ marginBottom: 4 }}>Payment received</div>
        <p className="ob-hint" style={{ marginTop: 0 }}>Test payment only. No money moved.</p>
        <ul className="ob-receipt">
          <li><span>Paid</span><b>{fee}.00</b></li>
          <li><span>Date</span><b>{day(new Date(o.paidAt))}</b></li>
          <li><span>Paid with</span><b>{o.payMethod === "card" ? "Test card ending 4242" : "Test bank ending 6789"}</b></li>
          <li><span>Next payment</span><b>{day(next)}</b></li>
          <li><span>Future months from</span><b>{o.laterFrom === "altruist" ? "Your Altruist taxable account" : "The same " + (o.payMethod === "card" ? "card" : "bank account")}</b></li>
        </ul>
        <div className="ob-note" style={{ margin: "14px 0 16px" }}>If your first meeting isn&apos;t a fit, we&apos;ll refund this month in full.</div>
      </div>
    );
  }

  return (
    <>
      <div className="ob-due">
        <div><small>Due today</small><b>{fee}</b></div>
        <span>Your first month. Month-to-month, cancel anytime.</span>
      </div>
      <div className="ob-note gold" style={{ marginTop: 0, marginBottom: 14 }}>
        <b>Our first-meeting guarantee:</b> if your first meeting isn&apos;t a fit, we refund this month in full.
      </div>

      <div className={"ob-card" + (err("payMethod") || err("pay") ? " ob-bad" : "")}>
        <div className="ob-l">Pay with</div>
        <div className="ob-choices" style={{ marginBottom: 16 }}>
          <button type="button" className={"ob-choice" + (o.payMethod === "ach" ? " on" : "")} onClick={() => set({ payMethod: "ach" })}>Bank account</button>
          <button type="button" className={"ob-choice" + (o.payMethod === "card" ? " on" : "")} onClick={() => set({ payMethod: "card" })}>Credit or debit card</button>
        </div>
        {err("payMethod") && <span className="ob-err" style={{ marginTop: -8, marginBottom: 14 }}>{err("payMethod")}</span>}

        {o.payMethod && (
          <div className="ob-stripe">
            <div className="ob-stripe-head"><span>Secure payment by Stripe</span><em>Test mode</em></div>
            {o.payMethod === "card" ? (
              <div className="ob-stripe-fields">
                <div className="wide"><small>Card number</small>4242 4242 4242 4242</div>
                <div><small>Expires</small>12 / 34</div>
                <div><small>CVC</small>123</div>
              </div>
            ) : (
              <div className="ob-stripe-fields">
                <div className="wide"><small>Bank account</small>Test Bank · Checking ••••6789</div>
              </div>
            )}
            <p>Your {o.payMethod === "card" ? "card" : "bank"} details go straight to Stripe and are never stored by Arc Planning.</p>
          </div>
        )}

        <div className="ob-l" style={{ marginTop: 18 }}>After this month, pay from</div>
        <div className="ob-choices">
          <button type="button" className={"ob-choice" + (o.laterFrom === "same" ? " on" : "")} onClick={() => set({ laterFrom: "same" })}>
            The same {o.payMethod === "card" ? "card" : o.payMethod === "ach" ? "bank account" : "method"}
          </button>
          <button type="button" className={"ob-choice" + (o.laterFrom === "altruist" ? " on" : "")} onClick={() => set({ laterFrom: "altruist" })}>
            My Altruist taxable account, once it&apos;s open
          </button>
        </div>
        <p className="ob-hint" style={{ marginBottom: 18 }}>We never take fees from IRAs or other retirement accounts.</p>

        <button type="button" className="btn btn-primary ob-pay" disabled={!o.payMethod || busy} onClick={pay}>
          {busy ? "Processing…" : `Pay ${fee} (test)`}
        </button>
        {err("pay") && <span className="ob-err" style={{ marginBottom: 14 }}>{err("pay")}</span>}
      </div>
    </>
  );
}

/* ---------------- shared ---------------- */

function Check({ on, set, children }: { on: boolean; set: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="ob-check">
      <input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />
      <span className="ob-box" aria-hidden="true" />
      <span>{children}</span>
    </label>
  );
}
