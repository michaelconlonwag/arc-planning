// The client's accounts (their balance sheet), entered by hand section by section.
// Fields match the accounts prototype the owner approved. Plaid linking comes later.

export type FieldType = "text" | "money" | "pct" | "monthYear" | "owner" | "select" | "check" | "property";
export type Field = {
  id: string; label: string; type: FieldType; ph?: string; hint?: string; req?: boolean;
  options?: string[]; owners?: "person" | "joint" | "trust";
  show?: string[]; hide?: string[]; // only for / not for these account types
};
export type Section = {
  key: string; title: string; one: string; blurb: string; types: string[]; fields: Field[];
  plaid?: boolean; debt?: boolean;
};
export type Account = { id: string; section: string; type: string; d: Record<string, string> };

export const SECTIONS: Section[] = [
  { key: "bank", title: "Banking", one: "bank account", blurb: "Checking, savings, CDs, and money market accounts.", plaid: true,
    types: ["Checking", "Savings", "CD", "Money market"],
    fields: [
      { id: "inst", label: "Bank or credit union", type: "text", ph: "Chase", req: true },
      { id: "nick", label: "Nickname (optional)", type: "text", ph: "Joint checking" },
      { id: "owner", label: "Owner", type: "owner", owners: "joint" },
      { id: "bal", label: "Current balance", type: "money", req: true },
      { id: "rate", label: "Interest rate (optional)", type: "pct", show: ["Savings", "CD", "Money market"] },
      { id: "mat", label: "Maturity date", type: "monthYear", show: ["CD"] },
      { id: "save", label: "Monthly amount you add (optional)", type: "money", show: ["Savings", "Money market"] },
      { id: "efund", label: "This is part of my emergency fund", type: "check", show: ["Savings", "Money market", "CD"] },
    ] },
  { key: "ret", title: "Retirement accounts", one: "retirement account", blurb: "Workplace plans and IRAs.", plaid: true,
    types: ["401(k)", "403(b)", "Traditional IRA", "Roth IRA"],
    fields: [
      { id: "inst", label: "Provider", type: "text", ph: "Fidelity", req: true },
      { id: "owner", label: "Whose account", type: "owner", owners: "person" },
      { id: "bal", label: "Current balance", type: "money", req: true },
      { id: "contrib", label: "Your contribution (optional)", type: "pct", hint: "Percent of pay", show: ["401(k)", "403(b)"] },
      { id: "contribTax", label: "Contribution type", type: "select", options: ["Pre-tax", "Roth", "Both", "Not sure"], show: ["401(k)", "403(b)"] },
      { id: "match", label: "Employer match (optional)", type: "text", ph: "100% up to 5% of pay", show: ["401(k)", "403(b)"] },
      { id: "annual", label: "Yearly contribution (optional)", type: "money", show: ["Traditional IRA", "Roth IRA"] },
    ] },
  { key: "inv", title: "Investment accounts", one: "brokerage account", blurb: "Taxable brokerage accounts, outside of retirement plans.", plaid: true,
    types: ["Brokerage account"],
    fields: [
      { id: "inst", label: "Brokerage", type: "text", ph: "Vanguard", req: true },
      { id: "nick", label: "Nickname (optional)", type: "text", ph: "Joint brokerage" },
      { id: "owner", label: "Owner", type: "owner", owners: "trust" },
      { id: "bal", label: "Current value", type: "money", req: true },
      { id: "basis", label: "Cost basis (optional)", type: "money", hint: "What you paid in total. Helps with tax planning." },
      { id: "save", label: "Monthly amount you add (optional)", type: "money" },
    ] },
  { key: "ann", title: "Annuities", one: "annuity", blurb: "Fixed, indexed, variable, or income annuities.",
    types: ["Fixed", "Fixed indexed", "Variable", "Income (immediate)"],
    fields: [
      { id: "inst", label: "Insurance company", type: "text", ph: "Jackson National", req: true },
      { id: "owner", label: "Owner", type: "owner", owners: "person" },
      { id: "qual", label: "Held inside an IRA?", type: "select", options: ["No (non-qualified)", "Yes (inside an IRA)", "Not sure"] },
      { id: "bal", label: "Current value", type: "money", req: true, hide: ["Income (immediate)"] },
      { id: "surr", label: "Surrender charges end (optional)", type: "monthYear", hide: ["Income (immediate)"] },
      { id: "inc", label: "Monthly income (optional)", type: "money", hint: "If it pays or will pay income" },
      { id: "incAge", label: "Income starts at age (optional)", type: "text", ph: "65" },
    ] },
  { key: "life", title: "Life insurance", one: "policy", blurb: "Term, permanent, and employer policies. Only cash value counts toward net worth.",
    types: ["Term", "Whole life", "Universal life", "Employer (group)"],
    fields: [
      { id: "inst", label: "Insurance company", type: "text", ph: "Northwestern Mutual", req: true },
      { id: "owner", label: "Who's insured", type: "owner", owners: "person" },
      { id: "db", label: "Death benefit", type: "money", req: true },
      { id: "prem", label: "Yearly premium (optional)", type: "money", hide: ["Employer (group)"] },
      { id: "termEnd", label: "Coverage ends (year)", type: "text", ph: "2045", show: ["Term"] },
      { id: "bal", label: "Cash value (optional)", type: "money", show: ["Whole life", "Universal life"] },
      { id: "bene", label: "Primary beneficiary (optional)", type: "text", ph: "Spouse" },
    ] },
  { key: "re", title: "Real estate", one: "property", blurb: "Your home, rentals, and second homes. Add mortgages in the Debts section.",
    types: ["Primary home", "Rental property", "Second home"],
    fields: [
      { id: "nick", label: "Address or nickname", type: "text", ph: "123 Main St", req: true },
      { id: "owner", label: "Owner", type: "owner", owners: "trust" },
      { id: "bal", label: "Estimated value", type: "money", req: true, hint: "Your best estimate is fine." },
      { id: "rent", label: "Monthly rent collected", type: "money", show: ["Rental property"] },
      { id: "rexp", label: "Monthly expenses (optional)", type: "money", hint: "Taxes, insurance, repairs, management", show: ["Rental property", "Second home"] },
    ] },
  { key: "debt", title: "Debts", one: "debt", blurb: "Mortgages, loans, and credit cards.", plaid: true, debt: true,
    types: ["Mortgage", "Home equity (HELOC)", "Student loan", "Auto loan", "Personal loan", "Credit card", "Other"],
    fields: [
      { id: "prop", label: "Which property?", type: "property", show: ["Mortgage", "Home equity (HELOC)"] },
      { id: "inst", label: "Lender", type: "text", ph: "Wells Fargo", req: true },
      { id: "owner", label: "Borrower", type: "owner", owners: "joint" },
      { id: "bal", label: "Balance owed", type: "money", req: true },
      { id: "rate", label: "Interest rate", type: "pct", req: true },
      { id: "pmt", label: "Monthly payment", type: "money", req: true },
      { id: "payoff", label: "Payoff date (optional)", type: "monthYear", hide: ["Credit card"] },
      { id: "paidFull", label: "I pay this off in full every month", type: "check", show: ["Credit card"] },
    ] },
];

