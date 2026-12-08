# Repository Agent Guidelines

This repository builds animated developer & YouTube videos (Shorts/Reels and 16:9 explainers) using **Remotion**, **React**, **TypeScript**, and **Qwen3-TTS**. Follow these baseline rules on every project unless the user explicitly overrides them.

---

## 1. Workflow & Review Gates
* **Read `WORKFLOW.md` first:** Every real video project follows the 5-stage pipeline in [WORKFLOW.md](WORKFLOW.md): **Style/R&D → Voiceover → Scene Stills → Final MP4 → Metadata**.
* **Text-based overview during brainstorming:** Before writing scene code, sketch each beat's spatial layout as a concise text/ASCII diagram in Stage 1 brainstorming so hierarchy, pacing, and visual clarity are validated upfront.
* **Respect manual review gates:** Never jump straight to rendering the final MP4. Author `voice.json` in Stage 2 and pause for the user to generate/fine-tune the voiceover (Gate #1), then pause again after **Stage 3 (Scene Stills)** (Gate #2) before full renders.

---

## 2. Script & Voiceover (`Qwen3-TTS`)
* **One continuous clip for Shorts (`<90s`):** Generate a single `voiceover.wav` rather than per-scene clips; separate TTS calls drift in pitch, speed, and timbre.
* **Director-style `instruct`:** Anchor one consistent voice persona, structure `instruct` into `\n\n`-separated beat-by-beat direction blocks tied **verbatim** to exact quoted phrases from `text` (pauses, pitch, intrigue, surprise peaks), and close with global pacing/tone guardrails. Avoid generic one-liners.
* **TTS-clean writing:**
  * Spell out acronyms and symbols for natural pronunciation (`A-P-I`, `P-D-F`, `O-S`, `dot`).
  * Avoid ALL-CAPS on normal multi-letter words (prevents letter-by-letter spelling by the model); reserve caps only for short emphasis words (`WAIT`, `ONE`, `FIVE`) and use `instruct` + punctuation for emphasis.
  * Avoid consecutive `-ing` verbs in lists (attach nouns like `"clicking buttons, filling forms"` to prevent word stutters).
  * Keep single-shot Shorts scripts concise (`~105–125` words) to maintain brisk pacing and stay comfortably within ZeroGPU inference timeouts.
* **Agent creates `voice.json`; user handles TTS generation:** Draft `src/projects/<project>/content/voice.json` (`speaker`, `model_size`, `instruct`, `out_dir`, `scenes`) and hand off. The user runs `qwen_generate.py`, fine-tunes phrasing/instructions if needed, and notifies once the WAVs are finalized—at which point the agent measures durations/pause midpoints (`ffmpeg silencedetect`) to lock exact scene cut frames.

---

## 3. Mobile-First Visual Design
* **Phone legibility first (non-negotiable text size):** Assume Shorts (`1080×1920`, `30 FPS`) are watched on a 6-inch phone screen. Enforce platform `SAFE_ZONE` margins (`top: 120`, `bottom: 330`, `left: 48`, `right: 125`) and readable sizing (hero titles `~68–84px`, primary card/node labels `>= 30px`, badges/pills `>= 24–28px`). **Never shrink text below readable sizes to fit extra items—if something doesn't fit cleanly, drop or simplify the element instead.** Use balanced font weights (`600–700`, avoiding overly heavy `800–900` strokes on labels).
* **Low cognitive load ("Less is More"):** Prefer simplicity over smartness. Keep **one focal idea per beat**, short node/card labels (`1–3` words), and generous whitespace—avoid simultaneous competing HUDs, dense metric bars, or noisy edge pills (aside from intentional external screenshots/B-roll clips).
* **Visual-first storytelling:** Pair narration with recognizable brand/UI SVG icons (`lucide-react`, `react-icons`) and authentic UI mockups/diagrams (browsers, chat screens, document cards, pipelines) instead of repeating dense code walls across every scene. Keep CLI/code snippets minimal unless code is the hero.
* **Layering & visual verification:** Ensure foreground blocks explicitly stack above backdrop layers (`position: "relative", zIndex: 1` over `zIndex: 0` backgrounds). Visually inspect every rendered still (`read_file`) before sharing to catch hidden elements, clipping, or overlap.

---

## 4. Remotion Build, Rendering & QA
* **Follow repo project structure:** Organize each project under `src/projects/<project>/` (`constants.ts`, `types.ts`, `content/`, `components/`, `scenes/`, `audio/AudioTrack.tsx`, `ShortThumbnail.tsx`, `index.ts`) and register compositions + thumbnail `<Still>`s in `src/roots/ProjectsRoot.tsx`.
* **Audio & SFX sync:** Reuse existing subtle repo SFX (`whoosh.wav`, `chime.wav`, `pop.wav`) synced to scene transitions and key visual reveals.
* **Modular render & verification:**
  * Verify `0` TypeScript errors in the active project files and `src/roots/ProjectsRoot.tsx` (note: pre-existing errors may exist in older `src/practices/` files).
  * Render per-scene MP4 parts into `out/parts/<project>/` so revisions only re-render changed scenes, then stitch with `ffmpeg -f concat -c copy` into `src/projects/<project>/content/out/<Project>.mp4`.
  * Inspect the final stitched MP4 (`read_file` / `ffprobe`) to verify audio/video sync, transitions, and readability before handoff.

---

## 5. Assets, Upload Deliverables & Collaboration
* **Clean `content/` split (`src/projects/<project>/content/`):**
  * `content/assets/` (**tracked in Git**): Project-specific external images, B-roll `.mp4` clips, or audio imported in TSX (shared cross-project SFX stay in `public/audio/`).
  * `content/out/` (**gitignored** via `src/projects/*/content/out/`): Final stitched `<Project>.mp4` and `thumbnail*.png` options.
  * `content/metadata.md`: Titles, timestamped description, pinned comment, tags, and thumbnail references.
  * *(Keep working `stills/` and `parts/` inside root `out/`.)*
* **Review UX:** Share Stage 3 scene still paths directly as clickable links in chat (no separate review artifact doc) and keep updates concise and mobile-scannable. Defer thumbnail creation/rendering until Stage 5 after the final video is ready.
