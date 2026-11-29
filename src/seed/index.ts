/**
 * Loads starter content into an EMPTY database:  npm run seed
 *
 * - Safe to run more than once: each section is skipped if it already has content.
 * - Gallery/post images are generated branded placeholders (marked "PLACEHOLDER"),
 *   uploaded through the real image pipeline. Replace them in the admin with real photos.
 * - Optionally creates the first admin login from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.
 *   Otherwise, open /admin and the site asks you to create the first account.
 */
import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import sharp from "sharp";
import type { Gallery, Service } from "../payload-types";
import { siteDefaults } from "../lib/site";
import { about, gifts, heroSlides, media, milestones, posts, services, stats, team, type Tone } from "./content";

const colours: Record<Tone, [string, string, string]> = {
  navy: ["#0b3a5b", "#1b648f", "#061f33"],
  ocean: ["#1b648f", "#2a7fb0", "#0b3a5b"],
  leaf: ["#3d8432", "#4e9a3c", "#0b3a5b"],
  gold: ["#d7a141", "#ecc97f", "#3d8432"],
};

/** Branded placeholder photo (clearly labelled) so layouts can be tested with real uploads. */
async function placeholder(payload: Payload, tone: Tone, label: string, w = 1600, h = 1100) {
  const [a, b, c] = colours[tone];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="${w * 0.85}" cy="${h * 0.1}" r="${h * 0.45}" fill="#fff" opacity=".12"/>
    <circle cx="${w * 0.1}" cy="${h * 1.05}" r="${h * 0.55}" fill="none" stroke="#fff" stroke-width="40" opacity=".1"/>
    <text x="48" y="${h - 56}" font-family="Helvetica, Arial, sans-serif" font-size="34" font-weight="700" fill="#fff" opacity=".85">PLACEHOLDER · replace with a real photo</text>
  </svg>`;
  const data = await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toBuffer();
  const name = `placeholder-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}.jpg`;
  return payload.create({
    collection: "media",
    data: { alt: `Placeholder image: ${label}` },
    file: { data, mimetype: "image/jpeg", name, size: data.length },
  });
}

const lexical = (paragraphs: string[]) => ({
  root: {
    type: "root",
    format: "" as const,
    indent: 0,
    version: 1,
    direction: "ltr" as const,
    children: paragraphs.map((text) => ({
      type: "paragraph",
      format: "" as const,
      indent: 0,
      version: 1,
      direction: "ltr" as const,
      textFormat: 0,
      children: [{ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 }],
    })),
  },
});

const isEmpty = async (payload: Payload, collection: "services" | "posts" | "gallery" | "team") =>
  (await payload.count({ collection })).totalDocs === 0;

async function seed() {
  const payload = await getPayload({ config });
  const log = (m: string) => payload.logger.info(`[seed] ${m}`);

  // ---- First admin (optional) ----
  const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env;
  if (email && password && (await payload.count({ collection: "users" })).totalDocs === 0) {
    await payload.create({ collection: "users", data: { email, password, name: "Site admin", role: "admin" } });
    log(`created admin login ${email}`);
  }

  // ---- Settings & pages ----
  const settings = await payload.findGlobal({ slug: "site-settings" });
  if (!settings.phones?.length) {
    await payload.updateGlobal({
      slug: "site-settings",
      data: {
        whatsapp: siteDefaults.whatsapp,
        hours: siteDefaults.hours,
        phones: siteDefaults.phones.map((number) => ({ number })),
        emails: { general: siteDefaults.emails.general, alt: siteDefaults.emails.alt },
        address: siteDefaults.address,
        social: { instagram: siteDefaults.social.instagram, facebook: siteDefaults.social.facebook },
        emergencyNumber: siteDefaults.emergencyNumber,
        quickExitUrl: siteDefaults.quickExitUrl,
      },
    });
    log("contact details");
  }

  const home = await payload.findGlobal({ slug: "homepage" });
  if (!home.heroSlides?.length) {
    const slides = [];
    for (const s of heroSlides) {
      const img = await placeholder(payload, s.tone, s.caption, 2400, 1350);
      slides.push({ image: img.id, caption: s.caption, tone: s.tone });
    }
    await payload.updateGlobal({ slug: "homepage", data: { heroSlides: slides, stats } });
    log("homepage slideshow & impact numbers");
  }

  const ab = await payload.findGlobal({ slug: "about" });
  if (!ab.lead) {
    await payload.updateGlobal({
      slug: "about",
      data: {
        lead: about.lead,
        story: lexical(about.story),
        mission: about.mission,
        vision: about.vision,
        focus: about.focus,
        values: about.values,
        milestones,
      },
    });
    log("about page");
  }

  const don = await payload.findGlobal({ slug: "donate" });
  if (!don.gifts?.length) {
    await payload.updateGlobal({ slug: "donate", data: { gifts } });
    log("donation amounts (bank details left empty on purpose)");
  }

  // ---- Collections ----
  if (await isEmpty(payload, "services")) {
    for (const [i, s] of services.entries()) {
      await payload.create({
        collection: "services",
        data: { title: s.title, slug: s.slug, short: s.short, content: lexical(s.body), pillar: s.pillar, icon: s.icon as Service["icon"], tone: s.tone, order: i + 1 },
      });
    }
    log(`${services.length} services`);
  }

  if (await isEmpty(payload, "posts")) {
    for (const [i, p] of posts.entries()) {
      const cover = await placeholder(payload, p.tone, p.title);
      await payload.create({
        collection: "posts",
        data: {
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          category: p.category,
          publishedDate: new Date(p.date + "T09:00:00+01:00").toISOString(),
          featured: i === 0,
          coverImage: cover.id,
          content: lexical(p.body),
          _status: "published",
        },
      });
    }
    log(`${posts.length} news posts`);
  }

  if (await isEmpty(payload, "gallery")) {
    for (const [i, m] of media.entries()) {
      const img = await placeholder(payload, m.tone, m.caption, 1200, m.span === "tall" ? 1600 : 900);
      await payload.create({
        collection: "gallery",
        data: {
          caption: m.caption,
          type: m.type,
          image: img.id,
          album: m.album as Gallery["album"],
          size: m.span ?? "normal",
          date: new Date(Date.UTC(2026, 10, 25 - i * 9)).toISOString(),
        },
      });
    }
    log(`${media.length} gallery items`);
  }

  if (await isEmpty(payload, "team")) {
    for (const [i, t] of team.entries()) {
      await payload.create({ collection: "team", data: { name: t.name, role: t.role, tone: t.tone, order: i + 1 } });
    }
    log(`${team.length} team placeholders`);
  }

  log("done ✔");
  process.exit(0);
}

// Top-level await: `payload run` exits as soon as this module finishes loading.
try {
  await seed();
} catch (e) {
  console.error(e);
  process.exit(1);
}
