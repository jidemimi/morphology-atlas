"""Prepare offline wing textures from the male monarch in the Toulouse collection.

Photographs © Didier Descouens, Muséum de Toulouse, CC BY-SA 4.0.
Sources, modifications and license are recorded in ATTRIBUTION.md.
"""
import base64
from hashlib import md5, sha1
import json
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
FILES = {
    "dorsal": ("Danaus_plexippus_MHNT_dos.jpg", "86cdf4f5edb0ec14267cfc9ed6c092c28f48fe0a"),
    "ventral": ("Danaus_plexippus_MHNT_ventre.jpg", "07795eb1cded1f835b002b9030de4136af0c44cd"),
}

def source(name, digest):
    cache = ROOT / ".mesh-cache" / name
    cache.parent.mkdir(exist_ok=True)
    if not cache.exists():
        key = md5(name.encode()).hexdigest()
        url = f"https://upload.wikimedia.org/wikipedia/commons/{key[0]}/{key[:2]}/{name}"
        with urlopen(Request(url, headers={"User-Agent": "MorphoAtlas-educational/1.0"}), timeout=75) as r:
            data = r.read()
        if sha1(data).hexdigest() != digest:
            raise ValueError("Unexpected source image: " + name)
        cache.write_bytes(data)
    elif sha1(cache.read_bytes()).hexdigest() != digest:
        raise ValueError("Cached photograph differs from the attributed original: " + name)
    return Image.open(cache).convert("RGB")

def pack(indices):
    """Run-length packets with literal spans for fine, irregular pigment."""
    out, literals = bytearray(), bytearray()
    def flush():
        if literals:
            out.append(len(literals)-1)
            out.extend(literals)
            literals.clear()
    i = 0
    while i < len(indices):
        end = i + 1
        while end < min(len(indices), i+128) and indices[end] == indices[i]:
            end += 1
        if end-i >= 4:
            flush()
            out.extend((127+end-i, indices[i]))
        else:
            for value in indices[i:end]:
                literals.append(value)
                if len(literals) == 128:
                    flush()
        i = end
    flush()
    return base64.b64encode(out).decode("ascii")

def make_plate(image, box):
    # Landmarks in the model use reference pixels at an 800-pixel full photograph width.
    scale = image.width / 800
    crop = image.crop(tuple(round(p*scale) for p in box))
    size = ((box[2]-box[0])*3, (box[3]-box[1])*3)
    crop = crop.resize(size, Image.Resampling.LANCZOS)
    rgb = crop.split()
    minimum = ImageChops.darker(ImageChops.darker(rgb[0], rgb[1]), rgb[2])
    mask = minimum.point(lambda p: 255 if p > 235 else 0)
    # Unconnected pale spots on the wings remain opaque. Only the white backdrop
    # connected to a crop boundary becomes palette index 255.
    for point in [(2, 2), (size[0]-2, 2), (2, size[1]-2), (size[0]-2, size[1]-2)]:
        if mask.getpixel(point) == 255:
            ImageDraw.floodfill(mask, point, 128)
    pal = crop.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    pal.paste(255, mask=mask.point(lambda p: 255 if p==128 else 0))
    return dict(box=box, width=size[0], height=size[1], palette=base64.b64encode(bytes(pal.getpalette()[:765])).decode(), pixels=pack(pal.tobytes()))

if __name__ == "__main__":
    boxes = {"dorsal":(398,44,732,524),"ventral":(401,49,750,549)}
    plates = {side:make_plate(source(*item),boxes[side]) for side,item in FILES.items()}
    target = ROOT / "dist" / "assets" / "monarch-wings.js"
    target.write_text("/* Wing photographs: Didier Descouens / Museum de Toulouse, CC BY-SA 4.0. See ATTRIBUTION.txt. */\nwindow.MONARCH_PLATES="+json.dumps(plates,separators=(",",":"))+";\n",encoding="utf8")
    print(target.name, target.stat().st_size)
