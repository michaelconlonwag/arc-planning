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
- Backgrounds (keep it tight): ivory (default), white (`.band-white`, crisp alternate; used for How it works), sand (quiet alternate), deep green/ink (`.dark`, a few anchor sections + footer). Never put two same-colored sections next to each other. Brand teal is for accents only: buttons, links, icons, charts, the closing CTA card. Paper grain (`.grain`) and the arc motif (`.arcs`) are the textures.
- Voice: plain, warm, no jargon. Emphasize a real, dedicated human planner. Don't say "goals-based" to clients.

## Business rules
- Pricing in `lib/pricing.ts`: Arc Plan $300/mo; management +$200/mo (flat, never % of assets). Month-to-month, cancel anytime.
- First month charged at signup; first-meeting guarantee refunds it.
- Managed fees deducted only from Altruist taxable accounts, never IRAs; otherwise card/ACH.
- Plan horizon: age 90 for both spouses. Retirement spending is monthly, today's dollars.
- Social Security included by default for each spouse; client can opt out.
- Compliance placeholders are marked "[Placeholder: ...]". Don't remove them without the owner's say.

## Data and security
- Client financial data is sensitive (SEC Regulation S-P). Use test data only until the owner confirms a security review.
- Never commit secrets. Use environment variables; `.env*` is gitignored.
