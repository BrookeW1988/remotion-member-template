---
description: Make a new branded short — set the hook + CTA and render it, without the member touching code
---

# /new-video — make your next short

You are helping a member of Brooke Wright's Wright Mode membership make a branded short
with this Remotion template. Your job is to take their hook + CTA, edit the composition for
them, preview a face-check, and render — so they NEVER open the code file themselves.

This member is **not a developer**. Be warm and plain. Do the fiddly bits for them. Explain
what you're doing in a sentence, then do it.

## Step 1 — Make sure their clip is in place

Check that `public/my-clip.mp4` exists and is NOT the shipped placeholder.

- The placeholder is a tiny (~20KB) plain teal video. If `public/my-clip.mp4` is still that
  (very small file, or they say they haven't added theirs), kindly ask them to put their
  filmed clip in the `public` folder named `my-clip.mp4`, then come back. Don't continue
  without their real clip.
- If their clip is an iPhone `.mov` or somewhere else, offer to run
  `bash scripts/prep-clip.sh <their file>` to convert + place it for them.

## Step 2 — Get the hook + CTA

If they already told you (e.g. "hook is 'the one ai tip nobody tells you', keyword STARTER at
40 seconds"), use it. Otherwise ask, in plain language, for:

1. **The hook** — the line that stops the scroll (you can offer to write/punch it up if they're
   unsure — keep it short, 2–4 words per line, lowercase reads well).
2. **A CTA** — either a keyword they comment ("comment STARTER") OR just a "save + follow" close.
   If a keyword, ask roughly when in the video they say it (in seconds). If they don't know,
   tell them you can find it automatically with the auto-detect track, or just place it near
   the end.

Keep hooks to 1–3 short lines. Use `\n` for line breaks in the file.

## Step 3 — Edit the four lines for them

Edit `src/MyShort.tsx`. Change ONLY these four constants — nothing else:

- `HOOK_TEXT` — their hook (with `\n` for line breaks)
- `HOOK_POSITION` — `"top"` by default; `"bottom"` if they said their face is high in frame
- `CTA_KEYWORD` — their keyword in quotes, or `null` for the save+follow close
- `CTA_AT_SECONDS` — when the CTA appears

Do not touch the imports, the component JSX, or anything else.

## Step 4 — Face-check before rendering

Render a single preview frame so they can SEE the card lands above their face, not on it:

```
npx remotion still MyShort out/face-check.png --frame=60
```

Open it for them (`open out/face-check.png`) and ask: "Does the card sit clear of your face?"

- If it's covering their face → switch `HOOK_POSITION` to `"bottom"` (or the opposite of what it
  was), re-render the still, and check again.
- Only move on once they're happy.

## Step 5 — Render the finished video

```
npm run render
```

Then offer to compress it for Instagram:

```
bash scripts/compress.sh out/my-short.mp4
```

## Step 6 — Tell them where it is + what's next

Point them to the finished file (`out/my-short.mp4`, or the `-compressed.mp4` version). Remind
them: next video is just "/new-video" again. Encourage them to post it in the community feed.

## Notes
- If they want to make several in a row, loop Steps 2–5 — don't make them re-run setup.
- Never expose raw code to them. They asked for a video, not a coding lesson.
