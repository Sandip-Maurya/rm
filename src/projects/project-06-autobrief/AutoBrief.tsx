import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { computeSceneTimings, SURFACE } from "./constants";
import type { AutoBriefProps } from "./schema";
import { Scene01Intro } from "./scenes/Scene01Intro";
import { Scene02Trend } from "./scenes/Scene02Trend";
import { Scene03Highlights } from "./scenes/Scene03Highlights";
import { AudioTrack } from "./audio/AudioTrack";

export const AutoBrief: React.FC<AutoBriefProps> = (props) => {
  const timings = computeSceneTimings(props);

  return (
    <AbsoluteFill style={{ backgroundColor: SURFACE.bg }}>
      <Series>
        <Series.Sequence durationInFrames={timings.intro}>
          <Scene01Intro
            companyName={props.companyName}
            periodLabel={props.periodLabel}
            brandColor={props.brandColor}
          />
        </Series.Sequence>

        <Series.Sequence durationInFrames={timings.trend}>
          <Scene02Trend
            companyName={props.companyName}
            brandColor={props.brandColor}
            headlineMetric={props.headlineMetric}
            trendPoints={props.trendPoints}
            trendLabels={props.trendLabels}
          />
        </Series.Sequence>

        <Series.Sequence durationInFrames={timings.highlights}>
          <Scene03Highlights
            companyName={props.companyName}
            brandColor={props.brandColor}
            highlights={props.highlights}
          />
        </Series.Sequence>
      </Series>

      {props.enableAudio !== false && <AudioTrack timings={timings} />}
    </AbsoluteFill>
  );
};
