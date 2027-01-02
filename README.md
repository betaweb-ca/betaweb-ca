# Betaweb.ca

Marketing site and client payment portal for [Betaweb](https://betaweb.ca) — websites for small businesses from **$49/month CAD**, plus custom e-commerce and software builds.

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
- `VITE_STRIPE_PORTAL_URL` — public customer portal login link; defaults to the live link.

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

## Leads

Every "Get started" button opens `/get-started`. `POST /api/lead` emails the form to `LEADS_TO` through Resend. Leads are not stored anywhere else.

1. Create a Resend account with the address that should receive leads.
2. Set `RESEND_API_KEY` and `LEADS_TO` in Vercel, then redeploy.
3. Send a test lead and check your inbox and spam folder.

## Sign-up links

Send these to customers who are ready to pay. They skip the form and go to Stripe:

- `https://betaweb.ca/join/basic`
- `https://betaweb.ca/join/premium`
- `https://betaweb.ca/join` to let them choose

They are hidden from search engines.

## Payments

- **Website plans**: Basic and Premium, month to month. Prices and features live in `src/lib/plans.ts`, which the site and `POST /api/checkout` both read.
- **Setup fee**: $249, set in `src/lib/plans.ts`. Customers pay it at checkout or have it waived by staying 6 months. If a plan with waived setup ends early, the webhook drafts a $249 invoice in Stripe and emails `LEADS_TO`. Nothing goes to the client until you send the draft. To skip the fee, set `setup_forgiven=true` in the subscription metadata before the plan ends. Plans sold before January 2, 2027 are never charged it. The webhook endpoint must receive `customer.subscription.deleted`.
- **Custom work**: not paid through this site. Send a Stripe Invoice or Payment Link from the Dashboard.
- **Billing management**: Stripe's customer portal login link. Customers can cancel there (at period end). Subscriptions made before December 28, 2026 agreed to a 6-month minimum, so the webhook moves their early cancellations to the end of month 6. To let one of those clients leave early, cancel immediately in Stripe or set `minimum_waived=true` in the subscription metadata.
- **`POST /api/webhook`**: verifies Stripe signatures and logs events. It only emails you about early cancellations; turn on payment emails in Stripe.

## Search

`npm run build` renders every page to HTML so search engines and AI tools can read it without running JavaScript.

- **Add a blog post**: add an entry to `src/content/posts.tsx`. Its page, tags, sitemap entry and llms.txt line are generated.
- **Add a page**: add it to `src/routes.ts` and `src/lib/seo.ts`.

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
    site.ts                # Contact details and pre-written messages
    plans.ts               # Plan prices and features (shared with the server)
    seo.ts                 # Title, description, tags and structured data for every page
  content/
    faqs.ts                # Homepage questions and answers
    posts.tsx              # Blog posts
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
scripts/prerender.mjs      # Writes real HTML per page, plus sitemap.xml, llms.txt and 404.html
vite-plugin-api-dev.ts     # Serves /api/*.ts during `vite dev`
vercel.json                # Clean URLs, security headers (CSP), + build settings
```

## Deploy to Vercel

1. Import the GitHub repo at [vercel.com](https://vercel.com)
2. `vercel.json` configures the Vite build, security headers and clean URLs automatically
3. Add `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` under **Project Settings → Environment Variables** (mark as **Sensitive**)
4. Add your production webhook endpoint (`https://betaweb.ca/api/webhook`) in **Stripe Dashboard → Developers → Webhooks**
5. Deploy

## License

Private — Betaweb.
