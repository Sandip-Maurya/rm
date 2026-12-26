"""
Reusable 9:16 Aerospace / Engineering Studio Template for Blender 5.3+
===================================================================
Sets up a dark Branch-Education-style product studio with:
  - 1080x1920 @ 30 FPS (vertical Shorts/Reels format)
  - Real Poly Haven HDRI driving metallic/glass reflections while showing
    a clean dark slate backdrop to camera rays (Light Path split)
  - 3-point softbox lighting (Key + Cool Cyan Rim + Subtle Warm Rim)
  - Satin obsidian studio floor + concentric CAD calibration rings
  - 50mm product camera mounted to an orbit pivot Empty + Track-To target
  - Reusable animation helpers for progressive snap-in & exploded views
  - Local fast preview (EEVEE) and Colab-ready Cycles GPU presets

Usage (headless or inside Blender):
  blender --background --python tools/blender/studio_template.py -- --save tools/blender/templates/studio_9x16.blend
"""

import math
import os
import sys
import bpy
from mathutils import Vector


def _get_or_create_collection(name: str, parent=None):
    if name in bpy.data.collections:
        col = bpy.data.collections[name]
    else:
        col = bpy.data.collections.new(name)
        target = parent if parent is not None else bpy.context.scene.collection
        target.children.link(col)
    return col


def _link_exclusively(obj, collection):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    collection.objects.link(obj)


