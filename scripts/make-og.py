"""Generate public/og.png (1200x630) for the Tenebrae site."""

from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
WOFF2 = ROOT / "public" / "fonts" / "space-grotesk.woff2"
TTF = Path("/tmp/space-grotesk.ttf")
OUT = ROOT / "public" / "og.png"


def space_grotesk(size: int) -> ImageFont.FreeTypeFont:
    if not TTF.exists():
        font = TTFont(str(WOFF2))
        font.flavor = None
        font.save(str(TTF))
    return ImageFont.truetype(str(TTF), size)


img = Image.new("RGB", (1200, 630), "#000000")
draw = ImageDraw.Draw(img)

# A faint frame, echoing the site's hairline borders.
draw.rectangle([48, 48, 1151, 581], outline="#1c1f24", width=2)

title = space_grotesk(132)
draw.text((96, 236), "TENEBRAE", font=title, fill="#cfd8e6")

sub = space_grotesk(34)
draw.text((100, 392), "A near-black screen for resting tired eyes", font=sub, fill="#7d8794")

mono = space_grotesk(22)
draw.text((100, 520), "TIMER   ·   SOFT END SOUNDS   ·   NO LIGHT", font=mono, fill="#3a4149")

img.save(OUT, optimize=True)
print(f"wrote {OUT} {img.size}")
