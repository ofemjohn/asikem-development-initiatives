/**
 * Loads the client's starter content into an EMPTY database:  npm run seed
 *
 * - Only what the client supplied: contact details, About text and the ten services,
 *   plus brand illustrations for services that have no photo yet.
 *   No photos, news, numbers or donation amounts — those are added by the client in /admin.
 * - Safe to run more than once: each section is skipped if it already has content.
 * - Optionally creates the first admin login from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.
 *   Otherwise, open /admin and the site asks you to create the first account.
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";
import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import type { Service } from "../payload-types";
import { siteDefaults } from "../lib/site";
import { about, services } from "./content";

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

const isEmpty = async (payload: Payload, collection: "services") =>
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

  const ab = await payload.findGlobal({ slug: "about" });
  if (!ab.lead) {
    await payload.updateGlobal({
      slug: "about",
      data: {
        lead: about.lead,
        story: lexical(about.story),
      },
    });
    log("about page");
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

  // ---- Service illustrations (brand artwork until real photos are added) ----
  // Only fills services that have no picture yet; staff can replace them in the admin.
  const dir = path.join(process.cwd(), "src/seed/illustrations");
  const { docs: bare } = await payload.find({ collection: "services", depth: 0, limit: 100, where: { image: { exists: false } } });
  for (const s of bare) {
    const file = path.join(dir, `${s.slug}.svg`);
    if (!s.slug || !fs.existsSync(file)) continue;
    const data = await sharp(file, { density: 216 }).resize(2400, 1500).png().toBuffer();
    const media = await payload.create({
      collection: "media",
      data: { alt: `Illustration: ${s.title}`, showInGallery: false },
      file: { data, mimetype: "image/png", name: `illustration-${s.slug}.png`, size: data.length },
    });
    await payload.update({ collection: "services", id: s.id, data: { image: media.id } });
    log(`illustration for ${s.slug}`);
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
