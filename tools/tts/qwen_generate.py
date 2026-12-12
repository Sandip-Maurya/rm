"""
Generate voiceover WAV files using ElevenLabs (default) or Qwen/Qwen3-TTS on Hugging Face ZeroGPU.

Supports both:
1. File-based project config (`--config path/to/voice.json --scene 4` or `all`)
2. Direct one-off CLI flags (`--text "..." --out ...`)

Reads ELEVENLABS_API_KEY (or XI_API_KEY) and HF_TOKEN from the repository root .env (or environment).
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

import soundfile as sf
from dotenv import load_dotenv
from gradio_client import Client, handle_file

ROOT = Path(__file__).resolve().parent
REPO_ROOT = ROOT.parent.parent
DEFAULT_OUT = ROOT / "out" / "qwen-sample.wav"
DEFAULT_SPACE = "Qwen/Qwen3-TTS"
DEFAULT_ELEVENLABS_MODEL = "eleven_multilingual_v2"
DEFAULT_ELEVENLABS_SPEAKER = "Roger"
DEFAULT_QWEN_SPEAKER = "Ryan"

ELEVENLABS_KNOWN_VOICES = {
    "adam": "pNInz6obpgDQGcFmaJgB",
}

# Friendly aliases for the four English male voices shortlisted for voiceovers.
# IDs are resolved from the user's account or the public Voice Library at runtime;
# they are deliberately not hard-coded because library entries can change.
ELEVENLABS_RECOMMENDED_VOICES = {
    "aiden": "Aiden",
    "roger": "Roger",
    "aries": "Aries",
    "andrew": "Andrew",
}

CUSTOM_SPEAKERS = [
    "Aiden",
    "Dylan",
    "Eric",
    "Ono_anna",
    "Ryan",
    "Serena",
    "Sohee",
    "Uncle_fu",
    "Vivian",
]

SAMPLE_TEXT = (
    "Every growing app hits the same wall: one database, too much traffic. "
    "Let's add a Redis cache and a message queue to scale it cleanly."
)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate TTS audio via Qwen/Qwen3-TTS on Hugging Face ZeroGPU"
    )
    parser.add_argument(
        "scenes",
        nargs="*",
        help="Optional scene key(s) from --config (e.g. 4, 1 3 6, or all)",
    )
    parser.add_argument(
        "--config",
        type=Path,
        help="Path to a voice.json config file (defines instruct, speaker, out_dir, and scenes)",
    )
    parser.add_argument(
        "--scene",
        nargs="+",
        help="Scene key(s) from --config to generate (e.g. --scene 4, --scene 1 3 6, or --scene all)",
    )
    parser.add_argument(
        "--preview",
        action="store_true",
        help="Write to preview_dir/preview_<filename> instead of overwriting the live audio file",
    )
    parser.add_argument("--text", default=SAMPLE_TEXT, help="Text to speak (direct mode)")
    parser.add_argument("--text-file", type=Path, help="Read text from a UTF-8 file (direct mode)")
    parser.add_argument(
        "--mode",
        choices=["custom", "design", "clone"],
        default="custom",
        help="TTS mode: custom (preset speaker + instruct), design (voice description), or clone",
    )
    parser.add_argument(
        "--engine",
        choices=["elevenlabs", "qwen"],
        default=None,
        help="TTS engine: elevenlabs (default) or qwen (HF ZeroGPU)",
    )
    parser.add_argument(
        "--speaker",
        default=None,
        help="Speaker name or voice ID (ElevenLabs: Aiden, Roger, Aries, Andrew, Adam; Qwen: Dylan, Ryan)",
    )
    parser.add_argument(
        "--voice-id",
        default=None,
        help="Explicit ElevenLabs voice ID (overrides --speaker lookup)",
    )
    parser.add_argument(
        "--eleven-model",
        default=None,
        help=f"ElevenLabs model ID (default: {DEFAULT_ELEVENLABS_MODEL})",
    )
    parser.add_argument(
        "--instruct",
        default="Confident and energetic technology trainer speaking naturally to a YouTube and Insta audience. Clear and conversational pacing with crisp pronunciation and emphasis on numbers, important words/phrases.",
        help="Style instruction (custom mode) or voice description (design mode)",
    )
    parser.add_argument("--instruct-file", type=Path, help="Read style instruction from a UTF-8 file")
    parser.add_argument("--language", default="English", help="Language (default: English)")
    parser.add_argument(
        "--model-size",
        default="1.7B",
        choices=["0.6B", "1.7B"],
        help="Qwen3-TTS model size (default: 1.7B)",
    )
    parser.add_argument("--ref-audio", type=Path, help="Reference audio path (clone mode)")
    parser.add_argument("--ref-text", default="", help="Reference transcript (clone mode)")
    parser.add_argument("--xvector-only", action="store_true", help="Use x-vector only in clone mode")
    parser.add_argument("--space", default=DEFAULT_SPACE, help="HF Space ID (default: Qwen/Qwen3-TTS)")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT, help="Output WAV file path")
    parser.add_argument("--fps", type=int, default=30, help="Target Remotion FPS for frame count printout")

    # Optional sampling parameters (used only if targeting a modified Space fork)
    parser.add_argument("--no-sample", action="store_true", help="Disable main talker sampling (greedy)")
    parser.add_argument("--temperature", type=float, default=0.85, help="Main talker temperature")
    parser.add_argument("--top-k", type=int, default=50, help="Main talker top_k")
    parser.add_argument("--top-p", type=float, default=1.0, help="Main talker top_p")
    parser.add_argument("--repetition-penalty", type=float, default=1.05, help="Repetition penalty")
    parser.add_argument("--no-subtalker-sample", action="store_true", help="Disable subtalker sampling")
    parser.add_argument("--subtalker-temperature", type=float, default=0.85, help="Subtalker temperature")
    parser.add_argument("--subtalker-top-k", type=int, default=50, help="Subtalker top_k")
    parser.add_argument("--subtalker-top-p", type=float, default=1.0, help="Subtalker top_p")
    parser.add_argument("--max-new-tokens", type=int, default=1200, help="Max speech tokens")
    parser.add_argument("--seed", type=int, default=42, help="Fixed RNG seed (-1 for random)")
    return parser.parse_args()


def _resolve_path(p: str | Path) -> Path:
    path = Path(p)
    return path if path.is_absolute() else REPO_ROOT / path


def _add_speaker_to_filename(out_path: Path, speaker: str) -> Path:
    """Append the speaker name to a WAV filename, preserving its directory."""
    safe_speaker = "".join(
        char if char.isalnum() or char in "-_" else "_" for char in speaker.strip()
    ).strip("_-")
    if not safe_speaker:
        return out_path

    suffix = out_path.suffix or ".wav"
    stem = out_path.stem if out_path.suffix else out_path.name
    if stem.casefold().endswith(f"_{safe_speaker}".casefold()):
        return out_path if out_path.suffix else out_path.with_suffix(suffix)
    return out_path.with_name(f"{stem}_{safe_speaker}{suffix}")


def _load_text_or_file(inline: str | None, file_path: str | Path | None, base_dir: Path) -> str:
    if file_path:
        fp = Path(file_path)
        if not fp.is_absolute():
            fp = (base_dir / fp) if (base_dir / fp).exists() else (REPO_ROOT / fp)
        return fp.read_text(encoding="utf-8").strip()
    return (inline or "").strip()


def _generate_one(
    client: Client,
    *,
    space: str,
    mode: str,
    text: str,
    language: str,
    speaker: str,
    instruct: str,
    model_size: str,
    out_path: Path,
    fps: int,
    ref_audio: Path | None = None,
    ref_text: str = "",
    xvector_only: bool = False,
    sampling_kwargs: dict | None = None,
) -> None:
    # out_path = _add_speaker_to_filename(out_path, speaker)
    is_upstream = space.strip().lower() == "qwen/qwen3-tts"
    extra = {} if (is_upstream or not sampling_kwargs) else sampling_kwargs

    if mode == "custom":
        print(f"Generating [custom] speaker={speaker}, model={model_size} -> {out_path}...")
        audio_path, status = client.predict(
            text=text,
            language=language,
            speaker=speaker,
            instruct=instruct,
            model_size=model_size,
            **extra,
            api_name="/generate_custom_voice",
        )
    elif mode == "design":
        print(f"Generating [design] -> {out_path}...")
        audio_path, status = client.predict(
            text=text,
            language=language,
            voice_description=instruct,
            **extra,
            api_name="/generate_voice_design",
        )
    else:
        if not ref_audio or not ref_audio.exists():
            raise FileNotFoundError("Provide an existing --ref-audio file for clone mode.")
        if not ref_text:
            raise ValueError("Provide --ref-text matching --ref-audio for clone mode.")
        print(f"Generating [clone] ref={ref_audio.name}, model={model_size} -> {out_path}...")
        audio_path, status = client.predict(
            ref_audio=handle_file(str(ref_audio)),
            ref_text=ref_text,
            target_text=text,
            language=language,
            use_xvector_only=xvector_only,
            model_size=model_size,
            **extra,
            api_name="/generate_voice_clone",
        )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(audio_path, out_path)

    info = sf.info(str(out_path))
    duration = info.duration
    frames = round(duration * fps)
    print(f"Status: {status}")
    print(f"Saved:  {out_path}")
    print(f"Specs:  {info.samplerate} Hz | {duration:.2f}s | {frames} frames @ {fps}fps")


def _elevenlabs_request(url: str, api_key: str, payload: dict | None = None) -> bytes:
    headers = {"xi-api-key": api_key}
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            return resp.read()
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"ElevenLabs API error {exc.code} on {url}: {body}") from exc


def _elevenlabs_resolve_voice(api_key: str, speaker: str, voice_id: str | None = None) -> tuple[str, str]:
    """Resolve an ElevenLabs voice without silently selecting an unrelated result."""
    if voice_id:
        return voice_id, speaker

    raw = speaker.strip()
    if len(raw) >= 18 and raw.isalnum():
        return raw, raw

    target = raw.casefold()
    canonical = ELEVENLABS_RECOMMENDED_VOICES.get(target, raw)

    def exact_or_named_variant(items: list[dict]) -> tuple[str, str] | None:
        named = []
        for item in items:
            name = (item.get("name") or "").strip()
            lowered = name.casefold()
            if lowered == canonical.casefold():
                return item["voice_id"], name
            # Supports library display names such as "Alex - Swedish Deep & Youthful",
            # but never a loose substring match that could select another voice.
            if lowered.startswith(canonical.casefold() + " -"):
                named.append((item["voice_id"], name))
        return named[0] if len(named) == 1 else None

    # 1. Prefer voices already saved in the user's ElevenLabs account.
    voices_data = json.loads(
        _elevenlabs_request("https://api.elevenlabs.io/v1/voices", api_key).decode("utf-8")
    )
    voices = voices_data.get("voices", [])
    match = exact_or_named_variant(voices)
    if match:
        return match

    # 2. Search the public Voice Library. The API supports search + pagination;
    # require an exact name (or a unique "Name - description" variant).
    query = urllib.parse.urlencode({"search": canonical, "page_size": 100, "page": 0})
    shared_data = json.loads(
        _elevenlabs_request(f"https://api.elevenlabs.io/v1/shared-voices?{query}", api_key).decode("utf-8")
    )
    shared = shared_data.get("voices", [])
    match = exact_or_named_variant(shared)
    if match:
        return match

    # 3. Built-in known ID fallback (e.g. Adam).
    if target in ELEVENLABS_KNOWN_VOICES:
        return ELEVENLABS_KNOWN_VOICES[target], raw

    account_names = ", ".join((v.get("name") or "") for v in voices[:15]) or "none"
    library_names = ", ".join((v.get("name") or "") for v in shared[:10]) or "none"
    raise RuntimeError(
        f"ElevenLabs voice '{speaker}' was not found by exact name. "
        f"Account voices: {account_names}. Matching library results: {library_names}. "
        "Add the voice to your account or pass --voice-id explicitly."
    )


def _generate_one_elevenlabs(
    *,
    api_key: str,
    text: str,
    speaker: str,
    voice_id: str | None,
    model_id: str,
    out_path: Path,
    fps: int,
) -> None:
    resolved_id, resolved_name = _elevenlabs_resolve_voice(api_key, speaker, voice_id)
    # Keep filenames concise: use only the voice name, not its library description.
    filename_speaker = (resolved_name or speaker).split(" - ", 1)[0].strip()
    # out_path = _add_speaker_to_filename(out_path, filename_speaker)
    print(f"Generating [elevenlabs] voice={resolved_name} ({resolved_id}), model={model_id} -> {out_path}...")

    audio_bytes = _elevenlabs_request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{resolved_id}?output_format=mp3_44100_128",
        api_key,
        payload={
            "text": text,
            "model_id": model_id,
            "voice_settings": {
                "stability": 0.45,
                "similarity_boost": 0.78,
                "style": 0.25,
                "use_speaker_boost": True,
            },
        },
    )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp.write(audio_bytes)
        tmp_mp3 = Path(tmp.name)

    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp_mp3), "-ar", "44100", "-ac", "1", str(out_path)],
            check=True,
        )
    finally:
        tmp_mp3.unlink(missing_ok=True)

    info = sf.info(str(out_path))
    duration = info.duration
    frames = round(duration * fps)
    print(f"Saved:  {out_path}")
    print(f"Specs:  {info.samplerate} Hz | {duration:.2f}s | {frames} frames @ {fps}fps")


def main() -> None:
    args = parse_args()
    load_dotenv(REPO_ROOT / ".env")

    sampling_kwargs = {
        "do_sample": not args.no_sample,
        "temperature": args.temperature,
        "top_k": args.top_k,
        "top_p": args.top_p,
        "repetition_penalty": args.repetition_penalty,
        "subtalker_dosample": not args.no_subtalker_sample,
        "subtalker_temperature": args.subtalker_temperature,
        "subtalker_top_k": args.subtalker_top_k,
        "subtalker_top_p": args.subtalker_top_p,
        "max_new_tokens": args.max_new_tokens,
        "seed": args.seed,
    }

    if args.config:
        cfg_path = _resolve_path(args.config)
        cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
        cfg_dir = cfg_path.parent

        engine = args.engine or cfg.get("engine") or "elevenlabs"
        space = cfg.get("space", args.space)
        mode = cfg.get("mode", args.mode)
        model_size = cfg.get("model_size", args.model_size)
        eleven_model = args.eleven_model or cfg.get("elevenlabs_model", DEFAULT_ELEVENLABS_MODEL)
        language = cfg.get("language", args.language)
        fps = int(cfg.get("fps", args.fps))
        base_instruct = _load_text_or_file(cfg.get("instruct"), cfg.get("instruct_file"), cfg_dir)
        out_dir = _resolve_path(cfg["out_dir"])
        preview_dir = _resolve_path(cfg.get("preview_dir", "tools/tts/out"))
        scenes: dict = cfg.get("scenes", {})

        default_speaker = (
            cfg.get("qwen_speaker", cfg.get("speaker", DEFAULT_QWEN_SPEAKER))
            if engine == "qwen"
            else cfg.get("speaker", DEFAULT_ELEVENLABS_SPEAKER)
        )
        speaker = args.speaker or default_speaker

        requested = args.scene or args.scenes or ["all"]
        if len(requested) == 1 and requested[0].lower() == "all":
            keys = list(scenes.keys())
        else:
            keys = requested
            missing = [k for k in keys if k not in scenes]
            if missing:
                raise KeyError(f"Scene(s) {missing} not found in {cfg_path}. Available: {list(scenes.keys())}")

        if engine == "elevenlabs":
            api_key = os.getenv("ELEVENLABS_API_KEY") or os.getenv("XI_API_KEY")
            if not api_key:
                raise RuntimeError(
                    f"ELEVENLABS_API_KEY not found in environment or {REPO_ROOT / '.env'}. "
                    "Add ELEVENLABS_API_KEY=... to .env first, or pass --engine qwen."
                )
            for key in keys:
                sc = scenes[key]
                text = _load_text_or_file(sc.get("text"), sc.get("text_file"), cfg_dir)
                filename = sc["out"]
                out_path = (preview_dir / f"preview_{filename}") if args.preview else (out_dir / filename)
                _generate_one_elevenlabs(
                    api_key=api_key,
                    text=text,
                    speaker=args.speaker or sc.get("speaker", speaker),
                    voice_id=args.voice_id or sc.get("voice_id") or cfg.get("voice_id"),
                    model_id=sc.get("elevenlabs_model", eleven_model),
                    out_path=out_path,
                    fps=fps,
                )
            return

        token = os.getenv("HF_TOKEN") or os.getenv("HF_WRITE_TOKEN")
        if not token:
            raise RuntimeError(
                f"HF_TOKEN not found in environment or {REPO_ROOT / '.env'}. "
                "Add HF_TOKEN=hf_... to .env first."
            )

        print(f"Connecting to {space} (config={cfg_path.name}, scenes={keys})...")
        client = Client(space, token=token)

        for key in keys:
            sc = scenes[key]
            text = _load_text_or_file(sc.get("text"), sc.get("text_file"), cfg_dir)
            instruct = _load_text_or_file(
                sc.get("instruct", base_instruct), sc.get("instruct_file"), cfg_dir
            )
            filename = sc["out"]
            out_path = (preview_dir / f"preview_{filename}") if args.preview else (out_dir / filename)
            _generate_one(
                client,
                space=space,
                mode=sc.get("mode", mode),
                text=text,
                language=sc.get("language", language),
                speaker=args.speaker or sc.get("qwen_speaker", sc.get("speaker", speaker)),
                instruct=instruct,
                model_size=sc.get("model_size", model_size),
                out_path=out_path,
                fps=fps,
                sampling_kwargs=sampling_kwargs,
            )
        return

    # Direct single-clip CLI mode
    engine = args.engine or "elevenlabs"
    text = _load_text_or_file(args.text, args.text_file, Path.cwd())

    if engine == "elevenlabs":
        api_key = os.getenv("ELEVENLABS_API_KEY") or os.getenv("XI_API_KEY")
        if not api_key:
            raise RuntimeError(
                f"ELEVENLABS_API_KEY not found in environment or {REPO_ROOT / '.env'}. "
                "Add ELEVENLABS_API_KEY=... to .env first, or pass --engine qwen."
            )
        _generate_one_elevenlabs(
            api_key=api_key,
            text=text,
            speaker=args.speaker or DEFAULT_ELEVENLABS_SPEAKER,
            voice_id=args.voice_id,
            model_id=args.eleven_model or DEFAULT_ELEVENLABS_MODEL,
            out_path=_resolve_path(args.out),
            fps=args.fps,
        )
        return

    token = os.getenv("HF_TOKEN") or os.getenv("HF_WRITE_TOKEN")
    if not token:
        raise RuntimeError(
            f"HF_TOKEN not found in environment or {REPO_ROOT / '.env'}. "
            "Add HF_TOKEN=hf_... to .env first."
        )
    instruct = _load_text_or_file(args.instruct, args.instruct_file, Path.cwd())
    print(f"Connecting to {args.space} (HF token loaded)...")
    client = Client(args.space, token=token)
    _generate_one(
        client,
        space=args.space,
        mode=args.mode,
        text=text,
        language=args.language,
        speaker=args.speaker or DEFAULT_QWEN_SPEAKER,
        instruct=instruct,
        model_size=args.model_size,
        out_path=_resolve_path(args.out),
        fps=args.fps,
        ref_audio=args.ref_audio,
        ref_text=args.ref_text,
        xvector_only=args.xvector_only,
        sampling_kwargs=sampling_kwargs,
    )


if __name__ == "__main__":
    main()
