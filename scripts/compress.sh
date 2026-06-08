#!/usr/bin/env bash
# compress.sh — Shrink your render so it uploads cleanly (under 100 MB).
#
# Remotion exports at archival quality (~18 Mbps), which can be too big for
# Instagram (100 MB cap). This does a quality pass that keeps it crisp but small.
#
# Usage:
#   bash scripts/compress.sh out/my-short.mp4

set -euo pipefail

INPUT="${1:-out/my-short.mp4}"
if [[ ! -f "$INPUT" ]]; then
  echo "ERROR: File not found: $INPUT"
  echo "Render first with:  npm run render"
  exit 1
fi

OUTPUT="${INPUT%.*}-compressed.mp4"

echo "Compressing $INPUT → $OUTPUT"
ffmpeg -y -i "$INPUT" \
  -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 128k \
  -movflags +faststart \
  "$OUTPUT" 2>&1 | tail -3

SIZE_MB=$(du -m "$OUTPUT" | cut -f1)
echo ""
echo "Wrote $OUTPUT (${SIZE_MB} MB)"
if (( SIZE_MB > 100 )); then
  echo "Still over 100 MB — trim the clip or raise CRF to 25 in this script."
else
  echo "Under 100 MB — ready to upload."
fi
