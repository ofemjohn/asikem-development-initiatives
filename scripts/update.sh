#!/bin/sh
# Pull-based deploy for GO54 (the plan has no inbound SSH, so GitHub can't push to us).
# Cron (DirectAdmin → Cron Jobs), every 5 minutes:
#   */5 * * * *  sh $HOME/asikem-app/update.sh >> $HOME/asikem-app/update.log 2>&1
#
# Every push to main publishes the build as the "latest" GitHub release. This script checks
# its REVISION (a few bytes); when it differs from the running site it downloads the package,
# swaps it into asikem-app/live (the old one becomes asikem-app/previous) and restarts the app.
set -eu

REPO="${ASIKEM_REPO:-ofemjohn/asikem-development-initiatives}"
APP="${ASIKEM_APP_DIR:-$HOME/asikem-app}"
BASE="https://github.com/$REPO/releases/download/latest"

SHA="$(curl -fsSL --max-time 30 "$BASE/REVISION" | tr -d '[:space:]')" || { echo "$(date) cannot reach GitHub"; exit 0; }
[ -n "$SHA" ] || exit 0
CURRENT="$(cat "$APP/current/REVISION" 2>/dev/null | tr -d '[:space:]' || true)"
[ "$SHA" = "$CURRENT" ] && exit 0

echo "$(date) deploying $SHA (was ${CURRENT:-none})"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL --max-time 600 -o "$TMP/site.tar.gz" "$BASE/asikem-site.tar.gz"
GOT="$(tar -xzOf "$TMP/site.tar.gz" ./REVISION | tr -d '[:space:]')"
[ "$GOT" = "$SHA" ] || { echo "$(date) package is $GOT, expected $SHA; retrying next run"; exit 0; }

NEW="$APP/incoming"
rm -rf "$NEW" && mkdir -p "$NEW"
tar -xzf "$TMP/site.tar.gz" -C "$NEW"
[ -f "$NEW/start.cjs" ] && [ -f "$NEW/server.js" ] || { echo "$(date) bad package"; rm -rf "$NEW"; exit 1; }

# GO54's Node.js app is registered at the fixed path asikem-app/live (its tool resolves
# symlinks), so swap folders: live → previous (kept for rollback), incoming → live.
rm -rf "$APP/previous"
[ -d "$APP/live" ] && mv "$APP/live" "$APP/previous"
mv "$NEW" "$APP/live"
ln -sfn live "$APP/current"
cp "$APP/live/update.sh" "$APP/update.sh" 2>/dev/null || true   # keep this script up to date
mkdir -p "$APP/live/tmp" && touch "$APP/live/tmp/restart.txt"
# Wake the app so database migrations run now rather than on the first visitor.
curl -s -o /dev/null --max-time 90 "https://asikemdev.org/" || true
echo "$(date) live: $SHA"
# Roll back: mv ~/asikem-app/live ~/asikem-app/bad && mv ~/asikem-app/previous ~/asikem-app/live && touch ~/asikem-app/live/tmp/restart.txt
