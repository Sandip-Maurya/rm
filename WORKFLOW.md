# Video Production Workflow

Every real video project in this repository follows a 5-stage reviewable pipeline so you can validate voice, pacing, and visuals before rendering the final MP4.

---

## Stage 1 — Visual Style & Practice Selection
1. Review existing motion katas in `src/practices/` (`practice-01` through `practice-52`) to pick reusable patterns (e.g. `CodeHighlighter`, `WordByWord`, `Keypad/ScreenWipe`, `LeaderboardRankSwap`).
2. Identify if any new visual mechanic, UI mockup, or icon set (`lucide-react`, `react-icons`) is needed before starting the project.
3. Lock target format (`1920x1080` 16:9 full video vs. `1080x1920` 9:16 Shorts/Reels) and FPS (`30`).
4. **Brainstorm with a text/ASCII layout & "Less is More" check:** Sketch each beat's spatial layout in plain text/ASCII before coding. Strip competing HUDs, extra badges, and dense sublabels so each beat carries **one clear focal idea** with low cognitive load (reserving denser visuals only for focused external screenshots or B-roll clips).
5. **Non-negotiable phone text sizing:** Design layouts around readable mobile sizes (`~68–84px` headlines, `>= 30px` card/node labels, `>= 24–28px` badges/pills) with clean `600–700` font weights. **If an element forces smaller text, drop or simplify the element rather than shrinking the font.**

## Stage 2 — Script & Voiceover (Manual Review Gate #1)
1. **Draft config (`voice.json` only):** Author the narration, voice preset, and director-style `instruct` in `src/projects/<project>/content/voice.json` (plus optional `content/voiceover-script.md`). Use natural spoken English (spell out symbols/acronyms like `dot`, `from`, `try, except`, `D-T-A-A`, `O-S error`, `A-P-I` for clean TTS pronunciation).
   * **Semantic scenes (~30–60s, full 16:9 videos):** Keep each scene in `voice.json` as a clean semantic unit.
   * **Single-shot Shorts/Reels (`<90s`, 9:16):** Configure **one continuous `voiceover.wav`** rather than per-scene clips—multiple independent Qwen3-TTS calls drift in pitch, speed, and timbre. Use **Director-Style Prompting** in `instruct` + natural conversational `text` (~105–125 words for `50–65s` runtime), then derive exact scene cut frames from pause gaps in the WAV.
   * **Director-Style Prompting (`instruct` format):** See [top-github-repos-part2-short/content/voice.json](src/projects/top-github-repos-part2-short/content/voice.json) (and [python-underscore-short/content/voice.json](src/projects/python-underscore-short/content/voice.json)):
     - **Voice & baseline:** `speaker: "Dylan"`, `model_size: "1.7B"`, natural contractions (`it's`), em-dashes (`—`) / ellipses (`...`) for breath beats—avoid generic one-liners like *"energetic tech trainer"*.
     - **Beat-by-beat `\n\n` blocks:** Break `instruct` into separate paragraphs per section with concrete pitch, pause, tone, and emphasis cues tied **verbatim** to quoted phrases in `text` (always re-sync quotes when editing `text`).
     - **Closing guardrails:** End `instruct` with global pacing and anti-drift constraints (e.g., *"Maintain brisk pacing throughout, with short natural pauses only. Vary pitch naturally. Never sound monotonous, sleepy, or excessively theatrical."*).
2. **User-owned generation & fine-tuning:** Stop after delivering `voice.json` and let the user generate the audio (`tools/tts/qwen_generate.py`), fine-tune the script or `instruct`, and confirm once `voiceover.wav` (or scene WAVs) are finalized.
3. **Handoff to build:** Once the user confirms the voiceover is ready, measure WAV durations and pause midpoints (`ffmpeg silencedetect`) to lock exact frame durations (`duration * fps + buffer`) and sync animation cues to the actual spoken timestamps.

## Stage 3 — Scene Stills (Review Gate #2)
1. Build modular per-scene compositions (`Part01`..`Part0N`) plus the master composition in `src/roots/ProjectsRoot.tsx`, wiring exact frame durations from the reviewed audio (`duration * fps + buffer`) and syncing animation cues to spoken segments.
2. Render representative scene stills (`.\node_modules\.bin\remotion.exe still src/remotion-index.ts <CompositionId> <out.png> --frame=<frame>`) into `out/stills/<project>/` (working cache). Skip thumbnail creation during Stage 3.
3. **Review scene stills** (via direct clickable image links in chat—no separate review doc needed) for typography, phone readability, contrast, layout balance, and safe zones before rendering video.

## Stage 4 — Final Video Render (Review Gate #3)
1. Add subtle SFX hits/transitions per scene and verify `0` TypeScript errors in the active project files.
2. Render individual sub-videos (`out/parts/<project>/scene01.mp4` .. `scene0N.mp4`) as working parts so any later revision only re-renders the changed scene, then stitch with `ffmpeg -f concat -c copy` directly into `src/projects/<project>/content/out/<Project>.mp4`.
3. **Watch the full rendered MP4** with audio to verify sync, transitions, and readability.

## Stage 5 — Thumbnails, YouTube Metadata & Deliverables
Organize each project's `src/projects/<project>/content/` folder into tracked inputs vs. gitignored outputs:
- **Inputs (`content/assets/` — tracked in Git):** External images, B-roll `.mp4` clips, and project-specific media imported in TSX (shared cross-project SFX stay in `public/audio/`).
- **Outputs (`content/out/` — gitignored via `src/projects/*/content/out/`):** `<Project>.mp4` and `thumbnail*.png` (while working `stills/` and `parts/` stay in root `out/`).
- **Thumbnails (2–3 alternatives):** Build and render final `<Still>` options (`thumbnail.png`, `thumbnail_alt2.png`, ...) into `src/projects/<project>/content/out/` once the video is ready:
  - **Curiosity & catchy hook:** Lead with a punchy 2–4 word curiosity/tension hook paired with a striking focal visual or custom image (`content/assets/`), suitable for YouTube Test & Compare.
  - **Spacing & readability:** Keep **generous vertical gaps between every row** (badge, hook headline, focal visual, bottom strip—never cramped), bold phone-readable sizing (`~88–104px` hook, `>= 30–34px` labels) with balanced `600`–`700` weights and crisp contrast.
- **Metadata (`content/metadata.md`):**
  - **Titles:** 2–3 high-CTR title options
  - **Description:** Hook, concise summary, chapter timestamps matching final scene timings, and links/resources
  - **Thumbnail references:** Note `src/projects/<project>/content/out/thumbnail*.png` and `<Still>` IDs
  - **Tags:** Searchable keywords & hashtags
