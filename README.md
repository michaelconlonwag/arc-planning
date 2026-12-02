# Arc Planning

The website and client app for Arc Planning, a flat-fee, fully online financial planning firm.

## What's here

| Folder | What it is |
|---|---|
| `app/` | The pages. `app/page.tsx` is the homepage. Each folder inside is a page at that address (for example `app/get-started` is `/get-started`). |
| `app/globals.css` | The brand: colors, fonts, buttons, and page styles. Change a color at the top and it updates everywhere. |
| `components/` | Reusable pieces, like the logo and each homepage section. |
| `lib/pricing.ts` | Prices in one place. Change them here and the site updates. |

## Build plan

1. **Foundation and marketing site** ✅
2. Client logins (Supabase)
3. Onboarding, saved to the database
4. Accounts and balance sheet
5. Goals, retirement income
6. Planner view
7. Payments (Stripe), e-signature, scheduling

## Running it on a computer (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Going live

Hosted on Vercel. Every change saved to the `main` branch on GitHub goes live automatically.
