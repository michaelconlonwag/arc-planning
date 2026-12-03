"use client";
// Step 6, part 1: the client's accounts, section by section, then their balance sheet.

import { useState } from "react";
import { type Onboarding, fullName, formatMoney } from "@/lib/onboarding";
import {
  SECTIONS, type Account, type Field, fieldsFor, ownerOptions, totals, num, assetValue, checkAccount, accountName,
  formatMonthYear, formatPct,
} from "@/lib/accounts";
import { usd } from "@/lib/pricing";

type Props = {
  o: Onboarding;
  accounts: Account[];
  onSave: (a: Account) => void;
  onDelete: (id: string) => void;
  onDone: () => void;
  onBack: () => void;
};

const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now() + Math.random()));

export default function AccountsStep({ o, accounts, onSave, onDelete, onDone, onBack }: Props) {
  const [i, setI] = useState(0); // 0–6 sections, 7 = balance sheet
  const [edit, setEdit] = useState<Account | null>(null);
  const [errs, setErrs] = useState<Record<string, string>>({});

  const you = o.you.firstName || "Me";
  const spouse = o.household === "couple" ? o.spouse.firstName || "Spouse" : undefined;
  const move = (n: number) => { setI(n); setEdit(null); setErrs({}); window.scrollTo({ top: 0, behavior: "smooth" }); };

  if (i === SECTIONS.length) return <BalanceSheet accounts={accounts} name={fullName(o.you)} onEdit={move} onBack={() => move(SECTIONS.length - 1)} onDone={onDone} />;

  const s = SECTIONS[i];
  const list = accounts.filter((a) => a.section === s.key);
  const properties = accounts.filter((a) => a.section === "re");

  // If there's only one possible owner (a single client), fill it in for them.
  const ownerField = s.fields.find((f) => f.type === "owner");
  const soleOwner: Record<string, string> = ownerField && ownerOptions(ownerField.owners, you, spouse).length === 1 ? { owner: you } : {};
  const start = () => { setErrs({}); setEdit({ id: newId(), section: s.key, type: s.types.length === 1 ? s.types[0] : "", d: { ...soleOwner } }); };
  const save = () => {
    if (!edit) return;
    const e = checkAccount(s, edit);
    if (ownerField && !edit.d.owner) e.owner = "Choose one";
    setErrs(e);
    if (Object.keys(e).length) return;
    const keep = Object.fromEntries(fieldsFor(s, edit.type).map((f) => [f.id, edit.d[f.id] ?? ""]).filter(([, v]) => v !== ""));
    onSave({ ...edit, d: keep });
    setEdit(null);
  };
  const setD = (id: string, v: string) => edit && setEdit({ ...edit, d: { ...edit.d, [id]: v } });

  return (
    <section>
      <div className="eyebrow">Your financial picture · {i + 1} of {SECTIONS.length}</div>
      <h1>{s.title}</h1>
      <p className="ob-sub">{s.blurb}</p>

      <div className="ac-tabs" aria-label="Sections">
        {SECTIONS.map((x, n) => {
          const c = accounts.filter((a) => a.section === x.key).length;
          return <button type="button" key={x.key} className={"ac-tab" + (n === i ? " on" : "")} onClick={() => move(n)}>{x.title}{c ? <em>{c}</em> : null}</button>;
        })}
        <button type="button" className="ac-tab" onClick={() => move(SECTIONS.length)}>Balance sheet</button>
      </div>

      {s.plaid && (
        <div className="ac-plaid">
          <span>Connect your accounts automatically</span>
          <button type="button" disabled title="Coming soon">Coming soon</button>
        </div>
      )}

      {list.map((a) =>
        edit?.id === a.id ? null : (
          <div className="ac-item" key={a.id}>
            <div>
              <b>{accountName(a)}</b>
              <small>{[a.type, a.d.owner].filter(Boolean).join(" · ")}</small>
            </div>
            <span className="ac-amt">{s.key === "life" ? `${usd(num(a.d.db))} coverage` : usd(num(a.d.bal))}</span>
            <button type="button" className="ac-link" onClick={() => { setErrs({}); setEdit(a); }}>Edit</button>
          </div>
        ),
      )}

      {edit ? (
        <div className="ob-card ac-form">
          <div className="ob-label">{list.some((a) => a.id === edit.id) ? "Edit" : "Add a"} {s.one}</div>
          {s.types.length > 1 && (
            <div className={"ob-field" + (errs.type ? " bad" : "")}>
              <span className="ob-l">Type</span>
              <div className="ob-choices">
                {s.types.map((t) => (
                  <button type="button" key={t} className={"ob-choice" + (edit.type === t ? " on" : "")} onClick={() => setEdit({ ...edit, type: t })}>{t}</button>
                ))}
              </div>
              {errs.type && <span className="ob-err">{errs.type}</span>}
            </div>
          )}
          {edit.type && fieldsFor(s, edit.type).map((f) => (
            <FieldInput key={f.id} f={f} v={edit.d[f.id] ?? ""} e={errs[f.id]} on={(v) => setD(f.id, v)}
              owners={ownerOptions(f.owners, you, spouse)} properties={properties.map(accountName)} />
          ))}
          <div className="ac-form-btns">
            {list.some((a) => a.id === edit.id)
              ? <button type="button" className="ac-link danger" onClick={() => { onDelete(edit.id); setEdit(null); }}>Remove</button>
              : <span />}
            <span>
              <button type="button" className="ob-back" onClick={() => { setEdit(null); setErrs({}); }}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={save}>Save</button>
            </span>
          </div>
        </div>
      ) : (
        <button type="button" className="ob-add ac-add" onClick={start}>+ Add {list.length ? "another" : "a"} {s.one}</button>
      )}

      <div className="ob-nav">
        <button type="button" className="ob-back" onClick={() => (i === 0 ? onBack() : move(i - 1))}>← Back</button>
        <button type="button" className="btn btn-primary" disabled={!!edit} onClick={() => move(i + 1)}>
          {i === SECTIONS.length - 1 ? "Review balance sheet →" : list.length ? "Continue →" : `No ${s.title.toLowerCase()}, continue →`}
        </button>
      </div>
    </section>
  );
}

