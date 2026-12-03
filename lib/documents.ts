// Client documents shown during onboarding.
// SAMPLE TEXT ONLY. Real documents will come from compliance before launch.
// Bump `version` whenever a document changes: each client's record saves which version they received.

export type ClientDoc = { id: string; title: string; short: string; version: string; body: string[] };

const FILLER = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
];

export const DISCLOSURES: ClientDoc[] = [
  {
    id: "crs", title: "Form CRS (Client Relationship Summary)", short: "A plain-English summary of our services, fees, and conflicts.",
    version: "SAMPLE-2026-12-01",
    body: ["Item 1. Introduction. Arc Planning, LLC is registered as an investment adviser. " + FILLER[0], "Item 2. Relationships and services. " + FILLER[1], "Item 3. Fees, costs, conflicts, and standard of conduct. " + FILLER[2], "Item 4. Disciplinary history. " + FILLER[3], "Item 5. Additional information. " + FILLER[0]],
  },
  {
    id: "adv2a", title: "Form ADV Part 2A (Firm Brochure)", short: "Details about our firm, services, fees, and how we invest.",
    version: "SAMPLE-2026-12-01",
    body: ["Item 4. Advisory business. " + FILLER[1], "Item 5. Fees and compensation. " + FILLER[2], "Item 8. Methods of analysis and investment strategies. " + FILLER[3], "Item 12. Brokerage practices. " + FILLER[0], "Item 15. Custody. " + FILLER[1]],
  },
  {
    id: "adv2b", title: "Form ADV Part 2B (Brochure Supplement)", short: "Background on your planner, Michael Conlon.",
    version: "SAMPLE-2026-12-01",
    body: ["Item 2. Educational background and business experience. " + FILLER[2], "Item 3. Disciplinary information. " + FILLER[3], "Item 6. Supervision. " + FILLER[0]],
  },
  {
    id: "privacy", title: "Privacy Notice", short: "What information we collect and how we protect it.",
    version: "SAMPLE-2026-12-01",
    body: ["What we collect. " + FILLER[3], "How we use and share it. " + FILLER[0], "How we protect it. " + FILLER[1], "Your choices. " + FILLER[2]],
  },
];

export const AGREEMENT_VERSION = "SAMPLE-2026-12-01";

// The client agreement, filled in with the client's details.
export function agreementText(a: { clients: string; address: string; date: string; fee: string }): string[] {
  return [
    `This Investment Advisory and Financial Planning Agreement is made on ${a.date} between Arc Planning, LLC ("Adviser") and ${a.clients} ("Client"), of ${a.address}.`,
    `1. Services. Adviser will provide financial planning and discretionary investment management. ${FILLER[0]}`,
    `2. Discretionary authority. Client grants Adviser authority to buy and sell investments in accounts Adviser manages, without asking first. ${FILLER[1]}`,
    `3. Fee. Client will pay a flat fee of ${a.fee} per month, billed monthly in advance. The fee is never a percentage of assets. The first month is refunded if Client is not satisfied after the first meeting. ${FILLER[2]}`,
    `4. Term and cancellation. This agreement is month-to-month. Either party may cancel at any time by written notice. ${FILLER[3]}`,
    `5. Electronic delivery and signatures. Client agrees to receive documents electronically and that an electronic signature is as valid as a handwritten one. ${FILLER[0]}`,
    `6. Governing law. ${FILLER[1]}`,
  ];
}
