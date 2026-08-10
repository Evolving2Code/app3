# Press Run

Limited letterpress edition reservations for independent printers. Collectors pay to claim a specific copy number before the press run begins.

## Concept

**Press Run** serves Jordan Ellis, an independent letterpress printer who releases 15–30 copy poster editions. The core action is **claiming a copy number** — pay via Stripe to reserve № 7 of 25, receive a pickup code, collect your signed print at the studio.

## Tech Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Stripe Embedded Checkout (`ui_mode: 'embedded'`)
- Stripe webhook for payment confirmation (`checkout.session.completed`)

## Getting Started

```bash
npm install
cp .env.local.example .env.local
# Add your Stripe keys to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Stripe secret key (test or live) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | App URL for Stripe return URLs |

## Stripe Webhook Setup

For local development:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`.

For production on Vercel, create a webhook endpoint in the Stripe Dashboard pointing to:

```
https://your-domain.vercel.app/api/webhooks/stripe
```

Listen for `checkout.session.completed` events.

## Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.local.example`
4. Configure Stripe webhook for production URL
5. Deploy

## Design

Editorial print-specimen aesthetic — cream paper, warm ink black, rust registration marks. See [DECISIONS.md](./DECISIONS.md) for full rationale.

## Test Cards

Use Stripe test card `4242 4242 4242 4242` with any future expiry and CVC.
