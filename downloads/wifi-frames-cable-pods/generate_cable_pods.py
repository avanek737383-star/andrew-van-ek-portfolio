#!/usr/bin/env python3
"""Parametric Stackable Cable Storage Pods + Snap Lids (USB-C through 10ft HDMI).

Designed for GVSU Atomic Object Tech Showcase (under 5-piece & 12-hr limits):
- 4-piece master plate: 1 Slim Pod (28 mm) + 1 Deep HDMI Pod (48 mm) + 2 Snap Lids
- 108.0 x 88.0 mm rounded-rectangle footprint (R=16 mm corners -> 103.2 x 83.2 mm
  internal cavity sized to coil a stiff 10 ft / 3 m HDMI 2.0 cable without kinking)
- Positive-lock 45-deg chamfered snap ridges (0.25 mm per-side lid clearance)
  + front thumb pry tab for reliable retention in backpacks/camping/hotels
- Recessed front label pad (50 x 12.5 mm) sized for 1/2" (12 mm) label tape
- Zero supports, zero bridging, 0.6 mm bottom anti-elephant's-foot chamfers
"""

import os
import math
import numpy as np
import manifold3d as m3d
import trimesh
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection


# --- Configurable Dimensions (mm) ---
POD_W = 108.0              # Outer width (103.2 mm internal for 10ft HDMI coils)
POD_D = 88.0               # Outer depth (83.2 mm internal)
POD_R = 16.0               # Generous corner radius to prevent cable kinking
WALL = 2.4                 # Side wall thickness
FLOOR = 3.0                # Solid bottom floor thickness
CHAMFER = 0.6              # Bottom anti-elephant's-foot chamfer

POD_SLIM_H = 28.0          # Slim Pod outer height (25.0 mm inside)
POD_DEEP_H = 48.0          # Deep / 10ft HDMI Pod outer height (45.0 mm inside)

# Front label recess (for 12 mm / 1/2" label tape)
LABEL_W = 50.0
LABEL_H = 12.5
LABEL_DEPTH = 0.5

# Snap-fit lid parameters (calibrated to 0.25 mm per-side clearance)
CLEARANCE = 0.25           # 0.25 mm per side -> 108.5 x 88.5 mm inner pocket
LID_WALL = 2.0             # Skirt wall thickness -> 112.5 x 92.5 mm outer
LID_ROOF = 2.4             # Solid top thickness
LID_SKIRT_H = 6.6          # Skirt overlap down over pod rim
LID_TOTAL_H = LID_ROOF + LID_SKIRT_H  # 9.0 mm
SNAP_GROOVE = 0.45         # 45-deg chamfered groove depth on pod rim
SNAP_BEAD = 0.42           # Inward snap bead height on lid (0.17 mm tactile snap)
SNAP_Z_FROM_RIM = 2.2      # Distance from pod top edge to snap groove center
SNAP_LEN_X = 56.0          # Snap bead length along 108 mm front/back walls
SNAP_LEN_Y = 38.0          # Snap bead length along 88 mm left/right walls

# Front thumb pry tab on lid (+Y in upside-down print -> -Y front when flipped!)
TAB_W = 26.0
TAB_PROJ = 4.0
TAB_H = 2.6

# Build plate spacing
GAP_X = 6.0
GAP_Y = 6.0


def m3d_to_trimesh(man: m3d.Manifold) -> trimesh.Trimesh:
    mesh = man.to_mesh()
    verts = np.array(mesh.vert_properties, dtype=np.float64)
    faces = np.array(mesh.tri_verts, dtype=np.int64)
    return trimesh.Trimesh(vertices=verts, faces=faces, process=True)


def rounded_rect_cs(w: float, d: float, r: float, segs: int = 20) -> m3d.CrossSection:
    r = min(r, w / 2.0 - 0.01, d / 2.0 - 0.01)
    hw, hd = w / 2.0, d / 2.0
    pts = []
    corners = [
        (hw - r, hd - r, 0.0),
        (-hw + r, hd - r, math.pi / 2.0),
        (-hw + r, -hd + r, math.pi),
        (hw - r, -hd + r, 3.0 * math.pi / 2.0),
    ]
    for cx, cy, a0 in corners:
        for i in range(segs + 1):
            a = a0 + (math.pi / 2.0) * (i / segs)
            pts.append([cx + r * math.cos(a), cy + r * math.sin(a)])
    return m3d.CrossSection([pts])


