"""Build the offline transverse CT panels from Digimouse's coregistered ANALYZE data."""
import hashlib
from io import BytesIO
from pathlib import Path
import struct
import tempfile
import urllib.request
import zipfile

import numpy as np
from PIL import Image
from scipy.io import loadmat

from build_mouse import CACHE, ROOT, SHA256 as MCX_SHA256, URL as MCX_URL


SOURCE = "https://neuroimage.usc.edu/mouse_atlas/"
SHAPE = (380, 992, 208)
OUTPUT = ROOT / "dist/assets/mouse-ct"
CT_HASH = "5ca9e99a3a4adeb7879bb4d6c8f45e407b7a49bbc599b3936fa46503cf7acb65"
ATLAS_HASH = "c130f8a821a8d8f1434fdf2a8bcd202908c43a491ba804d251d6a59b67188bc0"


def cached(name, expected, urls):
    path = CACHE / name
    if path.exists():
        if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            raise ValueError(f"Unexpected SHA-256 in {path}")
        return path
    errors = []
    for url in urls:
        try:
            with urllib.request.urlopen(url, timeout=120) as response:
                data = response.read()
            if hashlib.sha256(data).hexdigest() != expected:
                raise ValueError("SHA-256 mismatch")
            with tempfile.NamedTemporaryFile(dir=CACHE, delete=False) as tmp:
                tmp.write(data)
            Path(tmp.name).replace(path)
            return path
        except (OSError, ValueError) as exc:
            errors.append(f"{url}: {exc}")
    raise OSError("Download failed: " + " | ".join(errors))


def read_analyze(download, name, digest, timestamp):
    url = SOURCE + download
    archive = cached(name, digest, [url, f"https://web.archive.org/web/{timestamp}id_/{url}"])
    with zipfile.ZipFile(archive) as z:
        entry, = [k for k in z.namelist() if k.endswith(".hdr")]
        header = z.read(entry)
        dims = struct.unpack_from("<8h", header, 40)
        spacing = struct.unpack_from("<8f", header, 76)[1:4]
        if (dims[1:4] != SHAPE or struct.unpack_from("<hh", header, 70) != (2, 8)
                or not np.allclose(spacing, 0.1)):
            raise ValueError(f"Unexpected ANALYZE geometry in {name}")
        raw = z.read(entry[:-4] + ".img")
    return np.frombuffer(raw, dtype=np.uint8).reshape(SHAPE, order="F")


def main():
    CACHE.mkdir(exist_ok=True)
    labels = read_analyze("atlas.zip", "digimouse-usc-labels.zip", ATLAS_HASH, "20220404134024")
    ct = read_analyze("ct_data.zip", "digimouse-usc-ct.zip", CT_HASH, "20250114135901")
    mcx = loadmat(cached("digimouse.mat", MCX_SHA256, [MCX_URL]))["digimouse"]
    # The 0.2 mm MCX grid selects odd-indexed voxels on each 0.1 mm USC axis.
    if not np.array_equal(labels[1::2, 1::2, 1::2], mcx):
        raise ValueError("USC and MCX tissue labels disagree; cannot attach CT to the meshes")
    planes = ct[1::2, 1::2, 1::2].transpose(1, 2, 0)[:, ::-1, :]
    if planes.shape != (496, 104, 190):
        raise ValueError(f"Unexpected CT grid {planes.shape}")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=OUTPUT.parent) as staging:
        staged = []
        for start in range(0, len(planes), 16):
            # 4 × 4 tiles. No interpolation, window adjustment, or change in gray value.
            pixels = planes[start:start+16].reshape(4, 4, 104, 190).transpose(0, 2, 1, 3).reshape(416, 760)
            stream = BytesIO()
            Image.fromarray(pixels).save(stream, format="WEBP", lossless=True, method=6)
            stream.seek(0)
            with Image.open(stream) as decoded:
                if not np.array_equal(np.asarray(decoded.convert("L")), pixels):
                    raise ValueError(f"Lossless slice check failed in group {start//16}")
            tile = Path(staging) / f"{start//16:02d}.webp"
            tile.write_bytes(stream.getvalue())
            staged.append(tile)
        for tile in staged:
            tile.replace(OUTPUT / tile.name)
    print(f"{len(planes)} CT sections; {mcx.size:,} matching labels; {len(staged)} verified lossless tiles.")


if __name__ == "__main__":
    main()
