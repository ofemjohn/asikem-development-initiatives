# Asikem Development Initiatives — website & CMS

**Live:** [asikemdev.org](https://asikemdev.org) · A production website and content-management system for an Abuja-based NGO that supports women, girls and young people (safe spaces, psychosocial support, legal aid, advocacy against gender-based violence).

Designed, built and deployed end to end by **John Fidelis Ofem**: discovery with the client, design system, front end, CMS, hosting and handover.

![Homepage](docs/screenshots/home.jpg)

## At a glance

| | |
|---|---|
| **Stack** | Next.js 16 (App Router, React 19) · TypeScript · Tailwind CSS v4 · Motion · Payload CMS 3 · SQLite · sharp |
| **Hosting** | GO54 shared JavaScript hosting (1 GB RAM, CloudLinux + Passenger, no inbound SSH) |
| **CI/CD** | GitHub Actions builds on Linux → GitHub Release → the server pulls and installs it (≈5 min from push to live) |
| **Content** | Non-technical staff edit everything day-to-day in `/admin`: photos & videos, services, pages, contact details, team logins |
| **Quality** | Type-checked, linted, tested end to end in a real browser (Playwright) on desktop and mobile before each release |

## Highlights

**Built for the people it serves**
- Trauma-informed design: calm copy written from the client's own brief (no invented stories or statistics), "you decide what happens next" messaging, a confidential contact form, call/WhatsApp shortcuts and an emergency-number panel on the Get help page.
- A one-click "Exit this page" safety button (GOV.UK / NSW Quick Exit pattern, Esc twice) is built in behind a single feature switch.
- Accessible by default: semantic HTML, keyboard focus states, pause control on the hero slideshow, `prefers-reduced-motion` support, alt text fallbacks, no horizontal scroll at 390 px.

**A CMS the client can actually use**
- Bulk upload: drag in a batch of phone photos, set the album once, save. Images are resized to ≤2400 px, converted to WebP and given thumbnail/card/hero sizes automatically, keeping storage and the 100 GB/month bandwidth cap in check.
- One media library feeds the gallery, homepage slideshow and every page photo; focal points keep faces in frame when cropping.
- Edits go live within seconds: page reads are cached with `unstable_cache` and invalidated by Payload `afterChange` hooks (`revalidateTag`).
- Contact-form messages land in an access-controlled inbox **and** the office mailbox, with Reply-To set to the visitor (or Call/WhatsApp links for phone numbers). Rate-limited, with a honeypot for bots.

**Engineering for a 1 GB shared host**
- **SQLite** (single file, ~300 MB RAM under load) instead of a database server; data and uploads live outside the app folder so deploys never touch them.
- **No SSH? Pull instead of push.** The host blocks inbound SSH, so CI publishes each build as a rolling `latest` GitHub Release. A 5-minute cron job on the server compares a tiny `REVISION` file and, only when it changed, downloads the package, verifies it, swaps it into place (keeping the previous build for rollback) and restarts Passenger. See [`scripts/update.sh`](scripts/update.sh).
- **Self-provisioning:** on first start with an empty database, the app migrates its schema and seeds the client's starter content (contact details, About text, 10 services, generated illustrations), then never again.
- **Secrets stay on the server** in a `600`-mode env file loaded by a tiny startup shim ([`scripts/start.cjs`](scripts/start.cjs)); nothing sensitive in the repo, CI or control panel.
- **Weekly, de-duplicated backups** ([`scripts/backup.sh`](scripts/backup.sh)): each photo is copied once, the database only when its content hash changes.

**Brand illustrations instead of stock photos**
For services without real photos, I drew a set of 10 SVG illustrations in the brand palette (faceless figures, so nothing implies real clients or survivors). They render inline on the homepage feature cards and are rasterised to WebP by the seed for service pages.

![Services](docs/screenshots/services.jpg)

| Service page | Get help |
|---|---|
| ![Service page](docs/screenshots/service.jpg) | ![Get help](docs/screenshots/get-help.jpg) |

| Mobile | Mobile contact | Admin |
|---|---|---|
| <img src="docs/screenshots/mobile-home.jpg" width="240" alt="Mobile homepage"> | <img src="docs/screenshots/mobile-contact.jpg" width="240" alt="Mobile contact page"> | ![Admin dashboard](docs/screenshots/admin.jpg) |

## Problems worth mentioning

- **Drizzle's SQLite migration generator** produced a table-rebuild migration that copied columns that didn't exist yet. I hand-fixed it and test the whole migration chain against a fresh production-mode database before every schema release.
- **CloudLinux's Node.js selector resolves symlinks and moves app folders itself**, which broke a classic `current → releases/<id>` deploy layout. Deploys now swap a fixed `live/` folder instead.
- **Infinite CSS animations + a blanket reduced-motion rule** made marquees loop thousands of times per second on phones with "reduce motion" on. Fixed by limiting iteration count and exempting the slow marquees deliberately.

## Run it locally

Requires Node.js ≥ 20.18.1.

```bash
npm install
cp .env.example .env          # set PAYLOAD_SECRET (openssl rand -hex 32)
npm run dev                   # http://localhost:3000 · admin at /admin
```

An empty database fills itself with starter content on first start. `/admin` asks you to create the first account (or run `SEED_ADMIN_EMAIL=… SEED_ADMIN_PASSWORD=… npm run seed`).

## Project structure

| Path | What's there |
|---|---|
| `src/app/(frontend)/` | Public pages (App Router, server components) |
| `src/app/(payload)/` | Admin panel & REST API (Payload) |
| `src/payload/` | Content model: collections, globals, access rules, cache hooks |
| `src/lib/cms.ts` | Typed, cached content reads used by every page |
| `src/seed/` | Starter content and the SVG illustration set |
| `src/migrations/` | Database migrations (run automatically in production) |
| `scripts/` | Server startup shim, pull-based deploy, backups |
| `.github/workflows/build.yml` | Lint → build on Linux → package → publish release |

After changing the content model: `npm run generate:types` and `npm run migrate:create -- <name>`.

## Docs

- [DEPLOYMENT.md](DEPLOYMENT.md): hosting setup on GO54, deploys, backups and restore
- [ADMIN-GUIDE.md](ADMIN-GUIDE.md): plain-language guide for the client's staff
- [DESIGN.md](DESIGN.md): design system and UX decisions

---
Code by John Fidelis Ofem. Content, photos and the Asikem name and logo belong to Asikem Development Initiatives.
