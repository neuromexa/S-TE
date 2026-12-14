# Path-traced room photo with Blender Cycles (CPU), called by scripts/render-rooms.cjs.
#   python cycles-room.py <room.glb> <out.png> <json settings>
# Needs the `bpy` package (pip install bpy). Light really bounces here: soft corners,
# colour bleeding from walls, windows and lamps that light the room.
import json
import math
import sys

import bpy
from mathutils import Vector

glb, out, cfg = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])

bpy.ops.wm.read_factory_settings(use_empty=True)
# RAW: light values come in as written in three.js (candela / lux), scaled below
bpy.ops.import_scene.gltf(filepath=glb, export_import_convert_lighting_mode="RAW")
scene = bpy.context.scene


def to_blender(v):  # glTF (y up) -> Blender (z up)
    x, y, z = v
    return Vector((x, -z, y))


# ---------- lights: glTF photometric units are too dim for an interior, set them by hand
for ob in scene.objects:
    if ob.type != "LIGHT":
        continue
    L = ob.data
    if L.type == "SUN":
        L.energy *= cfg.get("sun", 1.0)
        L.angle = math.radians(cfg.get("sunAngle", 6))
        L.color = (1.0, 0.95, 0.88)
    elif L.type == "POINT":
        L.energy *= cfg.get("lamp", 12.0)
        L.shadow_soft_size = 0.08
    elif L.type == "SPOT":
        L.energy *= cfg.get("lamp", 12.0)

# ---------- materials
for mat in bpy.data.materials:
    if not mat.use_nodes:
        continue
    nt = mat.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not bsdf:
        continue
    if mat.name.startswith("window_view"):
        # bright daylight behind the glass
        bsdf.inputs["Emission Strength"].default_value = cfg.get("window", 6.0)
        bsdf.inputs["Base Color"].default_value = (0, 0, 0, 1)
        continue
    es = bsdf.inputs["Emission Strength"]
    em = bsdf.inputs["Emission Color"]
    lit = es.default_value > 0 and (em.is_linked or sum(em.default_value[:3]) > 0.01)
    if lit:
        es.default_value *= cfg.get("glow", 1.6)
    # a little sheen of real wax/varnish on everything that is not fabric or bare metal
    if "Coat Weight" in bsdf.inputs and bsdf.inputs["Roughness"].default_value < 0.65 and bsdf.inputs["Metallic"].default_value < 0.5 and not lit:
        bsdf.inputs["Coat Weight"].default_value = 0.08
        bsdf.inputs["Coat Roughness"].default_value = 0.2

# ---------- world: soft daylight coming through the open front of the room
world = bpy.data.worlds.new("sky")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
c = cfg.get("sky", "#fff1e0").lstrip("#")
bg.inputs["Color"].default_value = tuple(int(c[i : i + 2], 16) / 255 for i in (0, 2, 4)) + (1,)
bg.inputs["Strength"].default_value = cfg.get("skyStrength", 1.6)
# mirrors and polished metal would show the bright sky through the open front:
# glossy rays see a warm wall behind the camera instead
nt = world.node_tree
lp = nt.nodes.new("ShaderNodeLightPath")
wall = nt.nodes.new("ShaderNodeBackground")
w = cfg.get("backWall", "#d8c8b2").lstrip("#")
wall.inputs["Color"].default_value = tuple(int(w[i : i + 2], 16) / 255 for i in (0, 2, 4)) + (1,)
wall.inputs["Strength"].default_value = cfg.get("backWallStrength", 0.9)
mix = nt.nodes.new("ShaderNodeMixShader")
outn = nt.nodes["World Output"]
nt.links.new(lp.outputs["Is Glossy Ray"], mix.inputs[0])
nt.links.new(bg.outputs[0], mix.inputs[1])
nt.links.new(wall.outputs[0], mix.inputs[2])
nt.links.new(mix.outputs[0], outn.inputs["Surface"])

# a wall behind the camera that only reflections see. Polished metal samples the bright sky
# through the open front directly (as a light), so the world trick above is not enough for a
# mirror facing the camera: it rendered as a white, glowing doorway.
if cfg.get("frontWall"):
    bpy.ops.mesh.primitive_plane_add(size=1)
    fw = bpy.context.active_object
    fw.scale = (40, 12, 1)
    fw.rotation_euler = (math.radians(90), 0, 0)
    fw.location = to_blender([0, 2.0, cfg["pos"][2] + 0.6])
    fm = bpy.data.materials.new("front_wall")
    fm.use_nodes = True
    fb = fm.node_tree.nodes["Principled BSDF"]
    fb.inputs["Base Color"].default_value = wall.inputs["Color"].default_value
    fb.inputs["Roughness"].default_value = 0.9
    fw.data.materials.append(fm)
    fw.visible_camera = False
    fw.visible_diffuse = False
    fw.visible_shadow = False
    fw.visible_volume_scatter = False
    fw.visible_transmission = False

# ---------- camera
cam_data = bpy.data.cameras.new("cam")
cam_data.sensor_fit = "VERTICAL"
cam_data.angle = math.radians(cfg.get("fov", 36))
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
cam.location = to_blender(cfg["pos"])
direction = to_blender(cfg["tgt"]) - cam.location
cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

# ---------- render settings
scene.render.engine = "CYCLES"
cy = scene.cycles
cy.device = "CPU"
cy.samples = cfg.get("samples", 96)
cy.use_adaptive_sampling = True
cy.adaptive_threshold = 0.02
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.max_bounces = 8
cy.diffuse_bounces = 4
cy.glossy_bounces = 3
cy.transmission_bounces = 6
cy.transparent_max_bounces = 8
cy.sample_clamp_indirect = 6
cy.blur_glossy = 1.0
scene.render.resolution_x = cfg.get("w", 1200)
scene.render.resolution_y = cfg.get("h", 800)
scene.render.resolution_percentage = 100
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = cfg.get("look", "AgX - Medium High Contrast")
scene.view_settings.exposure = cfg.get("exposure", 0.0)
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = out
bpy.ops.render.render(write_still=True)
print("done", out)
