"""
Reusable Headless Cycles GPU Renderer for Google Colab & Local CLI
==================================================================
Usage:
  blender --background scene.blend --python colab_render_cycles.py -- --frame 285 --samples 96 --out /content/proof_f285.png
  blender --background scene.blend --python colab_render_cycles.py -- --start 240 --end 300 --samples 48 --out_dir /content/frames
"""

import os
import sys
import time
import bpy


def parse_args():
    if "--" not in sys.argv:
        return {}
    raw = sys.argv[sys.argv.index("--") + 1 :]
    out = {}
    i = 0
    while i < len(raw):
        k = raw[i]
        if k.startswith("--"):
            key = k[2:]
            if i + 1 < len(raw) and not raw[i + 1].startswith("--"):
                out[key] = raw[i + 1]
                i += 2
            else:
                out[key] = True
                i += 1
        else:
            i += 1
    return out


def setup_gpu_cycles(
    samples: int = 32,
    motion_blur: bool = True,
    preferred_backend: str = "CUDA",
    adaptive_threshold: float = 0.03,
    max_bounces: int = 4,
):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = adaptive_threshold
    scene.cycles.use_denoising = True
    # CRITICAL on Colab T4 (2 vCPUs): force OpenImageDenoise onto GPU (~10x faster: 5.5s vs 51s/frame!)
    if hasattr(scene.cycles, "denoising_use_gpu"):
        scene.cycles.denoising_use_gpu = True
    scene.cycles.max_bounces = max_bounces
    scene.cycles.diffuse_bounces = min(2, max_bounces)
    scene.cycles.glossy_bounces = min(2, max_bounces)
    scene.cycles.transmission_bounces = min(4, max_bounces)
    scene.cycles.transparent_max_bounces = min(4, max_bounces)
    scene.cycles.device = "GPU"

    scene.render.use_motion_blur = motion_blur
    scene.render.motion_blur_shutter = 0.5
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    prefs = bpy.context.preferences.addons["cycles"].preferences
    order = (preferred_backend, "OPTIX" if preferred_backend == "CUDA" else "CUDA")
    chosen_backend = None
    for backend in order:
        try:
            prefs.compute_device_type = backend
            prefs.get_devices()
            gpu_devices = [d for d in prefs.devices if d.type == backend]
            if gpu_devices:
                for d in prefs.devices:
                    d.use = (d.type == backend)
                chosen_backend = backend
                print(f"CYCLES_GPU_BACKEND: {backend} | DEVICES: {[d.name for d in gpu_devices]}", flush=True)
                break
        except Exception as e:
            print(f"Backend {backend} unavailable: {e}", flush=True)

    if chosen_backend is None:
        scene.cycles.device = "CPU"
        print("CYCLES_FALLBACK: CPU", flush=True)

    # Prefer OPENIMAGEDENOISE on GPU (verified 5.5s/frame on Tesla T4 + Blender 5.3; OPTIX stalls on T4)
    for denoiser in ("OPENIMAGEDENOISE", "OPTIX"):
        try:
            scene.cycles.denoiser = denoiser
            if hasattr(scene.cycles, "denoising_use_gpu"):
                scene.cycles.denoising_use_gpu = True
            print(
                f"CYCLES_DENOISER: {denoiser} | DENOISE_GPU: {getattr(scene.cycles, 'denoising_use_gpu', 'n/a')}",
                flush=True,
            )
            break
        except TypeError:
            continue


def main():
    args = parse_args()
    samples = int(args.get("samples", 32))
    threshold = float(args.get("threshold", 0.03))
    max_bounces = int(args.get("max_bounces", 4))
    motion_blur = str(args.get("motion_blur", "true")).lower() != "false"
    backend = str(args.get("backend", "CUDA")).upper()
    setup_gpu_cycles(
        samples=samples,
        motion_blur=motion_blur,
        preferred_backend=backend,
        adaptive_threshold=threshold,
        max_bounces=max_bounces,
    )

    scene = bpy.context.scene
    t0 = time.time()

    if "frame" in args:
        frame = int(args["frame"])
        out_path = os.path.abspath(args.get("out", f"/content/proof_f{frame}.png"))
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        scene.frame_set(frame)
        scene.render.filepath = out_path
        bpy.ops.render.render(write_still=True)
        dt = time.time() - t0
        print(f"DONE_FRAME {frame} -> {out_path} in {dt:.2f}s")
    else:
        start = int(args.get("start", scene.frame_start))
        end = int(args.get("end", scene.frame_end))
        out_dir = os.path.abspath(args.get("out_dir", "/content/frames"))
        os.makedirs(out_dir, exist_ok=True)
        scene.frame_start = start
        scene.frame_end = end
        scene.render.filepath = os.path.join(out_dir, "frame_")
        bpy.ops.render.render(animation=True)
        dt = time.time() - t0
        n_frames = max(1, end - start + 1)
        print(f"DONE_SEQ {start}-{end} ({n_frames}f) -> {out_dir} in {dt:.2f}s ({dt / n_frames:.2f}s/frame)")


if __name__ == "__main__":
    main()
