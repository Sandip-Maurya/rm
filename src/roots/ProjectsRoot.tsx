import React from "react";
import { Composition, Folder, Still } from "remotion";
import {
  Python315Part1,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
  FPS,
  TOTAL_DURATION_IN_FRAMES,
} from "../projects/python-315-features-part1";
import {
  DevOpsFlow,
  VIDEO_WIDTH as DEVOPS_WIDTH,
  VIDEO_HEIGHT as DEVOPS_HEIGHT,
  FPS as DEVOPS_FPS,
  TOTAL_DURATION_IN_FRAMES as DEVOPS_FRAMES,
} from "../projects/project-02-devops-flow";
import {
  PulseFlow,
  VIDEO_WIDTH as PULSE_WIDTH,
  VIDEO_HEIGHT as PULSE_HEIGHT,
  FPS as PULSE_FPS,
  TOTAL_DURATION_IN_FRAMES as PULSE_FRAMES,
} from "../projects/project-01-pulseflow";
import {
  AsyncFix,
  VIDEO_WIDTH as ASYNC_WIDTH,
  VIDEO_HEIGHT as ASYNC_HEIGHT,
  FPS as ASYNC_FPS,
  TOTAL_DURATION_IN_FRAMES as ASYNC_FRAMES,
} from "../projects/project-03-async-fix";
import {
  DevRewind,
  VIDEO_WIDTH as REWIND_WIDTH,
  VIDEO_HEIGHT as REWIND_HEIGHT,
  FPS as REWIND_FPS,
  TOTAL_DURATION_IN_FRAMES as REWIND_FRAMES,
} from "../projects/project-04-dev-rewind";
import {
  Nexus4Keynote,
  VIDEO_WIDTH as NEXUS_WIDTH,
  VIDEO_HEIGHT as NEXUS_HEIGHT,
  FPS as NEXUS_FPS,
  TOTAL_DURATION_IN_FRAMES as NEXUS_FRAMES,
} from "../projects/project-05-nexus4";
import {
  AutoBrief,
  AutoBriefSchema,
  DEFAULT_AUTOBRIEF_PROPS,
  VIDEO_WIDTH as BRIEF_WIDTH,
  VIDEO_HEIGHT as BRIEF_HEIGHT,
  FPS as BRIEF_FPS,
  computeSceneTimings,
} from "../projects/project-06-autobrief";
import {
  PythonExceptionHandling,
  Thumbnail as ExceptionHandlingThumbnail,
  Part01Hook,
  Part02Hierarchy,
  Part03Specific,
  Part04Else,
  Part05Finally,
  Part06Raise,
  Part07Outro,
  VIDEO_WIDTH as EXC_WIDTH,
  VIDEO_HEIGHT as EXC_HEIGHT,
  FPS as EXC_FPS,
  SCENE_DURATIONS as EXC_SCENES,
  TOTAL_DURATION_IN_FRAMES as EXC_FRAMES,
} from "../projects/python-exception-handling";
import {
  PythonExceptionShort,
  ShortThumbnail as ExceptionShortThumbnail,
  VIDEO_WIDTH as EXC_SHORT_WIDTH,
  VIDEO_HEIGHT as EXC_SHORT_HEIGHT,
  FPS as EXC_SHORT_FPS,
  TOTAL_DURATION_IN_FRAMES as EXC_SHORT_FRAMES,
} from "../projects/python-exception-handling-short";

