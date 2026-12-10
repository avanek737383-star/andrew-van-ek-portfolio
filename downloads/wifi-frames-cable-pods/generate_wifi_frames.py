#!/usr/bin/env python3
"""Parametric 1-piece portrait Wi-Fi QR card frame generator (2.0" x 3.5").

Designed for zero-support FDM printing (GVSU Atomic Object Tech Showcase):
- Open-top U-channel frame tilted 16 deg backward with integrated rear easel fin
- Accepts 2.0" x 3.5" (50.8 x 88.9 mm) portrait paper or cardstock cards
- Hidden 26 mm circular recess on inside back wall for optional 25 mm NFC tag
- Exports both a 1-piece test STL and a 5-piece master build plate STL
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
CARD_W = 50.8          # 2.0 inches
CARD_H = 88.9          # 3.5 inches

SLOT_CLEARANCE_W = 1.0 # 51.8 mm internal slot width
SLOT_W = CARD_W + SLOT_CLEARANCE_W
SLOT_THICK = 1.5       # Front-to-back paper/cardstock slot depth
SLOT_H = 89.5          # Pocket height along frame slope

WALL_SIDE = 4.6        # Side frame border width -> 61.0 mm outer width
FRAME_W = SLOT_W + 2 * WALL_SIDE
BEZEL_LIP = 3.2        # Front lip retaining card edges -> 45.4 mm open window
WINDOW_W = SLOT_W - 2 * BEZEL_LIP

FRONT_WALL = 2.0       # Front bezel thickness
BACK_WALL = 2.6        # Solid back wall (1.9 mm behind NFC recess)
FRAME_THICK = FRONT_WALL + SLOT_THICK + BACK_WALL  # 6.1 mm

BASE_FLOOR = 4.5       # Solid floor below card bottom
FRAME_H = BASE_FLOOR + SLOT_H  # 94.0 mm along tilted plane
CORNER_R = 2.8         # Outer rounded corner radius
TILT_DEG = 16.0        # Backward lean angle from vertical

# Rear integrated easel fin
FIN_W = 22.0           # Wide enough for lateral stability
FIN_BASE_DEPTH = 38.0  # From front toe (y=0) to rear heel (y=38)
FIN_ATTACH_H = 58.0    # Height up the tilted frame back where fin meets

# Top finger notch (on back wall only, for easy card removal)
NOTCH_W = 16.0
NOTCH_D = 7.0

# Hidden 25 mm NFC sticker recess (inside back wall behind paper)
NFC_DIAM = 26.0
NFC_DEPTH = 0.7

# Master plate layout (5 pieces)
GAP_X = 10.0
GAP_Y = 12.0


def m3d_to_trimesh(man: m3d.Manifold) -> trimesh.Trimesh:
    mesh = man.to_mesh()
    verts = np.array(mesh.vert_properties, dtype=np.float64)
    faces = np.array(mesh.tri_verts, dtype=np.int64)
    tm = trimesh.Trimesh(vertices=verts, faces=faces, process=True)
    return tm


def rounded_rect_cs(w: float, h: float, r: float, circ_segs: int = 24) -> m3d.CrossSection:
    """Centered 2D rounded rectangle CrossSection."""
    if r <= 0:
        return m3d.CrossSection.square([w, h], center=True)
    r = min(r, w / 2.0 - 0.01, h / 2.0 - 0.01)
    pts = []
    hw, hh = w / 2.0, h / 2.0
    corners = [
        (hw - r, hh - r, 0.0),
        (-hw + r, hh - r, math.pi / 2.0),
        (-hw + r, -hh + r, math.pi),
        (hw - r, -hh + r, 3.0 * math.pi / 2.0),
    ]
    for cx, cy, start_ang in corners:
        for i in range(circ_segs + 1):
            ang = start_ang + (math.pi / 2.0) * (i / circ_segs)
            pts.append([cx + r * math.cos(ang), cy + r * math.sin(ang)])
    return m3d.CrossSection([pts])


def build_single_frame() -> m3d.Manifold:
    """Build one watertight, zero-support portrait Wi-Fi frame sitting on Z=0."""
    # Work in local frame coordinates first:
    # X: [-FRAME_W/2, +FRAME_W/2]
    # Y (thickness, front=0 to back=FRAME_THICK): [0, FRAME_THICK]
    # Z_local (along frame slope, bottom=0 to top=FRAME_H): [0, FRAME_H]

    # 1. Outer body slab (rounded at top corners, crisp at bottom for clean tilt)
    # Build in (X, Z_local) extruded along Y, then orient.
    # Let's make top corners rounded (CORNER_R) and bottom corners lightly rounded (1.5 mm)
    hw = FRAME_W / 2.0
    r_top = CORNER_R
    r_bot = 1.5
    pts = []
    segs = 16
    # Bottom-right -> top-right -> top-left -> bottom-left
    corners = [
        (hw - r_bot, r_bot, -math.pi / 2.0),
        (hw - r_top, FRAME_H - r_top, 0.0),
        (-hw + r_top, FRAME_H - r_top, math.pi / 2.0),
        (-hw + r_bot, r_bot, math.pi),
    ]
    for cx, cz, ang0 in corners:
        r = r_bot if cz < FRAME_H / 2 else r_top
        for i in range(segs + 1):
            ang = ang0 + (math.pi / 2.0) * (i / segs)
            pts.append([cx + r * math.cos(ang), cz + r * math.sin(ang)])

    body_2d = m3d.CrossSection([pts])
    # Extrude along +Z_extrude = FRAME_THICK, then rotate X +90 so extrusion is along +Y
    body = m3d.Manifold.extrude(body_2d, FRAME_THICK)
    # Currently: X=width, Y=height(0..FRAME_H), Z=thickness(0..FRAME_THICK)
    # Rotate +90 around X: (x, y, z) -> (x, -z, y), then shift Y by +FRAME_THICK
    body = body.rotate([90.0, 0.0, 0.0]).translate([0.0, FRAME_THICK, 0.0])
    # Now: X in [-FRAME_W/2, +FRAME_W/2], Y in [0, FRAME_THICK] (front at Y=0, back at Y=FRAME_THICK),
    # Z_local in [0, FRAME_H].

    # 2. Front window cutout (open-top U-channel: no top horizontal bridge!)
    # Starts at Z_local = BASE_FLOOR + 2.5 (so bottom bezel covers bottom 2.5 mm of card)
    win_z0 = BASE_FLOOR + 2.5
    win_h = FRAME_H - win_z0 + 2.0  # extend past top for clean cut
    win_box = m3d.Manifold.cube([WINDOW_W, FRONT_WALL + 2.0, win_h], center=False)
    win_box = win_box.translate([-WINDOW_W / 2.0, -1.0, win_z0])
    # Add subtle 45-deg bottom corner chamfers inside window for aesthetic polish
    frame = body - win_box

    # 3. Card pocket slot (between front bezel and back wall, open at top)
    slot_box = m3d.Manifold.cube([SLOT_W, SLOT_THICK, SLOT_H + 2.0], center=False)
    slot_box = slot_box.translate([-SLOT_W / 2.0, FRONT_WALL, BASE_FLOOR])
    frame = frame - slot_box

    # Top lead-in flare on slot (gentle 45-deg chamfer at Z_local = FRAME_H - 1.2 .. FRAME_H)
    flare_h = 1.2
    flare_d = 0.8
    flare_pts = [
        [-SLOT_W / 2.0, FRAME_H - flare_h],
        [SLOT_W / 2.0, FRAME_H - flare_h],
        [SLOT_W / 2.0 + 0.6, FRAME_H + 0.5],
        [-SLOT_W / 2.0 - 0.6, FRAME_H + 0.5],
    ]
    flare_cs = m3d.CrossSection([flare_pts])
    flare_y = m3d.Manifold.extrude(flare_cs, SLOT_THICK + 2 * flare_d)
    # Wait: better to make a proper prism in (Y, Z) extruded along X for Y-flare!
    yz_flare = m3d.CrossSection([[
        [FRONT_WALL, FRAME_H - flare_h],
        [FRONT_WALL + SLOT_THICK, FRAME_H - flare_h],
        [FRONT_WALL + SLOT_THICK + flare_d, FRAME_H + 0.2],
        [FRONT_WALL - flare_d, FRAME_H + 0.2],
    ]])
    flare_prism = m3d.Manifold.extrude(yz_flare, SLOT_W + 1.0)
    # Extrude in Z -> rotate to X: rotate Y +90 maps (x,y,z)->(z,y,-x)
    # Easier: swap coordinates explicitly by rotating [0, 90, 0] and [90, 0, 0]
    # Let's rotate [0, 90, 0] -> X=z(0..SLOT_W+1), Y=y(Y), Z=-x(-Z)
    # Even cleaner: build in 3D via loft/hull of two cubes or simple rotated extrude:
    flare_prism = flare_prism.rotate([90.0, 0.0, 90.0]).translate([-SLOT_W / 2.0 - 0.5, 0.0, 0.0])
    # Wait: let's check rotation [90,0,90]:
    # R_x(90): (x, y, z) -> (x, -z, y)
    # Then R_z(90): (x, -z, y) -> (z, x, y) -> so original x->Y, y->Z, z->X! Yes!
    frame = frame - flare_prism

    # 4. Top-center semicircular finger notch on the BACK wall (makes card removal easy)
    notch_cyl = m3d.Manifold.cylinder(BACK_WALL + 2.0, NOTCH_W / 2.0, NOTCH_W / 2.0, 32)
    notch_cyl = notch_cyl.rotate([-90.0, 0.0, 0.0]).translate([0.0, FRONT_WALL + SLOT_THICK - 0.5, FRAME_H])
    frame = frame - notch_cyl

    # 5. Hidden 26 mm circular NFC sticker recess on INSIDE of back wall (behind paper!)
    # Centered inside the viewing window area (around Z_local = BASE_FLOOR + SLOT_H * 0.48)
    nfc_z = BASE_FLOOR + SLOT_H * 0.48
    nfc_r = NFC_DIAM / 2.0
    # Use a slight conical chamfer on the recess outer edge (r -> r - 0.5) so top overhang prints cleanly
    nfc_cyl = m3d.Manifold.cylinder(NFC_DEPTH + 0.5, nfc_r, nfc_r - 0.4, 48)
    # Orient cylinder axis along +Y, starting at Y = FRONT_WALL + SLOT_THICK - 0.5
    nfc_cyl = nfc_cyl.rotate([-90.0, 0.0, 0.0]).translate([0.0, FRONT_WALL + SLOT_THICK - 0.5, nfc_z])
    frame = frame - nfc_cyl

    # 6. Tilt the frame backward around X by -TILT_DEG?
    # Check rotation sign: right-hand rule around +X rotates +Y toward +Z, +Z toward -Y.
    # We want top (+Z) to lean BACKWARD (+Y)! So rotate around X by -TILT_DEG!
    # Wait: R_x(-theta): y' = y*cos(-theta) - z*sin(-theta) = y*cos + z*sin (+Y for +Z!).
    # z' = y*sin(-theta) + z*cos(-theta) = -y*sin + z*cos.
    frame_tilted = frame.rotate([-TILT_DEG, 0.0, 0.0])

    # After tilting by -TILT_DEG, the bottom edge at Y=FRAME_THICK dips slightly below Z=0:
    # z'(y=FRAME_THICK, z=0) = -FRAME_THICK * sin(TILT_DEG) ≈ -1.68 mm.
    # So we extend the bottom slightly or lift it so we can slice Z < 0 cleanly!
    # Let's add a small solid skirt below Z_local=0 before tilting so Z=0 slice is full-width solid!
    skirt = m3d.Manifold.cube([FRAME_W, FRAME_THICK, 4.0], center=False).translate([-FRAME_W / 2.0, 0.0, -4.0])
    # Wait: match bottom rounded width by extruding body_2d? Even simpler: shift frame_tilted up by
    # +FRAME_THICK * sin(TILT_DEG) and add a solid front wedge foot underneath, OR
    # build the base plinth + rear easel fin directly in world coordinates, unioned with frame_tilted!

    # Compute exact world Z shift so lowest front edge touches Z=0 after cutting Z<0:
    # Actually if we extend the frame downward by 3 mm before tilting, then slice off everything Z < 0,
    # the bottom sits flush on Z=0 with the full FRAME_W width!
    # Let's do that cleanly by extending bottom of body down to Z_local = -3.0!
    ext_bot = m3d.Manifold.extrude(
        m3d.CrossSection([[
            [hw - r_bot, -4.0],
            [hw - r_bot, 2.0],
            [-hw + r_bot, 2.0],
            [-hw + r_bot, -4.0],
        ]]),
        FRAME_THICK
    ).rotate([90.0, 0.0, 0.0]).translate([0.0, FRAME_THICK, 0.0])
    # Better: just extrude the exact bottom profile of `body` (at Z_local=0..r_bot) straight down!
    bot_profile = m3d.CrossSection([[
        [-hw + r_bot, 0.0],
        [hw - r_bot, 0.0],
        [hw - r_bot, FRAME_THICK],
        [-hw + r_bot, FRAME_THICK],
    ]])
    # Even cleaner: make the bottom corners of `body` square (with a 0.6 mm print chamfer after tilting!)
    # Wait: square bottom corners at the table look super architectural and prevent tiny overhangs!
    # Let's rebuild `body` with square bottom corners (0..FRAME_H) and rounded top corners!
    pts_sq = [
        [hw, 0.0],
        [hw, FRAME_H - r_top],
    ]
    for i in range(segs + 1):
        ang = 0.0 + (math.pi / 2.0) * (i / segs)
        pts_sq.append([hw - r_top + r_top * math.cos(ang), FRAME_H - r_top + r_top * math.sin(ang)])
    for i in range(segs + 1):
        ang = math.pi / 2.0 + (math.pi / 2.0) * (i / segs)
        pts_sq.append([-hw + r_top + r_top * math.cos(ang), FRAME_H - r_top + r_top * math.sin(ang)])
    pts_sq.append([-hw, 0.0])

    # Include -4 mm downward skirt so tilting and slicing at Z=0 leaves a full flat base
    pts_sq_ext = [
        [hw, -4.0],
        [hw, FRAME_H - r_top],
    ] + pts_sq[2:-1] + [
        [-hw, -4.0],
    ]
    body_sq = m3d.Manifold.extrude(m3d.CrossSection([pts_sq_ext]), FRAME_THICK)
    body_sq = body_sq.rotate([90.0, 0.0, 0.0]).translate([0.0, FRAME_THICK, 0.0])

    frame = body_sq - win_box - slot_box - flare_prism - notch_cyl - nfc_cyl
    frame_tilted = frame.rotate([-TILT_DEG, 0.0, 0.0])

    # 7. Integrated Rear Easel Fin (built in world space: X centered, Y=back, Z>=0)
    # Exact Y position of the tilted frame's outer back face as a function of Z:
    # A point (y_local = FRAME_THICK, z_local) rotated by -TILT_DEG around X gives:
    #   y_world = FRAME_THICK * cos(rad) + z_local * sin(rad)
    #   z_world = -FRAME_THICK * sin(rad) + z_local * cos(rad)
    # Solving for y_world(z_world):
    #   y_back(z) = FRAME_THICK / cos(rad) + z * tan(rad)
    rad = math.radians(TILT_DEG)
    y_back_0 = FRAME_THICK / math.cos(rad)
    y_back_attach = y_back_0 + FIN_ATTACH_H * math.tan(rad)
    embed = 1.2  # bury 1.2 mm into the 2.6 mm solid back wall (never reaches card slot)
    fin_yz = m3d.CrossSection([[
        [y_back_0 - embed, -1.0],
        [FIN_BASE_DEPTH, -1.0],
        [FIN_BASE_DEPTH, 4.0],             # crisp 4 mm vertical heel face
        [y_back_attach - embed, FIN_ATTACH_H],
        [y_back_0 - embed + (FIN_ATTACH_H - 8.0) * math.tan(rad), FIN_ATTACH_H - 8.0],
    ]])
    fin = m3d.Manifold.extrude(fin_yz, FIN_W)
    # Rotate [90, 0, 90] -> original (x=Y, y=Z, z=X_extrude) maps to world (X=z, Y=x, Z=y)
    fin = fin.rotate([90.0, 0.0, 90.0]).translate([-FIN_W / 2.0, 0.0, 0.0])

    # Subtle flared foot pad on bottom of the fin for extra side-to-side stability
    heel_pad = m3d.Manifold.extrude(
        rounded_rect_cs(FIN_W + 8.0, 12.0, 2.5),
        4.0
    ).translate([0.0, FIN_BASE_DEPTH - 6.0, 0.0])

    combined = frame_tilted + fin + heel_pad

    # Slice cleanly at Z >= 0 (trim away the -4 mm skirt below the bed)
    cutter = m3d.Manifold.cube([300.0, 300.0, 300.0], center=False).translate([-150.0, -50.0, 0.0])
    combined = combined ^ cutter  # intersection with Z >= 0 half-space

    # Add 0.5 mm bottom chamfer (elephant-foot relief) by intersecting with a slightly inset Z=0..0.5 skirt?
    # Actually let's check if 0.5 mm chamfer is easy: we can keep Z=0 crisp or apply a tiny bevel.
    # Let's shift so min_x, min_y, min_z = (0, 0, 0) or centered in X, min_y=0, min_z=0.
    bb = combined.bounding_box()
    combined = combined.translate([-(bb[0] + bb[3]) / 2.0, -bb[1], -bb[2]])
    return combined


def build_five_pack(single: m3d.Manifold) -> m3d.Manifold:
    """Arrange 5 identical frames on one compact build plate (3 front + 2 back)."""
    bb = single.bounding_box()
    w = bb[3] - bb[0]
    d = bb[4] - bb[1]

    parts = []
    # Row 1 (front): 3 units centered around X=0
    for i in range(3):
        x = (i - 1) * (w + GAP_X)
        parts.append(single.translate([x, 0.0, 0.0]))

    # Row 2 (back): 2 units centered around X=0
    y2 = d + GAP_Y
    for i in range(2):
        x = (i - 0.5) * (w + GAP_X)
        parts.append(single.translate([x, y2, 0.0]))

    plate = m3d.Manifold.compose(parts)
    pbb = plate.bounding_box()
    plate = plate.translate([-(pbb[0] + pbb[3]) / 2.0, -(pbb[1] + pbb[4]) / 2.0, -pbb[2]])
    return plate


def render_preview(mesh: trimesh.Trimesh, out_png: str, title: str, views=None):
    """Save clean multi-angle 3D preview PNG using matplotlib."""
    if views is None:
        views = [(22, -55, "Front Isometric"), (22, 130, "Rear Isometric")]

    fig = plt.figure(figsize=(6 * len(views), 5.5), dpi=160)
    verts = mesh.vertices
    faces = mesh.faces

    # Decimate lightly only if huge; our meshes are small (<20k faces)
    tris = verts[faces]
    # Compute simple face shading from normals
    norms = mesh.face_normals
    light = np.array([0.4, -0.6, 0.7])
    light /= np.linalg.norm(light)
    intensity = np.clip(0.45 + 0.55 * np.dot(norms, light), 0.15, 1.0)
    colors = np.zeros((len(faces), 4))
    colors[:, 0] = 0.22 * intensity + 0.06
    colors[:, 1] = 0.24 * intensity + 0.06
    colors[:, 2] = 0.28 * intensity + 0.08
    colors[:, 3] = 1.0

    min_b, max_b = mesh.bounds
    center = (min_b + max_b) / 2.0
    span = np.max(max_b - min_b) * 0.6

    for idx, (elev, azim, sub_title) in enumerate(views, 1):
        ax = fig.add_subplot(1, len(views), idx, projection="3d")
        poly = Poly3DCollection(tris, facecolors=colors, edgecolor=(0.1, 0.1, 0.12, 0.08), linewidth=0.15)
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
    out_dir = os.path.expanduser("~/Downloads/GVSU_WiFi_Portrait_Frame_STLs")
    os.makedirs(out_dir, exist_ok=True)

    single_m = build_single_frame()
    plate_m = build_five_pack(single_m)

    single_tm = m3d_to_trimesh(single_m)
    plate_tm = m3d_to_trimesh(plate_m)

    # Validation checks
    for name, tm in [("1PC", single_tm), ("5PCS", plate_tm)]:
        dims = tm.bounds[1] - tm.bounds[0]
        vol_cm3 = tm.volume / 1000.0
        # Typical ~20% infill + perimeters uses roughly 35-45% of solid volume at 1.24 g/cm3
        est_pla_g = vol_cm3 * 0.42 * 1.24
        print(f"=== {name} ===")
        print(f"  Watertight: {tm.is_watertight}, IsVolume: {tm.is_volume}, Euler: {tm.euler_number}")
        print(f"  Bounds min: {np.round(tm.bounds[0], 2)}, max: {np.round(tm.bounds[1], 2)}")
        print(f"  Size (X x Y x Z): {dims[0]:.2f} x {dims[1]:.2f} x {dims[2]:.2f} mm")
        print(f"  Solid Volume: {vol_cm3:.2f} cm^3 | Est. PLA (~20% infill): {est_pla_g:.1f} g")
        if name == "1PC":
            com = tm.center_mass
            print(f"  Center of Mass: X={com[0]:.2f}, Y={com[1]:.2f}, Z={com[2]:.2f} mm (Base Y=0..{dims[1]:.2f})")

    # Cross-section check on 1PC using manifold3d native slice (no scipy needed)
    print("=== 1PC Slice Verification ===")
    for z in [0.1, 2.5, 4.4, 8.0, 45.0, 88.0]:
        cs = single_m.slice(z)
        print(f"  Z={z:5.1f} mm: contours={cs.num_contour()}, area={cs.area():.1f} mm^2")

    stl_1pc = os.path.join(out_dir, "GVSU_WiFi_Portrait_Frame_1PC.stl")
    stl_5pc = os.path.join(out_dir, "GVSU_WiFi_Portrait_Frame_5PCS.stl")
    png_1pc = os.path.join(out_dir, "GVSU_WiFi_Portrait_Frame_1PC_Preview.png")
    png_5pc = os.path.join(out_dir, "GVSU_WiFi_Portrait_Frame_5PCS_Preview.png")

    single_tm.export(stl_1pc)
    plate_tm.export(stl_5pc)

    dims1 = single_tm.bounds[1] - single_tm.bounds[0]
    dims5 = plate_tm.bounds[1] - plate_tm.bounds[0]
    render_preview(
        single_tm,
        png_1pc,
        f"1-Piece Portrait Wi-Fi Frame ({dims1[0]:.1f} x {dims1[1]:.1f} x {dims1[2]:.1f} mm)",
    )
    render_preview(
        plate_tm,
        png_5pc,
        f"5-Piece Master Plate ({dims5[0]:.1f} x {dims5[1]:.1f} x {dims5[2]:.1f} mm)",
        views=[(28, -50, "Front Isometric"), (82, -90, "Top-Down Plate Layout")],
    )
    print("Exported files to:", out_dir)


if __name__ == "__main__":
    main()
