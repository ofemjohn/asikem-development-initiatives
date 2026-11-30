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

## 1. One-time server setup (DirectAdmin → Terminal)
GO54's plan has **no inbound SSH**, so GitHub can't push to the server. Instead the server **pulls** each new build (step 2).

```bash
mkdir -p ~/asikem-app/releases ~/asikem-data/media ~/asikem-backups
```

**Private settings** live in `~/asikem-data/.env` (mode 600, outside the app folder, never in git or the control panel). `start.cjs` loads it when the app starts.

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `PAYLOAD_SECRET` | generated on the server with `openssl rand -hex 32`. **Never change it** (logs everyone out, breaks password resets). |
| `NEXT_PUBLIC_SERVER_URL` | `https://asikemdev.org` |
| `DATABASE_URL` | `file:/home/asikemde/asikem-data/asikem.db` |
| `MEDIA_DIR` | `/home/asikemde/asikem-data/media` |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `SMTP_FROM` | `mail.asikemdev.org` · `587` · `info@asikemdev.org` · *(mailbox password)* · `info@asikemdev.org` |

Add the mailbox password without it showing on screen:
```bash
read -rsp "Mailbox password: " P && echo "SMTP_PASS=$P" >> ~/asikem-data/.env && unset P && echo saved
```

## 2. Deploys (automatic, pulled from GitHub)
Every push to `main` builds the site and publishes it as the **`latest` release** of this (public) repository. The server checks it every 5 minutes; no token or SSH needed.

1. First time: put the script on the server and run it (unpacks into `~/asikem-app/live`):
   ```bash
   curl -fsSL https://raw.githubusercontent.com/ofemjohn/asikem-development-initiatives/main/scripts/update.sh -o ~/asikem-app/update.sh && sh ~/asikem-app/update.sh
   ```
2. DirectAdmin → **Cron Jobs**: `*/5 * * * *  sh $HOME/asikem-app/update.sh >> $HOME/asikem-app/update.log 2>&1`

A push is live about 5 minutes after GitHub finishes building. Log: `~/asikem-app/update.log`.

## 3. Run the app (DirectAdmin → Setup Node.js App)
- Node.js version **22.23.5** · Application mode **Production** · Application URL `asikemdev.org` (empty path)
- Application root **`asikem-app/live`** · Startup file **`start.cjs`** · Passenger log `asikem-app/passenger.log`
- No environment variables needed here (they come from `~/asikem-data/.env`).

Gotchas found on the live server (30 Nov 2026):
- GO54 ships a placeholder `public_html/index.html` that hides the homepage. It was renamed to `index.html.go54-placeholder`.
- The Node.js tool **resolves symlinks** and **moves the app folder itself** when you change the root, so the app lives at the real folder `asikem-app/live`; `update.sh` swaps new versions into it (previous version kept in `asikem-app/previous`).
- Passenger is configured in `public_html/.htaccess` (managed by the tool, don't edit by hand).

On its first start with an empty database the site fills in the client's starter content by itself (contact details, About text, 10 services, service illustrations). It never runs again once services exist.

## 4. First login
Open `https://asikemdev.org/admin` → it asks for the **first account** (this becomes the Admin). Then under **Settings → Team logins** add the staff editors named in the client brief with the **Editor** role.

Optional starter content (only for an empty database — skips anything that exists):
```bash
# run from a local checkout with DATABASE_URL/MEDIA_DIR pointing at a COPY of the server data,
# or skip it and let the team enter real content directly.
npm run seed
```

## 5. Backups (weekly, on the server only)
DirectAdmin → **Cron Jobs**, every Sunday at 02:30 (server time, SAST):
```
30 2 * * 0  sh /home/asikemde/asikem-app/live/backup.sh >> /home/asikemde/asikem-backups/backup.log 2>&1
```
Everything goes to `~/asikem-backups` on the server. No duplicates:
- `media/` — every photo/video is copied **once**; later runs only add files that are new. Files deleted from the site stay here.
- `database/` — a compressed copy of the database, saved **only when the content changed** since the last run; the 4 newest are kept.
- `backup.log` — one line per run.

**Restore** (in DirectAdmin → Terminal):
```bash
# database (pick the copy you want)
gunzip -c ~/asikem-backups/database/asikem-YYYY-MM-DD.db.gz > ~/asikem-data/asikem.db
# photos/videos (adds back anything missing; never overwrites)
cp -an ~/asikem-backups/media/. ~/asikem-data/media/
touch ~/asikem-app/live/tmp/restart.txt
```
The code itself is backed up on GitHub; the server can be rebuilt from it at any time.

## Changing the content structure later (developers)
1. Edit collections/globals in `src/payload/`.
2. `npm run generate:types && npm run migrate:create -- describe-change`
3. Commit the new file in `src/migrations/`. It runs automatically on the server at the next start.

## Rollback
`ln -sfn ~/asikem-app/releases/<previous> ~/asikem-app/current` and restart. (Database migrations are forward-only — restore a backup if a release changed the schema.)
