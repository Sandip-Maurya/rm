import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Pencil,
} from "lucide-react";
import { useEffect, useState } from "react";
import type {
  ReviewStatus,
  StoryboardAsset,
  StoryboardScene,
} from "../types";
import {
  countWords,
  estimateSceneSeconds,
  formatDuration,
  getMediaUrl,
} from "../types";
import {
  REVIEW_STATUS_META,
  ReviewStatusBadge,
  ReviewStatusSelector,
  StyleSkinBadge,
} from "./StatusBadge";

interface StoryboardTabProps {
  scenes: StoryboardScene[];
  assets: StoryboardAsset[];
  gateStatus: ReviewStatus;
  onChangeGate: (next: ReviewStatus) => void;
  onUpdateScene: (sceneId: string, patch: Partial<StoryboardScene>) => void;
  onZoomImage: (src: string, title: string) => void;
  onJumpToAssets: () => void;
}

type StatusFilter = "all" | ReviewStatus;

export function StoryboardTab({
  scenes,
  assets,
  gateStatus,
  onChangeGate,
  onUpdateScene,
  onZoomImage,
  onJumpToAssets,
}: StoryboardTabProps) {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [viewMode, setViewMode] = useState<"focus" | "list">("focus");
  const [activeSceneId, setActiveSceneId] = useState<string>(scenes[0]?.id ?? "");
  const [techOpen, setTechOpen] = useState<boolean>(false);
  const [editingScript, setEditingScript] = useState<boolean>(false);

  const assetById = new Map<string, StoryboardAsset>();
  for (const asset of assets) {
    assetById.set(asset.id, asset);
  }

  const filteredScenes =
    filter === "all" ? scenes : scenes.filter((scene) => scene.status === filter);

  useEffect(() => {
    if (
      filteredScenes.length > 0 &&
      !filteredScenes.some((s) => s.id === activeSceneId)
    ) {
      setActiveSceneId(filteredScenes[0]?.id ?? "");
      setEditingScript(false);
    }
  }, [filteredScenes, activeSceneId]);

  const activeIndex = filteredScenes.findIndex((s) => s.id === activeSceneId);
  const currentScene =
    activeIndex >= 0 ? filteredScenes[activeIndex] : filteredScenes[0];

  const counts = {
    all: scenes.length,
    "needs-revision": scenes.filter((s) => s.status === "needs-revision").length,
    draft: scenes.filter((s) => s.status === "draft").length,
    approved: scenes.filter((s) => s.status === "approved").length,
  };

  const selectScene = (sceneId: string) => {
    setActiveSceneId(sceneId);
    setEditingScript(false);
    setTechOpen(false);
  };

  const openInFocus = (sceneId: string) => {
    setActiveSceneId(sceneId);
    setEditingScript(false);
    setTechOpen(false);
    setViewMode("focus");
  };

  const goPrev = () => {
    if (activeIndex > 0) {
      const target = filteredScenes[activeIndex - 1];
      if (target) selectScene(target.id);
    }
  };

  const goNext = () => {
    if (activeIndex >= 0 && activeIndex < filteredScenes.length - 1) {
      const target = filteredScenes[activeIndex + 1];
      if (target) selectScene(target.id);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Compact Toolbar */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Gate 2</span>
            <ReviewStatusSelector
              compact
              value={gateStatus}
              onChange={onChangeGate}
            />
          </div>

          <div className="hidden h-4 w-px bg-white/[0.08] sm:block" />

          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {(
              [
                { id: "all", label: `All ${counts.all}` },
                { id: "needs-revision", label: `Revise ${counts["needs-revision"]}` },
                { id: "draft", label: `Draft ${counts.draft}` },
                { id: "approved", label: `Approved ${counts.approved}` },
              ] as Array<{ id: StatusFilter; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`h-8 shrink-0 rounded-md px-2.5 text-xs font-medium transition cursor-pointer ${
                  filter === item.id
                    ? "bg-white/[0.1] text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Focus vs All Scenes Toggle */}
        <div className="inline-flex w-fit items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("focus")}
            className={`h-8 rounded-md px-3 text-xs font-medium transition cursor-pointer ${
              viewMode === "focus"
                ? "bg-white/[0.12] text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`h-8 rounded-md px-3 text-xs font-medium transition cursor-pointer ${
              viewMode === "list"
                ? "bg-white/[0.12] text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Scenes
          </button>
        </div>
      </div>

      {filteredScenes.length === 0 ? (
        <div className="rounded-xl bg-[#111623] p-10 text-center text-sm text-slate-400">
          No scenes match this filter.
        </div>
      ) : viewMode === "list" ? (
        /* Clean Full-Script Reading List */
        <div className="mx-auto max-w-4xl divide-y divide-white/[0.08] rounded-xl bg-[#111623]">
          {filteredScenes.map((scene) => {
            const estSeconds = estimateSceneSeconds(
              scene.spokenScript,
              scene.pauseBufferSec
            );
            return (
              <div
                key={scene.id}
                className="flex flex-col gap-3 p-5 transition hover:bg-white/[0.02]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="studio-mono text-xs font-semibold text-slate-400">
                      {scene.id}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-100">
                      {scene.title}
                    </h3>
                    <StyleSkinBadge skin={scene.styleSkin} />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 tabular-nums">
                      ~{formatDuration(estSeconds)}
                    </span>
                    <ReviewStatusBadge status={scene.status} />
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-slate-300">
                  {scene.spokenScript}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{scene.emotion}</span>
                  <button
                    type="button"
                    onClick={() => openInFocus(scene.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200 cursor-pointer"
                  >
                    Review in Focus
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Focused One-Scene-at-a-Time Workspace */
        <div className="grid gap-6 lg:grid-cols-[248px_1fr] lg:items-start">
          {/* Mobile Horizontal Scene Pill Strip */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
            {filteredScenes.map((scene) => {
              const active = scene.id === currentScene?.id;
              const dot =
                REVIEW_STATUS_META[scene.status]?.dotClass ?? "bg-slate-400";
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => selectScene(scene.id)}
                  className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-white/[0.12] text-white"
                      : "bg-[#111623] text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                  <span className="studio-mono">{scene.id}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Left Scene Rail */}
          <aside className="sticky top-20 hidden space-y-0.5 lg:block">
            {filteredScenes.map((scene) => {
              const active = scene.id === currentScene?.id;
              const estSeconds = estimateSceneSeconds(
                scene.spokenScript,
                scene.pauseBufferSec
              );
              const dot =
                REVIEW_STATUS_META[scene.status]?.dotClass ?? "bg-slate-400";
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => selectScene(scene.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? "bg-[#111623] text-white"
                      : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-200"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="studio-mono text-[11px] font-semibold">
                        {scene.id}
                      </span>
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        ~{formatDuration(estSeconds)}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[12px] font-medium">
                      {scene.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right: Single-Scene Stage */}
          {currentScene && (
            <article className="space-y-7 rounded-2xl bg-[#111623] p-5 sm:p-8">
              {/* Stage Header */}
              <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="studio-mono text-xs font-semibold text-sky-300">
                      {currentScene.id} · {currentScene.actId}
                    </span>
                    <StyleSkinBadge skin={currentScene.styleSkin} />
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                    {currentScene.title}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {currentScene.emotion} ·{" "}
                    {countWords(currentScene.spokenScript)} words · ~
                    {formatDuration(
                      estimateSceneSeconds(
                        currentScene.spokenScript,
                        currentScene.pauseBufferSec
                      )
                    )}
                  </p>
                </div>

                {/* Prev / Next */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={activeIndex <= 0}
                    className="inline-flex h-8 items-center gap-1 rounded-md bg-white/[0.05] px-2.5 text-xs font-medium text-slate-300 transition hover:bg-white/[0.1] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={
                      activeIndex < 0 ||
                      activeIndex >= filteredScenes.length - 1
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-md bg-white/[0.05] px-2.5 text-xs font-medium text-slate-300 transition hover:bg-white/[0.1] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Spoken Script */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Spoken Script
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingScript((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-slate-100 cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                    {editingScript ? "Done" : "Edit"}
                  </button>
                </div>

                {editingScript ? (
                  <textarea
                    value={currentScene.spokenScript}
                    onChange={(event) =>
                      onUpdateScene(currentScene.id, {
                        spokenScript: event.target.value,
                      })
                    }
                    rows={6}
                    className="w-full rounded-xl border border-sky-400/50 bg-[#0b101b] px-4 py-3 text-[15px] leading-relaxed text-slate-100 focus:outline-none"
                  />
                ) : (
                  <p className="text-[15px] leading-[1.75] text-slate-100 sm:text-[16px]">
                    {currentScene.spokenScript}
                  </p>
                )}
              </section>

              {/* Visual Plan */}
              <section className="space-y-4 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Visual Beats
                  </h3>
                  {currentScene.assetIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {currentScene.assetIds.map((assetId) => {
                        const asset = assetById.get(assetId);
                        if (!asset) return null;
                        const src = asset.filePath
                          ? getMediaUrl(asset.filePath)
                          : null;
                        return src ? (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() =>
                              onZoomImage(src, `${asset.id} · ${asset.name}`)
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] py-0.5 pr-2.5 pl-1 text-[11px] font-medium text-slate-200 hover:bg-white/[0.1] cursor-pointer"
                          >
                            <img
                              src={src}
                              alt={asset.name}
                              className="h-4 w-6 rounded-sm object-cover"
                            />
                            {asset.id}
                          </button>
                        ) : (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={onJumpToAssets}
                            className="studio-mono rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-300 hover:bg-white/[0.1] cursor-pointer"
                          >
                            {asset.id} · planned
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <ol className="space-y-2.5 text-[14px] leading-relaxed text-slate-300">
                  {currentScene.visualBeats.map((beat, idx) => (
                    <li key={beat} className="flex gap-3">
                      <span className="studio-mono mt-0.5 text-xs text-slate-500 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{beat}</span>
                    </li>
                  ))}
                </ol>

                {/* Collapsible Technical Specs */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setTechOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-100 cursor-pointer"
                  >
                    {techOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                    Frame Layout, Camera &amp; SFX
                  </button>

                  {techOpen && (
                    <div className="mt-3 space-y-4 rounded-xl bg-[#0b101b] p-4 text-xs">
                      <pre className="studio-mono overflow-x-auto text-[11px] leading-snug text-sky-200/85">
                        {currentScene.layoutAscii}
                      </pre>
                      <div className="grid gap-4 border-t border-white/[0.06] pt-3 sm:grid-cols-2">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500">
                            Camera &amp; Transition
                          </div>
                          <p className="mt-1 leading-relaxed text-slate-300">
                            {currentScene.cameraMotion}
                          </p>
                          <p className="mt-1 text-slate-500">
                            Out: {currentScene.transitionOut}
                          </p>
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold text-slate-500">
                            SFX &amp; Annotations
                          </div>
                          <p className="mt-1 leading-relaxed text-slate-300">
                            {currentScene.sfxMood}
                          </p>
                          <ul className="mt-1 space-y-0.5 text-slate-500">
                            {currentScene.annotations.map((note) => (
                              <li key={note}>• {note}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Calm Review Bar */}
              <section className="space-y-3 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Review {currentScene.id}
                  </span>
                  <ReviewStatusSelector
                    value={currentScene.status}
                    onChange={(next) =>
                      onUpdateScene(currentScene.id, { status: next })
                    }
                  />
                </div>
                <textarea
                  value={currentScene.reviewerNotes}
                  onChange={(event) =>
                    onUpdateScene(currentScene.id, {
                      reviewerNotes: event.target.value,
                    })
                  }
                  rows={2}
                  placeholder={`Notes for ${currentScene.id} (script tweaks, pacing, visuals)…`}
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0b101b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
                />
              </section>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