def chamfered_bottom_prism(w: float, d: float, r: float, h: float, ch: float) -> m3d.Manifold:
    """Create a rounded-rect prism from Z=0..h with a 45-deg bottom chamfer ch."""
    bot = m3d.Manifold.extrude(rounded_rect_cs(w - 2 * ch, d - 2 * ch, max(0.5, r - ch)), 0.02)
    mid = m3d.Manifold.extrude(rounded_rect_cs(w, d, r), 0.02).translate([0.0, 0.0, ch])
    bevel = (bot + mid).hull()
    main = m3d.Manifold.extrude(rounded_rect_cs(w, d, r), h - ch).translate([0.0, 0.0, ch])
    return bevel + main


def build_snap_groove_ring(w: float, d: float, depth: float, len_x: float, len_y: float, z_center: float) -> m3d.Manifold:
    """45-deg diamond-profile ring along the 4 straight walls for snap grooves/beads."""
    diamond = m3d.CrossSection([[
        [0.0, -depth],
        [depth, 0.0],
        [0.0, depth],
        [-depth, 0.0],
    ]])
    bar_x = m3d.Manifold.extrude(diamond, len_x).rotate([90.0, 0.0, 90.0]).translate([-len_x / 2.0, 0.0, 0.0])
    bar_y = m3d.Manifold.extrude(diamond, len_y).rotate([90.0, 0.0, 90.0]).translate([-len_y / 2.0, 0.0, 0.0]).rotate([0.0, 0.0, 90.0])

    front = bar_x.translate([0.0, -d / 2.0, z_center])
    back = bar_x.translate([0.0, d / 2.0, z_center])
    left = bar_y.translate([-w / 2.0, 0.0, z_center])
    right = bar_y.translate([w / 2.0, 0.0, z_center])
    return front + back + left + right


def build_pod(total_h: float) -> m3d.Manifold:
    """Build one cable storage pod centered in X/Y with base at Z=0."""
    outer = chamfered_bottom_prism(POD_W, POD_D, POD_R, total_h, CHAMFER)

    in_w = POD_W - 2 * WALL
    in_d = POD_D - 2 * WALL
    in_r = POD_R - WALL
    cavity = m3d.Manifold.extrude(
        rounded_rect_cs(in_w, in_d, in_r),
        total_h - FLOOR + 1.0
    ).translate([0.0, 0.0, FLOOR])

    pod = outer - cavity

    # Snap groove around upper rim (stays above label pad)
    groove_z = total_h - SNAP_Z_FROM_RIM
    grooves = build_snap_groove_ring(POD_W, POD_D, SNAP_GROOVE, SNAP_LEN_X, SNAP_LEN_Y, groove_z)
    pod = pod - grooves

    # Front label recess (-Y face), placed strictly below lid skirt zone
    max_label_top = total_h - LID_SKIRT_H - 1.8
    label_z0 = max(5.0, (max_label_top - LABEL_H + 5.0) / 2.0)
    if label_z0 + LABEL_H > max_label_top:
        label_z0 = max(4.5, max_label_top - LABEL_H)

    yz_label = m3d.CrossSection([[
        [-POD_D / 2.0 - 0.5, label_z0],
        [-POD_D / 2.0 + LABEL_DEPTH, label_z0 + LABEL_DEPTH],
        [-POD_D / 2.0 + LABEL_DEPTH, label_z0 + LABEL_H - LABEL_DEPTH],
        [-POD_D / 2.0 - 0.5, label_z0 + LABEL_H],
    ]])
    label_cut = m3d.Manifold.extrude(yz_label, LABEL_W)
    label_cut = label_cut.rotate([90.0, 0.0, 90.0]).translate([-LABEL_W / 2.0, 0.0, 0.0])
    pod = pod - label_cut

    return pod


