#!/usr/bin/env bash
# End-to-end headless Qwen3-TTS voiceover generation on Google Colab via `colab` CLI (Linux/macOS).
# Mirrors tools/tts/colab_cli_tts.ps1 with automatic pre-flight checks, ref_audio/ref_text upload,
# and guaranteed `colab stop` cleanup on exit unless --keep-alive is passed.
#
# Examples:
#   # Preview Scene 1 with cloned voice (auto-stops VM when done)
#   ./tools/tts/colab_cli_tts.sh \
#     --config src/projects/sqlite-origin-story/content/voice.json \
#     --scene 1 --preview
#
#   # Render all 8 scenes on L4 GPU, then auto-stop billing
#   ./tools/tts/colab_cli_tts.sh \
#     --config src/projects/sqlite-origin-story/content/voice.json \
#     --scene all

set -euo pipefail

export PATH="$HOME/.local/bin:$PATH"

CONFIG=""
SCENES_RAW=()
PREVIEW=0
GPU="L4"
SESSION="qwen-tts"
KEEP_ALIVE=0
REUSE_SESSION=0
SEED=""

usage() {
  cat <<'EOF'
Usage: colab_cli_tts.sh --config <voice.json> [options]

Options:
  --config <path>       Path to project voice.json (required)
  --scene <keys>        Scene key(s), comma-separated or repeated (default: all)
  --preview             Write preview_*.wav to preview_dir instead of out_dir
  --gpu <type>          Colab GPU type: L4, T4, A100 (default: L4)
  --session <name>      Colab session name (default: qwen-tts)
  --keep-alive          Keep Colab session running after completion
  --reuse-session       Reuse an already-running Colab session
  --seed <int>          Override RNG seed (-1 disables fixed seed)
  -h, --help            Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --config|-c)
      CONFIG="$2"
      shift 2
      ;;
    --scene|-s)
      SCENES_RAW+=("$2")
      shift 2
      ;;
    --preview)
      PREVIEW=1
      shift
      ;;
    --gpu)
      GPU="$2"
      shift 2
      ;;
    --session)
      SESSION="$2"
      shift 2
      ;;
    --keep-alive)
      KEEP_ALIVE=1
      shift
      ;;
    --reuse-session)
      REUSE_SESSION=1
      shift
      ;;
    --seed)
      SEED="$2"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ -z "$CONFIG" ]]; then
  echo "Error: --config is required." >&2
  usage >&2
  exit 1
fi

if ! command -v colab >/dev/null 2>&1; then
  echo "Error: 'colab' CLI not found on PATH. Install with: uv tool install --with keyrings.alt google-colab-cli" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
RUNNER_SCRIPT="$SCRIPT_DIR/colab_render_qwen.py"

if [[ ! -f "$RUNNER_SCRIPT" ]]; then
  echo "Error: Missing runner script: $RUNNER_SCRIPT" >&2
  exit 1
fi

