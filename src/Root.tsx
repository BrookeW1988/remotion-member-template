// Remotion entry point — registers your composition so it shows in the studio
// sidebar. You shouldn't need to touch this. The only composition you edit is
// MyShort (in src/MyShort.tsx).

import { Composition, staticFile } from "remotion";
import { getVideoMetadata } from "@remotion/media-utils";
import { MyShort } from "./MyShort";

// A vertical short is 1080×1920 (9:16) at 30fps.
const FPS = 30;
// Fallback length if we can't read the clip (e.g. before you've added yours).
const FALLBACK_SECONDS = 60;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyShort"
      component={MyShort}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={FALLBACK_SECONDS * FPS}
      // Auto-match the video length to YOUR clip — so a long clip isn't cut off
      // and a short one doesn't render extra black at the end. You don't touch this.
      calculateMetadata={async () => {
        try {
          const { durationInSeconds } = await getVideoMetadata(staticFile("my-clip.mp4"));
          return { durationInFrames: Math.round(durationInSeconds * FPS) };
        } catch {
          // No clip yet (or unreadable) — fall back to the default canvas length.
          return { durationInFrames: FALLBACK_SECONDS * FPS };
        }
      }}
    />
  );
};
