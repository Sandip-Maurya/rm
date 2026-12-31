import { Check, Copy, RefreshCw, Save } from "lucide-react";
import type { ProjectSummary, StoryboardDoc, StudioTab } from "../types";
import { countWords, estimateSceneSeconds, formatDuration } from "../types";

interface HeaderBarProps {
  projects: ProjectSummary[];
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
  doc: StoryboardDoc | null;
  isDirty: boolean;
  isSaving: boolean;
  isLoading: boolean;
  onRefresh: () => void;
  onSave: () => void;
  onCopyFeedback: () => void;
}

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: "brief", label: "Brief" },
  { id: "storyboard", label: "Storyboard" },
  { id: "assets", label: "Assets" },
  { id: "voiceover", label: "Voiceover" },
  { id: "phase2", label: "More" },
];

export function HeaderBar({
  projects,
  selectedProjectId,
  onSelectProject,
  activeTab,
  onSelectTab,
  doc,
  isDirty,
  isSaving,
  isLoading,
  onRefresh,
  onSave,
  onCopyFeedback,
}: HeaderBarProps) {
  const totalSeconds = doc
    ? doc.scenes.reduce(
        (sum, scene) =>
          sum + estimateSceneSeconds(scene.spokenScript, scene.pauseBufferSec),
        0
      )
    : 0;
  const approvedScenes = doc
    ? doc.scenes.filter((scene) => scene.status === "approved").length
    : 0;
  const totalWords = doc
    ? doc.scenes.reduce((sum, scene) => sum + countWords(scene.spokenScript), 0)
    : 0;

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#090d16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col px-4 md:h-14 md:flex-row md:items-center md:justify-between md:gap-4 md:px-6">
        {/* Left: Project Selector + Mobile Actions */}
        <div className="flex h-12 items-center justify-between gap-2 md:h-auto">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400" />
            <select
              value={selectedProjectId}
              onChange={(event) => onSelectProject(event.target.value)}
              aria-label="Select project"
              className="max-w-[200px] truncate rounded-md bg-transparent py-1 pr-2 text-sm font-semibold text-slate-100 focus:bg-white/[0.06] focus:outline-none sm:max-w-[240px]"
            >
              {projects.map((project) => (
                <option
                  key={project.id}
                  value={project.id}
                  className="bg-[#111623] text-slate-100"
                >
                  {project.title}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Action Controls */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading || isSaving}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100 disabled:opacity-40 cursor-pointer"
              aria-label="Refresh from disk"
              title="Refresh"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </button>
            <button
              type="button"
              onClick={onCopyFeedback}
              disabled={!doc}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100 disabled:opacity-40 cursor-pointer"
              aria-label="Copy feedback prompt"
              title="Copy Feedback"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={!doc || isSaving || !isDirty}
              className={`inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-xs font-medium transition cursor-pointer disabled:cursor-default ${
                isDirty
                  ? "bg-sky-400 text-slate-950 hover:bg-sky-300"
                  : "bg-white/[0.05] text-slate-400"
              }`}
            >
              {isDirty ? (
                <Save className="h-3.5 w-3.5" />
              ) : (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              )}
              <span>{isSaving ? "Saving" : isDirty ? "Save" : "Saved"}</span>
            </button>
          </div>
        </div>

        {/* Center: Clean Underline Tabs */}
        <nav
          className="no-scrollbar -mb-px flex h-10 items-stretch gap-5 overflow-x-auto md:h-14"
          aria-label="Studio tabs"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative inline-flex shrink-0 items-center text-[13px] font-medium transition cursor-pointer ${
                  active
                    ? "text-white"
                    : tab.id === "phase2"
                      ? "text-slate-500 hover:text-slate-300"
                      : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-sky-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quiet Meta + Desktop Actions */}
        <div className="hidden items-center gap-1.5 md:flex">
          {doc && (
            <span
              className="mr-2 text-xs text-slate-400 tabular-nums"
              title={`${totalWords} spoken words`}
            >
              ~{formatDuration(totalSeconds)} · {approvedScenes}/{doc.scenes.length}
            </span>
          )}

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading || isSaving}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100 disabled:opacity-40 cursor-pointer"
            aria-label="Refresh from disk"
            title="Refresh from disk"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
            />
          </button>

          <button
            type="button"
            onClick={onCopyFeedback}
            disabled={!doc}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100 disabled:opacity-40 cursor-pointer"
            aria-label="Copy feedback prompt for agent"
            title="Copy feedback prompt for agent"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={!doc || isSaving || !isDirty}
            className={`ml-1 inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition cursor-pointer disabled:cursor-default ${
              isDirty
                ? "bg-sky-400 text-slate-950 hover:bg-sky-300"
                : "bg-white/[0.05] text-slate-400"
            }`}
          >
            {isDirty ? (
              <Save className="h-3.5 w-3.5" />
            ) : (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            )}
            <span>{isSaving ? "Saving…" : isDirty ? "Save" : "Saved"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