if [[ ${#SCENES_RAW[@]} -eq 0 ]]; then
  SCENES_JOINED="all"
else
  SCENES_JOINED="$(IFS=,; echo "${SCENES_RAW[*]}")"
fi

# Pre-flight validation locally BEFORE booting any paid GPU VM.
PREFLIGHT_OUT="$(python3 - "$REPO_ROOT" "$CONFIG" "$SCENES_JOINED" "$PREVIEW" <<'PY'
import json, os, sys
from pathlib import Path

repo_root = Path(sys.argv[1]).resolve()
cfg_path = Path(sys.argv[2])
if not cfg_path.is_absolute():
    cfg_path = (Path.cwd() / cfg_path).resolve()
if not cfg_path.is_file():
    sys.exit(f"Error: voice.json not found: {cfg_path}")

cfg_dir = cfg_path.parent
cfg = json.loads(cfg_path.read_text(encoding="utf-8"))

scene_keys = [s.strip() for s in sys.argv[3].split(",") if s.strip()]
if not scene_keys:
    scene_keys = ["all"]

available = list((cfg.get("scenes") or {}).keys())
if not (len(scene_keys) == 1 and scene_keys[0].lower() == "all"):
    missing = [k for k in scene_keys if k not in available]
    if missing:
        sys.exit(f"Error: Scene key(s) {missing} not found in {cfg_path}. Available: {available}")

def resolve_asset(raw: str | None) -> str:
    if not raw:
        return ""
    p = Path(raw)
    if p.is_absolute():
        if p.exists():
            return str(p.resolve())
        sys.exit(f"Error: Referenced asset not found: {raw}")
    for base in (repo_root, cfg_dir):
        cand = base / raw
        if cand.exists():
            return str(cand.resolve())
    sys.exit(f"Error: Referenced asset not found locally: {raw}")

local_ref_audio = resolve_asset(cfg.get("ref_audio"))
local_ref_text = resolve_asset(cfg.get("ref_text_file"))

preview = sys.argv[4] == "1"
if preview:
    rel_dest = cfg.get("preview_dir") or "tools/tts/out"
else:
    rel_dest = cfg.get("out_dir") or "public/audio"
dest_dir = Path(rel_dest)
if not dest_dir.is_absolute():
    dest_dir = (repo_root / dest_dir).resolve()

mode = cfg.get("mode", "custom")

out = {
    "resolved_config": str(cfg_path),
    "local_ref_audio": local_ref_audio,
    "ref_ext": Path(local_ref_audio).suffix if local_ref_audio else "",
    "local_ref_text": local_ref_text,
    "dest_dir": str(dest_dir),
    "scene_keys": scene_keys,
    "mode": mode,
}
print(json.dumps(out))
PY
)"

RESOLVED_CONFIG="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["resolved_config"])' "$PREFLIGHT_OUT")"
LOCAL_REF_AUDIO="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["local_ref_audio"])' "$PREFLIGHT_OUT")"
REF_EXT="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["ref_ext"] or ".wav")' "$PREFLIGHT_OUT")"
LOCAL_REF_TEXT="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["local_ref_text"])' "$PREFLIGHT_OUT")"
DEST_DIR="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["dest_dir"])' "$PREFLIGHT_OUT")"
TTS_MODE="$(python3 -c 'import json,sys; print(json.loads(sys.argv[1])["mode"])' "$PREFLIGHT_OUT")"
SCENES_JSON="$(python3 -c 'import json,sys; print(json.dumps(json.loads(sys.argv[1])["scene_keys"]))' "$PREFLIGHT_OUT")"
SCENES_DISPLAY="$(python3 -c 'import json,sys; print(", ".join(json.loads(sys.argv[1])["scene_keys"]))' "$PREFLIGHT_OUT")"

mkdir -p "$DEST_DIR"

REMOTE_RUNNER="/content/colab_render_qwen.py"
REMOTE_CONFIG="/content/voice.json"
REMOTE_ZIP="/content/tts_out.zip"
REMOTE_REF_AUDIO=""
REMOTE_REF_TEXT=""
if [[ -n "$LOCAL_REF_AUDIO" ]]; then
  REMOTE_REF_AUDIO="/content/ref_audio${REF_EXT}"
fi
if [[ -n "$LOCAL_REF_TEXT" ]]; then
  REMOTE_REF_TEXT="/content/ref_text.txt"
fi

TMP_DIR="$(mktemp -d -t colab_qwen_XXXXXX)"
DEPS_PY="$TMP_DIR/deps.py"
JOB_PY="$TMP_DIR/job.py"
TEMP_ZIP="$TMP_DIR/tts_out.zip"
TEMP_EXTRACT="$TMP_DIR/extract"

SESSION_ACTIVE=0

cleanup() {
  local exit_code=$?
  rm -rf "$TMP_DIR"
  if [[ "$SESSION_ACTIVE" -eq 1 ]]; then
    if [[ "$KEEP_ALIVE" -eq 1 ]]; then
      echo ""
      echo "[keep-alive] Session '$SESSION' left running for reuse (--reuse-session)."
      echo "             Stop billing when done: colab stop -s $SESSION"
      colab usage || true
    else
      echo ""
      echo "[cleanup] Stopping session '$SESSION'..."
      colab stop -s "$SESSION" || true
      colab usage || true
    fi
  fi
  exit "$exit_code"
}
trap cleanup EXIT

cat <<'PY' > "$DEPS_PY"
import shutil, subprocess, sys

def run(cmd):
    print("+", " ".join(cmd), flush=True)
    subprocess.run(cmd, check=True)

run(["nvidia-smi", "--query-gpu=name,memory.total", "--format=csv,noheader"])

if shutil.which("ffmpeg") is None:
    run(["apt-get", "-qq", "update"])
    run(["apt-get", "-qq", "install", "-y", "ffmpeg"])
else:
    print("FFMPEG_OK (cached)", flush=True)

try:
    import qwen_tts, soundfile  # noqa: F401
    print("DEPS_OK (cached)", flush=True)
except ImportError:
    run([sys.executable, "-m", "pip", "install", "-q", "-U", "qwen-tts", "soundfile"])
    print("DEPS_INSTALLED", flush=True)
PY

python3 - "$JOB_PY" "$REMOTE_RUNNER" "$REMOTE_CONFIG" "$SCENES_JSON" "$PREVIEW" "$SEED" "$REMOTE_REF_AUDIO" "$REMOTE_REF_TEXT" "$REMOTE_ZIP" <<'PY'
import json, sys
from pathlib import Path

job_py, runner, cfg, scenes_json, preview, seed, ref_audio, ref_text, zip_out = sys.argv[1:]
cmd = [
    runner,
    "--config", cfg,
    "--scenes", *json.loads(scenes_json),
]
if preview == "1":
    cmd.append("--preview")
if seed != "":
    cmd.extend(["--seed", seed])
if ref_audio:
    cmd.extend(["--ref-audio", ref_audio])
if ref_text:
    cmd.extend(["--ref-text-file", ref_text])
cmd.extend(["--out-dir", "/content/tts_out", "--zip-out", zip_out])

script = f"""import os, subprocess, sys
cmd = [sys.executable, *{cmd!r}]
print("LAUNCH:", " ".join(cmd), flush=True)
env = os.environ.copy()
env["PYTHONUNBUFFERED"] = "1"
proc = subprocess.Popen(
    cmd,
    stdout=subprocess.PIPE,
    stderr=subprocess.STDOUT,
    text=True,
    bufsize=1,
    env=env,
)
assert proc.stdout is not None
for line in proc.stdout:
    print(line, end="", flush=True)
rc = proc.wait()
if rc != 0:
    raise SystemExit(rc)
"""
Path(job_py).write_text(script, encoding="utf-8")
PY

if [[ "$REUSE_SESSION" -eq 0 ]]; then
  echo "[1/5] Starting $GPU session '$SESSION'..."
  colab new -s "$SESSION" --gpu "$GPU"
  SESSION_ACTIVE=1
else
  echo "[1/5] Reusing existing session '$SESSION'..."
  SESSION_ACTIVE=1
fi

echo "[2/5] Checking GPU, ffmpeg & installing qwen-tts + soundfile (idempotent)..."
colab exec -s "$SESSION" --timeout 0 -f "$DEPS_PY"

echo "[3/5] Uploading Qwen3-TTS runner + voice.json${LOCAL_REF_AUDIO:+ + reference voice}..."
colab upload -s "$SESSION" "$RUNNER_SCRIPT" "$REMOTE_RUNNER"
colab upload -s "$SESSION" "$RESOLVED_CONFIG" "$REMOTE_CONFIG"
if [[ -n "$LOCAL_REF_AUDIO" ]]; then
  colab upload -s "$SESSION" "$LOCAL_REF_AUDIO" "$REMOTE_REF_AUDIO"
fi
if [[ -n "$LOCAL_REF_TEXT" ]]; then
  colab upload -s "$SESSION" "$LOCAL_REF_TEXT" "$REMOTE_REF_TEXT"
fi

echo "[4/5] Generating scene(s): $SCENES_DISPLAY (mode=$TTS_MODE, preview=$PREVIEW)..."
colab exec -s "$SESSION" --timeout 0 -f "$JOB_PY"

echo "[5/5] Downloading & extracting WAV files to $DEST_DIR..."
colab download -s "$SESSION" "$REMOTE_ZIP" "$TEMP_ZIP"

mkdir -p "$TEMP_EXTRACT"
python3 - "$TEMP_ZIP" "$TEMP_EXTRACT" "$DEST_DIR" <<'PY'
import json, shutil, sys, zipfile
from pathlib import Path

zip_path, extract_dir, dest_dir = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
with zipfile.ZipFile(zip_path, "r") as zf:
    zf.extractall(extract_dir)

wavs = sorted(extract_dir.glob("*.wav"))
for w in wavs:
    shutil.copy2(w, dest_dir / w.name)

manifest_path = extract_dir / "manifest.json"
if manifest_path.is_file():
    m = json.loads(manifest_path.read_text(encoding="utf-8"))
    print(f"\nGenerated {m.get('totalScenes', len(wavs))} scene(s) | Total audio: {m.get('totalDurationSec')}s | Render time: {m.get('totalElapsedSec')}s")
    print(f"{'Scene':<6} {'File':<32} {'Dur(s)':>7} {'Frames':>7} {'Rate':>7} {'Time(s)':>8}")
    print("-" * 72)
    for item in m.get("items", []):
        print(
            f"{str(item.get('scene','')):<6} "
            f"{str(item.get('file','')):<32} "
            f"{str(item.get('durationSec','')):>7} "
            f"{str(item.get('frames','')):>7} "
            f"{str(item.get('sampleRate','')):>7} "
            f"{str(item.get('elapsedSec','')):>8}"
        )

print(f"\nSaved {len(wavs)} WAV(s) to: {dest_dir}")
PY
