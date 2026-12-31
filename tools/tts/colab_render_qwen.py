"""
Reusable Headless Qwen3-TTS GPU Runner for Google Colab CLI
===========================================================
Reads a project `voice.json` config, loads the matching Qwen3-TTS checkpoint
on CUDA (auto-selecting float16/sdpa on T4 and bfloat16/sdpa on L4/A100),
supports high-fidelity `1.7B-Base` in-context voice cloning (cached prompt,
sentence-boundary chunking, silence trimming, disciplined sampling, and optional
subtle FFmpeg broadcast polish), writes 16-bit PCM WAVs + `manifest.json`, and
zips outputs to `--zip-out` for single-shot download.

Usage on Colab VM:
  python3 /content/colab_render_qwen.py \
    --config /content/voice.json \
    --scenes all \
    --out-dir /content/tts_out \
    --zip-out /content/tts_out.zip
"""

from __future__ import annotations

import argparse
import inspect
import json
import os
import re
import shutil
import subprocess
import time
import zipfile
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf
import torch # type:ignore

DEFAULT_SAMPLING = {
    "temperature": 0.8,
    "top_p": 0.9,
    "top_k": 50,
    "repetition_penalty": 1.05,
    "subtalker_temperature": 0.8,
    "max_new_tokens": 1500,
}

SENTENCE_SPLIT_RE = re.compile(r"(?<=[.!?])\s+")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Headless Qwen3-TTS Colab GPU runner")
    parser.add_argument("--config", type=Path, required=True, help="Path to voice.json")
    parser.add_argument(
        "--scenes",
        nargs="+",
        default=["all"],
        help="Scene key(s) to render, or 'all'",
    )
    parser.add_argument(
        "--preview",
        action="store_true",
        help="Prefix output filenames with 'preview_'",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=Path("/content/tts_out"),
        help="Directory to write generated WAV files",
    )
    parser.add_argument(
        "--zip-out",
        type=Path,
        default=Path("/content/tts_out.zip"),
        help="Output zip archive path containing WAVs and manifest.json",
    )
    parser.add_argument("--speaker", default=None, help="Override speaker preset")
    parser.add_argument(
        "--model-size",
        default=None,
        choices=["0.6B", "1.7B"],
        help="Override model size",
    )
    parser.add_argument(
        "--seed",
        type=int,
        default=None,
        help="Override RNG seed (-1 disables fixed seeding)",
    )
    parser.add_argument(
        "--ref-audio",
        type=Path,
        default=None,
        help="Override reference audio file path (clone mode)",
    )
    parser.add_argument(
        "--ref-text-file",
        type=Path,
        default=None,
        help="Override reference transcript UTF-8 text file (clone mode)",
    )
    parser.add_argument(
        "--x-vector-only",
        action="store_true",
        help="Use x-vector embedding only in clone mode (less expressive)",
    )
    return parser.parse_args()


def pick_device_and_dtype() -> tuple[str, torch.dtype, str | None]:
    if not torch.cuda.is_available():
        print("QWEN_DEVICE: cpu | dtype=float32", flush=True)
        return "cpu", torch.float32, None

    major, minor = torch.cuda.get_device_capability(0)
    gpu_name = torch.cuda.get_device_name(0)
    if major >= 8:
        dtype = torch.bfloat16
    else:
        # Tesla T4 (sm_75) works best with float16 + PyTorch SDPA (no flash-attn build needed).
        dtype = torch.float16
    print(
        f"QWEN_DEVICE: cuda ({gpu_name}, sm_{major}{minor}) | dtype={dtype} | attn=sdpa",
        flush=True,
    )
    return "cuda:0", dtype, "sdpa"


def resolve_model_id(mode: str, model_size: str) -> str:
    if mode == "custom":
        return f"Qwen/Qwen3-TTS-12Hz-{model_size}-CustomVoice"
    if mode == "design":
        return "Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign"
    return f"Qwen/Qwen3-TTS-12Hz-{model_size}-Base"


