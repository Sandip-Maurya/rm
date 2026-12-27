import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { ReviewStatus, StoryboardBrief } from "../types";
import { ReviewStatusSelector, StyleSkinBadge } from "./StatusBadge";

interface BriefTabProps {
  brief: StoryboardBrief;
  gateStatus: ReviewStatus;
  onChangeGate: (next: ReviewStatus) => void;
  onChangeNotes: (notes: string) => void;
}

export function BriefTab({
  brief,
  gateStatus,
  onChangeGate,
  onChangeNotes,
}: BriefTabProps) {
  const [refsOpen, setRefsOpen] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      {/* Calm Document Header */}
      <header className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <p className="text-xs font-medium tracking-wide text-slate-400">
            Gate 1 · {brief.format} · {brief.fps} FPS · Target{" "}
            {brief.targetDurationRange}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            {brief.title}
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-slate-400">
            {brief.subtitle}
          </p>
          {brief.workingTitles.length > 0 && (
            <p className="pt-1 text-xs text-slate-500">
              Working titles:{" "}
              <span className="text-slate-300">
                {brief.workingTitles.join(" · ")}
              </span>
            </p>
          )}
        </div>

        <div className="shrink-0">
          <ReviewStatusSelector value={gateStatus} onChange={onChangeGate} />
        </div>
      </header>

      {/* Core Narrative Prose (Clean 2-column, zero nested boxes) */}
      <section className="grid gap-8 border-b border-white/[0.08] pb-9 md:grid-cols-2 md:gap-10">
        <div className="space-y-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Premise
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-200">
              {brief.premise}
            </p>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-400">
            <span className="font-medium text-slate-300">Angle mix: </span>
            {brief.angleBlend}
          </p>
        </div>

        <div className="space-y-4 md:border-l md:border-white/[0.08] md:pl-10">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Emotional Thesis
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-100">
              {brief.emotionalThesis}
            </p>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-400">
            <span className="font-medium text-slate-300">Viewer link: </span>
            {brief.relatableLink}
          </p>
        </div>
      </section>

      {/* 6-Act Vertical Editorial Timeline */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-100">
            Narrative &amp; Emotion Arc
          </h2>
          <span className="text-xs text-slate-500">
            {brief.acts.length} acts
          </span>
        </div>

        <div className="divide-y divide-white/[0.07] rounded-xl bg-[#111623]">
          {brief.acts.map((act, index) => (
            <div
              key={act.id}
              className="grid gap-2 px-4 py-4 sm:grid-cols-[120px_1fr_auto] sm:items-start sm:gap-5 sm:px-5"
            >
              <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-0.5">
                <span className="studio-mono text-[11px] font-semibold text-slate-400">
                  ACT {index + 1}
                </span>
                <span className="studio-mono text-[11px] text-slate-500">
                  {act.timeRange}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-100">
                  {act.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-400">
                  {act.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
                <StyleSkinBadge skin={act.styleSkin} />
                <span className="text-[11px] text-slate-500">
                  {act.emotionStart} → {act.emotionEnd}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collapsible Reference Drawer (Collapsed by default) */}
      <section className="overflow-hidden rounded-xl bg-[#111623]">
        <button
          type="button"
          onClick={() => setRefsOpen((prev) => !prev)}
          className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 text-left transition hover:bg-white/[0.02] sm:px-5 cursor-pointer"
        >
          <div>
            <span className="text-sm font-semibold text-slate-200">
              Style System, Mascot Spec, Verified Facts &amp; Quotes
            </span>
            <span className="ml-2 hidden text-xs text-slate-500 sm:inline">
              {brief.verifiedFacts.length} facts · {brief.verifiedQuotes.length}{" "}
              quotes
            </span>
          </div>
          {refsOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
          )}
        </button>

        {refsOpen && (
          <div className="space-y-8 border-t border-white/[0.08] px-4 py-6 sm:px-5">
            {/* Style Guide */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Visual Skins &amp; Mascot Lock
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {(["A", "B", "C"] as const).map((skin) => (
                  <div key={skin} className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          skin === "A"
                            ? "bg-sky-400"
                            : skin === "B"
                              ? "bg-amber-400"
                              : "bg-yellow-300"
                        }`}
                      />
                      Style {skin}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {brief.styleGuide[skin]}
                    </p>
                  </div>
                ))}
              </div>
              <p className="border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-slate-400">
                <span className="font-medium text-slate-300">Mascot: </span>
                {brief.mascotSpec}
              </p>
            </div>

            {/* Verified Facts */}
            <div className="space-y-3 border-t border-white/[0.08] pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Verified Timeline ({brief.verifiedFacts.length})
              </h3>
              <div className="divide-y divide-white/[0.06]">
                {brief.verifiedFacts.map((fact) => (
                  <div
                    key={`${fact.year}-${fact.title}`}
                    className="grid gap-1 py-2.5 sm:grid-cols-[96px_1fr] sm:gap-4"
                  >
                    <span className="studio-mono text-[11px] font-medium text-slate-400">
                      {fact.year}
                    </span>
                    <div>
                      <span className="text-xs font-semibold text-slate-200">
                        {fact.title}
                      </span>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {fact.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Quotes */}
            <div className="space-y-3 border-t border-white/[0.08] pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Verified Quotes ({brief.verifiedQuotes.length})
              </h3>
              <div className="space-y-4">
                {brief.verifiedQuotes.map((item) => (
                  <blockquote
                    key={item.text}
                    className="border-l-2 border-yellow-300/40 pl-4"
                  >
                    <p className="text-[13px] italic leading-relaxed text-slate-200">
                      “{item.text}”
                    </p>
                    <footer className="mt-1 text-[11px] text-slate-500">
                      {item.source} — {item.context}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Reviewer Notes */}
      <section className="space-y-2 border-t border-white/[0.08] pt-6">
        <label
          htmlFor="brief-reviewer-notes"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Brief Reviewer Notes
        </label>
        <textarea
          id="brief-reviewer-notes"
          value={brief.reviewerNotes}
          onChange={(event) => onChangeNotes(event.target.value)}
          rows={2}
          placeholder="Add overall pacing, angle, or tone notes for the agent…"
          className="w-full rounded-xl border border-white/[0.08] bg-[#111623] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none"
        />
      </section>
    </div>
  );
}
