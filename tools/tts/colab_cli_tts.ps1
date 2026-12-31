<#
.SYNOPSIS
  End-to-end headless Qwen3-TTS voiceover generation on Google Colab via `colab` CLI.
  Supports both CustomVoice and high-fidelity `1.7B-Base` voice cloning (automatically
  uploads ref_audio and ref_text_file declared in voice.json).
  Always stops the VM in `finally` unless -KeepAlive is explicitly passed.

.EXAMPLE
  # Preview Scene 1 with cloned voice (auto-stops VM when done)
  .\tools\tts\colab_cli_tts.ps1 `
    -Config "src\projects\python-origin-story\content\voice.json" `
    -Scene 1 -Preview

.EXAMPLE
  # Render all 8 scenes reusing a warm VM, then auto-stop billing
  .\tools\tts\colab_cli_tts.ps1 `
    -Config "src\projects\python-origin-story\content\voice.json" `
    -Scene all -ReuseSession
#>
param(
  [Parameter(Mandatory = $true)][string]$Config,
  [string[]]$Scene = @("all"),
  [switch]$Preview,
  [string]$Gpu = "L4",
  [string]$Session = "qwen-tts",
  [switch]$KeepAlive,
  [switch]$ReuseSession,
  [int]$Seed = -999
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$ResolvedConfig = (Resolve-Path $Config).Path
$ConfigDir = Split-Path $ResolvedConfig -Parent
$RunnerScript = Join-Path $PSScriptRoot "colab_render_qwen.py"

if (-not (Test-Path $RunnerScript)) {
  throw "Missing runner script: $RunnerScript"
}

function Resolve-ConfigAsset([string]$rawPath) {
  if ([string]::IsNullOrWhiteSpace($rawPath)) { return $null }
  if ([System.IO.Path]::IsPathRooted($rawPath)) {
    return (Resolve-Path $rawPath).Path
  }
  $fromRepo = Join-Path $RepoRoot $rawPath
  if (Test-Path $fromRepo) { return (Resolve-Path $fromRepo).Path }
  $fromCfg = Join-Path $ConfigDir $rawPath
  if (Test-Path $fromCfg) { return (Resolve-Path $fromCfg).Path }
  throw "Referenced asset not found locally: $rawPath"
}

# Pre-flight validation locally BEFORE booting any paid GPU VM.
$CfgJson = Get-Content -Raw -Path $ResolvedConfig | ConvertFrom-Json
$SceneKeys = @(($Scene | ForEach-Object { $_ -split "," }) | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" })
if ($SceneKeys.Count -eq 0) {
  $SceneKeys = @("all")
}

$AvailableKeys = @($CfgJson.scenes.PSObject.Properties.Name)
if (-not ($SceneKeys.Count -eq 1 -and $SceneKeys[0].ToLower() -eq "all")) {
  $Missing = $SceneKeys | Where-Object { $AvailableKeys -notcontains $_ }
  if ($Missing.Count -gt 0) {
    throw "Scene key(s) [$($Missing -join ', ')] not found in $ResolvedConfig. Available: [$($AvailableKeys -join ', ')]"
  }
}

# Resolve optional reference voice audio & transcript for clone mode.
$LocalRefAudio = $null
$LocalRefText = $null
$RemoteRefAudio = $null
$RemoteRefText = $null
if ($CfgJson.ref_audio) {
  $LocalRefAudio = Resolve-ConfigAsset ([string]$CfgJson.ref_audio)
  $RefExt = [System.IO.Path]::GetExtension($LocalRefAudio)
  if ([string]::IsNullOrWhiteSpace($RefExt)) { $RefExt = ".wav" }
  $RemoteRefAudio = "/content/ref_audio$RefExt"
}
if ($CfgJson.ref_text_file) {
  $LocalRefText = Resolve-ConfigAsset ([string]$CfgJson.ref_text_file)
  $RemoteRefText = "/content/ref_text.txt"
}

$RelDest = if ($Preview) {
  if ($CfgJson.preview_dir) { $CfgJson.preview_dir } else { "tools/tts/out" }
} else {
  if ($CfgJson.out_dir) { $CfgJson.out_dir } else { "public/audio" }
}
$DestDir = if ([System.IO.Path]::IsPathRooted($RelDest)) { $RelDest } else { Join-Path $RepoRoot $RelDest }
New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

$RemoteRunner = "/content/colab_render_qwen.py"
$RemoteConfig = "/content/voice.json"
$RemoteZip = "/content/tts_out.zip"
$JobId = [guid]::NewGuid().ToString("N")
$TempPy = Join-Path $env:TEMP "colab_qwen_job_$JobId.py"
$TempZip = Join-Path $env:TEMP "colab_qwen_out_$JobId.zip"
$TempExtract = Join-Path $env:TEMP "colab_qwen_extract_$JobId"

$SceneListPy = ($SceneKeys | ForEach-Object { "`"$_`"" }) -join ", "
$PreviewFlagPy = if ($Preview) { "`"--preview`"," } else { "" }
$SeedFlagPy = if ($Seed -ge -1) { "`"--seed`", `"$Seed`"," } else { "" }
$RefAudioFlagPy = if ($RemoteRefAudio) { "`"--ref-audio`", `"$RemoteRefAudio`"," } else { "" }
$RefTextFlagPy = if ($RemoteRefText) { "`"--ref-text-file`", `"$RemoteRefText`"," } else { "" }

@"
import os, subprocess, sys
cmd = [
    sys.executable, "$RemoteRunner",
    "--config", "$RemoteConfig",
    "--scenes", $SceneListPy,
    $PreviewFlagPy
    $SeedFlagPy
    $RefAudioFlagPy
    $RefTextFlagPy
    "--out-dir", "/content/tts_out",
    "--zip-out", "$RemoteZip",
]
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
"@ | Set-Content -Path $TempPy -Encoding UTF8

function Assert-LastExit([string]$step) {
  if ($LASTEXITCODE -ne 0) {
    throw "$step failed with exit code $LASTEXITCODE"
  }
}

try {
  if (-not $ReuseSession) {
    Write-Host "[1/5] Starting $Gpu session '$Session'..." -ForegroundColor Cyan
    colab new -s $Session --gpu $Gpu
    Assert-LastExit "colab new"
  } else {
    Write-Host "[1/5] Reusing existing session '$Session'..." -ForegroundColor Cyan
  }

  Write-Host "[2/5] Checking GPU, ffmpeg & installing qwen-tts + soundfile (idempotent)..." -ForegroundColor Cyan
  colab ssh -s $Session -- "nvidia-smi --query-gpu=name,memory.total --format=csv,noheader && (command -v ffmpeg >/dev/null 2>&1 || (apt-get -qq update && apt-get -qq install -y ffmpeg >/dev/null 2>&1)) && (python3 -c 'import qwen_tts, soundfile' 2>/dev/null && echo 'DEPS_OK (cached)' || (pip install -q -U qwen-tts soundfile && echo 'DEPS_INSTALLED'))"
  Assert-LastExit "colab ssh (deps)"

  Write-Host "[3/5] Uploading Qwen3-TTS runner + voice.json$(if ($LocalRefAudio) { ' + reference voice' })..." -ForegroundColor Cyan
  colab upload -s $Session $RunnerScript $RemoteRunner
  Assert-LastExit "colab upload (runner)"
  colab upload -s $Session $ResolvedConfig $RemoteConfig
  Assert-LastExit "colab upload (voice.json)"
  if ($LocalRefAudio) {
    colab upload -s $Session $LocalRefAudio $RemoteRefAudio
    Assert-LastExit "colab upload (ref_audio)"
  }
  if ($LocalRefText) {
    colab upload -s $Session $LocalRefText $RemoteRefText
    Assert-LastExit "colab upload (ref_text)"
  }

  Write-Host "[4/5] Generating scene(s): $($SceneKeys -join ', ') (mode=$($CfgJson.mode), preview=$Preview)..." -ForegroundColor Cyan
  colab exec -s $Session --timeout 0 -f $TempPy
  Assert-LastExit "colab exec (render)"

  Write-Host "[5/5] Downloading & extracting WAV files to $DestDir..." -ForegroundColor Cyan
  colab download -s $Session $RemoteZip $TempZip
  Assert-LastExit "colab download"
  if (Test-Path $TempExtract) {
    Remove-Item -Recurse -Force $TempExtract
  }
  Expand-Archive -Path $TempZip -DestinationPath $TempExtract -Force

  Get-ChildItem -Path $TempExtract -Filter "*.wav" | ForEach-Object {
    Copy-Item -Force $_.FullName (Join-Path $DestDir $_.Name)
  }

  $ManifestPath = Join-Path $TempExtract "manifest.json"
  if (Test-Path $ManifestPath) {
    $Manifest = Get-Content -Raw -Path $ManifestPath | ConvertFrom-Json
    Write-Host ""
    Write-Host "Generated $($Manifest.totalScenes) scene(s) | Total audio: $($Manifest.totalDurationSec)s | Render time: $($Manifest.totalElapsedSec)s" -ForegroundColor Green
    $Manifest.items | Format-Table -AutoSize scene, file, mode, chunks, polished, durationSec, frames, sampleRate, elapsedSec
  }
  Write-Host "Saved WAVs to: $DestDir" -ForegroundColor Green
}
finally {
  Remove-Item -Force -ErrorAction SilentlyContinue $TempPy, $TempZip
  if (Test-Path $TempExtract) {
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $TempExtract
  }
  if ($KeepAlive) {
    Write-Host "[keep-alive] Session '$Session' left running for reuse (-ReuseSession)." -ForegroundColor Yellow
    Write-Host "             Remember to stop billing when done: colab stop -s $Session" -ForegroundColor Yellow
    colab usage
  } else {
    Write-Host "[cleanup] Stopping session '$Session'..." -ForegroundColor Yellow
    colab stop -s $Session
    colab usage
  }
}