def load_model(
    model_cls: Any,
    model_id: str,
    device: str,
    dtype: torch.dtype,
    attn_impl: str | None,
) -> Any:
    t0 = time.time()
    print(f"QWEN_LOAD_START: {model_id}", flush=True)

    sig_params = set(inspect.signature(model_cls.from_pretrained).parameters.keys())
    kwargs: dict[str, Any] = {"device_map": device}
    if "dtype" in sig_params:
        kwargs["dtype"] = dtype
    else:
        kwargs["torch_dtype"] = dtype
    if attn_impl and "attn_implementation" in sig_params:
        kwargs["attn_implementation"] = attn_impl

    try:
        model = model_cls.from_pretrained(model_id, **kwargs)
    except TypeError:
        fallback_kwargs: dict[str, Any] = {"device_map": device, "torch_dtype": dtype}
        model = model_cls.from_pretrained(model_id, **fallback_kwargs)
    except Exception as exc:
        if attn_impl:
            print(f"QWEN_ATTN_FALLBACK: retrying without attn_implementation ({exc})", flush=True)
            kwargs.pop("attn_implementation", None)
            model = model_cls.from_pretrained(model_id, **kwargs)
        else:
            raise

    print(f"QWEN_LOAD_DONE: {model_id} in {time.time() - t0:.1f}s", flush=True)
    return model


def load_text_or_file(
    inline: str | None,
    file_path: str | Path | None,
    cfg_dir: Path,
) -> str:
    if file_path:
        fp = Path(file_path)
        if not fp.is_absolute():
            fp = cfg_dir / fp
        return fp.read_text(encoding="utf-8").strip()
    return (inline or "").strip()


def apply_seed(seed: int) -> None:
    if seed >= 0:
        torch.manual_seed(seed)
        if torch.cuda.is_available():
            torch.cuda.manual_seed_all(seed)


def chunk_text(text: str, max_words: int) -> list[str]:
    clean = " ".join(text.strip().split())
    if not clean:
        return []
    if max_words <= 0 or len(clean.split()) <= max_words:
        return [clean]

    sentences = [s.strip() for s in SENTENCE_SPLIT_RE.split(clean) if s.strip()]
    if len(sentences) <= 1:
        return [clean]

    chunks: list[str] = []
    current: list[str] = []
    current_words = 0
    for sentence in sentences:
        words = len(sentence.split())
        if current and current_words + words > max_words:
            chunks.append(" ".join(current))
            current = [sentence]
            current_words = words
        else:
            current.append(sentence)
            current_words += words
    if current:
        chunks.append(" ".join(current))
    return chunks


def trim_and_fade(
    wav: np.ndarray,
    sr: int,
    threshold: float = 0.004,
    pad_ms: int = 40,
    fade_ms: int = 8,
) -> np.ndarray:
    arr = np.asarray(wav, dtype=np.float32).squeeze()
    if arr.ndim != 1 or arr.size == 0:
        return arr

    idx = np.flatnonzero(np.abs(arr) > threshold)
    if idx.size == 0:
        return arr

    pad = int(sr * pad_ms / 1000)
    start = max(0, int(idx[0]) - pad)
    end = min(arr.size, int(idx[-1]) + pad + 1)
    trimmed = arr[start:end].copy()

    fade = min(int(sr * fade_ms / 1000), trimmed.size // 4)
    if fade > 1:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        trimmed[:fade] *= ramp
        trimmed[-fade:] *= ramp[::-1]
    return trimmed


def filter_supported_kwargs(fn: Any, candidate: dict[str, Any]) -> dict[str, Any]:
    try:
        sig = inspect.signature(fn)
    except (TypeError, ValueError):
        return {}
    has_var_kw = any(
        p.kind == inspect.Parameter.VAR_KEYWORD for p in sig.parameters.values()
    )
    if has_var_kw:
        return dict(candidate)
    return {k: v for k, v in candidate.items() if k in sig.parameters}


def polish_wav(wav_path: Path, speed: float = 1.0, target_sr: int = 48000) -> bool:
    if shutil.which("ffmpeg") is None:
        print("QWEN_POLISH_SKIP: ffmpeg not found", flush=True)
        return False
    tmp_path = wav_path.with_name(f"{wav_path.stem}.polish.wav")
    filters: list[str] = []
    if abs(speed - 1.0) > 1e-3:
        clamped = max(0.5, min(2.0, float(speed)))
        filters.append(f"atempo={clamped:.4f}")
    filters.extend(
        [
            "highpass=f=75",
            "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120",
            "loudnorm=I=-16:TP=-1.5:LRA=11",
        ]
    )
    af = ",".join(filters)
    res = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(wav_path),
            "-af",
            af,
            "-ar",
            str(target_sr),
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(tmp_path),
        ],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0 or not tmp_path.exists() or tmp_path.stat().st_size == 0:
        print(f"QWEN_POLISH_WARN: failed ({res.stderr[-200:]})", flush=True)
        tmp_path.unlink(missing_ok=True)
        return False
    shutil.move(str(tmp_path), str(wav_path))
    return True