def build_lid() -> m3d.Manifold:
    """Build one snap-fit lid oriented UPSIDE-DOWN at Z=0 (zero supports)."""
    in_w = POD_W + 2 * CLEARANCE
    in_d = POD_D + 2 * CLEARANCE
    in_r = POD_R + CLEARANCE
    out_w = in_w + 2 * LID_WALL
    out_d = in_d + 2 * LID_WALL
    out_r = in_r + LID_WALL

    outer = chamfered_bottom_prism(out_w, out_d, out_r, LID_TOTAL_H, CHAMFER)

    pocket = m3d.Manifold.extrude(
        rounded_rect_cs(in_w, in_d, in_r),
        LID_SKIRT_H + 1.0
    ).translate([0.0, 0.0, LID_ROOF])

    # 0.5 mm 45-deg lead-in flare at lid skirt entrance
    flare_bot = m3d.Manifold.extrude(rounded_rect_cs(in_w, in_d, in_r), 0.02).translate([0.0, 0.0, LID_TOTAL_H - 0.6])
    flare_top = m3d.Manifold.extrude(rounded_rect_cs(in_w + 1.0, in_d + 1.0, in_r + 0.5), 0.02).translate([0.0, 0.0, LID_TOTAL_H + 0.1])
    flare = (flare_bot + flare_top).hull()

    lid = outer - pocket - flare

    # Inward 45-deg snap beads on the 4 straight inner skirt walls
    bead_z = LID_ROOF + SNAP_Z_FROM_RIM
    beads = build_snap_groove_ring(in_w, in_d, SNAP_BEAD, SNAP_LEN_X - 2.0, SNAP_LEN_Y - 2.0, bead_z)
    lid = lid + beads

    # Thumb pry tab on +Y face in upside-down print -> aligns above front (-Y) label pad when snapped on!
    tab_bot = m3d.Manifold.extrude(
        rounded_rect_cs(TAB_W - 2.0, 1.0, 0.4),
        0.02
    ).translate([0.0, out_d / 2.0 - 0.5, LID_TOTAL_H - TAB_H - 2.8])
    tab_mid = m3d.Manifold.extrude(
        rounded_rect_cs(TAB_W, TAB_PROJ * 2.0, 1.8),
        0.02
    ).translate([0.0, out_d / 2.0, LID_TOTAL_H - TAB_H])
    tab_top = m3d.Manifold.extrude(
        rounded_rect_cs(TAB_W, TAB_PROJ * 2.0, 1.8),
        TAB_H
    ).translate([0.0, out_d / 2.0, LID_TOTAL_H - TAB_H])
    tab = (tab_bot + tab_mid).hull() + tab_top
    tab = tab - pocket
    lid = lid + tab

    return lid


def render_preview(mesh: trimesh.Trimesh, out_png: str, title: str, views=None):
    if views is None:
        views = [(26, -55, "Front Isometric"), (75, -90, "Top-Down Layout")]

    fig = plt.figure(figsize=(6 * len(views), 5.5), dpi=160)
    verts = mesh.vertices
    faces = mesh.faces
    tris = verts[faces]
    norms = mesh.face_normals
    light = np.array([0.4, -0.6, 0.7])
    light /= np.linalg.norm(light)
    intensity = np.clip(0.45 + 0.55 * np.dot(norms, light), 0.15, 1.0)
    colors = np.zeros((len(faces), 4))
    colors[:, 0] = 0.20 * intensity + 0.06
    colors[:, 1] = 0.25 * intensity + 0.06
    colors[:, 2] = 0.30 * intensity + 0.08
    colors[:, 3] = 1.0

    min_b, max_b = mesh.bounds
    center = (min_b + max_b) / 2.0
    span = np.max(max_b - min_b) * 0.58

    for idx, (elev, azim, sub_title) in enumerate(views, 1):
        ax = fig.add_subplot(1, len(views), idx, projection="3d")
        poly = Poly3DCollection(tris, facecolors=colors, edgecolor=(0.1, 0.1, 0.12, 0.06), linewidth=0.12)
        ax.add_collection3d(poly)
        ax.set_xlim(center[0] - span, center[0] + span)
        ax.set_ylim(center[1] - span, center[1] + span)
        ax.set_zlim(0, span * 2.0)
        ax.view_init(elev=elev, azim=azim)
        ax.set_box_aspect([1, 1, 1])
        ax.set_xlabel("X (mm)")
        ax.set_ylabel("Y (mm)")
        ax.set_zlabel("Z (mm)")
        ax.set_title(sub_title, fontsize=11, fontweight="bold")

    fig.suptitle(title, fontsize=13, fontweight="bold")
    plt.tight_layout()
    plt.savefig(out_png, bbox_inches="tight")
    plt.close(fig)


