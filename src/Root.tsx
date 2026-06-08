// Remotion entry point — registers your compositions so they show in the studio
// sidebar. You shouldn't need to touch this. The only composition you edit is
// MyShort (in src/MyShort.tsx).

import { Composition } from "remotion";
import { MyShort } from "./MyShort";

// A vertical short is 1080×1920 (9:16). 30fps. We give it 60 seconds of canvas —
// your clip can be shorter; Remotion only renders as long as your video.
const SHORT_DURATION_SECONDS = 60;
const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyShort"
      component={MyShort}
      durationInFrames={SHORT_DURATION_SECONDS * FPS}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
