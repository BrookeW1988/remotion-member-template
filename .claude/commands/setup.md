---
description: Read the member's brand reference screenshots and write their personalised brand kit
---

# /setup — make this template yours

You are setting up a Remotion video-overlay template for a member of Brooke Wright's
Wright Mode membership. Your job is to read the reference images they've dropped into
the `my-brand/` folder and write their personalised brand kit so every overlay matches
their brand and sits correctly on their filmed videos.

This member is **not a developer**. Be warm, plain-spoken, and never make them read code.
Explain what you're doing in one or two friendly sentences, do the work, then tell them
what to do next.

## Step 1 — Check what they've given you

Look in the `my-brand/` folder for these files (names may vary slightly — match on intent):

- A **colours** image — a screenshot of their brand palette, website, Canva brand kit, or
  any image that shows their brand colours. (e.g. `colours.png`, `palette.jpg`, `brand.png`)
- One or more **text-style** images in `my-brand/text-style/` — screenshots of on-screen
  text / motion overlays they like (theirs, a competitor's, anything). These tell you the
  *vibe* of their card: rounded vs sharp, bold vs light, light card vs dark, etc.
- A **me-on-phone** image — a screenshot or photo of them filmed vertically on their phone,
  so you can see where their face sits in frame. (e.g. `me-on-phone.jpg`, `me.png`)

If any are missing, tell them kindly which ones, and what each is for, then stop and wait.
Don't guess colours or face position from nothing — that's the whole point of the references.

## Step 2 — Read the images

Use the Read tool on each image (it can see images). Extract:

**From the colours image:**
- 3–5 dominant hex colours. Identify:
  - `primary` — their main dark/brand colour (for bold text and dark cards)
  - `accent` — their punchiest colour (for the keyword highlight)
  - `light` — a light/near-white colour (for the card background)
  - `soft` — an off-white or soft neutral
- If the image is a website or busy screenshot, pull the colours that clearly belong to
  *their brand* (logo, buttons, headings), not stock photography.

**From the text-style image(s):**
- Card shape: are corners rounded (and how much) or sharp? → `card.radius`
- Card colour: light card with dark text, or dark card with light text? → `card.background` / `card.text`
- Text weight: heavy/bold or lighter? → `card.fontWeight` (400 / 700 / 800)
- Font feeling: rounded & friendly (→ Sniglet, Poppins), clean & modern (→ Montserrat, Inter),
  editorial (→ DM Sans, Libre Franklin). Pick the closest Google Font.
- Shadow: soft drop shadow, hard shadow, or none?

**From the me-on-phone image:**
- Where is their face vertically? Estimate as a fraction of frame height (top / upper-third /
  centred / lower).
- Set `safeZoneTop` (a px value out of 1920) so overlays land **clearly above** their face.
  - Face high in frame → overlays should go low → suggest `position: "bottom"` in their composition
    and note it.
  - Face centred or low → `safeZoneTop` around 180–260 keeps the card in the clear upper third.
  - When unsure, lean toward a *higher* number (push overlays down a touch) — covering the face
    is the worst outcome.

## Step 3 — Write `src/brand/my-brand.ts`

Rewrite `src/brand/my-brand.ts` with their values. Keep ALL the existing comments — they help
the member tweak it later. Only change the values. Specifically:

- Update the four `colours` hex codes.
- If their text-style needs a different font, change the two `loadFont` import lines at the top
  to the Google Fonts you chose (use the exact Remotion package name, e.g.
  `@remotion/google-fonts/Poppins`). Verify the font exists as a Remotion google-font before using it.
- Update `card.background`, `card.text`, `card.radius`, `card.shadow`, `card.fontWeight`.
- Update `label` colours to stay readable against the card.
- Update `safeZoneTop`.

Do NOT change the structure, the exported names, or remove comments.

## Step 4 — Sanity-check contrast

Before you finish, check: is the card text readable against the card background? (dark text on
light card, or light text on dark card — never light-on-light). If their references would produce
low contrast, fix it and tell them you adjusted it so the text stays readable.

## Step 5 — Tell them what you did and what's next

In plain English, summarise:
- The colours you pulled (list the hex codes and what each is for)
- The card style you matched (e.g. "soft rounded white card, bold dark text")
- Where you set their overlays to sit, and why (based on their phone shot)

Then give them their next three steps, exactly:

1. Drop your filmed clip into the `public/` folder and rename it `my-clip.mp4`
2. Run `npm run dev` to open the studio and preview
3. Edit the four lines at the top of `src/MyShort.tsx` (hook text, CTA), then `npm run render`

Finally, offer: "Want me to write your hook and CTA too? Just tell me what the video's about."
