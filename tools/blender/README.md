# Reusable Blender 5.3 + Google Colab Cycles GPU Pipeline

Studio-grade, zero-cost (free CC assets + Colab GPU) 3D rendering workflow for `9:16` (`1080×1920`, `30 FPS`) evolutionary engineering videos (drones, rockets, turbines, engines, GPUs), composited in **Remotion** with voiceover, SFX, and readable mobile typography.

---

## Folder Contents

| File | Purpose |
| :--- | :--- |
| [studio_template.py](studio_template.py) | Reusable `9:16` dark aerospace studio (`AgX`, Poly Haven HDRI `Light Path` split, radial-fade obsidian floor, 3-point softbox lighting, orbit camera rig, snap-in & Cycles helpers) |
| [force_vectors.py](force_vectors.py) | Shadowless, AgX-calibrated glowing 3D force vectors (`create_thrust_arrow`, `create_torque_arc`, `create_gust_arrow`, `create_status_ring`, `set_visible_window`) |
| [build_drone_evolution_rig.py](build_drone_evolution_rig.py) | Splits imported drone stators/props into concentric `FL/FR/RL/RR` pivots and keyframes the 6-beat `1 → 2 → 4 → electronics → FC → hover` animation |
| [colab_render_cycles.py](colab_render_cycles.py) | Headless Cycles GPU runner (`CUDA` + **`OIDN GPU`**, adaptive sampling, `4` bounces, motion blur `shutter = 0.5`) |
| [colab_cli_render.ps1](colab_cli_render.ps1) | One-command Windows PowerShell runner using `colab` CLI (provisions T4 VM → installs Blender `5.3.0` → uploads → renders → downloads → mirrors to Drive → stops VM) |
| [Blender_Cycles_GPU_Renderer.ipynb](Blender_Cycles_GPU_Renderer.ipynb) | Browser-based Colab notebook alternative (mirrored in `G:\My Drive\blender-render\` and `G:\My Drive\Colab Notebooks\`) |
| `templates/studio_9x16.blend` | Clean empty stage template (packed with `wooden_studio_15` 2K HDRI, CC0) |
| `templates/drone_hero_studio_9x16.blend` | Stage + imported *FPV Drone* (PinaPipe, CC Attribution) |
| `templates/drone_evolution_rig_9x16.blend` | Fully rigged 6-beat drone template ready for Cycles GPU rendering |

---

## Recommended Flow — `colab` CLI (Zero Browser, Zero Timeouts)

### One-Time Machine Setup
1. Install & sign in to `colab` CLI (already done on this machine at `C:\Users\skmpa\.local\bin\colab.exe`).
2. Generate an **`ed25519`** SSH key (Colab rejects `ssh-rsa` keys):
   ```powershell
   ssh-keygen -t ed25519 -f "$HOME\.ssh\id_ed25519" -N "" -C "colab-cli"
   ```

### Render Any `.blend` Sequence in One Command
```powershell
.\tools\blender\colab_cli_render.ps1 `
  -BlendPath "tools\blender\templates\drone_evolution_rig_9x16.blend" `
  -Start 240 -End 300 -Samples 24 -Threshold 0.04 -MaxBounces 4 `
  -OutMp4 "out\stills\blender-drone-rig\proof_hover_cycles.mp4" `
  -Gpu "T4"
```

### Manual Step-by-Step Equivalents
```powershell
# 1. Start T4 GPU runtime (~1.32 compute units/hr) & verify
colab new -s blender-gpu --gpu T4
colab sessions
colab usage

# 2. Install exact matching Blender 5.3.0 + ffmpeg (54s on fresh VM)
colab ssh -s blender-gpu -- "wget -q -O /tmp/blender.tar.xz https://download.blender.org/release/Blender5.3/blender-5.3.0-linux-x64.tar.xz && mkdir -p /opt/blender && tar -xf /tmp/blender.tar.xz -C /opt/blender --strip-components=1 && ln -sf /opt/blender/blender /usr/local/bin/blender && rm -f /tmp/blender.tar.xz && apt-get -qq update && apt-get -qq install -y libegl1 libxrender1 libxi6 libxxf86vm1 libxfixes3 libxkbcommon0 libsm6 libgl1 ffmpeg > /dev/null 2>&1 && blender --version | head -n 3"

# 3. Upload packed .blend + render script (~36s for 30 MB)
colab upload -s blender-gpu "tools\blender\colab_render_cycles.py" "/content/colab_render_cycles.py"
colab upload -s blender-gpu "tools\blender\templates\drone_evolution_rig_9x16.blend" "/content/scene.blend"

# 4. Run render + ffmpeg encode via `colab exec --timeout 0` (no SSH timeout!)
#    (Always run `pkill -x blender`, never `pkill -f blender`!)
colab exec -s blender-gpu --timeout 0 -f render_job.py

# 5. Download finished MP4, mirror to Google Drive, ALWAYS stop VM to stop billing!
colab download -s blender-gpu "/content/output.mp4" "out\stills\blender-drone-rig\output.mp4"
Copy-Item "out\stills\blender-drone-rig\output.mp4" "G:\My Drive\blender-render\out\" -Force
colab stop -s blender-gpu
colab usage   # confirm Usage rate: 0.00/hr and Active assignments: 0
```

---

## Verified Benchmarks (`Tesla T4`, `1080×1920`, Motion Blur On)

| Preset | Steady Time / Frame | 61f (2s) Clip | 1,800f (60s) Short | Est. T4 Units (60s) |
| :--- | :---: | :---: | :---: | :---: |
| `CUDA + OIDN CPU` (`48s`, `8b`) *(old)* | `53.3s` | `~54 min` | `~26.6 hr` | `~35 units` |
| `CUDA + OIDN CPU` (`24s`, `4b`) | `51.45s` | `~52 min` | `~25.7 hr` | `~34 units` |
| **`CUDA + OIDN GPU` (`24s`, `4b`)** *(default)* | **`5.5–6.0s`** | **`~6.1 min`** | **`~2.8–3.0 hr`** | **`~3.7–4.0 units`** |
| `CUDA + No Denoiser` (`24s`, `4b`) | `6.02s` | `~6.1 min` | `~3.0 hr` | `~4.0 units` |

**Verified proof run (`proof_hover_cycles.mp4`):**
- `61` frames (`240–300f`), `1080×1920`, `30 FPS`, H.264 `yuv420p`, `CRF 18`, `0.80 MB`
- Total render time: **`368.65s` (`6.04s / frame`)** · T4 burn rate: **`1.32 units/hr` (`~0.14 units` per 2s clip)**

---

## Critical Gotchas (Save Yourself Hours)

1. **Always set `scene.cycles.denoising_use_gpu = True`:** Colab `T4` VMs have only `2` vCPUs. Leaving OIDN on CPU wastes `~46s/frame` denoising while the GPU sits at `0%`!
2. **Use `CUDA`, not `OPTIX`, on Tesla T4 + Blender `5.3.0`:** `OPTIX` stalled/exited during init on Turing T4.
3. **Pack `.blend` assets before upload:** Always run `bpy.ops.file.pack_all()` (`File → External Data → Pack Resources`) so HDRIs and textures travel inside the `.blend`.
4. **Never render PNG frames directly to Google Drive FUSE:** Render frames inside fast local `/content/render_frames/` and copy only finished `.png` / `.mp4` outputs to `G:\My Drive\blender-render\out\`.
5. **1 concurrent `colab ssh` connection per runtime:** A second `colab ssh` returns `HTTP 429`. Poll live progress via `colab exec -s <name> -f check.py` instead.
6. **Kill Blender with `pkill -x blender`, never `pkill -f blender`:** `-f` matches the shell command string itself and aborts the SSH call!
7. **Always stop idle VMs (`colab stop -s <name>`):** Running bare `colab ssh` creates a CPU VM (`0.08/hr`); `T4` bills `1.32/hr` until stopped.
8. **Use `ed25519` SSH keys:** Colab rejects `ssh-rsa` keys (`Server rejected pubkey`).

---

## Alternative Flow — Colab Notebook + Google Drive Desktop

1. Google Drive for Desktop mounts Drive automatically at **`G:\My Drive\`** (`G:\My Drive\blender-render\{in,out,scripts}`).
2. Open **`Blender_Cycles_GPU_Renderer.ipynb`** from Drive (double-click → **`Open with Google Colaboratory`** once so Colab registers its MIME type and lists it in `Open notebook → Google Drive`).
3. Set `BLEND_NAME`, `START_FRAME`, `END_FRAME`, `SEQ_SAMPLES = 24`, and run Sections 1–6 on a **T4 GPU** runtime.

---

## Asset Credits (Include in YouTube Descriptions)

- **HDRI:** `wooden_studio_15` by Alexander Scholten — [Poly Haven](https://polyhaven.com/a/wooden_studio_15) (**CC0**)
- **Drone model:** *FPV Drone* by **PinaPipe** — Sketchfab (**CC Attribution** — credit required)
