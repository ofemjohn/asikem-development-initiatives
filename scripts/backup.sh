#!/bin/sh
# Weekly backup of the website's content, kept on the GO54 server only.
# DirectAdmin → Cron Jobs, every Sunday at 02:30:
#   30 2 * * 0  sh $HOME/asikem-app/live/backup.sh >> $HOME/asikem-backups/backup.log 2>&1
#
# No duplicates:
# - Photos & videos: each file is copied ONCE. Later runs copy only files that are new since
#   the last backup. Nothing already backed up is copied again, and a photo deleted from the
#   website stays in the backup (so a mistaken delete can be recovered).
# - Database (all text, settings, services, messages): a new copy is saved only when the
#   content changed since the last backup. The 4 most recent copies are kept (a few MB).
set -eu

DATA_DIR="${ASIKEM_DATA_DIR:-$HOME/asikem-data}"
BACKUP_DIR="${ASIKEM_BACKUP_DIR:-$HOME/asikem-backups}"
KEEP_DB="${ASIKEM_KEEP_DB:-4}"
STAMP="$(date +%Y-%m-%d)"
mkdir -p "$BACKUP_DIR/media" "$BACKUP_DIR/database"

# ---- Photos & videos: copy only files not already in the backup ----
NEW=0
if [ -d "$DATA_DIR/media" ]; then
  NEW="$(cd "$DATA_DIR/media" && find . -type f | sed 's|^\./||' | while IFS= read -r f; do
    if [ ! -e "$BACKUP_DIR/media/$f" ]; then
      mkdir -p "$BACKUP_DIR/media/$(dirname "$f")"
      cp -p "$f" "$BACKUP_DIR/media/$f"
      echo new
    fi
  done | wc -l | tr -d ' ')"
fi

# ---- Database: consistent snapshot, saved only if it changed ----
TMP="$BACKUP_DIR/.snapshot.db"
if command -v sqlite3 >/dev/null 2>&1; then
  sqlite3 "$DATA_DIR/asikem.db" ".backup '$TMP'"
else
  cp "$DATA_DIR/asikem.db" "$TMP"
fi
SUM="$(sha256sum "$TMP" | cut -d' ' -f1)"
if [ "$SUM" = "$(cat "$BACKUP_DIR/database/.last-sha256" 2>/dev/null || true)" ]; then
  DB="unchanged, no new copy"
  rm -f "$TMP"
else
  gzip -c "$TMP" > "$BACKUP_DIR/database/asikem-$STAMP.db.gz"
  echo "$SUM" > "$BACKUP_DIR/database/.last-sha256"
  rm -f "$TMP"
  DB="saved asikem-$STAMP.db.gz"
  # Keep only the newest copies.
  ls -1t "$BACKUP_DIR"/database/asikem-*.db.gz | tail -n +"$((KEEP_DB + 1))" | xargs -r rm -f
fi

echo "$(date) backup: $NEW new media file(s); database $DB; total $(du -sh "$BACKUP_DIR" | cut -f1)"
