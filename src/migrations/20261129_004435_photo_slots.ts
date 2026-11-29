import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`approach_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`homepage_approach_image_idx\` ON \`homepage\` (\`approach_image_id\`);`)
  await db.run(sql`ALTER TABLE \`donate\` ADD \`volunteer_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`donate_volunteer_image_idx\` ON \`donate\` (\`volunteer_image_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_homepage\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_homepage\`("id", "updated_at", "created_at") SELECT "id", "updated_at", "created_at" FROM \`homepage\`;`)
  await db.run(sql`DROP TABLE \`homepage\`;`)
  await db.run(sql`ALTER TABLE \`__new_homepage\` RENAME TO \`homepage\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE TABLE \`__new_donate\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`bank_account_name\` text,
  	\`bank_bank_name\` text,
  	\`bank_account_number\` text,
  	\`online_url\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_donate\`("id", "bank_account_name", "bank_bank_name", "bank_account_number", "online_url", "updated_at", "created_at") SELECT "id", "bank_account_name", "bank_bank_name", "bank_account_number", "online_url", "updated_at", "created_at" FROM \`donate\`;`)
  await db.run(sql`DROP TABLE \`donate\`;`)
  await db.run(sql`ALTER TABLE \`__new_donate\` RENAME TO \`donate\`;`)
}