export const fieldsFor = (s: Section, type: string) =>
  s.fields.filter((f) => (!f.show || f.show.includes(type)) && (!f.hide || !f.hide.includes(type)));

export function ownerOptions(kind: Field["owners"], you: string, spouse?: string) {
  const people = spouse ? [you, spouse] : [you];
  if (kind === "person") return people;
  const joint = spouse ? [...people, "Joint"] : people;
  return kind === "trust" ? [...joint, "Trust"] : joint;
}

export const num = (s?: string) => Number((s ?? "").replace(/[^0-9.]/g, "")) || 0;

// What counts toward net worth: balances, except life insurance (cash value only) and debts (subtracted).
export const assetValue = (a: Account) => (a.section === "debt" ? 0 : num(a.d.bal));
export const totals = (list: Account[]) => {
  const own = list.reduce((t, a) => t + assetValue(a), 0);
  const owe = list.filter((a) => a.section === "debt").reduce((t, a) => t + num(a.d.bal), 0);
  return { own, owe, net: own - owe };
};

export function formatMonthYear(s: string) {
  const d = s.replace(/\D/g, "").slice(0, 6);
  return d.length < 3 ? d : `${d.slice(0, 2)}/${d.slice(2)}`;
}
export function formatPct(s: string) {
  const v = s.replace(/[^0-9.]/g, "");
  const [a, b] = v.split(".");
  return b !== undefined ? `${a.slice(0, 3)}.${b.slice(0, 2)}` : a.slice(0, 3);
}

export function checkAccount(s: Section, a: Account): Record<string, string> {
  const e: Record<string, string> = {};
  if (!a.type) e.type = "Choose a type";
  for (const f of fieldsFor(s, a.type)) {
    if (f.req && !(a.d[f.id] ?? "").trim()) e[f.id] = "Required";
    if (f.type === "monthYear" && a.d[f.id] && !/^(0[1-9]|1[0-2])\/\d{4}$/.test(a.d[f.id])) e[f.id] = "Use MM/YYYY";
  }
  return e;
}

export const accountName = (a: Account) => a.d.nick || `${a.d.inst ? a.d.inst + " " : ""}${a.type}`;
