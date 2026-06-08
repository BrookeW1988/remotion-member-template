#!/usr/bin/env python3
"""
transcribe.py — Run local Whisper on a video, output a JSON transcript.

ADVANCED TRACK. You only need this if you want the optional auto-detect pipeline
(it finds your hook + CTA timestamps for you). The simple track doesn't use it.

Uses local Whisper — runs fully on your Mac, no cloud, no API keys, no cost.

Setup (one time):
  python3 -m venv ~/whisper-env
  ~/whisper-env/bin/pip install openai-whisper

Usage:
  python3 scripts/transcribe.py public/my-clip.mp4
"""

import sys
import json
import subprocess
import argparse
from pathlib import Path

WHISPER_BIN = Path.home() / "whisper-env/bin/whisper"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video_path", help="Path to the mp4 to transcribe")
    ap.add_argument("--out-dir", type=Path, default=Path(".tmp"))
    ap.add_argument("--model", default="small.en", help="Whisper model (small.en is fast + good)")
    args = ap.parse_args()

    video = Path(args.video_path).expanduser().resolve()
    if not video.exists():
        sys.exit(f"ERROR: Video not found: {video}")
    if not WHISPER_BIN.exists():
        sys.exit(
            f"ERROR: Whisper isn't installed at {WHISPER_BIN}.\n"
            "Set it up once with:\n"
            "  python3 -m venv ~/whisper-env\n"
            "  ~/whisper-env/bin/pip install openai-whisper"
        )

    args.out_dir.mkdir(parents=True, exist_ok=True)
    json_path = args.out_dir / f"{video.stem}.json"

    if json_path.exists():
        print(f"Transcript already exists ({json_path}) — re-using it.", file=sys.stderr)
    else:
        print(f"Transcribing {video.name} with Whisper {args.model}...", file=sys.stderr)
        cmd = [
            str(WHISPER_BIN),
            str(video),
            "--model", args.model,
            "--language", "en",
            "--output_dir", str(args.out_dir),
            "--output_format", "json",
            "--word_timestamps", "True",
            "--verbose", "False",
        ]
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode != 0:
            sys.exit(f"ERROR: Whisper failed:\n{result.stderr}")
        print("Done.", file=sys.stderr)

    with open(json_path) as f:
        data = json.load(f)
    segments = data.get("segments", [])
    duration = segments[-1]["end"] if segments else 0

    print(json.dumps({
        "transcript_path": str(json_path),
        "duration_seconds": round(duration, 2),
        "segment_count": len(segments),
    }, indent=2))


if __name__ == "__main__":
    main()
