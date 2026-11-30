/**
 * Loads the client's starter content into the local database:  npm run seed
 * (The live site does this by itself on its first start with an empty database.)
 *
 * - Only what the client supplied: contact details, About text and the ten services,
 *   plus brand illustrations for services that have no photo yet. See ./starter.ts.
 * - Safe to run more than once: each section is skipped if it already has content.
 * - Optionally creates the first admin login from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.
 *   Otherwise, open /admin and the site asks you to create the first account.
 */
import config from "@payload-config";
import { getPayload } from "payload";
import { seedStarterContent } from "./starter";

async function seed() {
  const payload = await getPayload({ config });

  const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env;
  if (email && password && (await payload.count({ collection: "users" })).totalDocs === 0) {
    await payload.create({ collection: "users", data: { email, password, name: "Site admin", role: "admin" } });
    payload.logger.info(`[seed] created admin login ${email}`);
  }

  await seedStarterContent(payload);
  payload.logger.info("[seed] done ✔");
  process.exit(0);
}

// Top-level await: `payload run` exits as soon as this module finishes loading.
try {
  await seed();
} catch (e) {
  console.error(e);
  process.exit(1);
}
