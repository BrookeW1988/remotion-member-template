// ─────────────────────────────────────────────────────────────────────────────
//  OVERLAY COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
//
//  These are the reusable overlays you drop onto your video. They read every
//  colour, font and position from src/brand/my-brand.ts — so once your brand
//  kit is set, these just work.
//
//  You usually don't need to edit this file. You use these components inside
//  your composition (src/MyShort.tsx).
//
//  Two overlays:
//    <Card>     — a rounded card with your text inside (hooks, CTAs, key points)
//    <SoftCTA>  — shorthand for a "save + follow" close
//
// ─────────────────────────────────────────────────────────────────────────────

import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MY_BRAND } from "./my-brand";

// ── <Card> ────────────────────────────────────────────────────────────────────
// A rounded card with your text. Springs in from the top, fades out at the end.
// Sits in the safe zone (above your face) by default.
//
// Props:
//   from / to  — start and end frame (the composition gives you helpers for this)
//   text       — what it says. Use \n for a line break.
//   label      — optional little pill above the card
//   variant    — "light" (default) or "dark" — flips the card colours
//   fontSize   — override the default text size (shrink if it's covering your face)
//   position   — "top" (default, in the safe zone) or "bottom" (lower third)
export const Card: React.FC<{
  from: number;
  to: number;
  text: string;
  label?: string;
  variant?: "light" | "dark";
  fontSize?: number;
  position?: "top" | "bottom";
}> = ({
  from,
  to,
  text,
  label,
  variant = "light",
  fontSize = MY_BRAND.card.fontSize,
  position = "top",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - from;
  const duration = to - from;
  if (local < 0 || local > duration) return null;

  // Light = your card colour with dark text. Dark = inverts to your primary colour.
  const cardBg = variant === "dark" ? MY_BRAND.colours.primary : MY_BRAND.card.background;
  const cardFg = variant === "dark" ? MY_BRAND.colours.light : MY_BRAND.card.text;
  const labelBg = variant === "dark" ? MY_BRAND.label.text : MY_BRAND.label.background;
  const labelFg = variant === "dark" ? MY_BRAND.label.background : MY_BRAND.label.text;

  // Spring drop-in over ~0.45s, then fade out over the last ~0.35s.
  const dropIn = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
    durationInFrames: Math.round(0.45 * fps),
  });
  const fadeOut = interpolate(local, [duration - Math.round(0.35 * fps), duration], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const opacity = Math.min(dropIn, fadeOut);
  const translateY = interpolate(dropIn, [0, 1], [-30, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "top" ? "flex-start" : "flex-end",
        alignItems: "center",
        paddingTop: position === "top" ? MY_BRAND.safeZoneTop : 0,
        paddingBottom: position === "bottom" ? 320 : 0,
        opacity,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          transform: `translateY(${translateY}px)`,
          maxWidth: "85%",
        }}
      >
        {label && (
          <div
            style={{
              backgroundColor: labelBg,
              color: labelFg,
              padding: "12px 36px",
              borderRadius: 999,
              fontFamily: MY_BRAND.fonts.body,
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: 0.2,
            }}
          >
            {label}
          </div>
        )}
        <div
          style={{
            backgroundColor: cardBg,
            color: cardFg,
            padding: "32px 44px",
            borderRadius: MY_BRAND.card.radius,
            fontFamily: MY_BRAND.fonts.headline,
            fontSize,
            fontWeight: MY_BRAND.card.fontWeight,
            lineHeight: 1.18,
            letterSpacing: -0.5,
            textAlign: "center",
            boxShadow: MY_BRAND.card.shadow,
            whiteSpace: "pre-line",
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── <SoftCTA> ─────────────────────────────────────────────────────────────────
// The standard "save + follow" close. Use it at the end of any video that
// doesn't have a stronger call to action.
export const SoftCTA: React.FC<{ from: number; to: number; position?: "top" | "bottom" }> = ({
  from,
  to,
  position = "top",
}) => (
  <Card
    from={from}
    to={to}
    position={position}
    text={"save + follow\nfor more"}
  />
);

// ── <KeywordCTA> ──────────────────────────────────────────────────────────────
// A "comment KEYWORD" CTA card, with the keyword in your accent colour so it
// pops. Pass the keyword you set up in your DM-automation tool.
export const KeywordCTA: React.FC<{
  from: number;
  to: number;
  keyword: string;
  position?: "top" | "bottom";
}> = ({ from, to, keyword, position = "top" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - from;
  const duration = to - from;
  if (local < 0 || local > duration) return null;

  const dropIn = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
    durationInFrames: Math.round(0.45 * fps),
  });
  const fadeOut = interpolate(local, [duration - Math.round(0.35 * fps), duration], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const opacity = Math.min(dropIn, fadeOut);
  const translateY = interpolate(dropIn, [0, 1], [-30, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "top" ? "flex-start" : "flex-end",
        alignItems: "center",
        paddingTop: position === "top" ? MY_BRAND.safeZoneTop : 0,
        paddingBottom: position === "bottom" ? 320 : 0,
        opacity,
      }}
    >
      <div
        style={{
          backgroundColor: MY_BRAND.card.background,
          color: MY_BRAND.card.text,
          padding: "32px 44px",
          borderRadius: MY_BRAND.card.radius,
          fontFamily: MY_BRAND.fonts.headline,
          fontSize: MY_BRAND.card.fontSize,
          fontWeight: MY_BRAND.card.fontWeight,
          lineHeight: 1.18,
          textAlign: "center",
          boxShadow: MY_BRAND.card.shadow,
          transform: `translateY(${translateY}px)`,
          maxWidth: "85%",
        }}
      >
        comment{" "}
        <span style={{ color: MY_BRAND.colours.accent }}>{keyword.toUpperCase()}</span>
      </div>
    </AbsoluteFill>
  );
};
