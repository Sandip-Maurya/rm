import React from "react";
import { Composition, Folder, Still } from "remotion";
import {
  SqliteOriginStory,
  Thumbnail as SqliteOriginThumbnail,
  SqliteOriginPart01Hook,
  SqliteOriginPart02WarshipBlame,
  SqliteOriginPart03SimpleIdea,
  SqliteOriginPart04ShutdownRejection,
  SqliteOriginPart05Blessing,
  SqliteOriginPart06QuietRipple,
  SqliteOriginPart07YearNobodySaw,
  SqliteOriginPart08NoRegrets2050,
  VIDEO_WIDTH as SQLITE_WIDTH,
  VIDEO_HEIGHT as SQLITE_HEIGHT,
  FPS as SQLITE_FPS,
  SCENE_DURATIONS as SQLITE_SCENES,
  TOTAL_DURATION_IN_FRAMES as SQLITE_FRAMES,
} from "../projects/sqlite-origin-story";
import {
  PythonOriginStory,
  Thumbnail as PythonOriginThumbnail,
  PythonOriginPart01Hook,
  PythonOriginPart02CwiAbc,
  PythonOriginPart03WalledGarden,
  PythonOriginPart04AmoebaGap,
  PythonOriginPart05Christmas1989,
  PythonOriginPart06BridgeClarityC,
  PythonOriginPart07SafetyLaunch1991,
  PythonOriginPart08Payoff,
  VIDEO_WIDTH as PYORIGIN_WIDTH,
  VIDEO_HEIGHT as PYORIGIN_HEIGHT,
  FPS as PYORIGIN_FPS,
  SCENE_DURATIONS as PYORIGIN_SCENES,
  TOTAL_DURATION_IN_FRAMES as PYORIGIN_FRAMES,
} from "../projects/python-origin-story";
import {
  PhysicsLimitsAiShort,
  ShortThumbnail as PhysicsLimitsShortThumbnail,
  PhysicsLimitsPart01Hook,
  PhysicsLimitsPart02WallsOverview,
  PhysicsLimitsPart03Tunneling,
  PhysicsLimitsPart04MemoryWall,
  PhysicsLimitsPart05HeatWall,
  PhysicsLimitsPart06Landauer,
  PhysicsLimitsPart07LightBlackHole,
  PhysicsLimitsPart08BrainTwist,
  VIDEO_WIDTH as PHYS_WIDTH,
  VIDEO_HEIGHT as PHYS_HEIGHT,
  FPS as PHYS_FPS,
  SCENE_DURATIONS as PHYS_SCENES,
  TOTAL_DURATION_IN_FRAMES as PHYS_FRAMES,
} from "../projects/physics-limits-ai-short";
import {
  SlowApiFastApiShort,
  ShortThumbnail as SlowApiShortThumbnail,
  SlowApiPart01Problem,
  SlowApiPart02Solution,
  SlowApiPart03InstallSetup,
  SlowApiPart04FeaturesKeys,
  SlowApiPart05RedisHeaders,
  SlowApiPart06TradeOffs,
  SlowApiPart07VerdictCta,
  VIDEO_WIDTH as SLOWAPI_WIDTH,
  VIDEO_HEIGHT as SLOWAPI_HEIGHT,
  FPS as SLOWAPI_FPS,
  SCENE_DURATIONS as SLOWAPI_SCENES,
  TOTAL_DURATION_IN_FRAMES as SLOWAPI_FRAMES,
} from "../projects/slowapi-fastapi-short";
import {
  VibeLaunchPart1Short,
  ShortThumbnail as VibeLaunch1ShortThumbnail,
  VibeLaunchPart01Hook,
  VibeLaunchPart02Mobile,
  VibeLaunchPart03ErrorPages,
  VibeLaunchPart04Branding,
  VibeLaunchPart05AnalyticsLegal,
  VibeLaunchPart06EnvSecrets,
  VibeLaunchPart07Outro,
  VIDEO_WIDTH as VIBE1_WIDTH,
  VIDEO_HEIGHT as VIBE1_HEIGHT,
  FPS as VIBE1_FPS,
  SCENE_DURATIONS as VIBE1_SCENES,
  TOTAL_DURATION_IN_FRAMES as VIBE1_FRAMES,
} from "../projects/vibe-launch-part1-short";
import {
  GodArchitectureShort,
  ShortThumbnail as GodArchShortThumbnail,
  GodArchPart01Hook,
  GodArchPart02DominoCrash,
  GodArchPart03SyncBoundaries,
  GodArchPart04AsyncQueue,
  GodArchPart05CrashContained,
  GodArchPart06SummaryCta,
  VIDEO_WIDTH as GOD_ARCH_WIDTH,
  VIDEO_HEIGHT as GOD_ARCH_HEIGHT,
  FPS as GOD_ARCH_FPS,
  SCENE_DURATIONS as GOD_ARCH_SCENES,
  TOTAL_DURATION_IN_FRAMES as GOD_ARCH_FRAMES,
} from "../projects/god-architecture-short";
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
import {
  PythonUnderscoreShort,
  ShortThumbnail as UnderscoreShortThumbnail,
  UnderscorePart01Hook,
  UnderscorePart02Throwaway,
  UnderscorePart03Numbers,
  UnderscorePart04Repl,
  UnderscorePart05MatchCase,
  UnderscorePart06Naming,
  UnderscorePart07Cta,
  VIDEO_WIDTH as UNDERSCORE_WIDTH,
  VIDEO_HEIGHT as UNDERSCORE_HEIGHT,
  FPS as UNDERSCORE_FPS,
  SCENE_DURATIONS as UNDERSCORE_SCENES,
  TOTAL_DURATION_IN_FRAMES as UNDERSCORE_FRAMES,
} from "../projects/python-underscore-short";
import {
  TopGithubReposShort,
  ShortThumbnail as TopGithubShortThumbnail,
  TopGithubPart01Hook,
  TopGithubPart02Rea,
  TopGithubPart03OpenClaw,
  TopGithubPart04Remotion,
  TopGithubPart05BrowserUse,
  TopGithubPart06MarkItDown,
  TopGithubPart07Cta,
  VIDEO_WIDTH as REPOS_WIDTH,
  VIDEO_HEIGHT as REPOS_HEIGHT,
  FPS as REPOS_FPS,
  SCENE_DURATIONS as REPOS_SCENES,
  TOTAL_DURATION_IN_FRAMES as REPOS_FRAMES,
} from "../projects/top-github-repos-short";
import {
  TopGithubReposPart2Short,
  ShortThumbnail as TopGithubPart2ShortThumbnail,
  TopGithubPart201Hook,
  TopGithubPart202GitDiagram,
  TopGithubPart203Crawl4AI,
  TopGithubPart204FastMCP,
  TopGithubPart205Tldraw,
  TopGithubPart206Marimo,
  TopGithubPart207Cta,
  VIDEO_WIDTH as REPOS2_WIDTH,
  VIDEO_HEIGHT as REPOS2_HEIGHT,
  FPS as REPOS2_FPS,
  SCENE_DURATIONS as REPOS2_SCENES,
  TOTAL_DURATION_IN_FRAMES as REPOS2_FRAMES,
} from "../projects/top-github-repos-part2-short";

