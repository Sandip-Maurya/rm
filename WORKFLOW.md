# Video Production Workflow

Every real video project in this repository follows a 5-stage reviewable pipeline so you can validate voice, pacing, and visuals before rendering the final MP4.

---

## Stage 1 — Visual Style & Practice Selection
1. Review existing motion katas in `src/practices/` (`practice-01` through `practice-56`) to pick reusable patterns (e.g. `CodeHighlighter`, `WordByWord`, `Keypad/ScreenWipe`, `LeaderboardRankSwap`, `RateGate`, `WorkerCluster`, `HttpInspector`).
2. Identify if any new visual mechanic, UI mockup, or icon set (`lucide-react`, `react-icons`) is needed before starting the project.
3. Lock target format (`1920x1080` 16:9 full video vs. `1080x1920` 9:16 Shorts/Reels) and FPS (`30`).
4. **Brainstorm with a text/ASCII layout & "Less is More" check:** Sketch each beat's spatial layout in plain text/ASCII before coding. Strip competing HUDs, extra badges, and dense sublabels so each beat carries **one clear focal idea** with low cognitive load (reserving denser visuals only for focused external screenshots or B-roll clips).
5. **Space utilization & breathing room (without clutter):** In `1080×1920` Shorts, distribute focal elements across the full usable `SAFE_ZONE` (`top: 120` down to `~1430–1590`, leaving `bottom: 330` and `right: 125` clear for YouTube Shorts subscription/title/action UI). Avoid leaving 40–50% empty space at the bottom; fill the frame cleanly using generous vertical gaps between rows/cards, extended moving dotted connectors, and a clean bottom summary pill—never by adding extra widgets or increasing cognitive load.
6. **Text contrast, thickness & phone-first sizing:**
   - **Readable sizes:**
     - **9:16 Shorts (`1080×1920`):** `~68–84px` hero headlines, `>= 30–36px` card/node labels, `>= 26–30px` badges/pills.
     - **16:9 Full Videos (`1920×1080`):** Because 16:9 scales down `~2.4×` in phone landscape and `~5×` in phone portrait, use `~82–100px` hero headlines (max 2 short lines), `>= 38–46px` card/diagram titles, `>= 36–46px` quotes/body/focused code, and `>= 28–34px` badges/kickers/captions (**hard floor `28px` — never render text below `28px`**).
     - **If an element forces smaller text, drop micro-subtitles, split beats, or simplify the element rather than shrinking the font.**
   - **Balanced font thickness:** Reserve `fontWeight: 700` (`letterSpacing: -0.02em`) for `68–84px` hero headlines, and use **`fontWeight: 600`** (`letterSpacing: -0.01em`) on `30–36px` card/node labels so system fallbacks (like Windows `Segoe UI`) stay crisp instead of looking overly thick/"fatty".
   - **High-contrast text colors:** Keep saturated status colors (`#F43F5E`, `#10B981`, `#F59E0B`, `#38BDF8`) for **borders, icons, and dark pill frames**, and render card/badge text in `#F8FAFC` or bright pastel tints (`#FDA4AF`, `#6EE7B7`, `#FDE68A`, `#7DD3FC`, `#CBD5E1`) over rich dark interiors (`#0F172A`, `#151F36`, `#260E18`, `#0B2922`, `#261C0A`) with subtle backdrop glow (`<= 14%`) so text never looks washed out or bloomed.
   - **Styling reference templates:** Follow [practice-54-rate-gate](src/practices/practice-54-rate-gate/RateGate.tsx), [practice-55-worker-cluster](src/practices/practice-55-worker-cluster/WorkerCluster.tsx), and [practice-56-http-inspector](src/practices/practice-56-http-inspector/HttpInspector.tsx) as the canonical text-contrast, weight, and spacing benchmarks.

## Stage 2 — Script, Scene Template Plan & Voiceover (Manual Review Gate #1)
1. **Draft config (`voice.json` only) + Scene Template Plan:** Author the narration, voice preset, and director-style `instruct` in `src/projects/<project>/content/voice.json` (plus optional `content/voiceover-script.md`). Use natural spoken English (spell out symbols/acronyms like `dot`, `from`, `try, except`, `D-T-A-A`, `O-S error`, `A-P-I` for clean TTS pronunciation).
   * **Per-scene practice/template map:** Alongside `voice.json`, explicitly list which existing `src/practices/` kata or existing project template/component each scene will reuse—or where a new custom design/template is proposed—so visual choices are reviewed before building Stage 3 stills.
   * **Semantic scenes (~30–60s, full 16:9 videos):** Keep each scene in `voice.json` as a clean semantic unit.
   * **Single-shot Shorts/Reels (`<90s`, 9:16):** Configure **one continuous `voiceover.wav`** rather than per-scene clips—multiple independent Qwen3-TTS calls drift in pitch, speed, and timbre. Use **Director-Style Prompting** in `instruct` + natural conversational `text` (~105–125 words for `50–65s` runtime), then derive exact scene cut frames from pause gaps in the WAV.
   * **Director-Style Prompting (`instruct` format):** See [top-github-repos-part2-short/content/voice.json](src/projects/top-github-repos-part2-short/content/voice.json) (and [python-underscore-short/content/voice.json](src/projects/python-underscore-short/content/voice.json)):
     - **Voice & baseline:** `speaker: "Dylan"`, `model_size: "1.7B"`, natural contractions (`it's`), em-dashes (`—`) / ellipses (`...`) for breath beats—avoid generic one-liners like *"energetic tech trainer"*.
     - **Beat-by-beat `\n\n` blocks:** Break `instruct` into separate paragraphs per section with concrete pitch, pause, tone, and emphasis cues tied **verbatim** to quoted phrases in `text` (always re-sync quotes when editing `text`).
     - **Closing guardrails:** End `instruct` with global pacing and anti-drift constraints (e.g., *"Maintain brisk pacing throughout, with short natural pauses only. Vary pitch naturally. Never sound monotonous, sleepy, or excessively theatrical."*).
