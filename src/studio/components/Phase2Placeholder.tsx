import { CheckCircle2, Clock, Film, Mic, ScanEye } from "lucide-react";
import type { ProjectSummary } from "../types";

export function Phase2Placeholder({
  summary,
}: {
  summary: ProjectSummary | null;
}) {
  const stages = [
    {
      id: "voiceover",
      stage: "Stage 2",
      title: "Voiceover & Timing Lab",
      description:
        "Inspect voice.json narration & instruct cues, play voiceover.wav inline, and review measured pause timestamps.",
      path: "content/voice.json · public/audio/<project>/voiceover.wav",
      detected: Boolean(summary?.hasVoiceJson),
      statusLabel: summary?.hasVoiceJson ? "voice.json found" : "Waiting",
      icon: Mic,
    },
    {
      id: "stills",
      stage: "Stage 3",
      title: "Scene Stills QA",
      description:
        "Compare Storyboard cards against rendered Remotion PNG stills with a toggleable SAFE_ZONE overlay.",
      path: "out/stills/<project>/*.png",
      detected: (summary?.stillCount ?? 0) > 0,
      statusLabel: summary?.stillCount
        ? `${summary.stillCount} stills found`
        : "Waiting",
      icon: ScanEye,
    },
    {
      id: "publish",
      stage: "Stages 4 & 5",
      title: "Publish Kit",
      description:
        "Preview the final stitched MP4, compare thumbnail alternatives at feed scale, and copy metadata.md.",
      path: "content/out/* · content/metadata.md",
      detected: Boolean(summary?.hasMetadata),
      statusLabel: summary?.hasMetadata ? "metadata.md found" : "Waiting",
      icon: Film,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium text-slate-400">UPCOMING PIPELINE</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-50">
          Phase 2 Stages
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          These three stages plug into the same Studio once Brief, Storyboard, and
          Hero Assets are locked.
        </p>
      </div>

      <div className="divide-y divide-white/[0.08] rounded-xl bg-[#111623]">
        {stages.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex items-start gap-3.5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    {item.stage}
                  </div>
                  <h2 className="mt-0.5 text-sm font-semibold text-slate-100">
                    {item.title}
                  </h2>
                  <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                  <p className="studio-mono mt-2 text-[11px] text-slate-500">
                    {item.path}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  item.detected
                    ? "bg-emerald-500/15 text-emerald-200"
                    : "bg-white/[0.05] text-slate-400"
                }`}
              >
                {item.detected ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <Clock className="h-3 w-3" />
                )}
                {item.statusLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
