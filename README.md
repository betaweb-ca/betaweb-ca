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
- `STRIPE_PORTAL_CONFIGURATION_ID` — optional Customer Portal configuration ID (`bpc_...`).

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

## Stripe integration

- **`POST /api/checkout`** (`api/checkout.ts`): Creates hosted Stripe Checkout Sessions (`ui_mode: 'hosted_page'`) with `integration_identifier`, `tax_id_collection`, optional `automatic_tax`, and `tax_behavior`:
  - **Website Plan** (`mode: 'subscription'`): `$354 CAD` upfront (6 months prepaid) with `trial_end` clamped to 6 calendar months, then `$59 CAD/month` month-to-month.
  - **Client payments** (`mode: 'payment'`): `$1–$50,000 CAD`, with `invoice_creation: { enabled: true }` so Stripe automatically emails an invoice + receipt.
- **`POST /api/webhook`** (`api/webhook.ts`): Verifies Stripe webhook signatures (`STRIPE_WEBHOOK_SECRET`) on the raw request body and handles checkout completion / async payment status, subscription lifecycle (with fresh object retrieval), invoice payment events, customer/payment method updates, and risk events (`charge.dispute.created`, `charge.refunded`, `radar.early_fraud_warning.created`).
- **`POST /api/portal`** (`api/portal.ts`): Creates a short-lived Stripe Customer Portal session for clients returning from checkout with a verified unguessable `session_id`, letting them manage payment methods, download invoices/receipts, or cancel anytime.

### Shareable payment links

Send clients directly to `/clients` (or the shorter `/pay` alias), with optional query parameters to pre-fill and lock an invoice or deposit:

```
https://betaweb.ca/clients?amount=1200&for=Online%20store%20deposit&ref=INV-0042
https://betaweb.ca/pay?amount=899&for=Custom%20redesign
```

- `amount` — locks the payment to this CAD amount (`$1–$50,000`)
- `for` — description of what the payment is for
- `ref` — invoice or quote number

## Project structure

```
api/
  checkout.ts              # Stripe Checkout Session endpoint (Vercel + local dev)
  webhook.ts               # Signature-verified Stripe webhook handler
  portal.ts                # Customer Portal session endpoint (verified by checkout session_id)
src/
  assets/work/             # Client project screenshots (desktop + mobile)
  components/              # Section and UI components
  lib/
    checkout.ts            # Client helpers for /api/checkout and /api/portal
    site.ts                # Central plan pricing and contact details
  pages/
    Home.tsx               # Main landing page (/)
    Clients.tsx            # Client payment page (/clients, /pay)
    NotFound.tsx           # 404 fallback
    Root.tsx               # App shell + scroll restoration + reveal observer
  routes.ts                # React Router routes
  server/
    stripe.ts              # Shared Stripe config, tax helpers, and catalog constants
  index.css                # Design tokens, fonts, animations
tests/
  stripe.test.ts           # Unit tests for checkout, webhook, and portal handlers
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
