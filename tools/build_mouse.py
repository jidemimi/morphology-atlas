"""Reconstruct Digimouse in its shared coordinate frame. See ATTRIBUTION.md.

The pinned MCX example contains a 0.2 mm resampling of the USC Digimouse atlas.
Dependencies: NumPy, SciPy, fast-simplification. Output runs offline.
"""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import sys
import urllib.request

import numpy as np
from scipy.io import loadmat
from scipy import ndimage
from mouse_measurements import mesh_measurement, organ_record, write_measurements

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".mesh-cache"
REV = "ae9ff70f021da26f3dd245bc97a674c0e7b9cb58"
URL = f"https://raw.githubusercontent.com/fangq/mcx/{REV}/mcxlab/examples/digimouse.mat"
SHA256 = "39e180e98733f05e9668a233f224b7f85c331adc1f0815b7650b99f5d5563e76"
LABELS = ["surface", "skeleton", "eye", "medulla", "cerebellum", "bulbs",
          "cerebrum", "striatum", "heart", "deepBrain", "masseter", "lachrymal",
          "bladder", "testis", "stomach", "spleen", "pancreas", "liver", "kidneys",
          "adrenal", "lungs"]


def encode(data):
    return base64.b64encode(data.tobytes()).decode("ascii")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--measurements-only", action="store_true",
                        help="verify the existing published meshes and regenerate only labels and measurements")
    args = parser.parse_args()
    CACHE.mkdir(exist_ok=True)
    path = CACHE / "digimouse.mat"
    if not path.exists():
        with urllib.request.urlopen(URL, timeout=60) as response:
            path.write_bytes(response.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != SHA256:
        raise ValueError("Unexpected Digimouse file digest")
    sys.path.append(str(CACHE / "skin-python"))
    from skin_surface import surface_nets
    from fast_simplification import simplify

    atlas = loadmat(path)["digimouse"]
    assert atlas.shape == (190, 496, 104) and np.array_equal(np.unique(atlas), np.arange(22))
    # Surface nets reads planes (z, y, x). Screen axes are caudal, dorsal and left.
    atlas = atlas.transpose(0, 2, 1)
    target = ROOT / "dist/assets/mouse-atlas.js"
    published = None
    if args.measurements_only:
        payload = target.read_text(encoding="utf8").split("window.MOUSE_ATLAS=", 1)[1].strip().removesuffix(";")
        published = json.loads(payload)
    output = {}
    organs = {}
    for label, name in enumerate(LABELS, 1):
        mask = ndimage.binary_fill_holes(atlas > 0) if label == 1 else atlas == label
        box = ndimage.find_objects(mask, max_label=1)[0]
        origin = np.array([s.start for s in reversed(box)], dtype=float) - 3
        points, faces = surface_nets(np.pad(mask[box], 3), sigma=.65, level=.48)
        before = mesh_measurement(points, faces) if label != 1 else None
        face_target = min(len(faces), 85000 if label in (1, 2) else 18000)
        if face_target < len(faces):
            points, faces = simplify(points, faces.astype(np.int32), target_count=face_target, agg=5)
        # Coordinates in 1/32 voxel so each small structure keeps subvoxel precision.
        xyz = np.rint((points + origin) * 32).astype("<i2")
        indices = faces.astype("<u4" if len(points) > 65535 else "<u2")
        output[name] = {"p":encode(xyz), "i":encode(indices), "wide":indices.itemsize == 4}
        if published is not None and published.get(name) != output[name]:
            raise ValueError(f"Regenerated mesh differs from published mesh: {name}")
        if label != 1:
            simplified = mesh_measurement(points, faces) if before["faces"] != len(faces) else before
            actual = mesh_measurement(xyz.astype(float) / 32, indices)
            organs[name] = organ_record(mask, label, before, simplified, actual)
        print(label, name, len(points), len(faces), flush=True)
    if not args.measurements_only:
        target.write_text("/* Digimouse, Dogdas et al., USC. CC BY-SA 4.0. See ATTRIBUTION. */\n"
                          + "window.MOUSE_ATLAS=" + json.dumps(output, separators=(",", ":")) + ";\n",
                          encoding="utf8")
    write_measurements(ROOT / "dist/assets/mouse-measurements.js", atlas, organs, SHA256)


if __name__ == "__main__":
    main()
