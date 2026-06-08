# Branded video overlay template

Add clean, branded text overlays to your vertical videos — the white card hook, the
keyword CTA, the "save + follow" close — without learning video editing.

This is the template behind Wright Mode's daily TikToks and Reels, rebuilt so you can
clone it, point it at **your** brand, and make it yours in about five minutes.

The clever bit: you don't edit any code to brand it. You drop in a few screenshots of
your colours and the overlay styles you like, run one command, and Claude Code builds
your brand kit for you.

---

## What you need

- A Mac
- [Node.js](https://nodejs.org) (the LTS version — just download and install)
- [Claude Code](https://claude.com/claude-code) (this is what runs the `/setup` magic)

That's it for the simple track. (The optional advanced track adds Python + Whisper —
see the bottom.)

---

## Get started (about 5 minutes)

### 1. Get the template

Download this repo (green **Code** button → **Download ZIP**), unzip it, and open the
folder in your terminal. Or if you know git: `git clone <repo-url>`.

### 2. Install it

```bash
npm install
```

### 3. Add your brand references

Open the `my-brand/` folder and drop in three things (there's a guide in there too):

- **`colours.png`** — a screenshot of your brand colours (your website, Canva brand kit,
  a palette… anything that shows your colours)
- **`text-style/`** — 1–3 screenshots of on-screen text/overlays you like the look of
  (yours, a creator you admire, any vibe you want)
- **`me-on-phone.jpg`** — a shot of you filmed vertically, so overlays land above your
  face, never on it

### 4. Run setup

Open Claude Code in this folder and run:

```
/setup
```

It reads your screenshots, pulls your colours, matches the card style, works out where
your face sits, and writes your brand kit. No code for you to touch.

### 5. Make your first video — the easy way

Put your filmed clip in the `public/` folder, name it `my-clip.mp4`, then in Claude Code run:

```
/new-video
```

Tell it your hook and CTA (or let it write them). It sets everything up, shows you a quick
frame to check the card clears your face, and renders the finished video for you — you never
open a code file. Every future video is just `/new-video` again.

**Prefer to do it yourself?** You can. Run `npm run dev` to open the studio, edit the four
lines at the top of [`src/MyShort.tsx`](src/MyShort.tsx), then `npm run render`. Your video
lands in `out/my-short.mp4`. Shrink it for Instagram with:

```bash
bash scripts/compress.sh out/my-short.mp4
```

---

## What you can change without touching code

After `/setup`, everything about *your* look lives in one friendly file:
[`src/brand/my-brand.ts`](src/brand/my-brand.ts). Every line has a plain-English comment.
Want rounder corners, a darker card, a bigger hook? Change the number, save, done.

And for each new video, you only touch four lines at the top of
[`src/MyShort.tsx`](src/MyShort.tsx):

```tsx
const HOOK_TEXT = "the one ai tip\nnobody tells you";   // your hook
const HOOK_POSITION = "top";                            // "top" or "bottom"
const CTA_KEYWORD = null;                               // "WORD" or null
const CTA_AT_SECONDS = 25;                              // when the CTA appears
```

---

## The overlays you get

- **Hook card** — your scroll-stopping line, in your brand card, dropping in over the first
  few seconds
- **Keyword CTA** — "comment WORD" with your keyword in your accent colour (pair it with
  your DM-automation tool)
- **Soft CTA** — a "save + follow" close for videos without a keyword

All of them read your colours, fonts and safe-zone from your brand kit automatically.

---

## Handy to know

- **Worried a card covers your face?** Run `npm run face-check` — it saves a single frame to
  `out/face-check.png` so you can eyeball the card position before you render the whole thing.
  If it's on your face, set `HOOK_POSITION` to `"bottom"` (or just tell `/new-video`).
- **Your video length sorts itself out.** The finished video automatically matches the length
  of your clip — a 90-second clip renders in full, a 20-second one won't have black at the end.
  You don't set this anywhere.

---

## Optional: the advanced track (auto-detect your hook + CTA)

Don't need this to make great videos — skip it if you like. But if you want the template
to *find* your hook line and CTA timestamp for you, it can transcribe your clip and detect
them.

One-time setup:

```bash
python3 -m venv ~/whisper-env
~/whisper-env/bin/pip install openai-whisper
brew install ffmpeg     # if you don't have it
```

Then per clip:

```bash
bash scripts/prep-clip.sh ~/Downloads/IMG_1234.mov   # iPhone clip → public/my-clip.mp4
python3 scripts/transcribe.py public/my-clip.mp4     # transcribe (runs offline, free)
python3 scripts/detect_beats.py .tmp/my-clip.json    # tells you your hook + CTA timing
```

It prints exactly what to paste into `src/MyShort.tsx`.

---

## License

MIT — the structure and components are yours to adapt to your own brand.
Built by [Wright Mode](https://wrightmode.com).
