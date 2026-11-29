#!/bin/sh
# Daily backup of the website's database and uploads.
# Schedule it in the GO54 control panel → Cron Jobs, e.g. every day at 02:30:
#   30 2 * * *  sh $HOME/asikem-app/current/backup.sh
#
# Keeps the last 14 days in ~/asikem-backups. Download a copy off the server now and then.
set -eu

DATA_DIR="${ASIKEM_DATA_DIR:-$HOME/asikem-data}"
BACKUP_DIR="${ASIKEM_BACKUP_DIR:-$HOME/asikem-backups}"
STAMP="$(date +%Y-%m-%d_%H%M)"
mkdir -p "$BACKUP_DIR"

# Consistent copy of the database even while the site is running.
if command -v sqlite3 >/dev/null 2>&1; then
  sqlite3 "$DATA_DIR/asikem.db" ".backup '$BACKUP_DIR/asikem-$STAMP.db'"
else
  cp "$DATA_DIR/asikem.db" "$BACKUP_DIR/asikem-$STAMP.db"
fi
gzip -f "$BACKUP_DIR/asikem-$STAMP.db"

# Uploaded photos/videos (only files changed since yesterday's archive are new, but keep it simple).
tar -czf "$BACKUP_DIR/media-$STAMP.tar.gz" -C "$DATA_DIR" media

# Remove backups older than 14 days.
find "$BACKUP_DIR" -type f -mtime +14 -delete

echo "Backup done: $BACKUP_DIR (asikem-$STAMP.db.gz, media-$STAMP.tar.gz)"
