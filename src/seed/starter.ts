/**
 * The client's starter content: contact details, About text, the ten services and a brand
 * illustration for every service without a photo. Each part is skipped when it already has
 * content, so this is safe to run more than once and never overwrites the client's edits.
 *
 * Runs automatically when the site starts with an empty database (see payload.config.ts),
 * and from `npm run seed` locally.
 */
import sharp from "sharp";
import type { Payload } from "payload";
import type { Service } from "../payload-types";
import { siteDefaults } from "../lib/site";
import { about, services } from "./content";
import { illustrations } from "./illustrations";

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

export async function seedStarterContent(payload: Payload) {
  const log = (m: string) => payload.logger.info(`[seed] ${m}`);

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
    await payload.updateGlobal({ slug: "about", data: { lead: about.lead, story: lexical(about.story) } });
    log("about page");
  }

  if ((await payload.count({ collection: "services" })).totalDocs === 0) {
    for (const [i, s] of services.entries()) {
      await payload.create({
        collection: "services",
        data: { title: s.title, slug: s.slug, short: s.short, content: lexical(s.body), pillar: s.pillar, icon: s.icon as Service["icon"], tone: s.tone, order: i + 1 },
      });
    }
    log(`${services.length} services`);
  }

  // Brand artwork until real photos are added; only for services that have no picture yet.
  const { docs: bare } = await payload.find({ collection: "services", depth: 0, limit: 100, where: { image: { exists: false } } });
  for (const s of bare) {
    const svg = s.slug ? illustrations[s.slug] : undefined;
    if (!svg) continue;
    const data = await sharp(Buffer.from(svg), { density: 216 }).resize(2400, 1500).png().toBuffer();
    const media = await payload.create({
      collection: "media",
      data: { alt: `Illustration: ${s.title}`, showInGallery: false },
      file: { data, mimetype: "image/png", name: `illustration-${s.slug}.png`, size: data.length },
    });
    await payload.update({ collection: "services", id: s.id, data: { image: media.id } });
    log(`illustration for ${s.slug}`);
  }
}
