import { Copy, ImageIcon, Sparkles, X } from "lucide-react";
import { useState } from "react";
import type {
  AssetStatus,
  ReviewStatus,
  StoryboardAsset,
} from "../types";
import { getMediaUrl } from "../types";
import {
  AssetStatusBadge,
  ReviewStatusSelector,
  StyleSkinBadge,
} from "./StatusBadge";

interface AssetsTabProps {
  assets: StoryboardAsset[];
  gateStatus: ReviewStatus;
  onChangeGate: (next: ReviewStatus) => void;
  onUpdateAsset: (assetId: string, patch: Partial<StoryboardAsset>) => void;
  onZoomImage: (src: string, title: string) => void;
  onNotify: (message: string) => void;
}

type AssetFilter = "all" | AssetStatus;

const ASSET_STATUS_OPTIONS: Array<{ value: AssetStatus; label: string }> = [
  { value: "planned", label: "Planned" },
  { value: "generated", label: "Generated" },
  { value: "regenerate", label: "Regen" },
  { value: "approved", label: "Approved" },
];

export function AssetsTab({
  assets,
  gateStatus,
  onChangeGate,
  onUpdateAsset,
  onZoomImage,
  onNotify,
}: AssetsTabProps) {
  const [filter, setFilter] = useState<AssetFilter>("all");
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const filtered =
    filter === "all" ? assets : assets.filter((asset) => asset.status === filter);

  const selectedAsset = selectedAssetId
    ? (assets.find((asset) => asset.id === selectedAssetId) ?? null)
    : null;

  const counts = {
    all: assets.length,
    approved: assets.filter((a) => a.status === "approved").length,
    planned: assets.filter((a) => a.status === "planned").length,
    generated: assets.filter((a) => a.status === "generated").length,
    regenerate: assets.filter((a) => a.status === "regenerate").length,
  };

  const handleCopyPrompt = async (asset: StoryboardAsset) => {
    try {
      await navigator.clipboard.writeText(asset.prompt);
      onNotify(`Copied prompt for ${asset.id}`);
    } catch {
      onNotify("Clipboard blocked — copy prompt from the box.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Compact Toolbar */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Gate 3</span>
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
                { id: "approved", label: `Approved ${counts.approved}` },
                { id: "planned", label: `Planned ${counts.planned}` },
                { id: "regenerate", label: `Regen ${counts.regenerate}` },
              ] as Array<{ id: AssetFilter; label: string }>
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

        <span className="text-xs text-slate-500">
          Click any card to inspect prompt &amp; review
        </span>
      </div>

      {/* Minimal Gallery Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((asset) => {
          const mediaUrl = asset.filePath ? getMediaUrl(asset.filePath) : null;
          return (
            <button
              key={asset.id}
              type="button"
              onClick={() => setSelectedAssetId(asset.id)}
              className="group flex flex-col overflow-hidden rounded-xl bg-[#111623] text-left transition hover:bg-[#151b2b] cursor-pointer"
            >
              {mediaUrl ? (
                <div className="aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={mediaUrl}
                    alt={asset.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#0d121d] text-slate-500">
                  {asset.kind === "mascot" ? (
                    <Sparkles className="h-5 w-5 text-amber-400/70" />
                  ) : (
                    <ImageIcon className="h-5 w-5 text-slate-500" />
                  )}
                  <span className="studio-mono mt-2 text-[11px] text-slate-500">
                    {asset.id} · 16:9 planned
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="studio-mono text-[11px] font-semibold text-slate-400">
                    {asset.id}
                  </span>
                  <AssetStatusBadge status={asset.status} />
                </div>
                <div className="truncate text-sm font-medium text-slate-100">
                  {asset.name}
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="truncate">
                    {asset.linkedSceneIds.join(" · ")}
                  </span>
                  {asset.reviewerNotes.trim() && (
                    <span className="shrink-0 text-amber-300/90">has note</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Asset Inspector Modal */}
      {selectedAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedAssetId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedAsset.id} inspector`}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#111623] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="studio-mono text-xs font-semibold text-slate-400">
                  {selectedAsset.id}
                </span>
                <h3 className="truncate text-sm font-semibold text-slate-100">
                  {selectedAsset.name}
                </h3>
                <StyleSkinBadge skin={selectedAsset.styleSkin} />
              </div>
              <button
                type="button"
                onClick={() => setSelectedAssetId(null)}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                aria-label="Close inspector"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Media */}
            {selectedAsset.filePath ? (
              <button
                type="button"
                onClick={() =>
                  onZoomImage(
                    getMediaUrl(selectedAsset.filePath!),
                    `${selectedAsset.id} · ${selectedAsset.name}`
                  )
                }
                className="block aspect-video w-full overflow-hidden bg-black cursor-pointer"
                title="Open full-screen preview"
              >
                <img
                  src={getMediaUrl(selectedAsset.filePath)}
                  alt={selectedAsset.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#0b101b] text-slate-500">
                <ImageIcon className="h-6 w-6" />
                <span className="mt-2 text-xs">
                  Planned 16:9 slot — generate after Gate 2 approval
                </span>
              </div>
            )}

            {/* Modal Details */}
            <div className="space-y-5 p-5">
              <div className="space-y-1">
                <p className="text-sm leading-relaxed text-slate-200">
                  {selectedAsset.role}
                </p>
                <p className="text-xs text-slate-500">
                  Scenes: {selectedAsset.linkedSceneIds.join(", ")} · Type:{" "}
                  {selectedAsset.kind}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Art Direction Prompt
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyPrompt(selectedAsset)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-sky-300 hover:bg-white/[0.05] cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </button>
                </div>
                <p className="rounded-xl bg-[#0b101b] p-3.5 text-xs leading-relaxed text-slate-300">
                  {selectedAsset.prompt}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
                <div className="inline-flex w-full items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5">
                  {ASSET_STATUS_OPTIONS.map((opt) => {
                    const active = selectedAsset.status === opt.value;
                    const activeStyle =
                      opt.value === "approved"
                        ? "bg-emerald-500/20 text-emerald-200"
                        : opt.value === "regenerate"
                          ? "bg-amber-500/20 text-amber-200"
                          : opt.value === "generated"
                            ? "bg-sky-500/20 text-sky-200"
                            : "bg-white/[0.12] text-white";
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          onUpdateAsset(selectedAsset.id, { status: opt.value })
                        }
                        className={`h-8 flex-1 rounded-md text-xs font-medium transition cursor-pointer ${
                          active
                            ? activeStyle
                            : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-200"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <textarea
                  value={selectedAsset.reviewerNotes}
                  onChange={(event) =>
                    onUpdateAsset(selectedAsset.id, {
                      reviewerNotes: event.target.value,
                    })
                  }
                  rows={2}
                  placeholder={`Feedback or regeneration tweak for ${selectedAsset.id}…`}
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0b101b] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-amber-400/60 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