2. **User-owned generation & fine-tuning:** Stop after delivering `voice.json` and let the user generate the audio, fine-tune the script or `instruct`, and confirm once `voiceover.wav` (or scene WAVs) are finalized. Run from the repository root using `uv` (the script automatically loads `HF_TOKEN` from the root `.env` file, or you can pass `--env-file .env`):
   ```powershell
   uv run --project tools/tts python tools/tts/qwen_generate.py --config src/projects/<project>/content/voice.json --scene all
   ```
   *(Add `--preview` to write to `tools/tts/out/` before overwriting live files in `public/audio/<project>/`.)*
3. **Handoff to build:** Once the user confirms the voiceover is ready, measure WAV durations and pause midpoints (`ffmpeg silencedetect`) to lock exact frame durations (`duration * fps + buffer`) and sync animation cues to the actual spoken timestamps.

## Stage 3 — Scene Stills (Review Gate #2)
1. Build modular per-scene compositions (`Part01`..`Part0N`) plus the master composition in `src/roots/ProjectsRoot.tsx`, wiring exact frame durations from the reviewed audio (`duration * fps + buffer`) and syncing animation cues to spoken segments.
2. Render representative scene stills (`.\node_modules\.bin\remotion.exe still src/remotion-index.ts <CompositionId> <out.png> --frame=<frame>`) into `out/stills/<project>/` (working cache). Skip thumbnail creation during Stage 3.
3. **Review scene stills** (via direct clickable image links in chat—no separate review doc needed) for typography, phone readability, contrast, layout balance, and safe zones before rendering video.

## Stage 4 — Final Video Render (User-Owned Unless Explicitly Requested)
1. Add subtle SFX hits/transitions per scene and verify `0` TypeScript errors in the active project files.
2. **Do NOT render MP4 video automatically:** Stop after Stage 3 stills/revisions and share the Remotion Studio preview & render commands (`bun run remotion:studio` / `remotion.exe render ...`) so the user can either request scene improvements, preview in Studio, or explicitly ask to render.
3. **When explicitly asked to render:** Render individual sub-videos (`out/parts/<project>/scene01.mp4` .. `scene0N.mp4`) as working parts so any later revision only re-renders the changed scene, then stitch with `ffmpeg -f concat -c copy` directly into `src/projects/<project>/content/out/<Project>.mp4`, and watch/verify the stitched MP4 (`read_file` / `ffprobe`).

## Stage 5 — Thumbnails, YouTube Metadata & Deliverables
Organize each project's `src/projects/<project>/content/` folder into tracked inputs vs. gitignored outputs:
- **Inputs (`content/assets/` — tracked in Git):** External images, B-roll `.mp4` clips, and project-specific media imported in TSX (shared cross-project SFX stay in `public/audio/`).
- **Outputs (`content/out/` — gitignored via `src/projects/*/content/out/`):** `<Project>.mp4` and `thumbnail*.png` (while working `stills/` and `parts/` stay in root `out/`).
- **Thumbnails (2–3 alternatives):** Build and render final `<Still>` options (`thumbnail.png`, `thumbnail_alt2.png`, ...) into `src/projects/<project>/content/out/` once the video is ready.
- **Thumbnail Design Guidelines:**
   - **Lead with one strong hook:** Make the main headline the most prominent element. Use short, punchy wording that sparks curiosity or communicates a compelling benefit.
   - **Keep the composition simple:** Use one dominant visual or focal element. Avoid unnecessary icons, decorations, UI elements, and competing details.
   - **Create visual curiosity:** Give viewers a reason to pause and wonder what the video reveals. Use contrast, visual storytelling, or an intriguing before-and-after where relevant.
   - **Communicate value quickly:** Make it clear what viewers will learn, discover, solve, or gain. Prioritize the central idea over excessive explanation.
   - **Use purposeful contrast and color:** Apply strong contrast to improve readability. Use colors strategically to reinforce meaning, emotion, or the difference between a problem and its solution.
   - **Prioritize readability at small sizes:** Use bold, large typography and clear shapes. Ensure the thumbnail remains understandable on a mobile screen.
   - **Maintain clean spacing:** Give important elements enough breathing room. Keep key text and visuals within safe areas, away from platform UI overlays.
   **Overall goal:** Make the thumbnail feel bold but uncluttered, intriguing but not confusing, and valuable without revealing everything. It should communicate one compelling idea in a split second and make viewers want to know more.

- **Metadata (`content/metadata.md`):**
  - **Titles:** 2–3 high-CTR title options
  - **Description:** Hook, concise summary, chapter timestamps matching final scene timings, and links/resources
  - **Thumbnail references:** Note `src/projects/<project>/content/out/thumbnail*.png` and `<Still>` IDs
  - **Tags:** Searchable keywords & hashtags