function FieldInput({ f, v, e, on, owners, properties }: {
  f: Field; v: string; e?: string; on: (v: string) => void; owners: string[]; properties: string[];
}) {
  const wrap = (input: React.ReactNode) => (
    <div className={"ob-field" + (e ? " bad" : "")}>
      <span className="ob-l">{f.label}</span>
      {input}
      {e ? <span className="ob-err">{e}</span> : f.hint && <span className="ob-hint">{f.hint}</span>}
    </div>
  );
  if (f.type === "check")
    return (
      <label className="ob-check">
        <input type="checkbox" checked={v === "yes"} onChange={(ev) => on(ev.target.checked ? "yes" : "")} />
        <span className="ob-box" aria-hidden="true" /><span>{f.label}</span>
      </label>
    );
  if (f.type === "owner" || f.type === "select" || f.type === "property") {
    const opts = f.type === "owner" ? owners : f.type === "property" ? properties : f.options ?? [];
    if (f.type === "property" && !opts.length) return null;
    return wrap(
      <div className="ob-choices">
        {opts.map((x) => <button type="button" key={x} className={"ob-choice" + (v === x ? " on" : "")} onClick={() => on(x)}>{x}</button>)}
      </div>,
    );
  }
  if (f.type === "money")
    return wrap(<span className="ob-money"><i>$</i><input value={v} inputMode="numeric" placeholder="0" onChange={(ev) => on(formatMoney(ev.target.value))} /></span>);
  if (f.type === "pct")
    return wrap(<span className="ob-money pct"><input value={v} inputMode="decimal" placeholder="0" onChange={(ev) => on(formatPct(ev.target.value))} /><i>%</i></span>);
  if (f.type === "monthYear")
    return wrap(<input value={v} inputMode="numeric" placeholder="MM/YYYY" onChange={(ev) => on(formatMonthYear(ev.target.value))} />);
  return wrap(<input value={v} placeholder={f.ph} onChange={(ev) => on(ev.target.value)} />);
}

function BalanceSheet({ accounts, name, onEdit, onBack, onDone }: {
  accounts: Account[]; name: string; onEdit: (i: number) => void; onBack: () => void; onDone: () => void;
}) {
  const t = totals(accounts);
  const assetSecs = SECTIONS.filter((s) => !s.debt);
  const debt = SECTIONS.find((s) => s.debt)!;
  const group = (key: string) => accounts.filter((a) => a.section === key);

  return (
    <section>
      <div className="eyebrow">Your financial picture</div>
      <h1>Your balance sheet.</h1>
      <p className="ob-sub">{name ? `${name.split(" ")[0]}, here's` : "Here's"} everything you added. Does this look complete?</p>

      <div className="bs-eq">
        <div><small>What you own</small><b>{usd(t.own)}</b></div>
        <span className="bs-op">−</span>
        <div><small>What you owe</small><b>{usd(t.owe)}</b></div>
        <span className="bs-op">=</span>
        <div className="bs-nw"><small>Net worth</small><b>{usd(t.net)}</b></div>
      </div>

      <div className="bs-label">What you own</div>
      {assetSecs.map((s) => {
        const rows = group(s.key);
        return (
          <div className="bs-grp" key={s.key}>
            <div className="bs-grp-h"><span>{s.title}</span><b>{rows.length ? usd(rows.reduce((n, a) => n + assetValue(a), 0)) : "None"}</b></div>
            {rows.map((a) => (
              <div className="bs-row" key={a.id}>
                <span>{a.d.nick || a.type}{s.key === "life" ? ` · ${usd(num(a.d.db))} coverage` : ""}</span>
                <em>{s.key === "re" ? "" : a.d.inst}</em><em>{a.d.owner}</em><span>{usd(assetValue(a))}</span>
              </div>
            ))}
            <button type="button" className="bs-edit" onClick={() => onEdit(SECTIONS.indexOf(s))}>{rows.length ? "Edit" : "Add"}</button>
          </div>
        );
      })}

      <div className="bs-label">What you owe</div>
      <div className="bs-grp owe">
        <div className="bs-grp-h"><span>Debts</span><b>{group("debt").length ? usd(t.owe) : "None"}</b></div>
        {group("debt").map((a) => (
          <div className="bs-row" key={a.id}><span>{a.type}{a.d.prop ? ` · ${a.d.prop}` : ""}</span><em>{a.d.inst}</em><em>{a.d.owner}</em><span>{usd(num(a.d.bal))}</span></div>
        ))}
        <button type="button" className="bs-edit" onClick={() => onEdit(SECTIONS.indexOf(debt))}>{group("debt").length ? "Edit" : "Add"}</button>
      </div>

      <div className="ob-nav">
        <button type="button" className="ob-back" onClick={onBack}>← Back</button>
        <button type="button" className="btn btn-primary" onClick={onDone}>Yes, that&apos;s everything →</button>
      </div>
    </section>
  );
}
