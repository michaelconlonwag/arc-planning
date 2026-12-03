// Client onboarding ("Get started"): what we collect and how we check it.
// No Social Security numbers are ever collected or stored here. Altruist collects
// them in its own account-opening flow.

export const STEPS = [
  "Create your account",
  "About you",
  "Work and income",
  "Documents and signature",
  "Your first month",
  "Your financial picture",
  "Meet your planner",
] as const;

export type Person = {
  firstName: string;
  lastName: string;
  email: string;
  dob: string; // MM/DD/YYYY as typed
  citizen: "yes" | "no" | "";
  employment: "Employed" | "Self-employed" | "Retired" | "Not working" | "";
  employer: string;
  jobTitle: string;
  income: string; // typed with commas, e.g. "145,000"
};

export type Dependent = { name: string; age: string };

export type Onboarding = {
  you: Person;
  password: string;
  phone: string;
  street: string;
  unit: string;
  city: string;
  state: string;
  zip: string;
  maritalStatus: string;
  household: "single" | "couple";
  spouse: Person;
  dependents: Dependent[];
  filingStatus: string;
  heardFrom: string;
  // Step 4: documents and signature
  eDelivery: boolean;
  viewed: Record<string, string>; // doc id -> time first opened
  acknowledged: boolean;
  signatureName: string;
  signedAt: string;
  // Step 5: first month
  payMethod: "ach" | "card" | "";
  laterFrom: "same" | "altruist";
  paidAt: string;
};

export const emptyPerson = (): Person => ({
  firstName: "", lastName: "", email: "", dob: "", citizen: "", employment: "", employer: "", jobTitle: "", income: "",
});

export const emptyOnboarding = (): Onboarding => ({
  you: emptyPerson(), password: "", phone: "", street: "", unit: "", city: "", state: "", zip: "",
  maritalStatus: "", household: "single", spouse: emptyPerson(), dependents: [], filingStatus: "", heardFrom: "",
  eDelivery: false, viewed: {}, acknowledged: false, signatureName: "", signedAt: "",
  payMethod: "", laterFrom: "same", paidAt: "",
});

export const fullName = (p: Person) => `${p.firstName.trim()} ${p.lastName.trim()}`.trim();
export const sameName = (a: string, b: string) => a.trim().replace(/\s+/g, " ").toLowerCase() === b.trim().replace(/\s+/g, " ").toLowerCase();

export const STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN",
  "MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA",
  "WV","WI","WY",
];

export const MARITAL = ["Single", "Married", "Domestic partnership", "Divorced", "Widowed"];
export const FILING = ["Single", "Married filing jointly", "Married filing separately", "Head of household", "Qualifying surviving spouse"];
export const EMPLOYMENT = ["Employed", "Self-employed", "Retired", "Not working"] as const;
export const HEARD = ["Search engine", "Friend or family", "Social media", "Podcast or article", "Accountant or attorney", "Other"];

// ---- Formatting while typing ----
export const digits = (s: string) => s.replace(/\D/g, "");

export function formatMoney(s: string) {
  const d = digits(s).replace(/^0+(?=\d)/, "").slice(0, 10);
  return d ? Number(d).toLocaleString("en-US") : "";
}

export function formatPhone(s: string) {
  const d = digits(s).slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function formatDate(s: string) {
  const d = digits(s).slice(0, 8);
  if (d.length < 3) return d;
  if (d.length < 5) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

// ---- Checks ----
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

export function ageFrom(dob: string): number | null {
  const m = dob.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [mo, da, yr] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(yr, mo - 1, da);
  if (d.getMonth() !== mo - 1 || d.getDate() !== da) return null;
  const now = new Date();
  let age = now.getFullYear() - yr;
  if (now.getMonth() < mo - 1 || (now.getMonth() === mo - 1 && now.getDate() < da)) age--;
  return age >= 0 && age < 120 ? age : null;
}

export type Errors = Record<string, string>;

export function checkStep(step: number, o: Onboarding): Errors {
  const e: Errors = {};
  const req = (key: string, val: string, msg: string) => { if (!val.trim()) e[key] = msg; };

  if (step === 0) {
    req("you.firstName", o.you.firstName, "Enter your first name");
    req("you.lastName", o.you.lastName, "Enter your last name");
    if (!isEmail(o.you.email)) e["you.email"] = "Enter a valid email";
    if (o.password.length < 10) e.password = "Use at least 10 characters";
  }

  if (step === 1) {
    const age = ageFrom(o.you.dob);
    if (age === null) e["you.dob"] = "Enter your date of birth as MM/DD/YYYY";
    else if (age < 18) e["you.dob"] = "You must be 18 or older";
    if (digits(o.phone).length !== 10) e.phone = "Enter a 10-digit phone number";
    req("street", o.street, "Enter your street address");
    req("city", o.city, "Enter your city");
    req("state", o.state, "Select your state");
    if (digits(o.zip).length !== 5) e.zip = "Enter a 5-digit ZIP code";
    req("you.citizen", o.you.citizen, "Choose one");
    req("maritalStatus", o.maritalStatus, "Choose one");
    if (o.household === "couple") {
      req("spouse.firstName", o.spouse.firstName, "Enter their first name");
      req("spouse.lastName", o.spouse.lastName, "Enter their last name");
      if (!isEmail(o.spouse.email)) e["spouse.email"] = "Enter a valid email";
      else if (o.spouse.email.trim().toLowerCase() === o.you.email.trim().toLowerCase()) e["spouse.email"] = "Use a different email than yours, so you each get your own login";
      const sAge = ageFrom(o.spouse.dob);
      if (sAge === null) e["spouse.dob"] = "Enter their date of birth as MM/DD/YYYY";
      req("spouse.citizen", o.spouse.citizen, "Choose one");
    }
    o.dependents.forEach((d, i) => {
      req(`dep.${i}.name`, d.name, "Enter a name");
      if (!digits(d.age)) e[`dep.${i}.age`] = "Enter an age";
    });
  }

  if (step === 2) {
    const people: ["you" | "spouse", Person][] = [["you", o.you]];
    if (o.household === "couple") people.push(["spouse", o.spouse]);
    for (const [k, p] of people) {
      req(`${k}.employment`, p.employment, "Choose one");
      if (p.employment === "Employed" || p.employment === "Self-employed") {
        req(`${k}.employer`, p.employer, p.employment === "Self-employed" ? "Enter your business name" : "Enter the employer");
        req(`${k}.jobTitle`, p.jobTitle, "Enter a job title");
        req(`${k}.income`, p.income, "Enter yearly income (0 is fine)");
      }
    }
    req("filingStatus", o.filingStatus, "Choose one");
  }
  if (step === 3) {
    if (!o.eDelivery) e.eDelivery = "Please agree to receive documents electronically";
    if (!o.acknowledged) e.acknowledged = "Please confirm you received these documents";
    if (!o.signedAt) e.signature = "Please sign your client agreement";
  }

  if (step === 4) {
    if (!o.payMethod) e.payMethod = "Choose how to pay";
    else if (!o.paidAt) e.pay = "Complete your first payment";
  }
  return e;
}
