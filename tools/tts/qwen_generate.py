"""
Generate voiceover WAV files using Qwen/Qwen3-TTS on Hugging Face ZeroGPU.

Supports both:
1. File-based project config (`--config path/to/voice.json --scene 4` or `all`)
2. Direct one-off CLI flags (`--text "..." --out ...`)

Reads HF_TOKEN from the repository root .env (or environment) so HF Pro
priority queue and ZeroGPU quota are used automatically.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
from pathlib import Path

import soundfile as sf
from dotenv import load_dotenv
from gradio_client import Client, handle_file

ROOT = Path(__file__).resolve().parent
REPO_ROOT = ROOT.parent.parent
DEFAULT_OUT = ROOT / "out" / "qwen-sample.wav"
DEFAULT_SPACE = "Qwen/Qwen3-TTS"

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
        "--speaker",
        default="Ryan",
        choices=CUSTOM_SPEAKERS,
        help="Preset speaker for custom mode (default: Ryan)",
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


def main() -> None:
    args = parse_args()
    load_dotenv(REPO_ROOT / ".env")
    token = os.getenv("HF_TOKEN") or os.getenv("HF_WRITE_TOKEN")
    if not token:
        raise RuntimeError(
            f"HF_TOKEN not found in environment or {REPO_ROOT / '.env'}. "
            "Add HF_TOKEN=hf_... to .env first."
        )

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

        space = cfg.get("space", args.space)
        mode = cfg.get("mode", args.mode)
        speaker = cfg.get("speaker", args.speaker)
        model_size = cfg.get("model_size", args.model_size)
        language = cfg.get("language", args.language)
        fps = int(cfg.get("fps", args.fps))
        base_instruct = _load_text_or_file(cfg.get("instruct"), cfg.get("instruct_file"), cfg_dir)
        out_dir = _resolve_path(cfg["out_dir"])
        preview_dir = _resolve_path(cfg.get("preview_dir", "tools/tts/out"))
        scenes: dict = cfg.get("scenes", {})

        requested = args.scene or args.scenes or ["all"]
        if len(requested) == 1 and requested[0].lower() == "all":
            keys = list(scenes.keys())
        else:
            keys = requested
            missing = [k for k in keys if k not in scenes]
            if missing:
                raise KeyError(f"Scene(s) {missing} not found in {cfg_path}. Available: {list(scenes.keys())}")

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
                speaker=sc.get("speaker", speaker),
                instruct=instruct,
                model_size=sc.get("model_size", model_size),
                out_path=out_path,
                fps=fps,
                sampling_kwargs=sampling_kwargs,
            )
        return

    # Direct single-clip CLI mode
    text = _load_text_or_file(args.text, args.text_file, Path.cwd())
    instruct = _load_text_or_file(args.instruct, args.instruct_file, Path.cwd())
    print(f"Connecting to {args.space} (HF token loaded)...")
    client = Client(args.space, token=token)
    _generate_one(
        client,
        space=args.space,
        mode=args.mode,
        text=text,
        language=args.language,
        speaker=args.speaker,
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