export const ProjectsRoot: React.FC = () => {
  return (
    <Folder name="Projects">
      <Folder name="Exception-Handling">
        <Folder name="Regular-16x9">
          <Composition
            id="PythonExceptionHandling"
            component={PythonExceptionHandling}
            defaultProps={{
              enableAudio: true,
              showSubtitles: false,
            }}
            durationInFrames={EXC_FRAMES}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-01-Hook"
            component={Part01Hook}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.hook}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-02-Hierarchy"
            component={Part02Hierarchy}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.hierarchy}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-03-Specific"
            component={Part03Specific}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.specificVsGeneral}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-04-Else"
            component={Part04Else}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.elseBlock}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-05-Finally"
            component={Part05Finally}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.finallyBlock}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-06-Raise"
            component={Part06Raise}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.raiseAndChain}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Composition
            id="ExceptionHandling-07-Outro"
            component={Part07Outro}
            defaultProps={{ enableAudio: true }}
            durationInFrames={EXC_SCENES.checklistOutro}
            fps={EXC_FPS}
            width={EXC_WIDTH}
            height={EXC_HEIGHT}
          />

          <Still
            id="PythonExceptionHandling-Thumbnail"
            component={ExceptionHandlingThumbnail}
            defaultProps={{ variant: "looks-harmless" as const }}
            width={1280}
            height={720}
          />

          <Still
            id="PythonExceptionHandling-Thumbnail-Alt2"
            component={ExceptionHandlingThumbnail}
            defaultProps={{ variant: "zero-logs" as const }}
            width={1280}
            height={720}
          />

          <Still
            id="PythonExceptionHandling-Thumbnail-Alt3"
            component={ExceptionHandlingThumbnail}
            defaultProps={{ variant: "ctrl-c" as const }}
            width={1280}
            height={720}
          />
        </Folder>

        <Folder name="Short-9x16">
          <Composition
            id="PythonExceptionHandling-Short"
            component={PythonExceptionShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={EXC_SHORT_FRAMES}
            fps={EXC_SHORT_FPS}
            width={EXC_SHORT_WIDTH}
            height={EXC_SHORT_HEIGHT}
          />

          <Still
            id="PythonExceptionHandling-Short-Thumbnail"
            component={ExceptionShortThumbnail}
            defaultProps={{ variant: "danger-trap" as const }}
            width={EXC_SHORT_WIDTH}
            height={EXC_SHORT_HEIGHT}
          />

          <Still
            id="PythonExceptionHandling-Short-Thumbnail-Alt2"
            component={ExceptionShortThumbnail}
            defaultProps={{ variant: "zero-logs-alert" as const }}
            width={EXC_SHORT_WIDTH}
            height={EXC_SHORT_HEIGHT}
          />

          <Still
            id="PythonExceptionHandling-Short-Thumbnail-Alt3"
            component={ExceptionShortThumbnail}
            defaultProps={{ variant: "ctrl-c-lock" as const }}
            width={EXC_SHORT_WIDTH}
            height={EXC_SHORT_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Python-315">
        <Composition
          id="Python315-Features-Part1"
          component={Python315Part1}
          defaultProps={{
            enableAudio: true,
          }}
          durationInFrames={TOTAL_DURATION_IN_FRAMES}
          fps={FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
      </Folder>

      <Folder name="Capstone-Lab">
        <Composition
          id="Project01-PulseFlow"
          component={PulseFlow}
          defaultProps={{
            enableAudio: true,
          }}
          durationInFrames={PULSE_FRAMES}
          fps={PULSE_FPS}
          width={PULSE_WIDTH}
          height={PULSE_HEIGHT}
        />

        <Composition
          id="Project02-DevOpsFlow"
          component={DevOpsFlow}
          defaultProps={{
            enableAudio: true,
            showSubtitles: true,
          }}
          durationInFrames={DEVOPS_FRAMES}
          fps={DEVOPS_FPS}
          width={DEVOPS_WIDTH}
          height={DEVOPS_HEIGHT}
        />

        <Composition
          id="Project03-AsyncFix"
          component={AsyncFix}
          defaultProps={{
            enableAudio: true,
          }}
          durationInFrames={ASYNC_FRAMES}
          fps={ASYNC_FPS}
          width={ASYNC_WIDTH}
          height={ASYNC_HEIGHT}
        />

        <Composition
          id="Project04-DevRewind"
          component={DevRewind}
          defaultProps={{
            enableAudio: true,
          }}
          durationInFrames={REWIND_FRAMES}
          fps={REWIND_FPS}
          width={REWIND_WIDTH}
          height={REWIND_HEIGHT}
        />

        <Composition
          id="Project05-Nexus4"
          component={Nexus4Keynote}
          defaultProps={{
            enableAudio: true,
          }}
          durationInFrames={NEXUS_FRAMES}
          fps={NEXUS_FPS}
          width={NEXUS_WIDTH}
          height={NEXUS_HEIGHT}
        />

        <Composition
          id="Project06-AutoBrief"
          component={AutoBrief}
          schema={AutoBriefSchema}
          defaultProps={DEFAULT_AUTOBRIEF_PROPS}
          calculateMetadata={({ props }) => ({
            durationInFrames: computeSceneTimings(props).total,
          })}
          durationInFrames={505}
          fps={BRIEF_FPS}
          width={BRIEF_WIDTH}
          height={BRIEF_HEIGHT}
        />
      </Folder>
    </Folder>
  );
};
