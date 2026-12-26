"""
Builds the rigged 6-beat Evolutionary Drone template from drone_hero_studio_9x16.blend.
Splits motors & stators cleanly into FL, FR, RL, RR with exact concentric spin pivots,
adds reusable glowing 3D force vectors from force_vectors.py, animates 1->2->4->electronics->FC->hover,
saves tools/blender/templates/drone_evolution_rig_9x16.blend, and renders 6 EEVEE beat stills.
"""

import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import force_vectors as fv


def _get_or_create_collection(name: str):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def _link_exclusively(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def _quadrant_key(wx: float, wy: float) -> str:
    # Camera looks from -Y toward +Y; front of drone faces -Y (toward camera)
    if wx < 0 and wy < 0:
        return "FL"
    if wx >= 0 and wy < 0:
        return "FR"
    if wx < 0 and wy >= 0:
        return "RL"
    return "RR"


def _compute_quadrant_centers(stator_obj):
    mw = stator_obj.matrix_world
    buckets = {"FL": [], "FR": [], "RL": [], "RR": []}
    for v in stator_obj.data.vertices:
        wp = mw @ v.co
        buckets[_quadrant_key(wp.x, wp.y)].append(wp)

    centers = {}
    for k, pts in buckets.items():
        if not pts:
            continue
        cx = sum(p.x for p in pts) / len(pts)
        cy = sum(p.y for p in pts) / len(pts)
        cz_min = min(p.z for p in pts)
        cz_max = max(p.z for p in pts)
        centers[k] = Vector((cx, cy, (cz_min + cz_max) * 0.5))
    return centers


def _split_mesh_by_quadrant(src_obj, prefix: str, pivot_centers: dict, target_col):
    """
    Splits a multi-motor world mesh into 4 independent meshes (FL/FR/RL/RR),
    baking world transforms so origins sit cleanly on each motor's exact spin axis.
    """
    mw = src_obj.matrix_world.copy()
    bm_src = bmesh.new()
    bm_src.from_mesh(src_obj.data)
    bm_src.transform(mw)
    bm_src.faces.ensure_lookup_table()

    # Classify each face by its centroid quadrant
    quad_faces = {"FL": [], "FR": [], "RL": [], "RR": []}
    for f in bm_src.faces:
        c = f.calc_center_median()
        quad_faces[_quadrant_key(c.x, c.y)].append(f.index)

    created = {}
    for q in ("FL", "FR", "RL", "RR"):
        face_idxs = set(quad_faces[q])
        if not face_idxs:
            continue

        bm = bm_src.copy()
        bm.faces.ensure_lookup_table()
        to_delete = [f for f in bm.faces if f.index not in face_idxs]
        bmesh.ops.delete(bm, geom=to_delete, context="FACES")
        bm.verts.ensure_lookup_table()
        # Clean stray verts
        loose = [v for v in bm.verts if not v.link_faces]
        if loose:
            bmesh.ops.delete(bm, geom=loose, context="VERTS")

        # Shift vertices so object origin = exact motor center (for pure Z spin!)
        pivot = pivot_centers[q]
        for v in bm.verts:
            v.co -= pivot

        mesh = bpy.data.meshes.new(f"{prefix}_{q}_Mesh")
        bm.to_mesh(mesh)
        bm.free()

        # Copy original materials
        for mat in src_obj.data.materials:
            mesh.materials.append(mat)

        obj = bpy.data.objects.new(f"{prefix}_{q}", mesh)
        obj.location = pivot.copy()
        _link_exclusively(obj, target_col)
        created[q] = obj

    bm_src.free()
    # Hide original combined mesh (keep in case user ever wants backup)
    src_obj.hide_render = True
    src_obj.hide_viewport = True
    return created


def _detach_keep_world(obj, target_col):
    """Unparents an imported FBX object while preserving exact world transform."""
    mw = obj.matrix_world.copy()
    obj.parent = None
    obj.matrix_world = mw
    _link_exclusively(obj, target_col)
    return obj


def _make_carbon_bar(name: str, length: float, width: float, height: float, col):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
    bar = bpy.context.active_object
    bar.name = name
    bar.scale = (length, width, height)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    # Match existing Frame carbon material if available
    frame_mat = bpy.data.materials.get("Frame")
    if frame_mat:
        bar.data.materials.clear()
        bar.data.materials.append(frame_mat)
    else:
        mat = bpy.data.materials.new("Mat_TestBar_Carbon")
        mat.use_nodes = True
        bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if bsdf:
            bsdf.inputs["Base Color"].default_value = (0.04, 0.05, 0.07, 1.0)
            bsdf.inputs["Metallic"].default_value = 0.25
            bsdf.inputs["Roughness"].default_value = 0.35
        bar.data.materials.clear()
        bar.data.materials.append(mat)

    _link_exclusively(bar, col)
    return bar


def _keyframe_loc_snap(obj, rest_loc: Vector, enter_frame: int, settle_frame: int, offset: Vector):
    fv.set_visible_window(obj, enter_frame)
    obj.location = rest_loc + offset
    obj.keyframe_insert(data_path="location", frame=enter_frame)
    obj.location = rest_loc
    obj.keyframe_insert(data_path="location", frame=settle_frame)


def build_rig():
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = 300
    scene.render.fps = 30

    subject_col = _get_or_create_collection("Subject")
    annot_col = _get_or_create_collection("Annotations")

    stator_src = bpy.data.objects.get("Motor_Rotor_Rotor_0")
    top_src = bpy.data.objects.get("Motor_Top_Motor_Top_0")
    frame_obj = bpy.data.objects.get("Frame_Top_Frame_0")
    elec_obj = bpy.data.objects.get("Electronics_Electronics_0")
    fc_obj = bpy.data.objects.get("Controller_Top_Controller_Top_0")

    if not all((stator_src, top_src, frame_obj, elec_obj, fc_obj)):
        raise RuntimeError("Missing expected drone sub-meshes in hero blend!")

    # Compute exact motor centers from copper stators in world space
    motor_centers = _compute_quadrant_centers(stator_src)
    print("MOTOR_CENTERS:", {k: tuple(round(x, 4) for x in v) for k, v in motor_centers.items()})

    # Split stators & prop/bell tops into FL / FR / RL / RR with centered spin axes
    stators = _split_mesh_by_quadrant(stator_src, "Stator", motor_centers, subject_col)
    tops = _split_mesh_by_quadrant(top_src, "PropBell", motor_centers, subject_col)

    # Detach core body layers into Subject with clean world transforms
    _detach_keep_world(frame_obj, subject_col)
    _detach_keep_world(elec_obj, subject_col)
    _detach_keep_world(fc_obj, subject_col)

    # Parent all hero parts under a master DroneRoot empty so hover/tilt moves cleanly
    drone_root = bpy.data.objects.new("DroneRoot", None)
    drone_root.empty_display_type = "PLAIN_AXES"
    drone_root.empty_display_size = 0.08
    drone_root.location = (0.0, 0.0, 0.0)
    _link_exclusively(drone_root, subject_col)

    # Motor groups: each motor has an Empty at exact spin axis, holding Stator + spinning PropBell
    spin_dirs = {"FL": 1, "FR": -1, "RL": -1, "RR": 1}
    motor_roots = {}
    for q in ("FL", "FR", "RL", "RR"):
        mroot = bpy.data.objects.new(f"Motor_{q}", None)
        mroot.empty_display_type = "CIRCLE"
        mroot.empty_display_size = 0.025
        mroot.location = motor_centers[q].copy()
        mroot.parent = drone_root
        _link_exclusively(mroot, subject_col)

        stator = stators[q]
        stator.parent = mroot
        stator.location = (0.0, 0.0, 0.0)

        top = tops[q]
        top.parent = mroot
        top.location = (0.0, 0.0, 0.0)

        motor_roots[q] = mroot

    # Reparent core body parts under DroneRoot preserving exact world placement
    for obj in (frame_obj, elec_obj, fc_obj):
        mw = obj.matrix_world.copy()
        obj.parent = drone_root
        obj.matrix_world = mw

    frame_rest = frame_obj.location.copy()
    elec_rest = elec_obj.location.copy()
    fc_rest = fc_obj.location.copy()

    # Build temporary Beat 1-2 test crossbar aligned EXACTLY along FL -> FR motor axis
    fl_c = motor_centers["FL"]
    fr_c = motor_centers["FR"]
    pair_vec = fr_c - fl_c
    pair_len = math.hypot(pair_vec.x, pair_vec.y)
    pair_angle = math.atan2(pair_vec.y, pair_vec.x)
    pair_mid = (fl_c + fr_c) * 0.5
    bar_z = fl_c.z - 0.011
    test_bar = _make_carbon_bar("Proto_TwinBar", pair_len + 0.048, 0.024, 0.008, subject_col)
    test_bar.parent = drone_root
    test_bar.location = (pair_mid.x, pair_mid.y, bar_z)
    test_bar.rotation_euler = (0.0, 0.0, pair_angle)
    fv.set_visible_window(test_bar, 1, 122)

    # Clear leftover Sketchfab empty wrapper cleanly
    old_sf = bpy.data.objects.get("Sketchfab_model")
    if old_sf:
        old_sf.hide_render = True
        old_sf.hide_viewport = True

    # === 3D FORCE VECTORS (Reusable Library — deep hues tuned for AgX, shadowless) ===
    # Beat 1: Deep coral-red reaction torque ring around spinning single rotor
    torque_bad = fv.create_torque_arc(
        "Vec_TorqueProblem",
        location=(pair_mid.x, pair_mid.y, 0.036),
        radius=0.14,
        tube_radius=0.0042,
        arc_deg=255.0,
        direction=-1,
        color=(0.95, 0.06, 0.16),
        emission_strength=1.55,
    )
    torque_bad.parent = drone_root
    fv.set_visible_window(torque_bad, 1, 60)
    torque_bad.rotation_euler.z = 0.0
    torque_bad.keyframe_insert(data_path="rotation_euler", index=2, frame=1)
    torque_bad.rotation_euler.z = math.radians(-300)
    torque_bad.keyframe_insert(data_path="rotation_euler", index=2, frame=60)

    # Beat 2a: Emerald yaw-canceled arc when twin counter-rotating rotors lock in
    torque_ok = fv.create_torque_arc(
        "Vec_TorqueCanceled",
        location=(pair_mid.x, pair_mid.y, 0.044),
        radius=0.175,
        tube_radius=0.0034,
        arc_deg=145.0,
        direction=1,
        color=(0.0, 0.72, 0.34),
        emission_strength=1.45,
    )
    torque_ok.parent = drone_root
    fv.set_visible_window(torque_ok, 62, 92)

    # Beat 2b: Amber gust arrow inside frame triggering sideways roll
    gust_arrow = fv.create_gust_arrow(
        "Vec_SideGust",
        location=(pair_mid.x - 0.24, pair_mid.y - 0.06, 0.125),
        direction=(0.94, 0.22, -0.24),
        length=0.115,
        radius=0.0045,
        color=(0.98, 0.48, 0.02),
        emission_strength=1.75,
    )
    fv.set_visible_window(gust_arrow, 92, 124)

    # Slim cyan/emerald thrust cones riding cleanly above each motor
    thrust_arrows = {}
    for q in ("FL", "FR", "RL", "RR"):
        col = (0.0, 0.5, 0.98) if spin_dirs[q] == 1 else (0.0, 0.72, 0.36)
        t_arr = fv.create_thrust_arrow(
            f"Vec_Thrust_{q}",
            location=(0.0, 0.0, 0.026),
            height=0.072,
            radius=0.0028,
            color=col,
            emission_strength=1.55,
        )
        t_arr.parent = motor_roots[q]
        thrust_arrows[q] = t_arr

    # Sleek stabilized hover emerald halo ring (Beats 5-6)
    hover_ring = fv.create_status_ring(
        "Vec_HoverLockRing",
        location=(0.0, 0.0, 0.012),
        radius=0.285,
        thickness=0.0018,
        color=(0.0, 0.72, 0.36),
        emission_strength=1.5,
    )
    hover_ring.parent = drone_root
    fv.set_visible_window(hover_ring, 232, 301)

    # === 6-BEAT EVOLUTIONARY KEYFRAMES ===
    # Spin all 4 PropBells continuously (CW/CCW alternating)
    for q in ("FL", "FR", "RL", "RR"):
        top = tops[q]
        top.rotation_euler.z = 0.0
        top.keyframe_insert(data_path="rotation_euler", index=2, frame=1)
        # ~32 rad/sec equivalent visual spin (smooth, readable in preview + real blur in Cycles)
        top.rotation_euler.z = math.radians(360 * 14 * spin_dirs[q])
        top.keyframe_insert(data_path="rotation_euler", index=2, frame=300)

    # Beat 1 (1-55): Single rotor FL centered over test mast spinning out of control
    fl_rest = motor_centers["FL"].copy()
    fr_rest = motor_centers["FR"].copy()
    motor_roots["FL"].location = (pair_mid.x, pair_mid.y, fl_rest.z)
    motor_roots["FL"].keyframe_insert(data_path="location", frame=1)
    motor_roots["FL"].location = (pair_mid.x, pair_mid.y, fl_rest.z)
    motor_roots["FL"].keyframe_insert(data_path="location", frame=54)
    motor_roots["FL"].location = fl_rest
    motor_roots["FL"].keyframe_insert(data_path="location", frame=72)
    fv.set_visible_window(thrust_arrows["FL"], 1, 301)

    # Beat 2a (56-88): Counter-rotating FR snaps in
    _keyframe_loc_snap(motor_roots["FR"], fr_rest, 58, 76, Vector((0.06, 0.0, 0.16)))
    fv.set_visible_window(thrust_arrows["FR"], 66, 301)

    # Beat 3 (121-170): Real X-frame + rear rotors RL & RR snap in
    _keyframe_loc_snap(frame_obj, frame_rest, 121, 138, Vector((0.0, 0.0, -0.06)))
    _keyframe_loc_snap(motor_roots["RL"], motor_centers["RL"].copy(), 132, 150, Vector((0.0, 0.0, 0.18)))
    _keyframe_loc_snap(motor_roots["RR"], motor_centers["RR"].copy(), 140, 158, Vector((0.0, 0.0, 0.18)))
    fv.set_visible_window(thrust_arrows["RL"], 150, 301)
    fv.set_visible_window(thrust_arrows["RR"], 158, 301)

    # Beat 4 (171-215): Electronics (LiPo + wiring + FPV cam + red antennas)
    _keyframe_loc_snap(elec_obj, elec_rest, 174, 196, Vector((0.0, 0.0, 0.18)))

    # Beat 5 (216-255): Flight Controller PCB snaps in & stabilizes drone
    _keyframe_loc_snap(fc_obj, fc_rest, 218, 236, Vector((0.0, 0.0, 0.16)))

    # DroneRoot motion: Beat 1 wild yaw spin -> Beat 2a stabilized yaw -> Beat 2b sideways roll -> Beat 3-5 level -> Beat 6 hover lift!
    drone_root.location = (0.0, 0.0, 0.028)
    drone_root.rotation_euler = (0.0, 0.0, 0.0)
    drone_root.keyframe_insert(data_path="location", frame=1)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=1)

    # Beat 1 yaw spin
    drone_root.location = (0.0, 0.0, 0.065)
    drone_root.rotation_euler = (0.0, 0.0, math.radians(-48))
    drone_root.keyframe_insert(data_path="location", frame=52)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=52)

    # Beat 2a yaw stops level
    drone_root.location = (0.0, 0.0, 0.075)
    drone_root.rotation_euler = (0.0, 0.0, 0.0)
    drone_root.keyframe_insert(data_path="location", frame=84)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=84)

    # Beat 2b sideways roll under gust
    drone_root.location = (0.055, 0.0, 0.065)
    drone_root.rotation_euler = (0.0, math.radians(28), 0.0)
    drone_root.keyframe_insert(data_path="location", frame=118)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=118)

    # Beat 3-5 rock-steady assembly level
    drone_root.location = (0.0, 0.0, 0.015)
    drone_root.rotation_euler = (0.0, 0.0, 0.0)
    drone_root.keyframe_insert(data_path="location", frame=132)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=132)
    drone_root.keyframe_insert(data_path="location", frame=240)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=240)

    # Beat 6 heroic hover lift + subtle forward pitch
    drone_root.location = (0.0, -0.02, 0.095)
    drone_root.rotation_euler = (math.radians(-6), 0.0, 0.0)
    drone_root.keyframe_insert(data_path="location", frame=292)
    drone_root.keyframe_insert(data_path="rotation_euler", frame=292)

    # Subtle smooth camera orbit across the full 300-frame rig
    pivot = bpy.data.objects.get("CamPivot")
    if pivot:
        pivot.rotation_euler.z = math.radians(-10)
        pivot.keyframe_insert(data_path="rotation_euler", index=2, frame=1)
        pivot.rotation_euler.z = math.radians(26)
        pivot.keyframe_insert(data_path="rotation_euler", index=2, frame=300)

    # Make linear spin interpolation on PropBells for constant RPM feel
    for q in ("FL", "FR", "RL", "RR"):
        top = tops[q]
        if top.animation_data and top.animation_data.action:
            act = top.animation_data.action
            if hasattr(act, "fcurves"):
                for fc in act.fcurves:
                    if fc.data_path == "rotation_euler":
                        for kp in fc.keyframe_points:
                            kp.interpolation = "LINEAR"

    # Frame camera slightly wider so thrust cones, hover ring, and wingtips fit cleanly in 9:16
    cam = bpy.data.objects.get("StudioCam")
    if cam:
        cam.location = (0.56, -0.79, 0.41)
        cam.data.lens = 46.0
    cam_target = bpy.data.objects.get("CamTarget")
    if cam_target:
        cam_target.location = (0.0, 0.0, 0.05)

    # Save packed rigged template
    out_blend = os.path.join(SCRIPT_DIR, "templates", "drone_evolution_rig_9x16.blend")
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=out_blend)
    print("SAVED_RIG_BLEND:", out_blend)

    # Render 6 fast EEVEE proof stills across every key beat
    stills_dir = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "out", "stills", "blender-drone-rig"))
    os.makedirs(stills_dir, exist_ok=True)
    scene.render.resolution_percentage = 50

    beats = [
        (32, "beat01_single_torque.png"),
        (82, "beat02a_twin_canceled.png"),
        (114, "beat02b_side_roll.png"),
        (164, "beat03_xframe_4rotors.png"),
        (206, "beat04_electronics.png"),
        (285, "beat06_hover_complete.png"),
    ]
    for f, fname in beats:
        scene.frame_set(f)
        out_png = os.path.join(stills_dir, fname)
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print("RENDERED:", out_png)

    scene.render.resolution_percentage = 100


if __name__ == "__main__":
    build_rig()
