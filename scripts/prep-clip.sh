#!/usr/bin/env bash
# prep-clip.sh — Get an iPhone clip ready for the template.
#
# iPhone video is HEVC, which makes Remotion stutter. This transcodes it to H.264
# and drops it into public/my-clip.mp4 so the template picks it up.
#
# Usage:
#   bash scripts/prep-clip.sh ~/Downloads/IMG_1234.mov
#
# (If your clip is already a normal .mp4, you can just rename it to my-clip.mp4
#  and put it in public/ yourself — this script is mainly for iPhone footage.)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

INPUT="${1:-}"
if [[ -z "$INPUT" ]]; then
  echo "Usage: bash scripts/prep-clip.sh <your-clip.mov>"
  exit 1
fi
if [[ ! -f "$INPUT" ]]; then
  echo "ERROR: File not found: $INPUT"
  exit 1
fi

OUT="$PROJECT_DIR/public/my-clip.mp4"

echo "Transcoding to H.264 → $OUT"
ffmpeg -y -i "$INPUT" \
  -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 192k \
  "$OUT" 2>&1 | tail -3

echo ""
echo "Done. Your clip is at public/my-clip.mp4"
echo "Next: run  npm run dev  to preview."
