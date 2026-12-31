export type ReviewStatus = "draft" | "needs-revision" | "approved";

export type AssetStatus = "planned" | "generated" | "regenerate" | "approved";

export type StyleSkin = "A" | "B" | "C" | "A+B" | "A+C" | "B+C" | "A+B+C";

export type VideoFormat = "16:9" | "9:16";

export type StudioTab =
  | "brief"
  | "storyboard"
  | "assets"
  | "voiceover"
  | "phase2";

export interface StoryboardFact {
  year: string;
  title: string;
  detail: string;
}

export interface StoryboardQuote {
  text: string;
  source: string;
  context: string;
}

export interface StoryboardAct {
  id: string;
  title: string;
  timeRange: string;
  summary: string;
  emotionStart: string;
  emotionEnd: string;
  styleSkin: StyleSkin;
}

export interface StoryboardBrief {
  title: string;
  subtitle: string;
  format: VideoFormat;
  fps: number;
  targetDurationRange: string;
  workingTitles: string[];
  premise: string;
  emotionalThesis: string;
  relatableLink: string;
  angleBlend: string;
  mascotSpec: string;
  styleGuide: Record<"A" | "B" | "C", string>;
  verifiedFacts: StoryboardFact[];
  verifiedQuotes: StoryboardQuote[];
  acts: StoryboardAct[];
  reviewerNotes: string;
}

export interface StoryboardScene {
  id: string;
  actId: string;
  title: string;
  emotion: string;
  styleSkin: StyleSkin;
  spokenScript: string;
  pauseBufferSec: number;
  layoutAscii: string;
  visualBeats: string[];
  cameraMotion: string;
  transitionOut: string;
  annotations: string[];
  sfxMood: string;
  assetIds: string[];
  status: ReviewStatus;
  reviewerNotes: string;
}

export interface StoryboardAsset {
  id: string;
  name: string;
  kind: "mascot" | "3d-object" | "editorial" | "diagram-plate";
  styleSkin: StyleSkin;
  role: string;
  linkedSceneIds: string[];
  prompt: string;
  referencePath: string | null;
  filePath: string | null;
  status: AssetStatus;
  reviewerNotes: string;
}

export interface StoryboardGates {
  part1Brief: ReviewStatus;
  part2Storyboard: ReviewStatus;
  part3Assets: ReviewStatus;
  stage2Voiceover?: ReviewStatus;
}

export interface VoiceoverReviewEntry {
  status: ReviewStatus;
  notes: string;
}

export interface VoiceoverAudioFile {
  exists: boolean;
  path: string;
  sizeBytes: number;
  durationSec: number;
  frames: number;
  sampleRate: number;
  channels: number;
}

export interface VoiceoverConfigScene {
  out: string;
  text: string;
  instruct?: string;
  [key: string]: unknown;
}

export interface VoiceoverConfig {
  engine?: string;
  backend?: string;
  mode?: string;
  speaker?: string;
  model_size?: string;
  language?: string;
  fps?: number;
  seed?: number;
  speed?: number;
  chunk_gap_sec?: number;
  max_chunk_words?: number;
  ref_audio?: string;
  ref_text_file?: string;
  out_dir?: string;
  preview_dir?: string;
  polish?: boolean;
  scenes: Record<string, VoiceoverConfigScene>;
  [key: string]: unknown;
}

export interface VoiceoverSceneItem {
  key: string;
  out: string;
  text: string;
  instruct?: string;
  live: VoiceoverAudioFile | null;
  preview: VoiceoverAudioFile | null;
}

export interface VoiceoverResponse {
  projectId: string;
  config: VoiceoverConfig;
  referenceAudio: VoiceoverAudioFile | null;
  totalDurationSec: number;
  totalFrames: number;
  readyCount: number;
  scenes: VoiceoverSceneItem[];
}

export interface StoryboardDoc {
  schemaVersion: 1;
  projectId: string;
  updatedAt: string;
  gates: StoryboardGates;
  brief: StoryboardBrief;
  scenes: StoryboardScene[];
  assets: StoryboardAsset[];
  voiceoverReviews?: Record<string, VoiceoverReviewEntry>;
}

export interface ProjectSummary {
  id: string;
  title: string;
  format: VideoFormat | null;
  hasStoryboard: boolean;
  hasVoiceJson: boolean;
  hasMetadata: boolean;
  stillCount: number;
  sceneCount: number;
  approvedScenes: number;
  revisionScenes: number;
  assetCount: number;
  approvedAssets: number;
  updatedAt: string | null;
}

export const WORDS_PER_MINUTE = 148;

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function estimateSceneSeconds(
  spokenScript: string,
  pauseBufferSec: number
): number {
  const words = countWords(spokenScript);
  return Math.max(0, Math.round((words / WORDS_PER_MINUTE) * 60 + pauseBufferSec));
}

export function formatDuration(totalSeconds: number): string {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function getMediaUrl(repoRelativePath: string): string {
  return `/api/media?path=${encodeURIComponent(repoRelativePath)}`;
}

export function buildAgentFeedbackPrompt(doc: StoryboardDoc): string {
  const lines: string[] = [
    `Please review and address my feedback in \`src/projects/${doc.projectId}/content/storyboard.json\`.`,
    "",
    `Gate statuses: Part 1 Brief = ${doc.gates.part1Brief}, Part 2 Storyboard = ${doc.gates.part2Storyboard}, Part 3 Assets = ${doc.gates.part3Assets}, Stage 2 Voiceover = ${doc.gates.stage2Voiceover ?? "draft"}.`,
  ];

  const briefNotes = doc.brief.reviewerNotes.trim();
  if (briefNotes) {
    lines.push("", "Brief notes:", `- ${briefNotes}`);
  }

  const flaggedScenes = doc.scenes.filter(
    (scene) => scene.status === "needs-revision" || scene.reviewerNotes.trim().length > 0
  );
  if (flaggedScenes.length > 0) {
    lines.push("", "Scene feedback:");
    for (const scene of flaggedScenes) {
      const note = scene.reviewerNotes.trim() || "Marked needs-revision (no note entered).";
      lines.push(`- ${scene.id} (${scene.title}) [${scene.status}]: ${note}`);
    }
  }

  const flaggedAssets = doc.assets.filter(
    (asset) => asset.status === "regenerate" || asset.reviewerNotes.trim().length > 0
  );
  if (flaggedAssets.length > 0) {
    lines.push("", "Asset feedback:");
    for (const asset of flaggedAssets) {
      const note = asset.reviewerNotes.trim() || "Marked regenerate (no note entered).";
      lines.push(`- ${asset.id} (${asset.name}) [${asset.status}]: ${note}`);
    }
  }

  const flaggedVoice = Object.entries(doc.voiceoverReviews ?? {}).filter(
    ([, entry]) =>
      entry.status === "needs-revision" || entry.notes.trim().length > 0
  );
  if (flaggedVoice.length > 0) {
    lines.push("", "Voiceover feedback:");
    for (const [key, entry] of flaggedVoice) {
      const note =
        entry.notes.trim() || "Marked needs-revision (no note entered).";
      lines.push(`- Voice Scene ${key} [${entry.status}]: ${note}`);
    }
  }

  if (
    !briefNotes &&
    flaggedScenes.length === 0 &&
    flaggedAssets.length === 0 &&
    flaggedVoice.length === 0
  ) {
    lines.push(
      "",
      "No revision flags or inline notes yet. Check the gate statuses above and tell me the next recommended step."
    );
  }

  return lines.join("\n");
}
