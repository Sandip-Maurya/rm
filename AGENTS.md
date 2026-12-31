# Repository Agent Guidelines

This repository builds animated developer & YouTube videos (Shorts/Reels and 16:9 explainers) using **Remotion**, **React**, **TypeScript**, and **Qwen3-TTS**. Follow these baseline rules on every project unless the user explicitly overrides them.

---

## 1. Workflow & Review Gates
* **Read `WORKFLOW.md` first:** Every real video project follows the 5-stage pipeline in [WORKFLOW.md](WORKFLOW.md): **Style/R&D → Voiceover → Scene Stills → Final MP4 → Metadata**.
* **Text-based overview during brainstorming:** Before writing scene code, sketch each beat's spatial layout as a concise text/ASCII diagram in Stage 1 brainstorming so hierarchy, pacing, and visual clarity are validated upfront.
* **Respect manual review gates & user-owned media rendering:** Never generate TTS audio or render final MP4 video automatically. Author `voice.json` together with a per-scene practice/template plan in Stage 2 and pause for the user to generate/fine-tune the voiceover (Gate #1), then pause again after **Stage 3 (Scene Stills)** (Gate #2). Only render final MP4s if the user explicitly asks to render (otherwise leave rendering to the user via Remotion Studio or CLI).

---

## 2. Script & Voiceover (`Qwen3-TTS`)
* **One continuous clip for Shorts (`<90s`):** Generate a single `voiceover.wav` rather than per-scene clips; separate TTS calls drift in pitch, speed, and timbre.
* **Director-style `instruct`:** Anchor one consistent voice persona, structure `instruct` into `\n\n`-separated beat-by-beat direction blocks tied **verbatim** to exact quoted phrases from `text` (pauses, pitch, intrigue, surprise peaks), and close with global pacing/tone guardrails. Avoid generic one-liners.
* **TTS-clean writing:**
  * Spell out acronyms and symbols for natural pronunciation (`A-P-I`, `P-D-F`, `O-S`, `dot`).
  * Avoid ALL-CAPS on normal multi-letter words (prevents letter-by-letter spelling by the model); reserve caps only for short emphasis words (`WAIT`, `ONE`, `FIVE`) and use `instruct` + punctuation for emphasis.
  * Avoid consecutive `-ing` verbs in lists (attach nouns like `"clicking buttons, filling forms"` to prevent word stutters).
  * Keep single-shot Shorts scripts concise (`~105–125` words) to maintain brisk pacing and stay comfortably within ZeroGPU inference timeouts.
* **Agent creates `voice.json` + scene template map; user handles TTS generation:** Draft `src/projects/<project>/content/voice.json` (`speaker`, `model_size`, `instruct`, `out_dir`, `scenes`) and explicitly state which `src/practices/` kata or existing template/component each scene will reuse (or where a new custom design is needed). The user runs `qwen_generate.py`, fine-tunes phrasing/instructions if needed, and notifies once the WAVs are finalized—at which point the agent measures durations/pause midpoints (`ffmpeg silencedetect`) to lock exact scene cut frames.

---

## 3. Mobile-First Visual Design
* **Phone legibility, contrast & thickness (non-negotiable):** Assume **both** Shorts (`1080×1920`) and 16:9 full videos (`1920×1080`) at `30 FPS` are watched on a 6-inch phone screen:
  * **9:16 Shorts (`1080×1920`):** Enforce platform `SAFE_ZONE` margins (`top: 120`, `bottom: 330`, `left: 48`, `right: 125`) and readable sizing (hero titles `~68–84px`, primary card/node labels `>= 30–36px`, badges/pills `>= 26–30px`).
  * **16:9 Full Videos (`1920×1080`):** Because 16:9 scales down `~2.4×` in phone landscape and `~5×` in phone portrait, enforce stricter sizing: hero headlines `~82–100px` (max 2 short lines), card/diagram titles `>= 38–46px`, quotes/body/focused code `>= 36–46px`, and badges/kickers/captions `>= 28–34px` (**hard floor `28px` — never render text below `28px`**).
  * **Never shrink text below readable sizes to fit extra items—if something doesn't fit cleanly, drop micro-subtitles, split beats, or simplify the element instead.** Use `fontWeight: 700` for hero headlines and **`600`** (`letterSpacing: -0.01em`) on card/node labels (avoiding chunky `700+` body/node strokes or `800–900` weights). Keep saturated colors on borders/icons and use `#F8FAFC` or bright pastel text (`#FDA4AF`, `#6EE7B7`, `#FDE68A`, `#7DD3FC`, `#CBD5E1`) over dark interiors—following [practice-54-rate-gate](src/practices/practice-54-rate-gate/RateGate.tsx), [practice-55-worker-cluster](src/practices/practice-55-worker-cluster/WorkerCluster.tsx), and [practice-56-http-inspector](src/practices/practice-56-http-inspector/HttpInspector.tsx) as styling benchmarks.
* **Balanced space utilization & low cognitive load ("Less is More"):** Prefer simplicity over smartness. Keep **one focal idea per beat** and short node/card labels (`1–3` words), while distributing blocks across the full usable vertical safe zone (`y: 120..1450`, leaving bottom/right YT UI clear) through generous row/card gaps and extended moving dotted connectors—not extra widgets, competing HUDs, or dense sublabels.
* **Visual-first storytelling:** Pair narration with recognizable brand/UI SVG icons (`lucide-react`, `react-icons`) and authentic UI mockups/diagrams (browsers, chat screens, document cards, pipelines) instead of repeating dense code walls across every scene. Keep CLI/code snippets minimal unless code is the hero.
* **Layering & visual verification:** Ensure foreground blocks explicitly stack above backdrop layers (`position: "relative", zIndex: 1` over `zIndex: 0` backgrounds). Visually inspect every rendered still (`read_file`) before sharing to catch hidden elements, clipping, or overlap.

---

## 4. Remotion Build, Rendering & QA
* **Follow repo project structure:** Organize each project under `src/projects/<project>/` (`constants.ts`, `types.ts`, `content/`, `components/`, `scenes/`, `audio/AudioTrack.tsx`, `ShortThumbnail.tsx`, `index.ts`) and register compositions + thumbnail `<Still>`s in `src/roots/ProjectsRoot.tsx`.
* **Audio & SFX sync:** Reuse existing subtle repo SFX (`whoosh.wav`, `chime.wav`, `pop.wav`) synced to scene transitions and key visual reveals.
* **Modular verification & user-gated MP4 render:**
  * Verify `0` TypeScript errors in the active project files and `src/roots/ProjectsRoot.tsx` (note: pre-existing errors may exist in older `src/practices/` files).
  * Stop after Stage 3 stills/revisions; do **not** run full MP4 renders unless the user explicitly instructs you to render.
  * When explicitly instructed to render, render per-scene MP4 parts into `out/parts/<project>/`, stitch with `ffmpeg -f concat -c copy` into `src/projects/<project>/content/out/<Project>.mp4`, and inspect (`read_file` / `ffprobe`) to verify sync and readability.

---

## 5. Assets, Upload Deliverables & Collaboration
* **Clean `content/` split (`src/projects/<project>/content/`):**
  * `content/assets/` (**tracked in Git**): Project-specific external images, B-roll `.mp4` clips, or audio imported in TSX (shared cross-project SFX stay in `public/audio/`).
  * `content/out/` (**gitignored** via `src/projects/*/content/out/`): Final stitched `<Project>.mp4` and `thumbnail*.png` options.
  * `content/metadata.md`: Titles, timestamped description, pinned comment, tags, and thumbnail references.
  * *(Keep working `stills/` and `parts/` inside root `out/`.)*
* **Review UX:** Share Stage 3 scene still paths directly as clickable links in chat (no separate review artifact doc) and keep updates concise and mobile-scannable. Defer thumbnail creation/rendering until Stage 5 after the final video is ready.
