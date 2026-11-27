# ShingleTech Website

Professional marketing site for ShingleTech, a locally owned roofing & siding contractor in Union, MO. Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS 4, with a Postgres-backed online booking system and admin panel.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home — hero, trust bar, services, Owens Corning visualizer, process, reviews, FAQ, contact form |
| `/book` | Online booking for free estimates (falls back to call/contact if booking isn't configured) |
| `/instant-quote` | RoofMammoth.ai instant roof price (only linked once `NEXT_PUBLIC_ROOFMAMMOTH_KEY` is set) |
| `/services` | Services overview |
| `/services/shingle-roofing` | Shingle roofing + OC color explorer & warranty tiers |
| `/services/metal-roofing` | Metal roofing |
| `/services/roofing-repair-storm-damage` | Repair & storm damage |
| `/services/siding-installation-repair` | Siding |
| `/services/commercial-roofing` | Commercial (TPO/EPDM/coatings) |
| `/services/roofing-services` | Legacy general landing page (kept for existing Google Ads links) |
| `/service-areas` + `/service-areas/[city]` | Local-SEO city pages (Washington, Union, Pacific, Sullivan, St. Clair, New Haven, Gray Summit) |
| `/about` | Story, community commitment, credentials |
| `/contact` | Estimate form + contact info |
| `/admin` | Staff-only: appointments, availability, team (not indexed) |

## Architecture Notes

- **`app/lib/business.ts`** is the single source of truth for the business name, phone, email, address, service areas, services, and verified trust signals. Edit there; it propagates everywhere including schema markup.
- **Layouts**: public pages live in the `app/(site)/` route group, whose layout renders the header, footer, analytics, schema, and third-party widgets. `app/admin/` has its own layout without any of that. (Route groups don't affect URLs.)
- **SEO**: `app/sitemap.ts` and `app/robots.ts` are generated routes (robots blocks `/admin` and `/api`). JSON-LD lives in `LocalBusinessSchema`, `Breadcrumbs`, `FaqSection`, and `ServicePageLayout`.
- **Owens Corning widgets** (official, free — docs at owenscorning.com/en-us/roofing/widgets):
  - Design EyeQ visualizer on the home page (`OwensCorningSection`); Duration color explorer on the shingle page (`OcShingleWidgets`).
  - `app/lib/oc-widget.ts` re-loads OC's `widget.js` across client-side navigations and rewrites injected iframe URLs to `/en-us/` to dodge an X-Frame-Options block on OC's locale redirect. Don't remove that rewrite.
- **Contact form** submits client-side to Web3Forms and fires a Google Ads conversion (`ContactForm.tsx`). Don't restructure it.
- **Analytics**: GA4 + Google Ads tags are in `app/(site)/layout.tsx` (so admin pages aren't tracked).

## Online Booking & Admin Panel

Customers pick an open time at `/book`; staff manage everything at `/admin`.

**How it works**
- Staff add **availability blocks** (e.g. "Mon/Wed/Fri 9 AM–1 PM, 60-minute slots, for the next 8 weeks"). Each block is split into bookable slots. All times are Central.
- Customers see open slots up to 60 days out (no slots within 2 hours of now — see `BOOKING_RULES` in `app/lib/booking.ts`).
- Booking is race-safe: the slot is re-validated inside a locked transaction, and a unique index makes double-booking impossible.
- On booking, the office gets an email via Web3Forms (same account as the contact form), and a Google Ads conversion + GA4 `appointment_booked` event fire.
- Admin panel: appointment list with tap-to-call, map links, status (Scheduled / Completed / No-show / Cancelled — cancelling re-opens the slot), and private team notes; availability management; team management (owners add/remove staff and reset passwords; everyone can change their own password).

**Code map**: `db/schema.sql` (tables), `app/lib/booking.ts` (slots + booking), `app/lib/auth.ts` + `app/lib/session-token.ts` (bcrypt passwords, signed session cookies re-checked against the DB), `proxy.ts` (gates `/admin` and `/api/admin`), `app/api/` (routes), `app/admin/` (panel UI), `app/components/BookingWidget.tsx` (public widget).

**Going live**
1. Create a Postgres database. Easiest: Vercel dashboard → Storage / Marketplace → **Neon** → connect to this project (it sets `DATABASE_URL` automatically; the free tier is plenty).
2. In Vercel → Settings → Environment Variables, add `ADMIN_SESSION_SECRET` (generate with the command in `.env.example`).
3. From your machine, with the production `DATABASE_URL` in your environment, create the tables and the owner login:
   ```bash
   DATABASE_URL="postgres://…" npm run db:migrate
   DATABASE_URL="postgres://…" npm run admin:create -- --email nic@shingletech.com --name "Nic Nappier" --role owner
   ```
   (`admin:create` prompts for the password.) Then add the office assistant from **Admin → Team & Account**.
4. Redeploy. The header CTA switches from "Get a Free Estimate" (contact form) to "Book a Free Estimate" (`/book`) once both variables are set.
5. Sign in at `/admin` and add availability — customers can't book until there are open blocks.

**Booking from Google and Facebook** — one booking system, linked from each channel. The `source` parameter shows up on each appointment so you can see which channel is working:
- **Google Business Profile** → Edit profile → **Bookings / Appointment links** → `https://shingletech.com/book?source=google`
- **Facebook Page** → Edit action button → **Book Now** → "Link to website" → `https://shingletech.com/book?source=facebook`

Google's native "Reserve with Google" button is limited to Google's approved scheduling partners, so a custom system uses the appointment-link route above, which Google displays as a booking button on the profile.

## RoofMammoth.ai (instant roof quotes)

ShingleTech's RoofMammoth embed ID is built into `app/lib/integrations.ts` (it's public — it appears in the page source); `NEXT_PUBLIC_ROOFMAMMOTH_KEY` overrides it. That enables:
- `/instant-quote` — an on-domain page hosting the estimator, plus an "Instant Quote" nav link.
- A floating "Instant Roof Quote" button (bottom-left) on every public page.

For Google and Facebook, link to **`https://shingletech.com/instant-quote`** rather than RoofMammoth's hosted link, so visitors land on our domain. On the Google Business Profile, add it as a post with a "Get offer" button (or a second appointment link) and turn on the **Online estimates** attribute if it's offered for our category.

## Rosie AI chat

**Currently off.** ShingleTech's Rosie business ID is `dba91992-08e0-4e0f-80d6-d659537d5b42`, but Rosie's settings API returned 404 for it, so the widget isn't activated on Rosie's side yet. Once `https://api.heyrosie.com/api/sms/<id>/settings` returns 200, turn it on by setting that ID as the default in `app/lib/integrations.ts` (or via `NEXT_PUBLIC_ROSIE_BUSINESS_ID`). Add `shingletech.com` (plus any Vercel preview domains used for testing) to Rosie's **allowed domains** in Rosie admin → Settings → Website Widgets. The chat bubble loads on every public page (bottom-right), never on `/admin`. Rosie answers from the same business knowledge as its phone agent; staff can take over live chats from Rosie's Conversations tab.

## Development

```bash
npm install
cp .env.example .env.local   # then fill in what you need
npm run db:migrate           # create tables in DATABASE_URL
npm run admin:create -- --email you@example.com --name "You"
npm run dev                  # http://localhost:3000
npm run build
npm run lint
```

Every feature is optional: without `DATABASE_URL`/`ADMIN_SESSION_SECRET` the site runs with booking hidden, and the RoofMammoth widget uses the ID built into `app/lib/integrations.ts` (Rosie stays off until its ID is set).

## Deployment

Push to GitHub and Vercel deploys automatically. Set environment variables in Vercel before expecting booking or widgets to appear in production. Re-run `npm run db:migrate` against production after pulling changes that touch `db/schema.sql` (it's idempotent).

## Brand

- Primary accent: red-600 (`#dc2626`), dark: slate-900. Defined in `app/globals.css`.
- Typeface: Geist (loaded via `next/font`).

## Before-launch checklist

- [ ] Confirm the Google reviews link in `GoogleReviewsSection.tsx` points at the live Google Business Profile.
- [x] Review quotes approved (sourced verbatim from public GuildQuality/BBB reviews).
- [x] Street address published: 313 Franklin Ave, Union, MO 63084. Keep it identical to the Google Business Profile — update GBP, BBB, and directory listings so NAP citations stay consistent.
- [ ] Submit `https://shingletech.com/sitemap.xml` in Google Search Console after deploy.
- [ ] Booking: production database + `ADMIN_SESSION_SECRET` set, owner login created, availability added, GBP & Facebook booking links pointed at `/book?source=…`.
- [ ] Rosie: widget activated in Rosie admin (settings API returns 200), shingletech.com on allowed domains, then turn it on in `app/lib/integrations.ts`.
- [x] RoofMammoth embed ID added (built in).
