# Deploying to GO54 (JavaScript Hosting — Rapid)

**Plan facts** (go54.com/javascript-hosting): DirectAdmin control panel (confirmed) · 1 GB RAM · 1.5 CPU cores · 25 GB SSD · 100 GB bandwidth/month · SSH · Git · free SSL · unlimited email & databases.

**How this site fits:**

| Concern | Approach |
|---|---|
| Database | **SQLite** — a single file, no database server needed. Works whatever DB types GO54 offers. |
| Uploads | Stored on the server disk (25 GB), auto-converted to WebP and resized (a 4000×3000 photo → ~16 KB–300 KB). |
| Video | Prefer **YouTube/Facebook links** (zero bandwidth cost). Short MP4 uploads (≤ 100 MB) are allowed. |
| Memory | Measured **~270–280 MB** under load — comfortable on 1 GB. |
| Building | **Never build on the server** (1 GB RAM is too little). GitHub Actions builds on Linux and produces a ready-to-run package. |
| Schema updates | Database migrations run **automatically** when the server starts. |

---

## ✅ Confirmed on the live account (30 Nov 2026)
- **Domain:** `asikemdev.org` (registered with GO54, nameservers nsc/nsd.go54.com, points at the server).
- **Server:** `da46.host-ww.net` (102.68.96.41) · **DirectAdmin** (Evolution skin) at `https://da46.host-ww.net:2222`.
- **Node.js:** DirectAdmin → Extra Features → **Setup Node.js App** (CloudLinux + Passenger). Versions 16–26 offered; use **22.23.5**.
- **Email:** `info@asikemdev.org` created (1 GB, 500 sends/day). Webmail: DirectAdmin → Webmail: Roundcube. SMTP `mail.asikemdev.org:587`.
- **SSH:** DirectAdmin → **Terminal** (browser) and **SSH Keys**. **Cron Jobs**, **E-mail Accounts**, **Backup and Restore** all present.

Still worth asking support if they come up:
1. Is there a **request body / upload size limit** in front of Node (nginx/Apache)? We allow up to 100 MB.
2. Is the `sqlite3` command available over SSH? (Used by the backup script; optional.)
3. Can Passenger run the app as **one instance** and **keep it running when idle**? Several copies would delay admin edits from showing on the site; idle shutdown makes the first visitor wait.

---

## 1. One-time server setup (over SSH)

```bash
# Folders: app releases, and data that must survive redeploys
mkdir -p ~/asikem-app/releases ~/asikem-data/media ~/asikem-backups
```

**Environment variables** (set in the Node.js app screen, or in `~/asikem-app/.env.production` if running with PM2):

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `PAYLOAD_SECRET` | a long random string — generate with `openssl rand -hex 32`. **Never change it later** (it would log everyone out and break password resets). |
| `NEXT_PUBLIC_SERVER_URL` | `https://asikemdev.org` |
| `DATABASE_URL` | `file:/home/USERNAME/asikem-data/asikem.db` |
| `MEDIA_DIR` | `/home/USERNAME/asikem-data/media` |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `SMTP_FROM` | `mail.asikemdev.org` · `587` · `info@asikemdev.org` · *(mailbox password)* · `info@asikemdev.org`. The mailbox exists (created 30 Nov 2026 in DirectAdmin → E-mail Accounts). Used for contact-form alerts and password resets. |

> `DATABASE_URL` and `MEDIA_DIR` **must** point outside `~/asikem-app`, otherwise uploads and content are lost on the next deploy. The app prints a warning if `DATABASE_URL` is missing.

## 2. Get the build package

**Automatic (recommended):** add the repository secrets listed at the top of `.github/workflows/build.yml` (`GO54_SSH_HOST`, `GO54_SSH_USER`, `GO54_SSH_KEY`). Every push to `main` then builds, uploads to `~/asikem-app/releases/<date>`, points `~/asikem-app/current` at it and restarts the app.

**Manual:** GitHub → Actions → latest “Build & deploy” run → download **asikem-site** → upload and unpack:
```bash
REL=~/asikem-app/releases/$(date +%Y%m%d%H%M%S)
mkdir -p $REL && tar -xzf asikem-site.tar.gz -C $REL
ln -sfn $REL ~/asikem-app/current
```

## 3. Run the app

**Option A — DirectAdmin “Setup Node.js App”** (if GO54 provides it)
- Application root: `asikem-app/current` · Startup file: `server.js` · Node version: 22 (or ≥ 20.18)
- Add the environment variables above → **Start**. Restart after each deploy (the workflow touches `tmp/restart.txt`).

**Option B — PM2 over SSH**
```bash
npm i -g pm2
cd ~/asikem-app/current
set -a; . ~/asikem-app/.env.production; set +a
PORT=3000 HOSTNAME=127.0.0.1 pm2 start server.js --name asikem --max-memory-restart 600M
pm2 save && pm2 startup   # follow the printed instruction so it survives reboots
```
Then point the domain at port 3000 (ask GO54 how the plan proxies the domain to the Node port).

## 4. First login
Open `https://asikemdev.org/admin` → it asks for the **first account** (this becomes the Admin). Then under **Settings → Team logins** add the editors (Nneka Diala, Onyayi Ifeoma Morphy-Enebeli) with the **Editor** role.

Optional starter content (only for an empty database — skips anything that exists):
```bash
# run from a local checkout with DATABASE_URL/MEDIA_DIR pointing at a COPY of the server data,
# or skip it and let the team enter real content directly.
npm run seed
```

## 5. Backups
DirectAdmin → **Cron Jobs** → add:
```
30 2 * * *  sh $HOME/asikem-app/current/backup.sh
```
Keeps 14 days of database + uploads in `~/asikem-backups`. Download a copy off the server monthly.

**Restore:** stop the app, `gunzip -c asikem-YYYY-MM-DD.db.gz > ~/asikem-data/asikem.db`, `tar -xzf media-….tar.gz -C ~/asikem-data`, start the app.

## Changing the content structure later (developers)
1. Edit collections/globals in `src/payload/`.
2. `npm run generate:types && npm run migrate:create -- describe-change`
3. Commit the new file in `src/migrations/`. It runs automatically on the server at the next start.

## Rollback
`ln -sfn ~/asikem-app/releases/<previous> ~/asikem-app/current` and restart. (Database migrations are forward-only — restore a backup if a release changed the schema.)
