// ─────────────────────────────────────────────────────────────────────────────
//  YOUR SHORT
// ─────────────────────────────────────────────────────────────────────────────
//
//  This is the composition you edit for every new video. The whole job is:
//    1. Drop your clip at  public/my-clip.mp4
//    2. Change the 4 settings below (hook text, when the CTA lands, etc.)
//    3. Render
//
//  Everything else (your colours, fonts, card style) comes from your brand kit,
//  which /setup already built for you.
//
// ─────────────────────────────────────────────────────────────────────────────

import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Card, SoftCTA, KeywordCTA } from "./brand/overlays";

const FPS = 30;
const s = (seconds: number) => Math.round(seconds * FPS); // turns seconds into frames

// Your clip lives at public/my-clip.mp4. The template ships with a plain
// placeholder already named my-clip.mp4 so it previews straight away — just
// replace that file with your own clip (keep the name) and you're set.
const CLIP_FILE = "my-clip.mp4";

// ─── EDIT THESE FOUR LINES FOR EACH NEW VIDEO ───────────────────────────────────

// 1. Your hook — the line that stops the scroll. Use \n for a line break.
const HOOK_TEXT = "the one ai tip\nnobody tells you";

// 2. Where the hook sits. "top" is in your safe zone (above your face).
//    Switch to "bottom" if your face is high in the frame.
const HOOK_POSITION: "top" | "bottom" = "top";

// 3. Your CTA keyword (the word people comment to trigger your DM automation).
//    Set to null if you just want a "save + follow" close instead.
const CTA_KEYWORD: string | null = null;

// 4. When the CTA appears, in seconds. Watch your clip back and pick the moment
//    you say "comment [keyword]" (or where you want the close to land).
const CTA_AT_SECONDS = 25;

// ────────────────────────────────────────────────────────────────────────────────

export const MyShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {/* Your filmed clip plays underneath everything */}
    <OffthreadVideo src={staticFile(CLIP_FILE)} />

    {/* HOOK — lands in the first 4 seconds */}
    <Sequence from={s(0)} durationInFrames={s(4)}>
      <Card from={0} to={s(4)} text={HOOK_TEXT} position={HOOK_POSITION} />
    </Sequence>

    {/* CTA — keyword card if you set one, otherwise the soft "save + follow" close */}
    <Sequence from={s(CTA_AT_SECONDS)} durationInFrames={s(4)}>
      {CTA_KEYWORD ? (
        <KeywordCTA from={0} to={s(4)} keyword={CTA_KEYWORD} position={HOOK_POSITION} />
      ) : (
        <SoftCTA from={0} to={s(4)} position={HOOK_POSITION} />
      )}
    </Sequence>
  </AbsoluteFill>
);
