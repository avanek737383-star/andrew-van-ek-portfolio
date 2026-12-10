#!/usr/bin/env python3
"""Generate printable US Letter (8-up) 2.0" x 3.5" Wi-Fi QR cards.

Exact sizing matches GVSU_WiFi_Portrait_Frame_1PC / 5PCS:
- Card size: 2.00" x 3.50" (50.8 x 88.9 mm) -> 600 x 1050 px @ 300 DPI
- Safe inner margin: >= 6.0 mm so the 3D-printed frame bezel never clips text/QR
- Layout: 2 columns x 4 rows rotated sideways (7.0" x 8.0" block on 8.5" x 11")
  giving generous 0.75" L/R and 1.50" T/B margins for any campus printer.

Usage:
  python3 generate_wifi_cards.py
  python3 generate_wifi_cards.py --ssid "MyHomeWiFi" --password "secret" --title "GUEST WI-FI"
  python3 generate_wifi_cards.py --ssid "MyHomeWiFi" --password "secret" --nfc
"""

import argparse
import os
import subprocess
import sys
import segno
from PIL import Image, ImageDraw, ImageFont

DPI = 300
PAGE_W = int(8.5 * DPI)   # 2550 px
PAGE_H = int(11.0 * DPI)  # 3300 px

CARD_W = int(2.0 * DPI)   # 600 px (50.8 mm)
CARD_H = int(3.5 * DPI)   # 1050 px (88.9 mm)


def load_font(paths, size, index=0):
    for p in paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size=size, index=index)
            except Exception:
                try:
                    return ImageFont.truetype(p, size=size)
                except Exception:
                    pass
    return ImageFont.load_default()


def escape_wifi_field(val: str) -> str:
    for ch in ("\\", ";", ",", '"', ":"):
        val = val.replace(ch, "\\" + ch)
    return val


def build_wifi_payload(ssid: str, password: str, security: str = "WPA", hidden: bool = False) -> str:
    sec = security.upper()
    s = escape_wifi_field(ssid)
    p = escape_wifi_field(password)
    h = "H:true;" if hidden else ""
    if sec == "NOPASS":
        return f"WIFI:T:nopass;S:{s};{h};"
    return f"WIFI:T:{sec};S:{s};P:{p};{h};"


def draw_wifi_icon(draw: ImageDraw.ImageDraw, cx: int, cy: int, color=(30, 35, 44)):
    """Draw a crisp minimalist Wi-Fi arc icon centered near (cx, cy)."""
    for r, width in [(34, 6), (22, 6), (11, 5)]:
        bbox = [cx - r, cy - r, cx + r, cy + r]
        draw.arc(bbox, start=225, end=315, fill=color, width=width)
    dot_r = 4
    draw.ellipse([cx - dot_r, cy - dot_r + 4, cx + dot_r, cy + dot_r + 4], fill=color)


