// ─────────────────────────────────────────────────────────────────────────────
//  YOUR BRAND KIT
// ─────────────────────────────────────────────────────────────────────────────
//
//  This is the ONE file that makes the template yours. Every overlay reads its
//  colours, fonts and text style from here.
//
//  ✦ Easiest way to fill this in: run  /setup  in Claude Code. It reads the
//    screenshots in /my-brand and writes this file for you.
//
//  ✦ Doing it by hand? Edit the values below. Every line has a comment telling
//    you exactly what it controls. You can't break anything — just change the
//    text inside the quotes.
//
// ─────────────────────────────────────────────────────────────────────────────

import { loadFont as loadHeadlineFont } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBodyFont } from "@remotion/google-fonts/DMSans";

// ── 1. FONTS ────────────────────────────────────────────────────────────────
// We load two Google Fonts. To change a font: swap the import line above to a
// different Google font (e.g. "Poppins", "Inter", "Sniglet"), and the runtime
// will fetch it. Browse fonts at https://fonts.google.com
const { fontFamily: HEADLINE } = loadHeadlineFont();
const { fontFamily: BODY } = loadBodyFont();

export const MY_BRAND = {
  // ── 2. COLOURS ────────────────────────────────────────────────────────────
  // Hex codes for your brand. /setup pulls these from your colours screenshot.
  // The card + text below pick from these.
  colours: {
    primary: "#2d2d2d",   // your main dark colour (used for bold text + dark cards)
    accent: "#f17a51",    // a punchy accent (used for the keyword/CTA highlight)
    light: "#ffffff",     // your light/card colour (used for the card background)
    soft: "#faf9f7",      // an off-white / soft neutral background
  },

  // ── 3. FONTS (resolved) ─────────────────────────────────────────────────────
  fonts: {
    headline: HEADLINE,   // big bold text — hooks, cards
    body: BODY,           // smaller supporting text — labels, pills
  },

  // ── 4. THE CARD ─────────────────────────────────────────────────────────────
  // This is the rounded card your hook + CTA text sits inside. The defaults make
  // a clean white card with dark text. /setup tunes these to match the overlay
  // style in your text-style screenshots.
  card: {
    background: "#ffffff",   // card colour
    text: "#000000",         // text colour on the card
    radius: 28,              // corner roundness in px (0 = sharp, 40 = very round)
    shadow: "0 8px 32px rgba(0,0,0,0.18)",  // drop shadow under the card
    fontSize: 64,            // default hook text size
    fontWeight: 700,         // 400 = normal, 700 = bold, 800 = heavy
  },

  // ── 5. THE LABEL PILL ───────────────────────────────────────────────────────
  // The little pill that can sit above a card (e.g. "Part 1" or a category tag).
  label: {
    background: "#000000",
    text: "#ffffff",
  },

  // ── 6. SAFE ZONE — WHERE OVERLAYS SIT SO THEY DON'T COVER YOUR FACE ──────────
  // A vertical video is 1920px tall. This number is how far down (in px) the
  // overlay starts. 220 keeps it in the upper third, above where a face usually
  // sits when you film yourself.
  //
  // ✦ /setup looks at your "me on phone" screenshot and sets this to clear your
  //   face automatically. If overlays land on your face, increase this number
  //   (push them down) or set the hook position to "bottom" in your composition.
  safeZoneTop: 220,
} as const;

export type MyBrand = typeof MY_BRAND;
