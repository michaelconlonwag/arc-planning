# Arc Planning: notes for Claude

Arc Planning is a new flat-fee RIA (owner: Michael Conlon). Fully online, human-driven planning.
The owner is not a developer: explain changes in plain language, go step by step, keep things simple.

## Stack
- Next.js (App Router, TypeScript), plain CSS in `app/globals.css` (no Tailwind)
- Supabase (auth, Postgres, storage): project "arc-planning" (East US, Ohio). Keys live in `.env.local` (not committed) and in Vercel env vars; see `.env.example`. Helpers in `lib/supabase/`. Never use the secret/service_role key in browser code.
- Planned: Vercel hosting, e-signature
- Billing: Stripe Billing, pay-as-you-go plan (0.7% of billing volume, plus Stripe's card/ACH processing fees), monthly subscription
- Email, calendar, and video: Google Workspace. Clients email their planner directly; video meetings are booked through the planner's Google Calendar booking link (Google Meet)

## Brand (keep exactly)
- Colors: ink #122B2A, teal #0E5E5A (primary), teal hover #0B4B48, gold #D9A441 (accent), mint #8DBFB9, ivory #F6F3EC (background), muted #5C6B69
- Fonts: Fraunces (headings, serif, weight 400), Inter (body)
- Logo: teal arc with a gold dot (mint arc on dark backgrounds) + "Arc" in Fraunces. The word "Planning" is not in the logo; the full name "Arc Planning" appears in page titles, copy, and legal text.
- Backgrounds: ivory (default), sand (quiet alternate), brand teal (`.band-teal`), deep green/ink (`.dark`). No plain white sections, and never two beige (ivory/sand) sections back to back; teal and deep green may sit next to each other. Always add texture to colored bands: paper grain (`.grain`) and the arc motif (`.arcs`). White is for cards only.
- Voice: plain, warm, no jargon. Emphasize a real, dedicated human planner. Don't say "goals-based" to clients.

## Business rules
- Pricing in `lib/pricing.ts`: one price, $400/mo, planning plus investment management included (flat, never % of assets). Add-ons quoted separately: tax filing (Taxfyle), wills and trusts (EncorEstate). Month-to-month, cancel anytime.
- First month charged at signup; first-meeting guarantee refunds it.
- Fees deducted only from Altruist taxable accounts, never IRAs; otherwise card/ACH.
- Investment allocation is always a multiple of 10%, from 50% stocks / 50% bonds up to 100% stocks / 0% bonds (on the site, the demo, and in the app).
- Plan horizon: age 90 for both spouses. Retirement spending is monthly, today's dollars.
- Social Security included by default for each spouse; client can opt out.
- Compliance placeholders are marked "[Placeholder: ...]". Don't remove them without the owner's say.

## Client app (future build notes)
- Left sidebar (Overview, Goals, Retirement, Accounts, Investments, Taxes, Insurance & estate, Next steps): each item opens its own deeper page (e.g., click Goals, then a single goal for detail). The website's sample plan (`/sample-plan`, John & Jane Sample) just scrolls to sections; that's fine for the demo.
- Goals come before Retirement in the sidebar.
- No in-app secure messaging: clients use email. No Need/Want/Wish goal priorities.
- Once the real app exists, the website demo should become the real app logged into a John & Jane Sample test account.

## Onboarding (Get started, `/get-started`)
- Steps: 1 Create account, 2 About you (household), 3 Work and income, 4 Documents (Form CRS, ADV 2A/2B, privacy notice acknowledged with timestamp and version; e-sign client agreement; e-delivery consent), 5 Pay first month (Stripe), 6 Financial picture, 7 Book first meeting.
- Saving: `onboarding` table (one row per client, JSON answers, never the password) and append-only `consent_log` (document opened, e-delivery consent, acknowledgment, signature). Setup SQL in `supabase/schema.sql` (run in Supabase SQL Editor). Row-level security: clients see only their own rows. Falls back to practice mode (no saving) if Supabase can't be reached.
- Email confirmation is OFF in Supabase for now (owner's choice). Before launch: branded email templates (confirm, password reset, spouse invite) sent through custom SMTP from Google Workspace, then turn confirmation back on. The flow already handles both.
- Step 6 part 1 (built): accounts entered section by section (fields in `lib/accounts.ts`, from the approved prototype), then balance sheet confirm. Saved in the `accounts` table (one row per account). Plaid: "Connect automatically (coming soon)" placeholder on banking, retirement, investment, and debt sections. Goals and retirement income are next, built only from the owner's direction.
- Never collect or store SSNs. Altruist collects them in its own account-opening flow.
- Net worth and investable assets come from the financial picture, never asked directly.

## Data and security
- Client financial data is sensitive (SEC Regulation S-P). Use test data only until the owner confirms a security review.
- Never commit secrets. Use environment variables; `.env*` is gitignored.
