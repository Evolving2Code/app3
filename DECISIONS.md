# Press Run — Decision Log

This document records the product, design, and technical decisions made while building this application.

---

## Step 1 — Concept

**App name:** Press Run

**Target user:** Jordan Ellis, an independent letterpress printer who runs a one-person studio (Ellis Press Studio) and releases limited poster editions of 15–30 copies. Jordan sells at farmers markets and through Instagram, and needs to collect payment *before* committing expensive cotton rag paper and hand-mixed ink to a press run.

**The problem:** No-shows and informal Venmo deposits. Jordan once lost $200 in paper on a run where three people backed out after claiming copy numbers in a notebook. There's no good off-the-shelf tool for "sell numbered copies of a physical art edition with a deposit."

**Core action:** **Claim a copy number from an active press run.** The user browses open editions, sees which copy number is next available (№ 7 of 25), pays via Stripe, and receives a confirmed reservation with a pickup code. Payment gates the copy number — you cannot hold a number without paying.

**Why this isn't generic:** It's not a store (no cart, no inventory SKUs), not a booking system (no time slots), and not a crowdfunding platform (fixed price, fixed quantity, local pickup). It's a very specific workflow for a very specific craft economy.

---

## Step 2 — Design Direction

**Visual point of view:** Editorial print-specimen brutalism — inspired by letterpress type catalogs, WPA posters, and registration marks on commercial print proofs.

**Why it fits:** The user (Jordan) and the customer (art print collectors) live in a world of paper stock, ink colors, crop marks, and edition numbering. The UI should feel like a printed broadside or specimen sheet, not a SaaS dashboard. Every decorative element (registration marks, crop corners, paper texture, stamp animation) reinforces the product.

**Color palette:**
- Paper cream `#F2EBE0` — the color of cotton rag stock
- Warm paper `#E8DFD0` — aged/secondary stock tone
- Ink black `#1C1814` — warm black, not pure #000
- Rust `#B8492B` — registration mark red, used for accents and CTAs
- Sage `#5C6B4F` — secondary accent for press hardware in illustrations
- Gold `#C9A227` — metallic ink reference for Night Bloom edition

**Typography pairing:**
- **Oswald** (display) — condensed wood-type energy for headlines
- **Libre Baskerville** (serif) — body text with literary/editorial warmth
- **Special Elite** (mono) — typewriter/shop-floor feel for labels, copy numbers, and metadata

**Rejected:** Blue-purple gradients, Inter/Roboto defaults, rounded white cards on gray backgrounds, generic "clean SaaS" patterns.

**Illustrations:** Custom SVG poster art for each edition (Coastal Fog, Night Bloom, Signal Fire) plus a hero press illustration. These are inline SVG, not stock images — each edition has distinct visual identity matching its ink colors.

---

## Step 3 — Technical Decisions

### Stack
- **Next.js 16 App Router** with TypeScript and Tailwind CSS v4
- **Stripe Embedded Checkout** (`ui_mode: 'embedded'`) — payment form embedded in the checkout page, not a redirect to Stripe-hosted page
- **Stripe webhook** (`checkout.session.completed`) with signature verification — authoritative payment confirmation
- Structured for **Vercel** deployment with env vars in `.env.local`

### Payment flow
1. User selects edition → checkout page with embedded Stripe form
2. `POST /api/checkout` creates a Stripe Checkout Session with `ui_mode: 'embedded'`, attaching metadata (`editionSlug`, `editionTitle`, `copyNumber`)
3. User completes payment in embedded form
4. Stripe fires `checkout.session.completed` webhook → `POST /api/webhooks/stripe`
5. Webhook verifies signature, checks `payment_status === 'paid'`, creates reservation in store
6. User lands on `/success?session_id=...` — client polls `GET /api/reservations/verify` which checks Stripe API + local reservation store
7. Success page never trusts the return URL alone — it verifies via API which checks both Stripe session status and webhook-created reservation

### Copy number assignment
- Copy numbers are assigned sequentially (first paid = № 1, etc.)
- `getNextCopyNumber()` reads confirmed reservations and returns the next available
- Checkout API validates that the requested copy matches the next available (prevents race conditions with 409 response)
- This is the "real thing" payment gates: your specific numbered copy in a limited edition

### Reservation storage
- JSON file at `data/reservations.json` (local dev)
- On Vercel, writes to `/tmp/pressrun-reservations.json` (ephemeral but functional for demo)
- Production recommendation: migrate to Vercel KV, Postgres, or similar for persistent cross-instance storage
- Stripe session metadata serves as backup source of truth

### Why not a database?
- Keeps v1 deployable with zero external services beyond Stripe
- File store is sufficient for demo and local development
- README documents upgrade path for production persistence

### Dynamic rendering
- Pages that show inventory use `export const dynamic = 'force-dynamic'` since reservation counts change with each webhook

### Stripe API version
- Uses the Stripe SDK's default API version for compatibility with the installed package

---

## File Structure

```
src/
  app/
    page.tsx              — Landing / marketing
    edition/[slug]/       — Edition detail + reserve CTA
    checkout/             — Embedded Stripe checkout
    success/              — Post-payment confirmation
    api/
      checkout/           — Create embedded checkout session
      webhooks/stripe/    — Payment confirmation webhook
      reservations/verify — Server-side session verification
  components/             — UI components + SVG poster art
  lib/
    editions.ts           — Static edition catalog
    store.ts              — Reservation persistence
    stripe.ts             — Stripe client
    types.ts              — TypeScript interfaces
data/
  reservations.json       — Reservation store (gitignored in prod)
```

---

## What Would Come in v2

- Email confirmations via Resend/SendGrid on webhook
- Admin dashboard for Jordan to manage editions
- Persistent database (Vercel Postgres or Turso)
- Edition images uploaded to Cloudinary/Vercel Blob
- Waitlist for sold-out editions
- Print certificate PDF generation
