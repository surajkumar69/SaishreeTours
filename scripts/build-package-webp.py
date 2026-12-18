import os
import hashlib
from PIL import Image, ImageOps

BASE_DIR = r"D:\Code\Saishree Tours"
GEN_DIR = r"C:\Users\suraj\.gemini\antigravity\brain\ce238c57-46c1-451e-b8c7-a39d78650fc8"
PUB_IMG = os.path.join(BASE_DIR, "public", "images")
PKG_DIR = os.path.join(PUB_IMG, "packages")
os.makedirs(PKG_DIR, exist_ok=True)

ASSETS = [
    # 10 Unique Promotional Package Cards (1200 x 900)
    (os.path.join(GEN_DIR, "pkg_devgad_beach_1797590136367.jpg"), os.path.join(PKG_DIR, "devgad-beaches-tour.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "pkg_nivati_beach_1797590148088.jpg"), os.path.join(PKG_DIR, "nivati-bhogwe-devbag-tarkarli.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "diveagar_harihareshwar_coast_1797592093406.jpg"), os.path.join(PKG_DIR, "diveagar-harihareshwar-shrivardhan.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "malvan_tarkarli_fort_1797592112308.jpg"), os.path.join(PKG_DIR, "malvan-tarkarli-beach-tour.webp"), (1200, 900)),
    (os.path.join(PUB_IMG, "mahabaleshwar", "1-mahabaleshwar-valley.jpg"), os.path.join(PKG_DIR, "mahabaleshwar-1n2d.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "dest_panchgani_main_1797590116616.jpg"), os.path.join(PKG_DIR, "mahabaleshwar-panchgani-2n3d.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "rajasthan_jaipur_udaipur_1797592058483.jpg"), os.path.join(PKG_DIR, "jaipur-udaipur-4n5d.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "rajasthan_royal_circuit_1797592076889.jpg"), os.path.join(PKG_DIR, "royal-rajasthan-7n8d.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "hero_sahyadri_highway_1797590043079.jpg"), os.path.join(PKG_DIR, "pune-mumbai-daily-cab.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "konkan_homestay_ac_1797592248991.jpg"), os.path.join(PKG_DIR, "konkan-homestay-stays.webp"), (1200, 900)),

    # New Kia Carens 6+1 Vehicle Image (1200 x 800)
    (os.path.join(GEN_DIR, "fleet_kia_carens_1797592175524.jpg"), os.path.join(PUB_IMG, "fleet-kia-carens.webp"), (1200, 800)),

    # Dedicated Gallery Assets for Package Detail Pages (1200 x 900)
    (os.path.join(GEN_DIR, "rajasthan_jaisalmer_camp_1797592190543.jpg"), os.path.join(PKG_DIR, "gallery-jaisalmer-camp.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "rajasthan_udaipur_pichola_1797592206035.jpg"), os.path.join(PKG_DIR, "gallery-udaipur-palace.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "rajasthan_jaipur_amber_1797592232377.jpg"), os.path.join(PKG_DIR, "gallery-jaipur-amber.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "dest_diveagar_suvarna_ganesh_1797590131692.jpg"), os.path.join(PKG_DIR, "gallery-suvarna-ganesh.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "pkg_konkan_family_1797590119940.jpg"), os.path.join(PKG_DIR, "gallery-konkan-shore.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "dest_panchgani_card_1797590141205.jpg"), os.path.join(PKG_DIR, "gallery-panchgani-ghat.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "about_saishree_family_drive_1797590118104.jpg"), os.path.join(PKG_DIR, "gallery-expressway-family.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "fleet_corporate_sedan_1797590125534.jpg"), os.path.join(PKG_DIR, "gallery-corporate-cab.webp"), (1200, 900)),
    (os.path.join(GEN_DIR, "dest_ratnagiri_lighthouse_1797590115733.jpg"), os.path.join(PKG_DIR, "gallery-konkan-lighthouse.webp"), (1200, 900)),
]

seen_sha = set()
for src, dst, size in ASSETS:
    assert os.path.exists(src), f"Missing source: {src}"
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        fitted = ImageOps.fit(im, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        fitted.save(dst, "WEBP", quality=85, method=6)
    sha = hashlib.sha256(open(dst, "rb").read()).hexdigest()
    assert sha not in seen_sha, f"Duplicate SHA256: {dst}"
    seen_sha.add(sha)
    print(f"OK {os.path.basename(dst)} ({size[0]}x{size[1]})")

print(f"Successfully converted {len(ASSETS)} unique WebP images.")
