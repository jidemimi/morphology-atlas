"""Convert Greg Zaal's CC0 Studio Small 03 photo to a compact offline lighting map."""
import base64
import hashlib
from pathlib import Path
import urllib.request

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_03_1k.hdr"
SHA256 = "30933d55e45f0795daf49f3cbefbe0e5ebcb821ee04fb0a2818c02ffc3938817"


def radiance_scanlines(stream):
    while True:
        line = stream.readline()
        if not line:
            raise ValueError("Missing Radiance image size")
        if line.startswith(b"-Y "):
            break
    _, h, axis, w = line.split()
    if axis != b"+X":
        raise ValueError("Unexpected image orientation")
    h, w = int(h), int(w)
    out = np.empty((h, w, 4), dtype=np.uint8)
    for y in range(h):
        if stream.read(4) != bytes((2, 2, w >> 8, w & 255)):
            raise ValueError("Unexpected Radiance scanline")
        for channel in range(4):
            x = 0
            while x < w:
                size = stream.read(1)[0]
                n = size - 128 if size > 128 else size
                if not n or x + n > w:
                    raise ValueError("Invalid Radiance run")
                if size > 128:
                    out[y, x:x+n, channel] = stream.read(1)[0]
                else:
                    out[y, x:x+n, channel] = np.frombuffer(stream.read(n), dtype=np.uint8)
                x += n
    return np.ldexp(out[..., :3].astype(np.float32), out[..., 3:].astype(int) - 136)


def main():
    cache = ROOT / ".mesh-cache" / "studio_small_03_1k.hdr"
    cache.parent.mkdir(exist_ok=True)
    if not cache.exists():
        with urllib.request.urlopen(SOURCE) as response:
            raw = response.read()
        if hashlib.sha256(raw).hexdigest() != SHA256:
            raise ValueError("Unexpected source HDR")
        cache.write_bytes(raw)
    if hashlib.sha256(cache.read_bytes()).hexdigest() != SHA256:
        raise ValueError("Unexpected cached HDR")
    with cache.open("rb") as stream:
        rgb = radiance_scanlines(stream)
    # Keep the camera's relative exposure when resampling. Upload southern latitudes first.
    rgb = rgb.reshape(128, 4, 256, 4, 3).mean(axis=(1, 3))[::-1]
    _, exponent = np.frexp(rgb.max(axis=2))
    packed = np.empty((128, 256, 4), dtype=np.uint8)
    packed[..., :3] = np.ldexp(rgb, 8 - exponent[..., None]).clip(0, 255).astype(np.uint8)
    packed[..., 3] = exponent + 128
    encoded = base64.b64encode(packed.tobytes()).decode("ascii")
    script = """/* Studio Small 03 by Greg Zaal, Poly Haven, CC0. See ATTRIBUTION.txt. */
window.createAtlasStudioLight = function(T) {
  const bytes = atob('__DATA__'), pixels = new Uint16Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 4) {
    const scale = 0.17 * 2 ** (bytes.charCodeAt(i + 3) - 136);
    for (let c = 0; c < 3; c++) pixels[i+c] = T.DataUtils.toHalfFloat(bytes.charCodeAt(i+c) * scale);
    pixels[i+3] = 0x3c00;
  }
  const texture = new T.DataTexture(pixels, 256, 128, T.RGBAFormat, T.HalfFloatType);
  texture.name = 'Studio Small 03';
  texture.colorSpace = T.LinearSRGBColorSpace;
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.minFilter = texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
};
"""
    target = ROOT / "dist" / "assets" / "studio-light.js"
    target.write_text(script.replace("__DATA__", encoded), encoding="utf-8")
    print(target.name, target.stat().st_size, "bytes; input radiance peak", float(rgb.max()))


if __name__ == "__main__":
    main()
