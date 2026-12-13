"""Extract a seamless luminance-detail swatch from Rob Mitchell's CC0 bovine coat photo."""
import base64
import hashlib
from pathlib import Path
import urllib.request

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
URL = "https://upload.wikimedia.org/wikipedia/commons/3/32/Cow_hide_%2820793787199%29.jpg"
SHA256 = "2fb05d16c87f7a926377db7aeb253bc12dfa24051d62e3a9849b1ded45233c1d"


def main():
    cached = ROOT / ".mesh-cache/cow-hide-20793787199.jpg"
    cached.parent.mkdir(exist_ok=True)
    if not cached.is_file():
        with urllib.request.urlopen(URL) as response:
            photo = response.read()
        if hashlib.sha256(photo).hexdigest() != SHA256:
            raise ValueError("Unexpected cow coat photo")
        cached.write_bytes(photo)
    if hashlib.sha256(cached.read_bytes()).hexdigest() != SHA256:
        raise ValueError("Unexpected cached cow coat photo")
    # Extract local differences from luminance alone. The animal's original
    # pigment and large lighting gradients must not transfer to another cow.
    patch = Image.open(cached).convert("L").crop((615, 225, 1127, 737))
    levels = np.asarray(patch, dtype=np.float32)
    broad = np.asarray(patch.filter(ImageFilter.GaussianBlur(7)), dtype=np.float32)
    detail = (levels - broad) / (broad + 1)
    side = 256
    blend = np.clip(1 - np.arange(side) / 36, 0, 1)**2
    ox = blend[None, :]
    oy = blend[:, None]
    top = detail[:side, :side] * (1-ox) + detail[:side, side:] * ox
    bottom = detail[side:, :side] * (1-ox) + detail[side:, side:] * ox
    tile = top * (1-oy) + bottom * oy
    tile = np.clip(np.rint(128 + (tile - tile.mean()) * (22 / tile.std())), 0, 255).astype(np.uint8)
    code = ('/* Cow hide, Rob Mitchell, CC0. Offline monochrome hair detail. See ATTRIBUTION.txt. */\n'
            'window.AtlasCowHair = Uint8Array.from(atob("'
            + base64.b64encode(tile.tobytes()).decode("ascii") + '"), value=>value.charCodeAt(0));\n')
    (ROOT / "dist/assets/cow-hair.js").write_text(code, encoding="utf-8")


if __name__ == "__main__":
    main()
