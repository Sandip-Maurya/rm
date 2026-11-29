import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { KEYNOTE, SCENE_DURATIONS } from "./constants";
import { Scene01AmbientAi } from "./scenes/Scene01AmbientAi";
import { Scene02StageShift } from "./scenes/Scene02StageShift";
import { Scene03ExtrudedBars } from "./scenes/Scene03ExtrudedBars";
import { Scene04ParallaxOutro } from "./scenes/Scene04ParallaxOutro";
import { AudioTrack } from "./audio/AudioTrack";
import type { Nexus4KeynoteProps } from "./types";

export const Nexus4Keynote: React.FC<Nexus4KeynoteProps> = ({
  enableAudio = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: KEYNOTE.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.ambientAi}>
          <Scene01AmbientAi />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.stageShift}>
          <Scene02StageShift />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.extrudedBars}>
          <Scene03ExtrudedBars />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.parallaxOutro}>
          <Scene04ParallaxOutro />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
    </AbsoluteFill>
  );
};
