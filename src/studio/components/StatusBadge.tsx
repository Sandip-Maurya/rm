import type { AssetStatus, ReviewStatus, StyleSkin } from "../types";

export const REVIEW_STATUS_META: Record<
  ReviewStatus,
  { label: string; short: string; className: string; dotClass: string }
> = {
  draft: {
    label: "Draft",
    short: "Draft",
    className: "bg-white/[0.06] text-slate-300",
    dotClass: "bg-slate-400",
  },
  "needs-revision": {
    label: "Needs Revision",
    short: "Revise",
    className: "bg-rose-500/15 text-rose-200",
    dotClass: "bg-rose-400",
  },
  approved: {
    label: "Approved",
    short: "Approved",
    className: "bg-emerald-500/15 text-emerald-200",
    dotClass: "bg-emerald-400",
  },
};

export const ASSET_STATUS_META: Record<
  AssetStatus,
  { label: string; className: string; dotClass: string }
> = {
  planned: {
    label: "Planned",
    className: "bg-white/[0.06] text-slate-300",
    dotClass: "bg-slate-400",
  },
  generated: {
    label: "Generated",
    className: "bg-sky-500/15 text-sky-200",
    dotClass: "bg-sky-400",
  },
  regenerate: {
    label: "Regen",
    className: "bg-amber-500/15 text-amber-200",
    dotClass: "bg-amber-400",
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-500/15 text-emerald-200",
    dotClass: "bg-emerald-400",
  },
};

export const STYLE_SKIN_META: Record<
  StyleSkin,
  { label: string; dotClass: string }
> = {
  A: { label: "3D Studio", dotClass: "bg-sky-400" },
  B: { label: "Clay Mascot", dotClass: "bg-amber-400" },
  C: { label: "Editorial", dotClass: "bg-yellow-300" },
  "A+B": { label: "A + B", dotClass: "bg-teal-400" },
  "A+C": { label: "A + C", dotClass: "bg-cyan-400" },
  "B+C": { label: "B + C", dotClass: "bg-orange-400" },
  "A+B+C": { label: "A + B + C", dotClass: "bg-indigo-400" },
};

function normalizeStyleSkin(skin: string): StyleSkin | null {
  const parts = skin
    .split("+")
    .map((part) => part.trim().toUpperCase())
    .filter((part): part is "A" | "B" | "C" => part === "A" || part === "B" || part === "C");
  if (parts.length === 0) return null;
  const canonical = Array.from(new Set(parts)).sort().join("+") as StyleSkin;
  return canonical in STYLE_SKIN_META ? canonical : null;
}

export function ReviewStatusBadge({ status }: { status: ReviewStatus }) {
  const meta = REVIEW_STATUS_META[status] ?? REVIEW_STATUS_META.draft;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

export function AssetStatusBadge({ status }: { status: AssetStatus }) {
  const meta = ASSET_STATUS_META[status] ?? ASSET_STATUS_META.planned;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

export function StyleSkinBadge({ skin }: { skin: StyleSkin }) {
  const normalized = typeof skin === "string" ? normalizeStyleSkin(skin) : null;
  const meta = normalized
    ? STYLE_SKIN_META[normalized]
    : { label: skin || "Style", dotClass: "bg-slate-400" };
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-slate-300 whitespace-nowrap">
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

export function ReviewStatusSelector({
  value,
  onChange,
  compact = false,
}: {
  value: ReviewStatus;
  onChange: (next: ReviewStatus) => void;
  compact?: boolean;
}) {
  const options: ReviewStatus[] = ["draft", "needs-revision", "approved"];
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5"
      role="group"
      aria-label="Review status"
    >
      {options.map((opt) => {
        const active = value === opt;
        const activeStyle =
          opt === "approved"
            ? "bg-emerald-500/20 text-emerald-200"
            : opt === "needs-revision"
              ? "bg-rose-500/20 text-rose-200"
              : "bg-white/[0.12] text-white";
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`h-8 rounded-md text-xs font-medium whitespace-nowrap transition cursor-pointer ${
              compact ? "px-2.5" : "px-3"
            } ${
              active
                ? activeStyle
                : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-200"
            }`}
          >
            {compact ? REVIEW_STATUS_META[opt].short : REVIEW_STATUS_META[opt].label}
          </button>
        );
      })}
    </div>
  );
}
