# Astro Engine Next.js starter

A polished Next.js SaaS demo with a real server-side Astro Engine hosted-checkout integration and signed webhook verification.

## What it demonstrates

- A responsive fictional SaaS landing page and pricing page.
- Server-only `POST /developer/v1/checkout-sessions` using `x-api-key`.
- A trusted `externalReference` that links checkout to the authenticated user.
- Redirect to the hosted checkout URL returned by Astro.
- HMAC-SHA256 verification over the exact raw webhook body.
- Timestamp tolerance, event-ID deduplication, test-mode protection, and access-state mapping.

The included identity is intentionally a fixed demo user. Replace `DEMO_USER_ID` with the immutable ID from your existing authentication system. The in-memory event/access store makes local experimentation immediate; before production, replace [`src/lib/demo-store.ts`](src/lib/demo-store.ts) with a durable transaction that has a unique constraint on `Astro-Event-Id` and updates your user entitlement atomically.

## Prerequisites

- Node.js 20.9 or newer.
- An Astro Engine account with a published checkout and price.
- An API key with `checkout_sessions.write`.
- A webhook endpoint signing secret.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill `.env.local` with your test credentials, then open `http://localhost:3000/plans`. Configure a webhook in Astro pointing to a public HTTPS tunnel for `http://localhost:3000/api/astro/webhook` and subscribe to the payment/subscription events your product uses.

Run all checks:

```bash
npm run check
```

## Environment variables

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `ASTRO_API_URL` | Server only | Developer API origin, normally `https://api.astroengine.com.br` |
| `ASTRO_API_KEY` | Server only | Scoped API key used to create sessions |
| `ASTRO_CHECKOUT_SLUG` | Server only | Published checkout slug |
| `ASTRO_PRICE_ID` | Server only | Existing Astro price ID (`pri_...`) |
| `ASTRO_WEBHOOK_SECRET` | Server only | Endpoint signing secret shown at webhook creation |
| `DEMO_USER_ID` | Server only | Local demo identity; replace with your authenticated user ID |

None of these values use the `NEXT_PUBLIC_` prefix. Do not expose the API key or signing secret to client components.

## Checkout and subscription behavior

The demo creates a `hosted` session. Payment methods—including Pix and card—are shown by Astro according to the published checkout and connected provider. If the selected price is recurring and the provider supports it, Astro creates/manages the subscription and sends lifecycle webhooks.

Browser redirects and the `/success` page never grant access. Only a valid production webhook can change access state. Adapt the sample mapping to your product's explicit grace-period policy.

## Production checklist

- Replace the demo user with your real authenticated principal.
- Replace the in-memory store with one database transaction and a unique event-ID index.
- Keep secrets in the hosting provider's secret manager.
- Choose an explicit policy for `past_due` and failed invoices.
- Return 2xx quickly and move slow side effects to a job queue.
- Test sandbox events, invalid signatures, retries, duplicates, disputes, and cancellation.
- Review the current [Astro docs](https://astroengine.com.br/docs/) and [OpenAPI](https://astroengine.com.br/docs/openapi.json).

Astro Engine does not add a percentage-based transaction fee. Connected payment providers still charge their own processing fees.

## License

MIT

