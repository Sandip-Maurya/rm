<#
.SYNOPSIS
  End-to-end headless Blender 5.3 Cycles GPU render on Google Colab via `colab` CLI.
  Always terminates the VM cleanly in `finally` so compute units never leak.

.EXAMPLE
  .\tools\blender\colab_cli_render.ps1 `
    -BlendPath "tools\blender\templates\drone_evolution_rig_9x16.blend" `
    -Start 240 -End 300 -Samples 24 `
    -OutMp4 "out\stills\blender-drone-rig\proof_hover_cycles.mp4"
#>
param(
  [Parameter(Mandatory = $true)][string]$BlendPath,
  [Parameter(Mandatory = $true)][int]$Start,
  [Parameter(Mandatory = $true)][int]$End,
  [Parameter(Mandatory = $true)][string]$OutMp4,
  [int]$Samples = 24,
  [double]$Threshold = 0.04,
  [int]$MaxBounces = 4,
  [int]$Fps = 30,
  [string]$Gpu = "T4",
  [string]$Session = "blender-gpu",
  [string]$DriveOut = "G:\My Drive\blender-render\out"
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$ResolvedBlend = Resolve-Path $BlendPath
$RenderScript = Join-Path $PSScriptRoot "colab_render_cycles.py"
$RemoteBlend = "/content/scene.blend"
$RemoteScript = "/content/colab_render_cycles.py"
$RemoteMp4 = "/content/output.mp4"

$OutFull = if ([System.IO.Path]::IsPathRooted($OutMp4)) { $OutMp4 } else { Join-Path $RepoRoot $OutMp4 }
New-Item -ItemType Directory -Force -Path (Split-Path $OutFull -Parent) | Out-Null

$TempPy = Join-Path $env:TEMP "colab_render_job_$([guid]::NewGuid().ToString('N')).py"
@"
import os, shutil, subprocess, time
subprocess.run(["pkill", "-x", "blender"], stderr=subprocess.DEVNULL)
frames_dir = "/content/render_frames"
shutil.rmtree(frames_dir, ignore_errors=True)
os.makedirs(frames_dir, exist_ok=True)
t0 = time.time()
res = subprocess.run([
    "blender", "--background", "$RemoteBlend",
    "--python", "$RemoteScript",
    "--", "--start", "$Start", "--end", "$End",
    "--samples", "$Samples", "--threshold", "$Threshold", "--max_bounces", "$MaxBounces",
    "--backend", "CUDA", "--out_dir", frames_dir,
], capture_output=True, text=True)
print("BLENDER_EXIT:", res.returncode, f"elapsed={time.time()-t0:.1f}s", flush=True)
for line in res.stdout.splitlines():
    if any(k in line for k in ("CYCLES_", "DONE_SEQ", "Error", "WARN", "EXCEPTION")):
        print(line, flush=True)
if res.returncode != 0:
    print(res.stderr[-2000:], flush=True)
    raise SystemExit(res.returncode)
ff = subprocess.run([
    "ffmpeg", "-y", "-framerate", "$Fps", "-start_number", "$Start",
    "-i", f"{frames_dir}/frame_%04d.png",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "$RemoteMp4",
], capture_output=True, text=True)
if ff.returncode != 0:
    print(ff.stderr[-1500:], flush=True)
    raise SystemExit(ff.returncode)
print(f"MP4_READY: $RemoteMp4 ({os.path.getsize('$RemoteMp4')/1e6:.2f} MB)", flush=True)
"@ | Set-Content -Path $TempPy -Encoding UTF8

try {
  Write-Host "[1/5] Starting $Gpu session '$Session'..." -ForegroundColor Cyan
  colab new -s $Session --gpu $Gpu

  Write-Host "[2/5] Installing Blender 5.3.0 + ffmpeg..." -ForegroundColor Cyan
  colab ssh -s $Session -- "wget -q -O /tmp/blender.tar.xz https://download.blender.org/release/Blender5.3/blender-5.3.0-linux-x64.tar.xz && mkdir -p /opt/blender && tar -xf /tmp/blender.tar.xz -C /opt/blender --strip-components=1 && ln -sf /opt/blender/blender /usr/local/bin/blender && rm -f /tmp/blender.tar.xz && apt-get -qq update && apt-get -qq install -y libegl1 libxrender1 libxi6 libxxf86vm1 libxfixes3 libxkbcommon0 libsm6 libgl1 ffmpeg > /dev/null 2>&1 && blender --version | head -n 2"

  Write-Host "[3/5] Uploading render script + scene..." -ForegroundColor Cyan
  colab upload -s $Session $RenderScript $RemoteScript
  colab upload -s $Session $ResolvedBlend $RemoteBlend

  Write-Host "[4/5] Rendering frames $Start-$End ($Samples samples, CUDA + OIDN GPU)..." -ForegroundColor Cyan
  colab exec -s $Session --timeout 0 -f $TempPy

  Write-Host "[5/5] Downloading $OutFull..." -ForegroundColor Cyan
  colab download -s $Session $RemoteMp4 $OutFull
  if (Test-Path $DriveOut) {
    Copy-Item $OutFull (Join-Path $DriveOut (Split-Path $OutFull -Leaf)) -Force
    Write-Host "Mirrored to Google Drive: $DriveOut" -ForegroundColor Green
  }
}
finally {
  Remove-Item $TempPy -ErrorAction SilentlyContinue
  Write-Host "[cleanup] Stopping session '$Session'..." -ForegroundColor Yellow
  colab stop -s $Session
  colab usage
}