def main():
    out_dir = os.path.expanduser("~/Downloads/GVSU_Cable_Pods_STLs")
    os.makedirs(out_dir, exist_ok=True)

    slim = build_pod(POD_SLIM_H)
    deep = build_pod(POD_DEEP_H)
    lid = build_lid()

    # Verify assembled fit (flip lid 180 deg around X)
    lid_flipped_slim = lid.rotate([180.0, 0.0, 0.0]).translate([0.0, 0.0, POD_SLIM_H + LID_ROOF])
    overlap_m = slim ^ lid_flipped_slim
    overlap_vol = overlap_m.volume() / 1000.0
    print(f"Assembled Slim + Lid overlap (snap bead engagement only): {overlap_vol:.4f} cm^3")

    lid_bb = lid.bounding_box()
    lid_w = lid_bb[3] - lid_bb[0]
    lid_d = lid_bb[4] - lid_bb[1]
    lid_y_mid = (lid_bb[1] + lid_bb[4]) / 2.0
    lid_centered = lid.translate([0.0, -lid_y_mid, 0.0])

    x_step = max(POD_W, lid_w) + GAP_X
    y_back = (POD_D / 2.0) + (GAP_Y / 2.0)
    y_front = -(lid_d / 2.0) - (GAP_Y / 2.0)

    plate = m3d.Manifold.compose([
        slim.translate([-x_step / 2.0, y_back, 0.0]),
        deep.translate([x_step / 2.0, y_back, 0.0]),
        lid_centered.translate([-x_step / 2.0, y_front, 0.0]),
        lid_centered.translate([x_step / 2.0, y_front, 0.0]),
    ])
    pbb = plate.bounding_box()
    plate = plate.translate([-(pbb[0] + pbb[3]) / 2.0, -(pbb[1] + pbb[4]) / 2.0, -pbb[2]])

    # Assembled stack preview (Deep Pod on bottom + Slim Pod stacked on top)
    deep_capped = deep + lid.rotate([180.0, 0.0, 0.0]).translate([0.0, 0.0, POD_DEEP_H + LID_ROOF])
    slim_capped = slim + lid_flipped_slim
    stacked_demo = deep_capped + slim_capped.translate([0.0, 0.0, POD_DEEP_H + LID_ROOF])

    for name, m in [("Slim Pod", slim), ("Deep HDMI Pod", deep), ("Snap Lid", lid), ("4PCS Plate", plate)]:
        tm = m3d_to_trimesh(m)
        dims = tm.bounds[1] - tm.bounds[0]
        vol_cm3 = tm.volume / 1000.0
        est_pla = vol_cm3 * 0.42 * 1.24
        print(f"=== {name} ===")
        print(f"  Watertight: {tm.is_watertight}, IsVolume: {tm.is_volume}, Euler: {tm.euler_number}, Components: {len(m.decompose())}")
        print(f"  Size (X x Y x Z): {dims[0]:.2f} x {dims[1]:.2f} x {dims[2]:.2f} mm")
        print(f"  Solid Vol: {vol_cm3:.2f} cm^3 | Est. PLA (~20% infill): {est_pla:.1f} g")

    plate_tm = m3d_to_trimesh(plate)
    slim_tm = m3d_to_trimesh(slim)
    deep_tm = m3d_to_trimesh(deep)
    lid_tm = m3d_to_trimesh(lid)
    demo_tm = m3d_to_trimesh(stacked_demo)

    plate_stl = os.path.join(out_dir, "GVSU_Stackable_Cable_Pods_4PCS.stl")
    plate_tm.export(plate_stl)
    slim_tm.export(os.path.join(out_dir, "01_Cable_Pod_Slim_28mm.stl"))
    deep_tm.export(os.path.join(out_dir, "02_Cable_Pod_Deep_HDMI_48mm.stl"))
    lid_tm.export(os.path.join(out_dir, "03_Cable_Pod_Snap_Lid.stl"))

    pdims = plate_tm.bounds[1] - plate_tm.bounds[0]
    render_preview(
        plate_tm,
        os.path.join(out_dir, "GVSU_Stackable_Cable_Pods_4PCS_Preview.png"),
        f"4-Piece Cable Pods Master Plate ({pdims[0]:.1f} x {pdims[1]:.1f} x {pdims[2]:.1f} mm)",
        views=[(30, -55, "Isometric Plate"), (82, -90, "Top-Down Layout")],
    )
    render_preview(
        demo_tm,
        os.path.join(out_dir, "GVSU_Stackable_Cable_Pods_Stacked_Demo.png"),
        "Assembled Stack Concept (Deep 10ft HDMI Pod + Slim Pod, Both Snap-Lidded)",
        views=[(22, -55, "Front Isometric (Label Pads + Tabs)"), (22, 130, "Rear Isometric")],
    )
    print("Exported to:", out_dir)


if __name__ == "__main__":
    main()