export const ProjectsRoot: React.FC = () => {
  return (
    <Folder name="Projects">
      <Folder name="Sqlite-Origin-Story">
        <Folder name="Full-16x9">
          <Composition
            id="SqliteOriginStory-Full"
            component={SqliteOriginStory}
            defaultProps={{
              enableAudio: true,
            }}
            durationInFrames={SQLITE_FRAMES}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-01-Hook"
            component={SqliteOriginPart01Hook}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.hook}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-02-WarshipBlame"
            component={SqliteOriginPart02WarshipBlame}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.warshipBlame}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-03-SimpleIdea"
            component={SqliteOriginPart03SimpleIdea}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.simpleIdea}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-04-ShutdownRejection"
            component={SqliteOriginPart04ShutdownRejection}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.shutdownRejection}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-05-Blessing"
            component={SqliteOriginPart05Blessing}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.blessing}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-06-QuietRipple"
            component={SqliteOriginPart06QuietRipple}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.quietRipple}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-07-YearNobodySaw"
            component={SqliteOriginPart07YearNobodySaw}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.yearNobodySaw}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Composition
            id="SqliteOriginStory-08-NoRegrets2050"
            component={SqliteOriginPart08NoRegrets2050}
            defaultProps={{ enableAudio: true }}
            durationInFrames={SQLITE_SCENES.noRegrets2050}
            fps={SQLITE_FPS}
            width={SQLITE_WIDTH}
            height={SQLITE_HEIGHT}
          />
          <Still
            id="SqliteOriginStory-Thumbnail"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "lost-paycheck" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="SqliteOriginStory-Thumbnail-Alt2"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "client-said-no" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="SqliteOriginStory-Thumbnail-Alt3"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "three-engineers" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="SqliteOriginStory-Thumbnail-Alt4"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "inside-phone" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="SqliteOriginStory-Thumbnail-Alt5"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "navy-to-airbus" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="SqliteOriginStory-Thumbnail-Alt6"
            component={SqliteOriginThumbnail}
            defaultProps={{ variant: "nobody-paid" as const }}
            width={1280}
            height={720}
          />
        </Folder>
      </Folder>

      <Folder name="Python-Origin-Story">
        <Folder name="Full-16x9">
          <Composition
            id="PythonOriginStory-Full"
            component={PythonOriginStory}
            defaultProps={{
              enableAudio: true,
            }}
            durationInFrames={PYORIGIN_FRAMES}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-01-Hook"
            component={PythonOriginPart01Hook}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.hook}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-02-CwiAbc"
            component={PythonOriginPart02CwiAbc}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.cwiAbc}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-03-WalledGarden"
            component={PythonOriginPart03WalledGarden}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.walledGarden}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-04-AmoebaGap"
            component={PythonOriginPart04AmoebaGap}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.amoebaGap}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-05-Christmas1989"
            component={PythonOriginPart05Christmas1989}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.christmas1989}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-06-BridgeClarityC"
            component={PythonOriginPart06BridgeClarityC}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.bridgeClarityC}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-07-SafetyLaunch1991"
            component={PythonOriginPart07SafetyLaunch1991}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.safetyLaunch1991}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Composition
            id="PythonOriginStory-08-Payoff"
            component={PythonOriginPart08Payoff}
            defaultProps={{ enableAudio: true }}
            durationInFrames={PYORIGIN_SCENES.payoffLesson}
            fps={PYORIGIN_FPS}
            width={PYORIGIN_WIDTH}
            height={PYORIGIN_HEIGHT}
          />
          <Still
            id="PythonOriginStory-Thumbnail"
            component={PythonOriginThumbnail}
            defaultProps={{ variant: "four-year-failure" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="PythonOriginStory-Thumbnail-Alt2"
            component={PythonOriginThumbnail}
            defaultProps={{ variant: "christmas-1989" as const }}
            width={1280}
            height={720}
          />
          <Still
            id="PythonOriginStory-Thumbnail-Alt3"
            component={PythonOriginThumbnail}
            defaultProps={{ variant: "three-lines" as const }}
            width={1280}
            height={720}
          />
        </Folder>
      </Folder>

      <Folder name="Physics-Limits-AI">
        <Folder name="Short-9x16">
          <Composition
            id="PhysicsLimitsAi-Short"
            component={PhysicsLimitsAiShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={PHYS_FRAMES}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-01-Hook"
            component={PhysicsLimitsPart01Hook}
            durationInFrames={PHYS_SCENES.hook}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-02-WallsOverview"
            component={PhysicsLimitsPart02WallsOverview}
            durationInFrames={PHYS_SCENES.wallsOverview}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-03-Tunneling"
            component={PhysicsLimitsPart03Tunneling}
            durationInFrames={PHYS_SCENES.tunneling}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-04-MemoryWall"
            component={PhysicsLimitsPart04MemoryWall}
            durationInFrames={PHYS_SCENES.memoryWall}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-05-HeatWall"
            component={PhysicsLimitsPart05HeatWall}
            durationInFrames={PHYS_SCENES.heatWall}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-06-Landauer"
            component={PhysicsLimitsPart06Landauer}
            durationInFrames={PHYS_SCENES.landauer}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-07-LightBlackHole"
            component={PhysicsLimitsPart07LightBlackHole}
            durationInFrames={PHYS_SCENES.lightBlackHole}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Composition
            id="PhysicsLimitsAi-08-BrainTwist"
            component={PhysicsLimitsPart08BrainTwist}
            durationInFrames={PHYS_SCENES.brainTwist}
            fps={PHYS_FPS}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Still
            id="PhysicsLimitsAi-Short-Thumbnail"
            component={PhysicsLimitsShortThumbnail}
            defaultProps={{ variant: "physics-walls" as const }}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Still
            id="PhysicsLimitsAi-Short-Thumbnail-Alt2"
            component={PhysicsLimitsShortThumbnail}
            defaultProps={{ variant: "20m-suns" as const }}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />

          <Still
            id="PhysicsLimitsAi-Short-Thumbnail-Alt3"
            component={PhysicsLimitsShortThumbnail}
            defaultProps={{ variant: "brain-vs-ai" as const }}
            width={PHYS_WIDTH}
            height={PHYS_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="SlowAPI-FastAPI">
        <Folder name="Short-9x16">
          <Composition
            id="SlowApiFastApi-Short"
            component={SlowApiFastApiShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={SLOWAPI_FRAMES}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-01-Problem"
            component={SlowApiPart01Problem}
            durationInFrames={SLOWAPI_SCENES.problem}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-02-Solution"
            component={SlowApiPart02Solution}
            durationInFrames={SLOWAPI_SCENES.solution}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-03-InstallSetup"
            component={SlowApiPart03InstallSetup}
            durationInFrames={SLOWAPI_SCENES.installSetup}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-04-FeaturesKeys"
            component={SlowApiPart04FeaturesKeys}
            durationInFrames={SLOWAPI_SCENES.featuresKeys}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-05-RedisHeaders"
            component={SlowApiPart05RedisHeaders}
            durationInFrames={SLOWAPI_SCENES.redisHeaders}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-06-TradeOffs"
            component={SlowApiPart06TradeOffs}
            durationInFrames={SLOWAPI_SCENES.tradeOffs}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Composition
            id="SlowApiFastApi-07-VerdictCta"
            component={SlowApiPart07VerdictCta}
            durationInFrames={SLOWAPI_SCENES.verdictCta}
            fps={SLOWAPI_FPS}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Still
            id="SlowApiFastApi-Short-Thumbnail"
            component={SlowApiShortThumbnail}
            defaultProps={{ variant: "why-slowapi" as const }}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />

          <Still
            id="SlowApiFastApi-Short-Thumbnail-Alt2"
            component={SlowApiShortThumbnail}
            defaultProps={{ variant: "429-shield" as const }}
            width={SLOWAPI_WIDTH}
            height={SLOWAPI_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Vibe-Launch-Part1">
        <Folder name="Short-9x16">
          <Composition
            id="VibeLaunchPart1-Short"
            component={VibeLaunchPart1Short}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={VIBE1_FRAMES}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-01-Hook"
            component={VibeLaunchPart01Hook}
            durationInFrames={VIBE1_SCENES.hook}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-02-Mobile"
            component={VibeLaunchPart02Mobile}
            durationInFrames={VIBE1_SCENES.mobile}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-03-ErrorPages"
            component={VibeLaunchPart03ErrorPages}
            durationInFrames={VIBE1_SCENES.errorPages}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-04-Branding"
            component={VibeLaunchPart04Branding}
            durationInFrames={VIBE1_SCENES.branding}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-05-AnalyticsLegal"
            component={VibeLaunchPart05AnalyticsLegal}
            durationInFrames={VIBE1_SCENES.analyticsLegal}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-06-EnvSecrets"
            component={VibeLaunchPart06EnvSecrets}
            durationInFrames={VIBE1_SCENES.envSecrets}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Composition
            id="VibeLaunchPart1-07-Outro"
            component={VibeLaunchPart07Outro}
            durationInFrames={VIBE1_SCENES.outro}
            fps={VIBE1_FPS}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Still
            id="VibeLaunchPart1-Short-Thumbnail"
            component={VibeLaunch1ShortThumbnail}
            defaultProps={{ variant: "before-launch" as const }}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />

          <Still
            id="VibeLaunchPart1-Short-Thumbnail-Alt2"
            component={VibeLaunch1ShortThumbnail}
            defaultProps={{ variant: "mobile-trap" as const }}
            width={VIBE1_WIDTH}
            height={VIBE1_HEIGHT}
          />
        </Folder>
      </Folder>
      <Folder name="God-Architecture">
        <Folder name="Short-9x16">
          <Composition
            id="GodArchitecture-Short"
            component={GodArchitectureShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={GOD_ARCH_FRAMES}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-01-Hook"
            component={GodArchPart01Hook}
            durationInFrames={GOD_ARCH_SCENES.hook}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-02-DominoCrash"
            component={GodArchPart02DominoCrash}
            durationInFrames={GOD_ARCH_SCENES.dominoCrash}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-03-SyncBoundaries"
            component={GodArchPart03SyncBoundaries}
            durationInFrames={GOD_ARCH_SCENES.syncBoundaries}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-04-AsyncQueue"
            component={GodArchPart04AsyncQueue}
            durationInFrames={GOD_ARCH_SCENES.asyncQueue}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-05-CrashContained"
            component={GodArchPart05CrashContained}
            durationInFrames={GOD_ARCH_SCENES.crashContained}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Composition
            id="GodArchitecture-06-SummaryCta"
            component={GodArchPart06SummaryCta}
            durationInFrames={GOD_ARCH_SCENES.summaryCta}
            fps={GOD_ARCH_FPS}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Still
            id="GodArchitecture-Short-Thumbnail"
            component={GodArchShortThumbnail}
            defaultProps={{ variant: "one-bug-all-down" as const }}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />

          <Still
            id="GodArchitecture-Short-Thumbnail-Alt2"
            component={GodArchShortThumbnail}
            defaultProps={{ variant: "god-app-trap" as const }}
            width={GOD_ARCH_WIDTH}
            height={GOD_ARCH_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Top-Github-Repos-Part2">
        <Folder name="Short-9x16">
          <Composition
            id="TopGithubReposPart2-Short"
            component={TopGithubReposPart2Short}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
              fastMcpVariant: "plugin-bus" as const,
            }}
            durationInFrames={REPOS2_FRAMES}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-01-Hook"
            component={TopGithubPart201Hook}
            durationInFrames={REPOS2_SCENES.hook}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-02-GitDiagram"
            component={TopGithubPart202GitDiagram}
            durationInFrames={REPOS2_SCENES.gitDiagram}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-03-Crawl4AI"
            component={TopGithubPart203Crawl4AI}
            durationInFrames={REPOS2_SCENES.crawl4ai}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-04-FastMCP"
            component={TopGithubPart204FastMCP}
            defaultProps={{ diagramVariant: "plugin-bus" as const }}
            durationInFrames={REPOS2_SCENES.fastmcp}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-05-Tldraw"
            component={TopGithubPart205Tldraw}
            durationInFrames={REPOS2_SCENES.tldraw}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-06-Marimo"
            component={TopGithubPart206Marimo}
            durationInFrames={REPOS2_SCENES.marimo}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Composition
            id="TopGithubReposPart2-07-Cta"
            component={TopGithubPart207Cta}
            durationInFrames={REPOS2_SCENES.cta}
            fps={REPOS2_FPS}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Still
            id="TopGithubReposPart2-Short-Thumbnail"
            component={TopGithubPart2ShortThumbnail}
            defaultProps={{ variant: "more-gems" }}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />

          <Still
            id="TopGithubReposPart2-Short-Thumbnail-Alt2"
            component={TopGithubPart2ShortThumbnail}
            defaultProps={{ variant: "hub-to-diagram" }}
            width={REPOS2_WIDTH}
            height={REPOS2_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Top-Github-Repos">
        <Folder name="Short-9x16">
          <Composition
            id="TopGithubRepos-Short"
            component={TopGithubReposShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={REPOS_FRAMES}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-01-Hook"
            component={TopGithubPart01Hook}
            durationInFrames={REPOS_SCENES.hook}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-02-Rea"
            component={TopGithubPart02Rea}
            durationInFrames={REPOS_SCENES.rea}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-03-OpenClaw"
            component={TopGithubPart03OpenClaw}
            durationInFrames={REPOS_SCENES.openclaw}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-04-Remotion"
            component={TopGithubPart04Remotion}
            durationInFrames={REPOS_SCENES.remotion}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-05-BrowserUse"
            component={TopGithubPart05BrowserUse}
            durationInFrames={REPOS_SCENES.browserUse}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-06-MarkItDown"
            component={TopGithubPart06MarkItDown}
            durationInFrames={REPOS_SCENES.markitdown}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Composition
            id="TopGithubRepos-07-Cta"
            component={TopGithubPart07Cta}
            durationInFrames={REPOS_SCENES.cta}
            fps={REPOS_FPS}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Still
            id="TopGithubRepos-Short-Thumbnail"
            component={TopGithubShortThumbnail}
            defaultProps={{ variant: "unfair-5" }}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />

          <Still
            id="TopGithubRepos-Short-Thumbnail-Alt2"
            component={TopGithubShortThumbnail}
            defaultProps={{ variant: "zero-source" }}
            width={REPOS_WIDTH}
            height={REPOS_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Python-Underscore">
        <Folder name="Short-9x16">
          <Composition
            id="PythonUnderscore-Short"
            component={PythonUnderscoreShort}
            defaultProps={{
              enableAudio: true,
              showSafeZone: false,
            }}
            durationInFrames={UNDERSCORE_FRAMES}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-01-Hook"
            component={UnderscorePart01Hook}
            durationInFrames={UNDERSCORE_SCENES.hook}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-02-Throwaway"
            component={UnderscorePart02Throwaway}
            durationInFrames={UNDERSCORE_SCENES.throwaway}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-03-Numbers"
            component={UnderscorePart03Numbers}
            durationInFrames={UNDERSCORE_SCENES.numbers}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-04-Repl"
            component={UnderscorePart04Repl}
            durationInFrames={UNDERSCORE_SCENES.repl}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-05-MatchCase"
            component={UnderscorePart05MatchCase}
            durationInFrames={UNDERSCORE_SCENES.matchCase}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-06-Naming"
            component={UnderscorePart06Naming}
            durationInFrames={UNDERSCORE_SCENES.naming}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Composition
            id="PythonUnderscore-07-Cta"
            component={UnderscorePart07Cta}
            durationInFrames={UNDERSCORE_SCENES.cta}
            fps={UNDERSCORE_FPS}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Still
            id="PythonUnderscore-Short-Thumbnail"
            component={UnderscoreShortThumbnail}
            defaultProps={{ variant: "five-jobs" }}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Still
            id="PythonUnderscore-Short-Thumbnail-Alt2"
            component={UnderscoreShortThumbnail}
            defaultProps={{ variant: "million-trick" }}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />

          <Still
            id="PythonUnderscore-Short-Thumbnail-Alt3"
            component={UnderscoreShortThumbnail}
            defaultProps={{ variant: "repl-secret" }}
            width={UNDERSCORE_WIDTH}
            height={UNDERSCORE_HEIGHT}
          />
        </Folder>
      </Folder>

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
