"""
Reusable 3D Force-Vector & Engineering Annotation Library for Blender 5.3+
==========================================================================
Provides clean glowing CAD-style vector overlays for any evolutionary /
progressive build-up 3D explainer (drones, rockets, turbines, engines, GPUs):
  - create_thrust_arrow()   -> upward glowing shaft + beveled cone + base halo
  - create_torque_arc()     -> swept curved tube arrow around Z axis
  - create_gust_arrow()     -> directional side-force/wind arrow
  - create_status_ring()    -> precision glowing flat ring for hover/lock cues
  - set_visible_range()     -> clean hide_render/hide_viewport keyframing

All objects are placed in the `Annotations` collection so they can be
toggled or rendered as a separate pass at any time.
"""

import math
import bpy
from mathutils import Matrix, Vector


def _get_or_create_collection(name: str = "Annotations"):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def _link_exclusively(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def make_vector_material(name: str, rgb, strength: float = 1.65, alpha: float = 0.92):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    out.location = (420, 0)

    # Pure Emission mixed with subtle Transparent keeps rich saturated hues under AgX
    emit = nodes.new("ShaderNodeEmission")
    emit.location = (100, 80)
    emit.inputs["Color"].default_value = (*rgb, 1.0)
    emit.inputs["Strength"].default_value = strength

    if alpha >= 0.99:
        links.new(emit.outputs["Emission"], out.inputs["Surface"])
    else:
        transp = nodes.new("ShaderNodeBsdfTransparent")
        transp.location = (100, -80)
        mix = nodes.new("ShaderNodeMixShader")
        mix.location = (260, 0)
        mix.inputs["Fac"].default_value = alpha
        links.new(transp.outputs["BSDF"], mix.inputs[1])
        links.new(emit.outputs["Emission"], mix.inputs[2])
        links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def _disable_shadows(obj):
    if hasattr(obj, "visible_shadow"):
        obj.visible_shadow = False


def create_thrust_arrow(
    name: str,
    location=(0.0, 0.0, 0.0),
    height: float = 0.14,
    radius: float = 0.0055,
    color=(0.22, 0.74, 0.97),
    emission_strength: float = 4.0,
    collection_name: str = "Annotations",
):
    col = _get_or_create_collection(collection_name)
    root = bpy.data.objects.new(name, None)
    root.empty_display_type = "PLAIN_AXES"
    root.empty_display_size = 0.02
    root.location = location
    _link_exclusively(root, col)

    mat = make_vector_material(f"Mat_{name}", color, emission_strength, alpha=0.86)

    shaft_h = height * 0.68
    head_h = height * 0.36

    bpy.ops.mesh.primitive_cylinder_add(
        vertices=24, radius=radius, depth=shaft_h, location=(0, 0, shaft_h * 0.5)
    )
    shaft = bpy.context.active_object
    shaft.name = f"{name}_Shaft"
    shaft.data.materials.clear()
    shaft.data.materials.append(mat)
    shaft.parent = root
    _disable_shadows(shaft)
    _link_exclusively(shaft, col)

    bpy.ops.mesh.primitive_cone_add(
        vertices=28,
        radius1=radius * 2.85,
        radius2=0.0,
        depth=head_h,
        location=(0, 0, shaft_h + head_h * 0.42),
    )
    head = bpy.context.active_object
    head.name = f"{name}_Head"
    head.data.materials.clear()
    head.data.materials.append(mat)
    head.parent = root
    _disable_shadows(head)
    _link_exclusively(head, col)

    bpy.ops.mesh.primitive_torus_add(
        major_segments=40,
        minor_segments=10,
        major_radius=radius * 3.4,
        minor_radius=radius * 0.38,
        location=(0, 0, 0.002),
    )
    halo = bpy.context.active_object
    halo.name = f"{name}_Halo"
    halo.data.materials.clear()
    halo.data.materials.append(mat)
    halo.parent = root
    _disable_shadows(halo)
    _link_exclusively(halo, col)

    return root


def create_torque_arc(
    name: str,
    location=(0.0, 0.0, 0.04),
    radius: float = 0.16,
    tube_radius: float = 0.0055,
    arc_deg: float = 250.0,
    direction: int = -1,
    color=(0.96, 0.25, 0.37),
    emission_strength: float = 4.6,
    collection_name: str = "Annotations",
):
    col = _get_or_create_collection(collection_name)
    root = bpy.data.objects.new(name, None)
    root.empty_display_type = "CIRCLE"
    root.empty_display_size = 0.04
    root.location = location
    _link_exclusively(root, col)

    mat = make_vector_material(f"Mat_{name}", color, emission_strength, alpha=0.92)

    curve_data = bpy.data.curves.new(f"{name}_Curve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.resolution_u = 16
    curve_data.bevel_depth = tube_radius
    curve_data.bevel_resolution = 6

    spline = curve_data.splines.new("POLY")
    steps = 48
    span_rad = math.radians(arc_deg) * direction
    spline.points.add(steps)
    pts = []
    for i in range(steps + 1):
        a = (span_rad * i) / steps
        p = (math.cos(a) * radius, math.sin(a) * radius, 0.0)
        spline.points[i].co = (*p, 1.0)
        pts.append(Vector(p))

    arc_obj = bpy.data.objects.new(f"{name}_Tube", curve_data)
    arc_obj.data.materials.clear()
    arc_obj.data.materials.append(mat)
    arc_obj.parent = root
    _disable_shadows(arc_obj)
    _link_exclusively(arc_obj, col)

    end_pt = pts[-1]
    prev_pt = pts[-2]
    tangent = (end_pt - prev_pt).normalized()
    bpy.ops.mesh.primitive_cone_add(
        vertices=24,
        radius1=tube_radius * 3.1,
        radius2=0.0,
        depth=tube_radius * 7.0,
        location=end_pt + tangent * (tube_radius * 1.4),
    )
    head = bpy.context.active_object
    head.name = f"{name}_Head"
    head.rotation_euler = tangent.to_track_quat("Z", "Y").to_euler()
    head.data.materials.clear()
    head.data.materials.append(mat)
    head.parent = root
    _disable_shadows(head)
    _link_exclusively(head, col)

    return root


def create_gust_arrow(
    name: str,
    location=(-0.28, -0.02, 0.08),
    direction=(1.0, 0.0, -0.15),
    length: float = 0.16,
    radius: float = 0.006,
    color=(0.98, 0.72, 0.14),
    emission_strength: float = 4.4,
    collection_name: str = "Annotations",
):
    col = _get_or_create_collection(collection_name)
    root = create_thrust_arrow(
        name=name,
        location=location,
        height=length,
        radius=radius,
        color=color,
        emission_strength=emission_strength,
        collection_name=collection_name,
    )
    vec = Vector(direction).normalized()
    root.rotation_euler = vec.to_track_quat("Z", "Y").to_euler()
    return root


def create_status_ring(
    name: str,
    location=(0.0, 0.0, 0.015),
    radius: float = 0.28,
    thickness: float = 0.0032,
    color=(0.06, 0.85, 0.55),
    emission_strength: float = 3.8,
    collection_name: str = "Annotations",
):
    col = _get_or_create_collection(collection_name)
    bpy.ops.mesh.primitive_torus_add(
        major_segments=80,
        minor_segments=12,
        major_radius=radius,
        minor_radius=thickness,
        location=location,
    )
    ring = bpy.context.active_object
    ring.name = name
    ring.data.materials.clear()
    ring.data.materials.append(
        make_vector_material(f"Mat_{name}", color, emission_strength, alpha=0.85)
    )
    _disable_shadows(ring)
    _link_exclusively(ring, col)
    return ring


def _collect_tree(obj):
    out = [obj]
    for ch in obj.children:
        out.extend(_collect_tree(ch))
    return out


def set_visible_window(obj, show_frame: int, hide_frame: int = None):
    """Keyframes viewport + render visibility cleanly for an object and its children."""
    targets = _collect_tree(obj)
    for t in targets:
        if show_frame > 1:
            t.hide_render = True
            t.hide_viewport = True
            t.keyframe_insert(data_path="hide_render", frame=show_frame - 1)
            t.keyframe_insert(data_path="hide_viewport", frame=show_frame - 1)

        t.hide_render = False
        t.hide_viewport = False
        t.keyframe_insert(data_path="hide_render", frame=show_frame)
        t.keyframe_insert(data_path="hide_viewport", frame=show_frame)

        if hide_frame is not None:
            t.hide_render = False
            t.hide_viewport = False
            t.keyframe_insert(data_path="hide_render", frame=hide_frame - 1)
            t.keyframe_insert(data_path="hide_viewport", frame=hide_frame - 1)

            t.hide_render = True
            t.hide_viewport = True
            t.keyframe_insert(data_path="hide_render", frame=hide_frame)
            t.keyframe_insert(data_path="hide_viewport", frame=hide_frame)
