# Betaweb.ca

Marketing site and client payment portal for [Betaweb](https://betaweb.ca) — premium websites for small businesses at **$59/month CAD**, plus custom e-commerce and software builds.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Stripe** (Payments, Invoicing, Customer Portal, Webhooks, and Stripe Tax).

## Requirements

- Node.js 22+
- npm 10+

## Setup

```bash
npm install
cp .env.example .env
```

Configure your Stripe credentials in `.env` (server-side only; never prefix with `VITE_`):

- `STRIPE_SECRET_KEY` — restricted key (`rk_test_...` / `rk_live_...`) or secret key (`sk_test_...` / `sk_live_...`).
- `STRIPE_WEBHOOK_SECRET` — signing secret (`whsec_...`) for `/api/webhook`. Locally, start forwarding with:
  ```bash
  stripe listen --forward-to localhost:5173/api/webhook
  ```
- `STRIPE_AUTOMATIC_TAX` — set to `true` **only after** setting your head office address and active Canada GST/HST registration in **Stripe Dashboard → Tax**.
- `STRIPE_TAX_BEHAVIOR` — `exclusive` (adds GST/HST at checkout, default) or `inclusive`.
- `STRIPE_WEBSITE_PLAN_PRICE_ID` — optional catalog Price ID (`price_...`) for the `$59/mo` Website Plan.
- `VITE_STRIPE_PORTAL_URL` — public customer portal login link; defaults to the sandbox link.

Without `STRIPE_SECRET_KEY`, the site still runs and builds cleanly — clicking checkout shows a WhatsApp fallback message.

## Run locally

```bash
npm run dev
```

## Typecheck, test & build

```bash
npm test
npm run build
```

Output is written to `dist/`. Preview the production build:

```bash
npm run preview
```

## Payments

- **Website Plan**: `$59 CAD` a month from sign-up, 6-month minimum (see `/terms`). `POST /api/checkout` creates the hosted Stripe Checkout session.
- **Custom work**: not paid through this site. Send a Stripe Invoice or Payment Link from the Dashboard.
- **Billing management**: Stripe's customer portal login link. Customers can cancel there (at period end). The webhook moves cancellations made in the first 6 months to the end of month 6. To let a client leave early, cancel immediately in Stripe or set `minimum_waived=true` in the subscription metadata.
- **`POST /api/webhook`**: verifies Stripe signatures and logs events. It does not notify anyone; turn on payment emails in Stripe.

## Project structure

```
api/
  checkout.ts              # Stripe Checkout Session endpoint (Vercel + local dev)
  webhook.ts               # Signature-verified Stripe webhook handler
src/
  assets/work/             # Client project screenshots (desktop + mobile)
  components/              # Section and UI components
  lib/
    checkout.ts            # Client helper for /api/checkout
    site.ts                # Central plan pricing and contact details
  pages/
    Home.tsx               # Main landing page (/)
    Clients.tsx            # Existing Clients page (/clients, /pay)
    Terms.tsx              # Website Plan terms (/terms)
    NotFound.tsx           # 404 fallback
    Root.tsx               # App shell + scroll restoration + reveal observer
  routes.ts                # React Router routes
  server/
    stripe.ts              # Shared Stripe config, tax helpers, and catalog constants
  index.css                # Design tokens, fonts, animations
tests/
  stripe.test.ts           # Unit tests for checkout and webhook handlers
vite-plugin-api-dev.ts     # Serves /api/*.ts during `vite dev`
vercel.json                # Vercel SPA rewrite, security headers (CSP), + build settings
```

## Deploy to Vercel

1. Import the GitHub repo at [vercel.com](https://vercel.com)
2. `vercel.json` configures the Vite build, security headers, and SPA routing automatically
3. Add `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` under **Project Settings → Environment Variables** (mark as **Sensitive**)
4. Add your production webhook endpoint (`https://betaweb.ca/api/webhook`) in **Stripe Dashboard → Developers → Webhooks**
5. Deploy

## License

Private — Betaweb.