def call_with_safe_kwargs(fn: Any, base_kwargs: dict[str, Any], extra_kwargs: dict[str, Any]) -> Any:
    filtered = filter_supported_kwargs(fn, extra_kwargs)
    if filtered:
        try:
            return fn(**base_kwargs, **filtered)
        except TypeError as exc:
            print(f"QWEN_KWARGS_FALLBACK: retrying without sampling kwargs ({exc})", flush=True)
    return fn(**base_kwargs)


def main() -> None:
    args = parse_args()
    cfg_path = args.config.resolve()
    cfg_dir = cfg_path.parent
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))

    scenes: dict[str, dict[str, Any]] = cfg.get("scenes", {})
    if not scenes:
        raise ValueError(f"No scenes found in {cfg_path}")

    requested = args.scenes
    if len(requested) == 1 and requested[0].strip().lower() == "all":
        keys = list(scenes.keys())
    else:
        keys = [k.strip() for part in requested for k in part.split(",") if k.strip()]
        missing = [k for k in keys if k not in scenes]
        if missing:
            raise KeyError(
                f"Scene(s) {missing} not found in {cfg_path}. Available: {list(scenes.keys())}"
            )

    base_mode = str(cfg.get("mode", "custom"))
    base_speaker = args.speaker or str(cfg.get("speaker", "Dylan"))
    base_model_size = args.model_size or str(cfg.get("model_size", "1.7B"))
    base_language = str(cfg.get("language", "English"))
    base_instruct = str(cfg.get("instruct", "")).strip()
    base_seed = args.seed if args.seed is not None else int(cfg.get("seed", 42))
    base_x_vector_only = bool(args.x_vector_only or cfg.get("x_vector_only", False))
    base_ref_audio = str(args.ref_audio) if args.ref_audio else cfg.get("ref_audio")
    base_ref_text = load_text_or_file(
        cfg.get("ref_text"),
        args.ref_text_file or cfg.get("ref_text_file"),
        cfg_dir,
    )
    default_chunk = 45 if base_mode == "clone" else 0
    max_chunk_words = int(cfg.get("max_chunk_words", default_chunk))
    chunk_gap_sec = float(cfg.get("chunk_gap_sec", 0.26))
    do_polish = bool(cfg.get("polish", True))
    base_speed = float(cfg.get("speed", 1.0))
    batch_cfg = cfg.get("batch_chunks", "auto")
    cfg_sampling = cfg.get("sampling") if isinstance(cfg.get("sampling"), dict) else {}
    base_sampling = {**DEFAULT_SAMPLING, **cfg_sampling}
    fps = int(cfg.get("fps", 30))

    out_dir = args.out_dir.resolve()
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    from qwen_tts import Qwen3TTSModel  #type:ignore

    device, dtype, attn_impl = pick_device_and_dtype()
    vram_gib = 0.0
    if torch.cuda.is_available():
        vram_gib = torch.cuda.get_device_properties(0).total_memory / (1024**3)
    if isinstance(batch_cfg, bool):
        use_batch_chunks = batch_cfg
    else:
        use_batch_chunks = torch.cuda.is_available() and vram_gib >= 20.0
    print(
        f"QWEN_BATCH_MODE: enabled={use_batch_chunks} (cfg={batch_cfg}, vram={vram_gib:.1f} GiB)",
        flush=True,
    )
    model_cache: dict[str, Any] = {}
    clone_prompt_cache: dict[tuple[str, str, bool], Any] = {}
    manifest_items: list[dict[str, Any]] = []
    t_total = time.time()

    for key in keys:
        sc = scenes[key]
        mode = str(sc.get("mode", base_mode))
        model_size = args.model_size or str(sc.get("model_size", base_model_size))
        speaker = args.speaker or str(sc.get("qwen_speaker", sc.get("speaker", base_speaker)))
        language = str(sc.get("language", base_language))
        seed = args.seed if args.seed is not None else int(sc.get("seed", base_seed))
        text = load_text_or_file(sc.get("text"), sc.get("text_file"), cfg_dir)
        instruct = load_text_or_file(
            sc.get("instruct", base_instruct),
            sc.get("instruct_file"),
            cfg_dir,
        )
        scene_sampling = sc.get("sampling") if isinstance(sc.get("sampling"), dict) else {}
        sampling_kwargs = {**base_sampling, **scene_sampling}
        scene_max_chunk = int(sc.get("max_chunk_words", max_chunk_words))
        scene_gap_sec = float(sc.get("chunk_gap_sec", chunk_gap_sec))
        scene_speed = float(sc.get("speed", base_speed))
        filename = str(sc["out"])
        if args.preview and not filename.startswith("preview_"):
            filename = f"preview_{filename}"

        model_id = resolve_model_id(mode, model_size)
        if model_id not in model_cache:
            model_cache[model_id] = load_model(
                Qwen3TTSModel, model_id, device, dtype, attn_impl
            )
        model = model_cache[model_id]

        chunks = chunk_text(text, scene_max_chunk) if mode == "clone" else [text]
        t0 = time.time()
        print(
            f"QWEN_GEN_START: scene={key} mode={mode} model={model_size} "
            f"chunks={len(chunks)} seed={seed} out={filename}",
            flush=True,
        )

        prompt_obj: Any = None
        ref_audio_resolved: str | None = None
        ref_text_resolved = ""
        x_vec = bool(sc.get("x_vector_only", base_x_vector_only))
        if mode == "clone":
            raw_ref = str(args.ref_audio) if args.ref_audio else sc.get("ref_audio", base_ref_audio)
            if not raw_ref:
                raise ValueError(f"Scene {key} uses clone mode without ref_audio.")
            ref_path = Path(raw_ref)
            if not ref_path.is_absolute():
                ref_path = cfg_dir / ref_path
            ref_audio_resolved = str(ref_path.resolve())
            if not Path(ref_audio_resolved).exists():
                raise FileNotFoundError(f"Reference audio not found: {ref_audio_resolved}")

            if sc.get("ref_text") or sc.get("ref_text_file"):
                ref_text_resolved = load_text_or_file(
                    sc.get("ref_text"), sc.get("ref_text_file"), cfg_dir
                )
            else:
                ref_text_resolved = base_ref_text

            if not x_vec and not ref_text_resolved:
                raise ValueError(
                    f"Scene {key} uses clone mode with x_vector_only=False but ref_text is empty."
                )

            cache_key = (ref_audio_resolved, ref_text_resolved, x_vec)
            if hasattr(model, "create_voice_clone_prompt"):
                if cache_key not in clone_prompt_cache:
                    t_prompt = time.time()
                    print(
                        f"QWEN_CLONE_PROMPT: ref={Path(ref_audio_resolved).name} "
                        f"x_vector_only={x_vec} ref_words={len(ref_text_resolved.split())}",
                        flush=True,
                    )
                    clone_prompt_cache[cache_key] = model.create_voice_clone_prompt(
                        ref_audio=ref_audio_resolved,
                        ref_text=ref_text_resolved if not x_vec else None,
                        x_vector_only_mode=x_vec,
                    )
                    print(
                        f"QWEN_CLONE_PROMPT_DONE: in {time.time() - t_prompt:.1f}s",
                        flush=True,
                    )
                prompt_obj = clone_prompt_cache[cache_key]

        pieces: list[np.ndarray] = []
        sample_rate = 24000
        batched_done = False

        if mode == "clone" and len(chunks) > 1 and use_batch_chunks:
            try:
                apply_seed(seed)
                print(
                    f"QWEN_BATCH: scene={key} chunks={len(chunks)} (batched GPU pass)",
                    flush=True,
                )
                if prompt_obj is not None:
                    batch_base_kw: dict[str, Any] = {
                        "text": chunks,
                        "language": [language] * len(chunks),
                        "voice_clone_prompt": prompt_obj,
                    }
                else:
                    batch_base_kw = {
                        "text": chunks,
                        "language": [language] * len(chunks),
                        "ref_audio": ref_audio_resolved,
                        "ref_text": ref_text_resolved if not x_vec else None,
                        "x_vector_only_mode": x_vec,
                    }
                wavs, sr = call_with_safe_kwargs(
                    model.generate_voice_clone,
                    batch_base_kw,
                    sampling_kwargs,
                )
                if not isinstance(wavs, (list, tuple)) or len(wavs) != len(chunks):
                    raise TypeError(
                        f"Expected {len(chunks)} batched waveforms, got "
                        f"{type(wavs).__name__} len={len(wavs) if isinstance(wavs, (list, tuple)) else 'n/a'}"
                    )
                sample_rate = int(sr)
                for raw_wav in wavs:
                    pieces.append(trim_and_fade(raw_wav, sample_rate))
                batched_done = True
            except (TypeError, RuntimeError) as exc:
                print(
                    f"QWEN_BATCH_FALLBACK: scene={key} switching to sequential chunks ({exc})",
                    flush=True,
                )
                pieces = []
                if torch.cuda.is_available():
                    torch.cuda.empty_cache()

        if not batched_done:
            for idx, chunk in enumerate(chunks):
                apply_seed(seed + idx if seed >= 0 else -1)
                print(
                    f"QWEN_CHUNK: scene={key} [{idx + 1}/{len(chunks)}] words={len(chunk.split())}",
                    flush=True,
                )

                if mode == "custom":
                    wavs, sr = call_with_safe_kwargs(
                        model.generate_custom_voice,
                        {
                            "text": chunk,
                            "language": language,
                            "speaker": speaker,
                            "instruct": instruct,
                        },
                        sampling_kwargs,
                    )
                elif mode == "design":
                    wavs, sr = call_with_safe_kwargs(
                        model.generate_voice_design,
                        {
                            "text": chunk,
                            "language": language,
                            "instruct": instruct,
                        },
                        sampling_kwargs,
                    )
                else:
                    if prompt_obj is not None:
                        base_kw: dict[str, Any] = {
                            "text": chunk,
                            "language": language,
                            "voice_clone_prompt": prompt_obj,
                        }
                    else:
                        base_kw = {
                            "text": chunk,
                            "language": language,
                            "ref_audio": ref_audio_resolved,
                            "ref_text": ref_text_resolved if not x_vec else None,
                            "x_vector_only_mode": x_vec,
                        }
                    wavs, sr = call_with_safe_kwargs(
                        model.generate_voice_clone,
                        base_kw,
                        sampling_kwargs,
                    )

                sample_rate = int(sr)
                raw_wav = wavs[0] if isinstance(wavs, (list, tuple)) else wavs
                pieces.append(trim_and_fade(raw_wav, sample_rate))

        if len(pieces) == 1:
            combined = pieces[0]
        else:
            gap = np.zeros(int(sample_rate * scene_gap_sec), dtype=np.float32)
            joined: list[np.ndarray] = []
            for idx, piece in enumerate(pieces):
                if idx > 0 and gap.size > 0:
                    joined.append(gap)
                joined.append(piece)
            combined = np.concatenate(joined)

        out_path = out_dir / filename
        sf.write(str(out_path), combined, sample_rate, subtype="PCM_16")
        polished = polish_wav(out_path, speed=scene_speed, target_sr=48000) if do_polish else False

        info = sf.info(str(out_path))
        elapsed = time.time() - t0
        frames = round(info.duration * fps)
        item = {
            "scene": str(key),
            "file": filename,
            "mode": mode,
            "chunks": len(chunks),
            "speed": round(scene_speed, 3),
            "polished": polished,
            "sampleRate": int(info.samplerate),
            "durationSec": round(float(info.duration), 3),
            "frames": int(frames),
            "fps": fps,
            "elapsedSec": round(elapsed, 2),
            "bytes": int(os.path.getsize(out_path)),
        }
        manifest_items.append(item)
        print(
            f"QWEN_SCENE: {key} -> {filename} | {info.samplerate} Hz | "
            f"{info.duration:.2f}s | {frames}f@{fps}fps | chunks={len(chunks)} | "
            f"polished={polished} | gen={elapsed:.1f}s",
            flush=True,
        )

    manifest = {
        "totalScenes": len(manifest_items),
        "totalDurationSec": round(sum(i["durationSec"] for i in manifest_items), 3),
        "totalElapsedSec": round(time.time() - t_total, 2),
        "items": manifest_items,
    }
    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    zip_out = args.zip_out.resolve()
    zip_out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(zip_out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for item in manifest_items:
            p = out_dir / item["file"]
            zf.write(p, arcname=item["file"])
        zf.write(manifest_path, arcname="manifest.json")

    print(
        f"QWEN_DONE: {len(manifest_items)} scene(s) | "
        f"totalAudio={manifest['totalDurationSec']:.2f}s | "
        f"zip={zip_out} ({os.path.getsize(zip_out) / 1e6:.2f} MB)",
        flush=True,
    )


if __name__ == "__main__":
    main()
