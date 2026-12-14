# Evan Textiles

A server-rendered textile storefront and private admin studio built with Next.js App Router, TypeScript, PostgreSQL, Drizzle ORM and Tailwind CSS.

## What is included

- Public storefront at `/`, with search, category/fabric filters, sorting, product cards and product detail galleries.
- Admin sign-in at `/admin/login`; inventory, branding and security tools are protected by Next.js 16 Proxy and server-side session checks.
- Signed, HTTP-only admin cookies; optional email/SMS OTP and single-use hashed recovery codes.
- PostgreSQL schema, Drizzle migrations and a seed command for the requested initial admin and store settings.
- Cloudinary image upload endpoint, guarded by an authenticated admin session.
- A polished local preview catalogue when `DATABASE_URL` is absent. Database writes require a configured PostgreSQL connection.
- Responsive layouts for narrow phones, larger phones, tablets, and landscape orientation, with touch-sized controls and safe-area spacing.

## Project structure

```text
app/
  (storefront)/                 Public `/` and `/dress/[id]` routes
  (auth)/admin/login/           Public admin sign-in and 2FA flow
  (admin)/admin/                Dashboard, inventory and settings
  api/upload/                   Authenticated Cloudinary upload handler
  globals.css
  layout.tsx                    Dynamic store metadata
proxy.ts                        Admin route gate (Next.js 16 Proxy convention)
src/
  components/admin/             Admin forms, navigation and inventory UI
  components/storefront/        Store header, catalogue and dress detail UI
  db/schema.ts                  PostgreSQL Drizzle schema
  db/seed.ts                    Default admin and branding seed
  lib/actions/                  Auth, dress and settings Server Actions
  lib/auth.ts                   Signed session and pending-2FA cookies
  lib/data.ts                   Storefront/admin data access
drizzle.config.ts
drizzle/                        Generated PostgreSQL migrations
```

## Setup

1. Install dependencies with `pnpm install`.
2. Configure `.env.local` using `.env.example`. `DATABASE_URL` should be a Neon PostgreSQL connection string. Set a long random `SESSION_SECRET` before deploying.
3. Generate and apply the schema:

   ```bash
   pnpm db:generate
   pnpm db:migrate
   pnpm db:seed
   ```

4. Start the app with `pnpm dev`.

The seed creates `admin` / `Admin@123` only if no admin exists. Change that password in **Admin → Security & access** immediately after the first sign-in.

To force the public demo catalogue locally when a database URL is present but its schema has not been migrated, start the dev server with `TEXTILES_DEMO_MODE=true`. This override is ignored in production.

## Responsive behavior

The storefront and admin studio adapt from 320px-wide phones through tablet and desktop layouts. On phones, navigation becomes a compact menu, catalogue controls reflow into a two-column filter grid, product details stack vertically, and admin tables remain usable with horizontal scrolling. Landscape phones and reduced-motion preferences are also handled.

## Optional production integrations

- **Email 2FA:** configure `RESEND_API_KEY` and `EMAIL_FROM`.
- **SMS 2FA:** configure `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` and `TWILIO_FROM_NUMBER`.
- **Product and logo images:** configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.

For local development only, missing email/SMS provider settings log the generated OTP to the server console. Production requires the corresponding provider configuration.

## Validation

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
