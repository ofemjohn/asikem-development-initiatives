import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import fs from "fs";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Videos } from "./payload/collections/Videos";
import { Media } from "./payload/collections/Media";
import { Messages } from "./payload/collections/Messages";
import { Services } from "./payload/collections/Services";
import { Team } from "./payload/collections/Team";
import { Users } from "./payload/collections/Users";
import { About, Donate, Homepage, SiteSettings } from "./payload/globals";
import { migrations } from "./migrations";
import { seedStarterContent } from "./seed/starter";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// The database is a single SQLite file. In production it lives OUTSIDE the app folder
// (see DEPLOYMENT.md) so redeploying never touches it.
const dataDir = path.join(process.cwd(), "data");
if (!process.env.DATABASE_URL) fs.mkdirSync(dataDir, { recursive: true });
const databaseUrl = process.env.DATABASE_URL || `file:${path.join(dataDir, "asikem.db")}`;

if (process.env.NODE_ENV === "production" && !process.env.DATABASE_URL) {
  console.warn(
    "⚠️  DATABASE_URL is not set — the database is being stored inside the app folder and would be LOST on the next deploy. See DEPLOYMENT.md.",
  );
}

const smtpReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: " · Asikem admin",
      icons: [{ rel: "icon", type: "image/png", url: "/logo-emblem.png" }],
    },
    components: {
      graphics: {
        Logo: "/payload/components/AdminLogo#AdminLogo",
        Icon: "/payload/components/AdminLogo#AdminIcon",
      },
    },
  },
  collections: [Media, Videos, Services, Team, Messages, Users],
  globals: [Homepage, About, Donate, SiteSettings],
  editor: lexicalEditor(),
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: sqliteAdapter({
    client: { url: databaseUrl },
    migrationDir: path.resolve(dirname, "migrations"),
    // Development: schema changes apply automatically.
    // Production: migrations in src/migrations run automatically when the server starts.
    push: process.env.NODE_ENV !== "production",
    prodMigrations: migrations,
  }),
  upload: {
    limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
  },
  // A brand-new site (no services yet) fills itself with the client's starter content.
  // Never runs during `next build`, and never touches a database that already has content.
  onInit: async (payload) => {
    if (process.env.NEXT_PHASE === "phase-production-build") return;
    try {
      if ((await payload.count({ collection: "services" })).totalDocs === 0) await seedStarterContent(payload);
    } catch (e) {
      payload.logger.error({ err: e, msg: "[seed] starter content failed" });
    }
  },
  email: smtpReady
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || "",
        defaultFromName: "Asikem website",
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
});
