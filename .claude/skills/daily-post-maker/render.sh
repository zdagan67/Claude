#!/bin/bash
# Render one Red Tie Dad card to a PNG with headless Chrome. No installs needed on a Mac
# that has Google Chrome.
#   render.sh <out.png> <size: tiktok|insta> <query string for card.html>
# Example:
#   render.sh distribution/daily/2026-12-14/day-1/slide-1.png tiktok \
#     "kind=title&text=3%20things%20to%20say%20when%20you%20don't%20love%20a%20gift&n=1/5"
set -euo pipefail
out="$1"; size="$2"; query="$3"
here="$(cd "$(dirname "$0")" && pwd)"
case "$size" in insta) h=1350 ;; *) h=1920 ;; esac
chrome="${CHROME:-}"
for c in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
         "$(command -v google-chrome 2>/dev/null || true)" \
         "$(command -v chromium 2>/dev/null || true)"; do
  [ -z "$chrome" ] && [ -n "$c" ] && [ -x "$c" ] && chrome="$c"
done
[ -n "$chrome" ] || { echo "Google Chrome not found. Set CHROME=/path/to/chrome." >&2; exit 1; }
mkdir -p "$(dirname "$out")"
extra=""; [ "$(id -u)" = "0" ] && extra="--no-sandbox"   # only needed when running as root (cloud)
"$chrome" $extra --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=4000 --window-size=1080,"$h" \
  --screenshot="$(cd "$(dirname "$out")" && pwd)/$(basename "$out")" \
  "file://$here/card.html?size=$size&$query" >/dev/null 2>&1
echo "saved $out"