def draw_centered_text(draw: ImageDraw.ImageDraw, text: str, y: int, font, fill, width: int):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(((width - tw) // 2 - bbox[0], y - bbox[1]), text, font=font, fill=fill)
    return th


def make_card_image(
    ssid: str,
    password: str,
    title: str = "WI-FI",
    security: str = "WPA",
    hidden: bool = False,
    nfc: bool = False,
    hide_password: bool = False,
    blank: bool = False,
) -> Image.Image:
    card = Image.new("RGB", (CARD_W, CARD_H), (255, 255, 255))
    draw = ImageDraw.Draw(card)

    sans_bold = load_font(
        ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"],
        size=52,
        index=1,
    )
    sans_sub = load_font(
        ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Supplemental/Arial.ttf"],
        size=24,
        index=0,
    )
    label_font = load_font(
        ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"],
        size=21,
        index=1,
    )
    mono_font = load_font(
        ["/System/Library/Fonts/SFNSMono.ttf", "/System/Library/Fonts/HelveticaNeue.ttc"],
        size=24,
    )

    dark = (22, 26, 33)
    muted = (96, 104, 118)
    border_col = (214, 219, 228)
    pill_bg = (246, 248, 251)

    # Subtle inner hairline (safe inside 3.2 mm bezel; mainly visual framing)
    safe_x = 72  # 6.1 mm from L/R edges
    # Top header
    draw_wifi_icon(draw, CARD_W // 2, 118, color=dark)
    draw_centered_text(draw, title.upper(), 146, sans_bold, dark, CARD_W)
    sub_txt = "Scan QR or tap phone to join" if nfc else "Point camera to connect"
    draw_centered_text(draw, sub_txt, 212, sans_sub, muted, CARD_W)

    # Divider line
    draw.line([(safe_x + 24, 256), (CARD_W - safe_x - 24, 256)], fill=border_col, width=2)

    # QR code region (centered)
    qr_target = 430  # ~36.4 mm wide -> fits comfortably inside 45.4 mm open window
    qr_top = 290
    qr_left = (CARD_W - qr_target) // 2

    if blank:
        draw.rectangle(
            [qr_left, qr_top, qr_left + qr_target, qr_top + qr_target],
            outline=border_col,
            width=3,
        )
        draw_centered_text(draw, "QR CODE", qr_top + qr_target // 2 - 14, sans_sub, muted, CARD_W)
    else:
        payload = build_wifi_payload(ssid, password, security=security, hidden=hidden)
        qr = segno.make(payload, error="M")
        # Render QR at integer module scaling, then paste cleanly
        mat_w = len(qr.matrix)
        scale = max(1, qr_target // (mat_w + 4))
        img_size = (mat_w + 4) * scale
        qr_img = Image.new("RGB", (img_size, img_size), (255, 255, 255))
        qdraw = ImageDraw.Draw(qr_img)
        for r_idx, row in enumerate(qr.matrix):
            for c_idx, val in enumerate(row):
                if val:
                    x0 = (c_idx + 2) * scale
                    y0 = (r_idx + 2) * scale
                    qdraw.rectangle([x0, y0, x0 + scale - 1, y0 + scale - 1], fill=(0, 0, 0))
        # Subtle card frame around QR
        pad = 10
        draw.rounded_rectangle(
            [
                (CARD_W - img_size) // 2 - pad,
                qr_top - pad,
                (CARD_W + img_size) // 2 + pad,
                qr_top + img_size + pad,
            ],
            radius=16,
            outline=border_col,
            width=2,
        )
        card.paste(qr_img, ((CARD_W - img_size) // 2, qr_top))

    # Bottom credentials pill (above 6.5 mm bottom bezel safe margin: y <= 965)
    box_top = 768
    box_bot = 955
    draw.rounded_rectangle(
        [safe_x, box_top, CARD_W - safe_x, box_bot],
        radius=16,
        fill=pill_bg,
        outline=border_col,
        width=2,
    )

    if blank:
        draw_centered_text(draw, "NETWORK", box_top + 22, label_font, muted, CARD_W)
        draw.line([(safe_x + 28, box_top + 74), (CARD_W - safe_x - 28, box_top + 74)], fill=border_col, width=2)
        draw_centered_text(draw, "PASSWORD", box_top + 98, label_font, muted, CARD_W)
        draw.line([(safe_x + 28, box_top + 150), (CARD_W - safe_x - 28, box_top + 150)], fill=border_col, width=2)
    else:
        draw_centered_text(draw, "NETWORK", box_top + 18, label_font, muted, CARD_W)
        ssid_disp = ssid if len(ssid) <= 24 else ssid[:22] + ".."
        draw_centered_text(draw, ssid_disp, box_top + 46, mono_font, dark, CARD_W)

        if security.upper() == "NOPASS":
            draw_centered_text(draw, "OPEN NETWORK", box_top + 108, label_font, muted, CARD_W)
        elif hide_password:
            draw_centered_text(draw, "SCAN TO JOIN", box_top + 108, label_font, muted, CARD_W)
        else:
            draw_centered_text(draw, "PASSWORD", box_top + 98, label_font, muted, CARD_W)
            pw_disp = password if len(password) <= 24 else password[:22] + ".."
            draw_centered_text(draw, pw_disp, box_top + 126, mono_font, dark, CARD_W)

    return card


def make_letter_sheet(card_img: Image.Image) -> Image.Image:
    """Place 8 cards (2 cols x 4 rows rotated 90 deg) centered on US Letter."""
    sheet = Image.new("RGB", (PAGE_W, PAGE_H), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)

    # Rotate card 90 deg clockwise -> becomes 1050 x 600 px (3.5" x 2.0")
    rot = card_img.rotate(-90, expand=True)
    rw, rh = rot.size  # 1050 x 600

    cols, rows = 2, 4
    grid_w = cols * rw  # 2100 px (7.0")
    grid_h = rows * rh  # 2400 px (8.0")
    x0 = (PAGE_W - grid_w) // 2  # 225 px (0.75")
    y0 = (PAGE_H - grid_h) // 2  # 450 px (1.50")

    for r in range(rows):
        for c in range(cols):
            px = x0 + c * rw
            py = y0 + r * rh
            sheet.paste(rot, (px, py))

    # Crisp light gray dashed cut grid + corner crop ticks outside the grid
    cut_col = (185, 190, 200)
    tick_col = (110, 115, 125)
    for c in range(cols + 1):
        gx = x0 + c * rw
        # Dashed vertical cut line
        for y in range(y0, y0 + grid_h, 18):
            draw.line([(gx, y), (gx, min(y + 9, y0 + grid_h))], fill=cut_col, width=1)
        # Outer crop ticks
        draw.line([(gx, y0 - 36), (gx, y0 - 10)], fill=tick_col, width=2)
        draw.line([(gx, y0 + grid_h + 10), (gx, y0 + grid_h + 36)], fill=tick_col, width=2)

    for r in range(rows + 1):
        gy = y0 + r * rh
        for x in range(x0, x0 + grid_w, 18):
            draw.line([(x, gy), (min(x + 9, x0 + grid_w), gy)], fill=cut_col, width=1)
        draw.line([(x0 - 36, gy), (x0 - 10, gy)], fill=tick_col, width=2)
        draw.line([(x0 + grid_w + 10, gy), (x0 + grid_w + 36, gy)], fill=tick_col, width=2)

    # Tiny print-scale instruction footer (in bottom margin)
    footer_font = load_font(
        ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Supplemental/Arial.ttf"],
        size=24,
    )
    note = 'Print at 100% / Actual Size (do NOT "Scale to Fit") on US Letter  |  Cut along dashed lines (2.0" x 3.5" each)'
    draw_centered_text(draw, note, PAGE_H - 170, footer_font, (120, 125, 135), PAGE_W)
    return sheet


def main():
    parser = argparse.ArgumentParser(description='Generate 8-up US Letter PDF of 2.0" x 3.5" Wi-Fi QR cards.')
    parser.add_argument("--ssid", help="Wi-Fi network name (SSID)")
    parser.add_argument("--password", default="", help="Wi-Fi password")
    parser.add_argument("--security", default="WPA", choices=["WPA", "WEP", "nopass"], help="Security type")
    parser.add_argument("--hidden", action="store_true", help="Hidden SSID")
    parser.add_argument("--title", default="WI-FI", help='Header title (e.g. "GUEST WI-FI")')
    parser.add_argument("--nfc", action="store_true", help='Show "Scan QR or tap phone to join" subtitle')
    parser.add_argument("--hide-password", action="store_true", help="Omit plaintext password from card face")
    parser.add_argument("--blank", action="store_true", help="Generate blank write-in cards")
    parser.add_argument("--out", help="Output PDF path")
    parser.add_argument("--png-preview", help="Optional PNG preview path")
    parser.add_argument("--no-open", action="store_true", help="Do not auto-open PDF in Preview")
    args = parser.parse_args()

    out_dir = os.path.dirname(os.path.abspath(__file__))

    if not args.blank and not args.ssid:
        if sys.stdin.isatty():
            print('--- 2.0" x 3.5" Wi-Fi QR Card Generator (100% Local) ---')
            args.ssid = input("Wi-Fi Name (SSID): ").strip()
            if not args.ssid:
                print("SSID cannot be empty.")
                sys.exit(1)
            sec_in = input("Security [WPA / WEP / nopass] (default WPA): ").strip()
            if sec_in:
                args.security = sec_in
            if args.security.upper() != "NOPASS":
                args.password = input("Wi-Fi Password: ").strip()
            t_in = input('Card Header Title (default "WI-FI"): ').strip()
            if t_in:
                args.title = t_in
            nfc_in = input("Include 'tap phone' NFC hint? [y/N]: ").strip().lower()
            args.nfc = nfc_in.startswith("y")
        else:
            parser.error("Provide --ssid (or --blank), or run interactively in Terminal.")

    card = make_card_image(
        ssid=args.ssid or "",
        password=args.password,
        title=args.title,
        security=args.security,
        hidden=args.hidden,
        nfc=args.nfc,
        hide_password=args.hide_password,
        blank=args.blank,
    )
    sheet = make_letter_sheet(card)

    if args.out:
        out_pdf = args.out
    elif args.blank:
        out_pdf = os.path.join(out_dir, "WiFi_Cards_Blank_WriteIn_8up.pdf")
    else:
        safe_name = "".join(ch if ch.isalnum() or ch in "-_" else "_" for ch in args.ssid)[:30]
        out_pdf = os.path.join(out_dir, f"WiFi_Cards_{safe_name}_8up.pdf")

    sheet.save(out_pdf, "PDF", resolution=float(DPI))
    print("Saved PDF:", out_pdf)

    if args.png_preview:
        sheet.resize((1275, 1650), Image.Resampling.LANCZOS).save(args.png_preview)
        print("Saved preview PNG:", args.png_preview)

    if not args.no_open and sys.platform == "darwin":
        subprocess.run(["open", out_pdf], check=False)


if __name__ == "__main__":
    main()
