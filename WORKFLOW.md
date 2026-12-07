# Video Production Workflow

Every real video project in this repository follows a 5-stage reviewable pipeline so you can validate voice, pacing, and visuals before rendering the final MP4.

---

## Stage 1 — Visual Style & Practice Selection
1. Review existing motion katas in `src/practices/` (`practice-01` through `practice-52`) to pick reusable patterns (e.g. `CodeHighlighter`, `WordByWord`, `Keypad/ScreenWipe`, `LeaderboardRankSwap`).
2. Identify if any new visual mechanic, UI mockup, or icon set (`lucide-react`, `react-icons`) is needed before starting the project.
3. Lock target format (`1920x1080` 16:9 full video vs. `1080x1920` 9:16 Shorts/Reels) and FPS (`30`).
4. **Brainstorm with a text/ASCII layout & "Less is More" check:** Sketch each beat's spatial layout in plain text/ASCII before coding. Strip competing HUDs, extra badges, and dense sublabels so each beat carries **one clear focal idea** with low cognitive load (reserving denser visuals only for focused external screenshots or B-roll clips).

## Stage 2 — Script & Voiceover (Manual Review Gate #1)
1. **Draft config:** Author the scene-by-scene narration, voice preset, and single style instruction in `src/projects/<project>/content/voice.json` (plus optional `content/voiceover-script.md`). Use natural spoken English (spell out symbols/acronyms like `dot`, `from`, `try, except`, `D-T-A-A`, `O-S error`, `A-P-I` for clean TTS pronunciation).
2. **Manual generation & iteration (`bun run vo`):** Generate and iterate on voices directly via `tools/tts/qwen_generate.py` using the official `Qwen/Qwen3-TTS` defaults (`--speaker Dylan`, `--model-size 1.7B`):
   ```powershell
   # Generate all scenes from voice.json
   bun run vo all

   # Re-roll only scene 4 (or multiple scenes: 1 4 6)
   bun run vo 4

   # Test an instruction or text tweak into tools/tts/out/preview_*.wav without overwriting live audio
   bun run vo 4 --preview
   ```
   * **Semantic scenes (~30–60s, full 16:9 videos):** Keep each scene in `voice.json` as a clean semantic unit.
   * **Single-shot Shorts/Reels (`<90s`, 9:16):** Generate **one continuous `voiceover.wav`** rather than per-scene clips—multiple independent Qwen3-TTS calls drift in pitch, speed, and timbre. Use **Director-Style Prompting** in `instruct` + natural conversational `text` (~105–125 words for `50–65s` runtime), then derive exact scene cut frames from pause gaps in the WAV.
   * **Director-Style Prompting (`instruct` format):** See [top-github-repos-part2-short/content/voice.json](src/projects/top-github-repos-part2-short/content/voice.json) (and [python-underscore-short/content/voice.json](src/projects/python-underscore-short/content/voice.json)):
     - **Voice & baseline:** `speaker: "Dylan"`, `model_size: "1.7B"`, natural contractions (`it's`), em-dashes (`—`) / ellipses (`...`) for breath beats—avoid generic one-liners like *"energetic tech trainer"*.
     - **Beat-by-beat `\n\n` blocks:** Break `instruct` into separate paragraphs per section (Hook → `'First'` .. `'And fifth'` → Outro) with concrete pitch, pause, tone, and emphasis cues tied **verbatim** to quoted phrases in `text` (always re-sync quotes when editing `text`).
     - **Closing guardrails:** End `instruct` with global pacing and anti-drift constraints (e.g., *"Maintain brisk pacing throughout, with short natural pauses only. Vary pitch naturally. Never sound monotonous, sleepy, or excessively theatrical."*).
   * **Manual iteration loop:** Listen to each WAV in `public/audio/<project>/`. If a scene sounds off, tweak `instruct` or phrasing in `voice.json`, preview with `--preview` (or re-roll the specific scene number) until every clip is acceptable, keeping raw Qwen WAVs untouched and removing test/preview audio once finalized.
3. **Handoff to build:** Once all scene WAVs are finalized, confirm so the video build can lock exact frame durations (`duration * fps + buffer`) and sync animation cues to the actual spoken timestamps.

## Stage 3 — Scene Stills (Review Gate #2)
1. Build modular per-scene compositions (`Part01`..`Part0N`) plus the master composition in `src/roots/ProjectsRoot.tsx`, wiring exact frame durations from the reviewed audio (`duration * fps + buffer`) and syncing animation cues to spoken segments.
2. Render representative scene stills (`.\node_modules\.bin\remotion.exe still src/remotion-index.ts <CompositionId> <out.png> --frame=<frame>`) into `out/stills/<project>/` (working cache). Render final thumbnail `<Still>` options (`thumbnail.png`, `thumbnail_alt2.png`, ...) directly into `src/projects/<project>/content/out/`.
3. **Review scene stills** for typography, phone readability, contrast, layout balance, and safe zones before rendering video.

## Stage 4 — Final Video Render (Review Gate #3)
1. Add subtle SFX hits/transitions per scene and verify `0` TypeScript errors in the active project files.
2. Render individual sub-videos (`out/parts/<project>/scene01.mp4` .. `scene0N.mp4`) as working parts so any later revision only re-renders the changed scene, then stitch with `ffmpeg -f concat -c copy` directly into `src/projects/<project>/content/out/<Project>.mp4`.
3. **Watch the full rendered MP4** with audio to verify sync, transitions, and readability.

## Stage 5 — YouTube Upload Metadata & Deliverables
Organize each project's `src/projects/<project>/content/` folder into tracked inputs vs. gitignored outputs:
- **Inputs (`content/assets/` — tracked in Git):** External images, B-roll `.mp4` clips, and project-specific media imported in TSX (shared cross-project SFX stay in `public/audio/`).
- **Outputs (`content/out/` — gitignored via `src/projects/*/content/out/`):** `<Project>.mp4` and `thumbnail*.png` (while working `stills/` and `parts/` stay in root `out/`).
- **Metadata (`content/metadata.md`):**
  - **Titles:** 2–3 high-CTR title options
  - **Description:** Hook, concise summary, chapter timestamps matching final scene timings, and links/resources
  - **Thumbnails (2–3 alternatives):** Minimal, high-contrast options (2–4 word curiosity hook + clean focal visual, suitable for YouTube Test & Compare) referencing `src/projects/<project>/content/out/thumbnail*.png` and `<Still>` IDs
  - **Tags:** Searchable keywords & hashtags
