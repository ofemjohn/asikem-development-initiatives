# Asikem Development Initiatives — Design & UX notes

## Stack
- **Next.js 16 (App Router, Cache Components)** + **TypeScript** — pages prerender as static HTML, so they load fast on Nigerian mobile networks. Runs on GO54 JavaScript (Node) hosting with `npm run build && npm start`.
- **Tailwind CSS v4** — design tokens live in `src/app/globals.css` (`@theme`).
- **Motion** (`motion/react`) — scroll reveals, counters, filter transitions. All respect `prefers-reduced-motion`.
- **Lucide** icons; brand icons (Instagram, Facebook, WhatsApp) are inline SVG in `src/components/icons.tsx`.
- Next step: a CMS (e.g. Payload CMS, which runs inside Next.js) so the content editors can post news, photos and videos. Mock content lives in `src/lib/data.ts` with the same shape the CMS will return.

## Brand
| Token | Hex | From the logo |
|---|---|---|
| navy-800 | `#0B3A5B` | wordmark, outer ring |
| ocean-600 | `#1B648F` | ring highlight |
| leaf-500 | `#4E9A3C` | tree, arrow |
| gold-500 | `#D7A141` | star, braid |
| paper | `#F7F5EF` | warm backdrop |

Type: **Bricolage Grotesque** ExtraBold (headings) + **Figtree** (body/UI).
Motif: the woven **braid** stripe from the logo's ring marks the edge of every hero and the footer.

## UX principles (from research)
1. **Five-second clarity** — the homepage hero says what Asikem does, for whom, and offers two paths: *Get confidential help* and *Explore our work*.
2. **Two audiences, two primary actions** — people needing help (Get help) and supporters (Support our work, in gold, top-right where donors look first).
3. **Trauma-informed safety** — an always-visible red **Exit this page** button (or Esc twice) that replaces history and opens a neutral page. This follows the GOV.UK “Exit a page quickly” and NSW Quick Exit patterns. A one-time note per visit (sessionStorage only) and a hover tooltip explain it. The Get help page explains its limits: it does not clear browsing history.
4. **WhatsApp-first contact** — a floating WhatsApp button, click-to-call numbers and a WhatsApp share button on stories, matching how people in Nigeria communicate.
5. **Proof of impact** — stats, stories and a gallery show the work.
6. **Accessibility (WCAG 2.2 AA target)** — skip link, visible gold focus rings, 44px+ touch targets, semantic landmarks, reduced-motion support.
7. **Light on data** — static pages, no heavy libraries, and lazy-loaded map.

## Homepage hero
Full-bleed photo slideshow with a slow cross-fade and gentle zoom, a pause button, and no motion for reduced-motion users. Add photos to `public/hero/` and set `src` in `heroSlides` (`src/lib/data.ts`).

## Sitemap
Home · About · What we do (3 pillars → 10 service pages) · News & stories (filterable) → article · Gallery (album/type filters + lightbox) · Get help · Get involved (donate / volunteer / partner) · Contact (form + map)

## Placeholders to replace before launch
- Photos/videos: `Photo` component renders branded gradient placeholders.
- Impact numbers, mission/vision wording, team, milestones, donation amounts, bank details.
- Contact form is mocked (no email sent yet).
