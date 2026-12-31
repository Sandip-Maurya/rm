import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import "./index.css";
import { AssetsTab } from "./studio/components/AssetsTab";
import { BriefTab } from "./studio/components/BriefTab";
import { HeaderBar } from "./studio/components/HeaderBar";
import { Phase2Placeholder } from "./studio/components/Phase2Placeholder";
import { StoryboardTab } from "./studio/components/StoryboardTab";
import { VoiceoverTab } from "./studio/components/VoiceoverTab";
import type {
  ProjectSummary,
  ReviewStatus,
  StoryboardAsset,
  StoryboardDoc,
  StoryboardScene,
  StudioTab,
  VoiceoverResponse,
  VoiceoverReviewEntry,
} from "./studio/types";
import { buildAgentFeedbackPrompt } from "./studio/types";

interface ToastState {
  message: string;
  tone: "ok" | "error";
}

export function App() {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [doc, setDoc] = useState<StoryboardDoc | null>(null);
  const [voiceover, setVoiceover] = useState<VoiceoverResponse | null>(null);
  const [activeTab, setActiveTab] = useState<StudioTab>("brief");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isDirty, setIsDirty] = useState<boolean>(false);
  const [voiceDirty, setVoiceDirty] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  );

  const showToast = useCallback((message: string, tone: "ok" | "error" = "ok") => {
    setToast({ message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchVoiceover = useCallback(async (projectId: string) => {
    try {
      const response = await fetch(
        `/api/voiceover/${encodeURIComponent(projectId)}`,
        { cache: "no-store" }
      );
      if (!response.ok) {
        setVoiceover(null);
        setVoiceDirty(false);
        return;
      }
      const data = (await response.json()) as VoiceoverResponse;
      setVoiceover(data);
      setVoiceDirty(false);
    } catch {
      setVoiceover(null);
      setVoiceDirty(false);
    }
  }, []);

  const fetchStoryboard = useCallback(
    async (projectId: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const [sbRes] = await Promise.all([
          fetch(`/api/storyboard/${encodeURIComponent(projectId)}`, {
            cache: "no-store",
          }),
          fetchVoiceover(projectId),
        ]);
        if (sbRes.status === 404) {
          setDoc(null);
          setIsDirty(false);
          return;
        }
        if (!sbRes.ok) {
          throw new Error(`HTTP ${sbRes.status} loading storyboard`);
        }
        const data = (await sbRes.json()) as StoryboardDoc;
        setDoc(data);
        setIsDirty(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load storyboard.");
        setDoc(null);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchVoiceover]
  );

  const fetchProjects = useCallback(
    async (preferredId?: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/projects", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} loading projects`);
        }
        const data = (await response.json()) as { projects: ProjectSummary[] };
        setProjects(data.projects);

        const targetId =
          preferredId && data.projects.some((p) => p.id === preferredId)
            ? preferredId
            : (data.projects.find((p) => p.hasStoryboard)?.id ??
              data.projects[0]?.id ??
              "");

        setSelectedProjectId(targetId);
        if (targetId) {
          await fetchStoryboard(targetId);
        } else {
          setDoc(null);
          setVoiceover(null);
          setIsLoading(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load projects.");
        setIsLoading(false);
      }
    },
    [fetchStoryboard]
  );

  useEffect(() => {
    void fetchProjects();
  }, [fetchProjects]);

  const anyDirty = isDirty || voiceDirty;

  const handleSelectProject = async (nextId: string) => {
    if (nextId === selectedProjectId) return;
    if (anyDirty) {
      const ok = window.confirm(
        "You have unsaved changes. Switch project and discard them?"
      );
      if (!ok) return;
    }
    setSelectedProjectId(nextId);
    await fetchStoryboard(nextId);
  };

  const handleRefresh = async () => {
    if (anyDirty) {
      const ok = window.confirm(
        "Reload from disk and discard unsaved local changes?"
      );
      if (!ok) return;
    }
    await fetchProjects(selectedProjectId || undefined);
    showToast("Refreshed from disk");
  };

  const handleSave = async () => {
    if (!selectedProjectId || !anyDirty) return;
    setIsSaving(true);
    try {
      const savedLabels: string[] = [];

      if (isDirty && doc) {
        const response = await fetch(
          `/api/storyboard/${encodeURIComponent(selectedProjectId)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(doc),
          }
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} saving storyboard`);
        }
        const saved = (await response.json()) as StoryboardDoc;
        setDoc(saved);
        setIsDirty(false);
        setProjects((prev) =>
          prev.map((p) =>
            p.id === saved.projectId
              ? {
                  ...p,
                  hasStoryboard: true,
                  sceneCount: saved.scenes.length,
                  approvedScenes: saved.scenes.filter(
                    (s) => s.status === "approved"
                  ).length,
                  revisionScenes: saved.scenes.filter(
                    (s) => s.status === "needs-revision"
                  ).length,
                  assetCount: saved.assets.length,
                  approvedAssets: saved.assets.filter(
                    (a) => a.status === "approved"
                  ).length,
                  updatedAt: saved.updatedAt,
                }
              : p
          )
        );
        savedLabels.push("storyboard.json");
      }

      if (voiceDirty && voiceover) {
        const response = await fetch(
          `/api/voiceover/${encodeURIComponent(selectedProjectId)}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(voiceover.config),
          }
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} saving voice.json`);
        }
        const savedVoice = (await response.json()) as VoiceoverResponse;
        setVoiceover(savedVoice);
        setVoiceDirty(false);
        savedLabels.push("voice.json");
      }

      showToast(`Saved ${savedLabels.join(" & ")}`);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to save changes",
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyFeedback = async () => {
    if (!doc) return;
    const summary = buildAgentFeedbackPrompt(doc);
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Copied agent feedback prompt");
    } catch {
      window.prompt("Copy this feedback prompt for the agent:", summary);
    }
  };

  const handleChangeGate = (
    gate: keyof StoryboardDoc["gates"],
    status: ReviewStatus
  ) => {
    setDoc((prev) =>
      prev ? { ...prev, gates: { ...prev.gates, [gate]: status } } : prev
    );
    setIsDirty(true);
  };

  const handleUpdateBriefNotes = (reviewerNotes: string) => {
    setDoc((prev) =>
      prev ? { ...prev, brief: { ...prev.brief, reviewerNotes } } : prev
    );
    setIsDirty(true);
  };

  const handleUpdateScene = (
    sceneId: string,
    patch: Partial<StoryboardScene>
  ) => {
    setDoc((prev) =>
      prev
        ? {
            ...prev,
            scenes: prev.scenes.map((scene) =>
              scene.id === sceneId ? { ...scene, ...patch } : scene
            ),
          }
        : prev
    );
    setIsDirty(true);
  };

  const handleUpdateAsset = (
    assetId: string,
    patch: Partial<StoryboardAsset>
  ) => {
    setDoc((prev) =>
      prev
        ? {
            ...prev,
            assets: prev.assets.map((asset) =>
              asset.id === assetId ? { ...asset, ...patch } : asset
            ),
          }
        : prev
    );
    setIsDirty(true);
  };

  const handleUpdateVoiceReview = (
    key: string,
    patch: Partial<VoiceoverReviewEntry>
  ) => {
    setDoc((prev) => {
      if (!prev) return prev;
      const current = prev.voiceoverReviews?.[key] ?? {
        status: "draft" as ReviewStatus,
        notes: "",
      };
      return {
        ...prev,
        voiceoverReviews: {
          ...(prev.voiceoverReviews ?? {}),
          [key]: { ...current, ...patch },
        },
      };
    });
    setIsDirty(true);
  };

  const handleUpdateVoiceText = (key: string, text: string) => {
    setVoiceover((prev) => {
      if (!prev) return prev;
      const existing = prev.config.scenes[key];
      if (!existing) return prev;
      return {
        ...prev,
        config: {
          ...prev.config,
          scenes: {
            ...prev.config.scenes,
            [key]: { ...existing, text },
          },
        },
        scenes: prev.scenes.map((sc) =>
          sc.key === key ? { ...sc, text } : sc
        ),
      };
    });
    setVoiceDirty(true);
  };

  const activeSummary =
    projects.find((project) => project.id === selectedProjectId) ?? null;

  return (
    <div className="min-h-screen pb-16 text-slate-100">
      <HeaderBar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={(id) => void handleSelectProject(id)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        doc={doc}
        isDirty={anyDirty}
        isSaving={isSaving}
        isLoading={isLoading}
        onRefresh={() => void handleRefresh()}
        onSave={() => void handleSave()}
        onCopyFeedback={() => void handleCopyFeedback()}
      />

      <main className="mx-auto max-w-7xl px-4 py-7 md:px-6 md:py-10">
        {error && (
          <div className="mx-auto mb-6 flex max-w-4xl items-center gap-2 rounded-xl bg-rose-500/15 px-4 py-3 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {activeTab === "phase2" ? (
          <Phase2Placeholder summary={activeSummary} />
        ) : activeTab === "voiceover" ? (
          <VoiceoverTab
            projectId={selectedProjectId}
            voiceover={voiceover}
            storyboardScenes={doc?.scenes ?? []}
            gateStatus={doc?.gates.stage2Voiceover ?? "draft"}
            reviews={doc?.voiceoverReviews ?? {}}
            onChangeGate={(next) => handleChangeGate("stage2Voiceover", next)}
            onUpdateReview={handleUpdateVoiceReview}
            onUpdateVoiceText={handleUpdateVoiceText}
            onNotify={(message) => showToast(message)}
          />
        ) : isLoading && !doc ? (
          <div className="mx-auto max-w-4xl py-16 text-center text-sm text-slate-500">
            Loading storyboard…
          </div>
        ) : !doc ? (
          <div className="mx-auto max-w-xl rounded-2xl bg-[#111623] p-8 text-center">
            <h2 className="text-base font-semibold text-slate-100">
              No storyboard.json for{" "}
              <span className="studio-mono text-sky-300">
                {selectedProjectId || "this project"}
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Ask the agent to seed{" "}
              <span className="studio-mono text-slate-300">
                content/storyboard.json
              </span>{" "}
              to review it here.
            </p>
          </div>
        ) : activeTab === "brief" ? (
          <BriefTab
            brief={doc.brief}
            gateStatus={doc.gates.part1Brief}
            onChangeGate={(next) => handleChangeGate("part1Brief", next)}
            onChangeNotes={handleUpdateBriefNotes}
          />
        ) : activeTab === "storyboard" ? (
          <StoryboardTab
            scenes={doc.scenes}
            assets={doc.assets}
            gateStatus={doc.gates.part2Storyboard}
            onChangeGate={(next) => handleChangeGate("part2Storyboard", next)}
            onUpdateScene={handleUpdateScene}
            onZoomImage={(src, title) => setLightbox({ src, title })}
            onJumpToAssets={() => setActiveTab("assets")}
          />
        ) : (
          <AssetsTab
            assets={doc.assets}
            gateStatus={doc.gates.part3Assets}
            onChangeGate={(next) => handleChangeGate("part3Assets", next)}
            onUpdateAsset={handleUpdateAsset}
            onZoomImage={(src, title) => setLightbox({ src, title })}
            onNotify={(message) => showToast(message)}
          />
        )}
      </main>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0b101b] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
              <span className="truncate text-sm font-medium text-slate-100">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[82vh] items-center justify-center bg-black p-2">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-4 left-4 z-40 flex justify-center sm:left-auto">
          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium shadow-xl backdrop-blur ${
              toast.tone === "error"
                ? "border-rose-500/40 bg-rose-950/95 text-rose-200"
                : "border-white/[0.12] bg-[#151c2c]/95 text-slate-100"
            }`}
          >
            {toast.tone === "error" ? (
              <AlertCircle className="h-3.5 w-3.5 text-rose-400" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
