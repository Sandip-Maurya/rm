import { Copy, Pencil, Play, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type {
  ReviewStatus,
  StoryboardScene,
  VoiceoverAudioFile,
  VoiceoverResponse,
  VoiceoverReviewEntry,
} from "../types";
import { formatDuration, getMediaUrl } from "../types";
import { ReviewStatusBadge, ReviewStatusSelector } from "./StatusBadge";

interface VoiceoverTabProps {
  projectId: string;
  voiceover: VoiceoverResponse | null;
  storyboardScenes: StoryboardScene[];
  gateStatus: ReviewStatus;
  reviews: Record<string, VoiceoverReviewEntry>;
  onChangeGate: (next: ReviewStatus) => void;
  onUpdateReview: (key: string, patch: Partial<VoiceoverReviewEntry>) => void;
  onUpdateVoiceText: (key: string, text: string) => void;
  onNotify: (message: string) => void;
}

export function VoiceoverTab({
  projectId,
  voiceover,
  storyboardScenes,
  gateStatus,
  reviews,
  onChangeGate,
  onUpdateReview,
  onUpdateVoiceText,
  onNotify,
}: VoiceoverTabProps) {
  const [sourceChoice, setSourceChoice] = useState<
    Record<string, "live" | "preview">
  >({});
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [playingAllKey, setPlayingAllKey] = useState<string | null>(null);
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  useEffect(() => {
    return () => {
      for (const el of Object.values(audioRefs.current)) {
        if (el) el.pause();
      }
    };
  }, []);

  if (!voiceover) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-[#111623] p-8 text-center">
        <h2 className="text-base font-semibold text-slate-100">
          No voice.json found for{" "}
          <span className="studio-mono text-sky-300">{projectId}</span>
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Draft{" "}
          <span className="studio-mono text-slate-300">
            src/projects/{projectId}/content/voice.json
          </span>{" "}
          to audition voiceovers here.
        </p>
      </div>
    );
  }

  const scenes = voiceover.scenes;
  const fps =
    typeof voiceover.config.fps === "number" && voiceover.config.fps > 0
      ? voiceover.config.fps
      : 30;

  const getActiveAudio = (
    key: string,
    live: VoiceoverAudioFile | null,
    preview: VoiceoverAudioFile | null
  ): { file: VoiceoverAudioFile | null; mode: "live" | "preview" } => {
    const preferred = sourceChoice[key];
    if (preferred === "preview" && preview) return { file: preview, mode: "preview" };
    if (preferred === "live" && live) return { file: live, mode: "live" };
    if (live) return { file: live, mode: "live" };
    if (preview) return { file: preview, mode: "preview" };
    return { file: null, mode: "live" };
  };

  const stopAll = () => {
    for (const el of Object.values(audioRefs.current)) {
      if (el) {
        el.pause();
      }
    }
    setPlayingAllKey(null);
  };

  const playSequenceFrom = (startIndex: number) => {
    for (let i = startIndex; i < scenes.length; i++) {
      const sc = scenes[i];
      if (!sc) continue;
      const { file } = getActiveAudio(sc.key, sc.live, sc.preview);
      const el = audioRefs.current[sc.key];
      if (file && el) {
        for (const [k, other] of Object.entries(audioRefs.current)) {
          if (other && k !== sc.key) other.pause();
        }
        el.currentTime = 0;
        setPlayingAllKey(sc.key);
        void el.play().catch(() => {
          setPlayingAllKey(null);
          onNotify("Tap play on a scene first to allow browser audio playback.");
        });
        return;
      }
    }
    setPlayingAllKey(null);
  };

  const handleTogglePlayAll = () => {
    if (playingAllKey) {
      stopAll();
      return;
    }
    playSequenceFrom(0);
  };

  const handleSceneEnded = (key: string) => {
    if (playingAllKey !== key) return;
    const idx = scenes.findIndex((s) => s.key === key);
    if (idx >= 0 && idx < scenes.length - 1) {
      playSequenceFrom(idx + 1);
    } else {
      setPlayingAllKey(null);
    }
  };

  const flaggedKeys = scenes
    .filter((sc) => reviews[sc.key]?.status === "needs-revision")
    .map((sc) => sc.key);

  const handleCopyColabCmd = async () => {
    const sceneArg = flaggedKeys.length > 0 ? flaggedKeys.join(",") : "all";
    const cmd = `.\\tools\\tts\\colab_cli_tts.ps1 -Config "src\\projects\\${projectId}\\content\\voice.json" -Scene ${sceneArg}`;
    try {
      await navigator.clipboard.writeText(cmd);
      onNotify(
        flaggedKeys.length > 0
          ? `Copied Colab cmd for scene(s): ${sceneArg}`
          : "Copied Colab cmd for all scenes"
      );
    } catch {
      window.prompt("Copy this Colab CLI command:", cmd);
    }
  };

  const matchStoryboardTitle = (key: string, idx: number): string => {
    const numeric = Number(key);
    if (!Number.isNaN(numeric) && numeric >= 1) {
      const match = storyboardScenes[numeric - 1];
      if (match) return `${match.id} · ${match.title}`;
    }
    const byIndex = storyboardScenes[idx];
    return byIndex ? `${byIndex.id} · ${byIndex.title}` : `Scene ${key}`;
  };

  const ref = voiceover.referenceAudio;

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      {/* Header & Controls */}
      <header className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-wide text-slate-400">
            Stage 2 · Gate #1 · {voiceover.readyCount}/{scenes.length} WAVs ready
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Voiceover Lab
          </h1>
          <p className="text-xs text-slate-400 tabular-nums">
            Total live audio:{" "}
            <span className="font-medium text-slate-200">
              {formatDuration(voiceover.totalDurationSec)}
            </span>{" "}
            ({voiceover.totalDurationSec.toFixed(2)}s ·{" "}
            {voiceover.totalFrames.toLocaleString()} frames @ {fps} FPS)
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:items-end">
          <ReviewStatusSelector value={gateStatus} onChange={onChangeGate} />
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlayAll}
              disabled={voiceover.readyCount === 0}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition cursor-pointer disabled:opacity-40 ${
                playingAllKey
                  ? "bg-amber-500/20 text-amber-200 hover:bg-amber-500/30"
                  : "bg-white/[0.08] text-slate-100 hover:bg-white/[0.14]"
              }`}
            >
              {playingAllKey ? (
                <>
                  <Square className="h-3 w-3" />
                  Stop ({playingAllKey})
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  Play All
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyColabCmd()}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white/[0.05] px-3 text-xs font-medium text-slate-300 transition hover:bg-white/[0.1] hover:text-white cursor-pointer"
              title={
                flaggedKeys.length > 0
                  ? `Copy command to regenerate ${flaggedKeys.join(", ")}`
                  : "Copy command to regenerate all scenes"
              }
            >
              <Copy className="h-3 w-3" />
              {flaggedKeys.length > 0
                ? `Copy Regen (${flaggedKeys.join(",")})`
                : "Copy Colab Cmd"}
            </button>
          </div>
        </div>
      </header>

      {/* Compact Reference Voice & Config Strip */}
      <section className="rounded-xl bg-[#111623] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
              <Volume2 className="h-3.5 w-3.5 text-sky-400" />
              {String(voiceover.config.mode ?? "custom")} ·{" "}
              {String(voiceover.config.model_size ?? "1.7B")}
            </span>
            {typeof voiceover.config.speed === "number" && (
              <span>speed {voiceover.config.speed}x</span>
            )}
            {typeof voiceover.config.chunk_gap_sec === "number" && (
              <span>gap {voiceover.config.chunk_gap_sec}s</span>
            )}
            {typeof voiceover.config.seed === "number" && (
              <span>seed {voiceover.config.seed}</span>
            )}
          </div>
          {ref && (
            <span className="studio-mono text-[11px] text-slate-500">
              ref: {ref.path.split("/").pop()} ({ref.durationSec.toFixed(1)}s ·{" "}
              {(ref.sampleRate / 1000).toFixed(0)} kHz)
            </span>
          )}
        </div>

        {ref && (
          <div className="mt-3">
            <audio
              controls
              preload="metadata"
              src={getMediaUrl(ref.path)}
              className="h-9 w-full"
            />
          </div>
        )}
      </section>

      {/* Scene Audio Rows */}
      <section className="divide-y divide-white/[0.08] rounded-xl bg-[#111623]">
        {scenes.map((sc, idx) => {
          const { file: activeFile, mode: activeMode } = getActiveAudio(
            sc.key,
            sc.live,
            sc.preview
          );
          const review: VoiceoverReviewEntry = reviews[sc.key] ?? {
            status: "draft",
            notes: "",
          };
          const isEditing = editingKey === sc.key;
          const isPlayingNow = playingAllKey === sc.key;

          return (
            <div
              key={sc.key}
              className={`space-y-3.5 p-4 transition sm:p-5 ${
                isPlayingNow ? "bg-sky-500/[0.05]" : ""
              }`}
            >
              {/* Row Top */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="studio-mono text-xs font-semibold text-sky-300">
                      #{sc.key}
                    </span>
                    <h2 className="text-sm font-semibold text-slate-100">
                      {matchStoryboardTitle(sc.key, idx)}
                    </h2>
                    <ReviewStatusBadge status={review.status} />
                  </div>
                  <p className="studio-mono mt-0.5 text-[11px] text-slate-500 tabular-nums">
                    {activeFile
                      ? `${activeFile.path.split("/").pop()} · ${activeFile.durationSec.toFixed(2)}s · ${activeFile.frames}f · ${(activeFile.sampleRate / 1000).toFixed(0)} kHz`
                      : `${sc.out} · Not generated yet`}
                  </p>
                </div>

                {sc.live && sc.preview && (
                  <div className="inline-flex items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5">
                    {(["live", "preview"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setSourceChoice((prev) => ({ ...prev, [sc.key]: m }))
                        }
                        className={`h-7 rounded-md px-2.5 text-[11px] font-medium capitalize transition cursor-pointer ${
                          activeMode === m
                            ? "bg-white/[0.12] text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Audio Player */}
              {activeFile ? (
                <audio
                  ref={(el) => {
                    audioRefs.current[sc.key] = el;
                  }}
                  controls
                  preload="metadata"
                  src={getMediaUrl(activeFile.path)}
                  onEnded={() => handleSceneEnded(sc.key)}
                  onPause={() => {
                    if (playingAllKey === sc.key) {
                      const el = audioRefs.current[sc.key];
                      if (el && !el.ended) setPlayingAllKey(null);
                    }
                  }}
                  className="h-10 w-full"
                />
              ) : (
                <div className="rounded-lg bg-[#0b101b] px-3.5 py-2.5 text-xs text-slate-500">
                  No WAV file on disk yet for this scene.
                </div>
              )}

              {/* Script Text */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-slate-500">
                    Script ({sc.text.trim().split(/\s+/).filter(Boolean).length}{" "}
                    words)
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingKey(isEditing ? null : sc.key)}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-slate-100 cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                    {isEditing ? "Done" : "Edit"}
                  </button>
                </div>

                {isEditing ? (
                  <textarea
                    value={sc.text}
                    onChange={(event) =>
                      onUpdateVoiceText(sc.key, event.target.value)
                    }
                    rows={4}
                    className="w-full rounded-lg border border-sky-400/50 bg-[#0b101b] px-3 py-2 text-[13px] leading-relaxed text-slate-100 focus:outline-none"
                  />
                ) : (
                  <p className="text-[13px] leading-relaxed text-slate-300">
                    {sc.text}
                  </p>
                )}
              </div>

              {/* Per-Scene Audio Review Controls */}
              <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center">
                <ReviewStatusSelector
                  compact
                  value={review.status}
                  onChange={(next) =>
                    onUpdateReview(sc.key, { status: next })
                  }
                />
                <input
                  type="text"
                  value={review.notes}
                  onChange={(event) =>
                    onUpdateReview(sc.key, { notes: event.target.value })
                  }
                  placeholder={`Audio note for scene ${sc.key} (pacing, pronunciation, retake)…`}
                  className="h-9 flex-1 rounded-lg border border-white/[0.08] bg-[#0b101b] px-3 text-xs text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
