#!/usr/bin/env python3
"""Upscale + sharpen the raw salon images into the sizes the reel renderer expects."""
from pathlib import Path
from PIL import Image, ImageFilter

here = Path(__file__).parent
raw, out = here / "assets" / "raw", here / "assets"
for i in range(1, 13):
    im = Image.open(raw / f"g{i}.png").convert("RGB")
    w, h = im.size
    im = im.resize((1080, int(h * 1080 / w)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
    im.save(out / f"g{i}.jpg", quality=93)
for name, mw in (("PerfectU", 1080), ("logo", 600)):
    im = Image.open(raw / f"{name}.png").convert("RGBA")
    w, h = im.size
    im.resize((mw, int(h * mw / w)), Image.LANCZOS).save(out / f"{name}.png")
im = Image.open(raw / "ProfilePic.png").convert("RGB")
w, h = im.size
im.crop((0, int(h * 0.05), w, int(h * 0.05) + w)).resize((900, 900), Image.LANCZOS).save(out / "founder.jpg", quality=93)
print("assets ready in", out)
