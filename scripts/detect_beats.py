#!/usr/bin/env python3
"""
detect_beats.py — Scan a Whisper transcript for your hook + CTA moments.

ADVANCED TRACK. Reads the JSON from transcribe.py and tells you:
  1. Your HOOK — the first line (the hook card sits on screen 0–4s).
  2. Your CTA — finds keyword phrases ("comment X", "drop X below", "DM me X")
     and reports the timestamp, so you know what to put in CTA_AT_SECONDS.

Usage:
  python3 scripts/detect_beats.py .tmp/my-clip.json
"""

import sys
import json
import re
import argparse
from pathlib import Path

# Phrases that mean "this line is the CTA" — case-insensitive.
CTA_PATTERNS = [
    r"\bcomment\s+([A-Za-z]{3,})\b",
    r"\bdrop\s+([A-Za-z]{3,})\b.*\b(below|comments?)\b",
    r"\bDM\s+me\s+([A-Za-z]{3,})\b",
    r"\btype\s+([A-Za-z]{3,})\b.*\bcomments?\b",
]


def find_cta(segments):
    for seg in segments:
        text = seg.get("text", "")
        for pattern in CTA_PATTERNS:
            m = re.search(pattern, text, re.IGNORECASE)
            if m:
                keyword = m.group(1).upper() if m.groups() else "KEYWORD"
                return (round(seg["start"], 1), keyword, text.strip())
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript_path", help="The JSON file from transcribe.py")
    args = ap.parse_args()

    path = Path(args.transcript_path).expanduser().resolve()
    if not path.exists():
        sys.exit(f"ERROR: Transcript not found: {path}")

    with open(path) as f:
        data = json.load(f)
    segments = data.get("segments", [])
    duration = round(segments[-1]["end"], 1) if segments else 0

    print(f"\n## What I found — {duration}s clip\n")

    if segments:
        hook_line = segments[0].get("text", "").strip()
        print(f"HOOK (sits 0–4s): \"{hook_line[:70]}\"")
        print("  → use this (or a punchier version) as HOOK_TEXT in src/MyShort.tsx\n")

    cta = find_cta(segments)
    if cta:
        start, kw, line = cta
        print(f"CTA at {start}s: keyword \"{kw}\" — \"{line[:70]}\"")
        print(f"  → set CTA_KEYWORD = \"{kw}\" and CTA_AT_SECONDS = {start} in src/MyShort.tsx")
    else:
        print("CTA: no keyword phrase found.")
        print("  → leave CTA_KEYWORD = null for a 'save + follow' close, and pick CTA_AT_SECONDS yourself")
    print()


if __name__ == "__main__":
    main()
