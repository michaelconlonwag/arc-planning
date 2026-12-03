# Arc Planning: notes for Claude

Arc Planning is a new flat-fee RIA (owner: Michael Conlon). Fully online, human-driven planning.
The owner is not a developer: explain changes in plain language, go step by step, keep things simple.

## Stack
- Next.js (App Router, TypeScript), plain CSS in `app/globals.css` (no Tailwind)
- Planned: Supabase (auth, Postgres, storage), Vercel hosting, Stripe, e-signature, scheduling

## Brand (keep exactly)
- Colors: ink #122B2A, teal #0E5E5A (primary), teal hover #0B4B48, gold #D9A441 (accent), mint #8DBFB9, ivory #F6F3EC (background), muted #5C6B69
- Fonts: Fraunces (headings, serif, weight 400), Inter (body)
- Logo: teal arc with a gold dot (mint arc on dark backgrounds) + "Arc" in Fraunces. The word "Planning" is not in the logo; the full name "Arc Planning" appears in page titles, copy, and legal text.
- Backgrounds: ivory (default), sand (quiet alternate), brand teal (`.band-teal`), deep green/ink (`.dark`). No plain white sections, and never two beige (ivory/sand) sections back to back; teal and deep green may sit next to each other. Always add texture to colored bands: paper grain (`.grain`) and the arc motif (`.arcs`). White is for cards only.
- Voice: plain, warm, no jargon. Emphasize a real, dedicated human planner. Don't say "goals-based" to clients.

## Business rules
- Pricing in `lib/pricing.ts`: one price, $400/mo, planning plus investment management included (flat, never % of assets). Business owners/complex situations $600/mo, decided in the intro call. Add-ons quoted separately: tax filing (Taxfyle), wills and trusts (EncorEstate). Month-to-month, cancel anytime.
- First month charged at signup; first-meeting guarantee refunds it.
- Fees deducted only from Altruist taxable accounts, never IRAs; otherwise card/ACH.
- Plan horizon: age 90 for both spouses. Retirement spending is monthly, today's dollars.
- Social Security included by default for each spouse; client can opt out.
- Compliance placeholders are marked "[Placeholder: ...]". Don't remove them without the owner's say.

## Data and security
- Client financial data is sensitive (SEC Regulation S-P). Use test data only until the owner confirms a security review.
- Never commit secrets. Use environment variables; `.env*` is gitignored.
