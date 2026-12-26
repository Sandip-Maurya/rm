"""
Applies Apple Keynote / Branch Education multi-shot close-up camera framing,
shallow DOF (locked to CamTarget), and moodier studio light spread to
drone_evolution_rig_9x16.blend, saves drone_evolution_closeup_9x16.blend,
and renders 6 fast local EEVEE proof stills into out/stills/blender-drone-closeup/.
"""

import math
import os
import bpy


SHOTS = [
    {
        "name": "beat01_macro_rotor.png",
        "frame": 32,
        "cam_loc": (0.25, -0.45, 0.21),
        "target_loc": (0.02, -0.06, 0.068),
        "lens": 55.0,
        "fstop": 4.0,
        "pivot_deg": 0.0,
    },
    {
        "name": "beat02a_twin_tight.png",
        "frame": 82,
        "cam_loc": (0.14, -0.68, 0.29),
        "target_loc": (0.025, -0.08, 0.092),
        "lens": 42.0,
        "fstop": 5.6,
        "pivot_deg": 0.0,
    },
    {
        "name": "beat02b_roll_low.png",
        "frame": 114,
        "cam_loc": (0.06, -0.68, 0.27),
        "target_loc": (0.005, -0.07, 0.088),
        "lens": 40.0,
        "fstop": 5.0,
        "pivot_deg": 0.0,
    },
    {
        "name": "beat03_xframe_reveal.png",
        "frame": 164,
        "cam_loc": (0.36, -0.58, 0.34),
        "target_loc": (0.0, -0.01, 0.04),
        "lens": 48.0,
        "fstop": 4.5,
        "pivot_deg": 0.0,
    },
    {
        "name": "beat04_macro_electronics.png",
        "frame": 206,
        "cam_loc": (0.21, -0.34, 0.165),
        "target_loc": (0.0, -0.045, 0.032),
        "lens": 65.0,
        "fstop": 4.5,
        "pivot_deg": 0.0,
    },
    {
        "name": "beat06_hover_hero_low.png",
        "frame": 285,
        "cam_loc": (0.32, -0.58, 0.29),
        "target_loc": (0.0, -0.025, 0.095),
        "lens": 44.0,
        "fstop": 4.5,
        "pivot_deg": 0.0,
    },
]


def tighten_studio_mood():
    """Reduce floor hotspot so gleaming close-up hardware dominates attention."""
    spread_map = {
        "Key_Softbox": (17.5, 56),
        "Rim_Cyan": (13.0, 52),
        "Rim_Warm": (12.0, 54),
        "Fill_Top": (3.8, 62),
    }
    for lname, (energy, spread_deg) in spread_map.items():
        obj = bpy.data.objects.get(lname)
        if obj and obj.type == "LIGHT":
            obj.data.energy = energy
            if hasattr(obj.data, "spread"):
                obj.data.spread = math.radians(spread_deg)

    # Slightly darker AgX exposure for crisp dramatic contrast
    bpy.context.scene.view_settings.exposure = -0.22


def apply_and_render():
    scene = bpy.context.scene
    cam = bpy.data.objects.get("StudioCam")
    target = bpy.data.objects.get("CamTarget")
    pivot = bpy.data.objects.get("CamPivot")
    if not (cam and target and pivot):
        raise RuntimeError("Missing StudioCam / CamTarget / CamPivot!")

    tighten_studio_mood()

    # Clear existing animation on camera rig so shot cuts are crisp & exact
    for obj in (cam, target, pivot):
        obj.animation_data_clear()
    cam.data.animation_data_clear()

    # Enable shallow DOF locked directly onto CamTarget Empty
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = target

    # Add STEP-like constant keyframes at each beat window for clean editorial cuts
    # (and smooth hover hero dolly motion on Beat 6: frames 240 -> 300)
    beat_ranges = [
        (1, 56, SHOTS[0]),
        (57, 90, SHOTS[1]),
        (91, 124, SHOTS[2]),
        (125, 174, SHOTS[3]),
        (175, 224, SHOTS[4]),
        (225, 300, SHOTS[5]),
    ]
    for f_start, f_end, shot in beat_ranges:
        for f in (f_start, f_end):
            pivot.rotation_euler.z = math.radians(shot["pivot_deg"])
            pivot.keyframe_insert(data_path="rotation_euler", index=2, frame=f)

            target.location = shot["target_loc"]
            target.keyframe_insert(data_path="location", frame=f)

            if f == f_end and shot["name"] == "beat06_hover_hero_low.png":
                # Subtle heroic 3/4 orbit/push staying cleanly above the emerald hover ring
                cam.location = (0.20, -0.54, 0.255)
            else:
                cam.location = shot["cam_loc"]
            cam.keyframe_insert(data_path="location", frame=f)

            cam.data.lens = shot["lens"]
            cam.data.keyframe_insert(data_path="lens", frame=f)

            cam.data.dof.aperture_fstop = shot["fstop"]
            cam.data.dof.keyframe_insert(data_path="aperture_fstop", frame=f)

    # Save new close-up .blend without touching the previous wide version
    script_dir = os.path.dirname(os.path.abspath(__file__))
    out_blend = os.path.join(script_dir, "templates", "drone_evolution_closeup_9x16.blend")
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=out_blend)
    print("SAVED_CLOSEUP_BLEND:", out_blend)

    # Render all 6 local EEVEE proof stills at 50% res (fast, zero compute units)
    stills_dir = os.path.abspath(os.path.join(script_dir, "..", "..", "out", "stills", "blender-drone-closeup"))
    os.makedirs(stills_dir, exist_ok=True)
    scene.render.resolution_percentage = 50

    for shot in SHOTS:
        scene.frame_set(shot["frame"])
        out_png = os.path.join(stills_dir, shot["name"])
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print("RENDERED:", out_png)

    scene.render.resolution_percentage = 100


if __name__ == "__main__":
    apply_and_render()