def _find_principled(mat):
    return next(
        (n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"),
        None,
    )


def _set_input_safe(node, name, value):
    sock = node.inputs.get(name)
    if sock is not None:
        sock.default_value = value


def configure_world_hdri_split(
    hdri_strength: float = 0.42,
    camera_bg_color=(0.004, 0.007, 0.016, 1.0),
):
    """
    Keep whatever HDRI Environment Texture is already loaded in the world
    for specular reflections & diffuse fill, while displaying a clean dark
    studio color to camera rays (ideal for crisp mobile typography overlays).
    """
    scene = bpy.context.scene
    world = scene.world
    if world is None:
        world = bpy.data.worlds.new("StudioWorld")
        scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nodes = nt.nodes
    links = nt.links

    env_tex = next((n for n in nodes if n.type == "TEX_ENVIRONMENT"), None)
    bg_nodes = [n for n in nodes if n.type == "BACKGROUND"]
    output = next((n for n in nodes if n.type == "OUTPUT_WORLD"), None)
    if output is None:
        output = nodes.new("ShaderNodeOutputWorld")
        output.location = (600, 0)

    # Remove old split nodes if re-running idempotently
    for old_name in ("StudioBG_Camera", "StudioBG_LightPath", "StudioBG_Mix"):
        old = nodes.get(old_name)
        if old is not None:
            nodes.remove(old)

    bg_env = bg_nodes[0] if bg_nodes else nodes.new("ShaderNodeBackground")
    bg_env.location = (120, 120)
    bg_env.inputs["Strength"].default_value = hdri_strength
    if env_tex is not None:
        links.new(env_tex.outputs["Color"], bg_env.inputs["Color"])
    else:
        bg_env.inputs["Color"].default_value = (0.14, 0.19, 0.28, 1.0)

    bg_cam = nodes.new("ShaderNodeBackground")
    bg_cam.name = "StudioBG_Camera"
    bg_cam.location = (120, -100)
    bg_cam.inputs["Color"].default_value = camera_bg_color
    bg_cam.inputs["Strength"].default_value = 1.0

    lp = nodes.new("ShaderNodeLightPath")
    lp.name = "StudioBG_LightPath"
    lp.location = (120, 320)

    mix = nodes.new("ShaderNodeMixShader")
    mix.name = "StudioBG_Mix"
    mix.location = (380, 60)

    links.new(lp.outputs["Is Camera Ray"], mix.inputs["Fac"])
    links.new(bg_env.outputs["Background"], mix.inputs[1])
    links.new(bg_cam.outputs["Background"], mix.inputs[2])
    links.new(mix.outputs["Shader"], output.inputs["Surface"])


def _make_floor_material():
    mat = bpy.data.materials.get("Studio_Floor_Obsidian")
    if mat is None:
        mat = bpy.data.materials.new("Studio_Floor_Obsidian")
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    out.location = (620, 0)

    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (260, 0)
    _set_input_safe(bsdf, "Base Color", (0.003, 0.005, 0.011, 1.0))
    _set_input_safe(bsdf, "Metallic", 0.06)
    _set_input_safe(bsdf, "Roughness", 0.38)
    _set_input_safe(bsdf, "Specular IOR Level", 0.24)
    _set_input_safe(bsdf, "Coat Weight", 0.0)

    # Radial seamless fade into backdrop so there is zero visible horizon edge
    tex_coord = nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-560, -180)
    vec_math = nodes.new("ShaderNodeVectorMath")
    vec_math.operation = "LENGTH"
    vec_math.location = (-360, -180)
    map_r = nodes.new("ShaderNodeMapRange")
    map_r.location = (-160, -180)
    map_r.inputs["From Min"].default_value = 0.55
    map_r.inputs["From Max"].default_value = 1.65
    map_r.inputs["To Min"].default_value = 1.0
    map_r.inputs["To Max"].default_value = 0.0
    map_r.clamp = True

    links.new(tex_coord.outputs["Object"], vec_math.inputs[0])
    links.new(vec_math.outputs["Value"], map_r.inputs["Value"])
    links.new(map_r.outputs["Result"], bsdf.inputs["Alpha"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def _make_emissive_material(name: str, color, strength: float):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = _find_principled(mat)
    if bsdf:
        _set_input_safe(bsdf, "Base Color", (*color, 1.0))
        _set_input_safe(bsdf, "Emission Color", (*color, 1.0))
        _set_input_safe(bsdf, "Emission Strength", strength)
        _set_input_safe(bsdf, "Roughness", 0.25)
    return mat


def _build_floor_and_rings(studio_col):
    # Remove previous template floor/rings if rebuilding
    for name in ("Studio_Floor", "Studio_Ring_Inner", "Studio_Ring_Mid", "Studio_Ring_Outer"):
        old = bpy.data.objects.get(name)
        if old is not None:
            bpy.data.objects.remove(old, do_unlink=True)

    bpy.ops.mesh.primitive_circle_add(
        vertices=96, radius=6.0, fill_type="NGON", location=(0, 0, 0)
    )
    floor = bpy.context.active_object
    floor.name = "Studio_Floor"
    floor.data.materials.clear()
    floor.data.materials.append(_make_floor_material())
    _link_exclusively(floor, studio_col)

    ring_specs = [
        ("Studio_Ring_Inner", 0.25, 0.0012, (0.22, 0.74, 0.97), 2.2),
        ("Studio_Ring_Mid", 0.41, 0.0009, (0.22, 0.74, 0.97), 0.75),
        ("Studio_Ring_Outer", 0.58, 0.0007, (0.35, 0.48, 0.65), 0.28),
    ]
    for rname, major_r, minor_r, col, strength in ring_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_segments=96,
            minor_segments=12,
            major_radius=major_r,
            minor_radius=minor_r,
            location=(0, 0, 0.001),
        )
        ring = bpy.context.active_object
        ring.name = rname
        ring.data.materials.clear()
        ring.data.materials.append(_make_emissive_material(f"Mat_{rname}", col, strength))
        _link_exclusively(ring, studio_col)


def _aim_object_at(obj, target_pos=(0.0, 0.0, 0.06)):
    direction = Vector(target_pos) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def _build_lights(studio_col):
    for name in ("Key_Softbox", "Rim_Cyan", "Rim_Warm", "Fill_Top", "Light"):
        old = bpy.data.objects.get(name)
        if old is not None and old.type == "LIGHT":
            bpy.data.objects.remove(old, do_unlink=True)

    specs = [
        {
            "name": "Key_Softbox",
            "location": (0.85, -0.95, 0.95),
            "energy": 22.0,
            "color": (0.98, 0.99, 1.0),
            "size": 0.75,
            "size_y": 0.55,
            "target": (0.0, 0.0, 0.03),
            "spread_deg": 68,
        },
        {
            "name": "Rim_Cyan",
            "location": (-0.95, 0.85, 0.55),
            "energy": 18.0,
            "color": (0.38, 0.8, 1.0),
            "size": 0.72,
            "size_y": 0.38,
            "target": (0.0, 0.0, 0.04),
            "spread_deg": 62,
        },
        {
            "name": "Rim_Warm",
            "location": (0.9, 0.92, 0.48),
            "energy": 14.0,
            "color": (1.0, 0.76, 0.46),
            "size": 0.62,
            "size_y": 0.35,
            "target": (0.0, 0.0, 0.03),
            "spread_deg": 62,
        },
        {
            "name": "Fill_Top",
            "location": (0.0, -0.1, 1.45),
            "energy": 5.5,
            "color": (0.78, 0.88, 1.0),
            "size": 0.9,
            "size_y": 0.9,
            "target": (0.0, 0.0, 0.03),
            "spread_deg": 75,
        },
    ]

    for s in specs:
        ldata = bpy.data.lights.new(s["name"], type="AREA")
        ldata.energy = s["energy"]
        ldata.color = s["color"]
        ldata.shape = "RECTANGLE"
        ldata.size = s["size"]
        ldata.size_y = s["size_y"]
        if hasattr(ldata, "spread"):
            ldata.spread = math.radians(s["spread_deg"])
        lobj = bpy.data.objects.new(s["name"], ldata)
        lobj.location = s["location"]
        _aim_object_at(lobj, s["target"])
        _link_exclusively(lobj, studio_col)


def _build_camera_rig(studio_col):
    for name in ("StudioCam", "CamTarget", "CamPivot", "Camera"):
        old = bpy.data.objects.get(name)
        if old is not None:
            bpy.data.objects.remove(old, do_unlink=True)

    target = bpy.data.objects.new("CamTarget", None)
    target.empty_display_type = "PLAIN_AXES"
    target.empty_display_size = 0.08
    target.location = (0.0, 0.0, 0.08)
    _link_exclusively(target, studio_col)

    pivot = bpy.data.objects.new("CamPivot", None)
    pivot.empty_display_type = "CIRCLE"
    pivot.empty_display_size = 0.25
    pivot.location = (0.0, 0.0, 0.0)
    _link_exclusively(pivot, studio_col)

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 50.0
    cam_data.clip_start = 0.01
    cam_data.clip_end = 100.0
    cam_data.dof.use_dof = False

    cam = bpy.data.objects.new("StudioCam", cam_data)
    cam.location = (0.48, -0.66, 0.34)
    cam.parent = pivot

    track = cam.constraints.new(type="TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"

    _link_exclusively(cam, studio_col)
    bpy.context.scene.camera = cam
    return cam, target, pivot


def configure_render_settings(engine: str = "EEVEE", transparent: bool = False):
    scene = bpy.context.scene
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.fps = 30
    scene.frame_start = 1
    scene.frame_end = 180
    scene.render.film_transparent = transparent
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA" if transparent else "RGB"

    # Try preferred engine cleanly
    desired = "CYCLES" if engine.upper() == "CYCLES" else "BLENDER_EEVEE"
    try:
        scene.render.engine = desired
    except TypeError:
        for fallback in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "CYCLES"):
            try:
                scene.render.engine = fallback
                break
            except TypeError:
                continue

    # Color management: AgX for realistic studio highlight rolloff
    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except TypeError:
        pass
    scene.view_settings.exposure = 0.15


def configure_cycles_final(samples: int = 128, use_gpu: bool = True, motion_blur: bool = True):
    """Switch active scene to production Cycles preset (for Colab GPU or local final)."""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.015
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 6
    scene.cycles.transparent_max_bounces = 8
    scene.render.use_motion_blur = motion_blur
    scene.render.motion_blur_shutter = 0.5
    if use_gpu:
        scene.cycles.device = "GPU"


def add_snap_in_keyframe(obj, start_frame: int, end_frame: int, offset=(0.0, 0.0, 0.35)):
    """Keyframes a part snapping from `location + offset` to its rest `location`."""
    rest = obj.location.copy()
    obj.location = rest + Vector(offset)
    obj.keyframe_insert(data_path="location", frame=start_frame)
    obj.hide_render = True
    obj.keyframe_insert(data_path="hide_render", frame=max(1, start_frame - 1))
    obj.hide_render = False
    obj.keyframe_insert(data_path="hide_render", frame=start_frame)

    obj.location = rest
    obj.keyframe_insert(data_path="location", frame=end_frame)


def set_camera_orbit(pivot, start_frame: int, end_frame: int, start_deg: float, end_deg: float):
    """Smoothly orbits the camera rig pivot Empty around world Z."""
    pivot.rotation_euler.z = math.radians(start_deg)
    pivot.keyframe_insert(data_path="rotation_euler", index=2, frame=start_frame)
    pivot.rotation_euler.z = math.radians(end_deg)
    pivot.keyframe_insert(data_path="rotation_euler", index=2, frame=end_frame)


def setup_studio(remove_default_cube: bool = True):
    studio_col = _get_or_create_collection("Studio")
    _get_or_create_collection("Subject")
    _get_or_create_collection("Annotations")

    if remove_default_cube:
        cube = bpy.data.objects.get("Cube")
        if cube is not None:
            bpy.data.objects.remove(cube, do_unlink=True)

    configure_world_hdri_split()
    _build_floor_and_rings(studio_col)
    _build_lights(studio_col)
    _build_camera_rig(studio_col)
    configure_render_settings(engine="EEVEE", transparent=False)

    return {
        "engine": bpy.context.scene.render.engine,
        "res": (bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y),
        "fps": bpy.context.scene.render.fps,
        "camera": bpy.context.scene.camera.name if bpy.context.scene.camera else None,
        "collections": [c.name for c in bpy.data.collections],
    }


if __name__ == "__main__":
    info = setup_studio()
    print("Studio template ready:", info)

    if "--" in sys.argv:
        args = sys.argv[sys.argv.index("--") + 1 :]
        if "--save" in args:
            out_path = os.path.abspath(args[args.index("--save") + 1])
            os.makedirs(os.path.dirname(out_path), exist_ok=True)
            bpy.ops.file.pack_all()
            bpy.ops.wm.save_as_mainfile(filepath=out_path)
            print("Saved packed studio blend:", out_path)
