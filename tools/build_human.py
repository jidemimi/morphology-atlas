"""Convert a pinned BodyParts3D atlas subset to compact browser geometry.

Run with Python 3, NumPy, SciPy and fast-simplification (0.2.0 tested).
Optional local dependency location: .mesh-cache/skin-python.
Meshes retain their shared anatomical coordinates.
Source and adapted mesh license: BodyParts3D, © DBCLS, CC BY-SA 2.1 Japan.
"""
import base64
import concurrent.futures
import json
from pathlib import Path
import sys
import time
import urllib.request

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
REV = "2c83c698788cff57f6317bddcf712e7acfbea7d8"
BASE = f"https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/{REV}/assets/BodyParts3D_data/stl"
PARTS = {
    "skin": [7163], "ears": [52780], "lung": [7337, 7333, 7383, 7371, 7370],
    "heart": [7274], "aorta": [3736, 3768, 3784], "liver": [7197],
    "stomach": [7148], "kidney": [7204, 7205], "spleen": [7196],
    "intestine": [7206, 7207, 7208], "bladder": [15900], "trachea": [7394],
    "bronchi": [7409], "diaphragm": [13295], "gallbladder": [7202], "esophagus": [7131],
    "frontal": [72653, 72654, 72655, 72656], "centralGyri": [72661, 72662, 72665, 72666],
    "parietal": [72667, 72668, 72669, 72670],
    "temporal": [72800, 72801, 72804, 72805, 72685, 72686, 72687, 72688, 72689, 72690],
    "occipital": [72975, 72976], "cingulate": [72717, 72718], "callosum": [86464],
    "hippocampus": [72713, 72714], "cerebellum": [67944], "brainstem": ["61993nsn", 67943, 62004],
    "pancreas": ["7198nsn"], "pancreaticDuct": [10419], "colon": ["14543nsn"],
    "rectum": [14544], "appendix": [14542], "ureters": [15571, 15572], "urethra": [19667],
    "adrenals": [15629, 15630], "prostate": [9600], "testes": [7211, 7212],
    "coronaries": [3802, 3818, 4685, 3895, "3862nsn", 71669, 71670],
    "papillary": [7260, 7261, 7262, 7266],
    "mitral": [7235], "tricuspid": [7234], "pulmonaryValve": [7246],
    "pulmonaryArtery": [66326], "pulmonaryVein": [66643]
}
CACHE = ROOT / ".mesh-cache"


def download(fma):
    path = CACHE / f"FMA{fma}.stl"
    if not path.exists():
        for attempt in range(4):
            try:
                with urllib.request.urlopen(f"{BASE}/{path.name}", timeout=90) as response:
                    payload = response.read()
                assert len(payload) == 84 + 50 * int.from_bytes(payload[80:84], "little")
                path.write_bytes(payload)
                break
            except Exception:
                if attempt == 3:
                    raise
                time.sleep(attempt + 1)
    return path


def encode(data):
    return base64.b64encode(data.tobytes()).decode("ascii")


def compact(fma, spacing):
    dt = np.dtype([("normal", "<f4", 3), ("v", "<f4", (3, 3)), ("attr", "<u2")])
    triangles = np.fromfile(CACHE / f"FMA{fma}.stl", dtype=dt, offset=84)
    if fma == 7163:
        local_dependencies = CACHE / "skin-python"
        if local_dependencies.is_dir() and str(local_dependencies) not in sys.path:
            sys.path.append(str(local_dependencies))
        from skin_surface import outer_skin
        vertices, faces = outer_skin(triangles["v"])
        p = np.rint(vertices * 10).astype("<i2")
        ix = faces.astype("<u4" if len(p) > 65535 else "<u2")
        print(fma, len(p), len(ix), p.min(axis=0)/10, p.max(axis=0)/10, flush=True)
        return dict(fma=fma, p=encode(p), i=encode(ix), wide=ix.itemsize==4)
    raw = triangles["v"].reshape(-1, 3)
    # Cluster neighboring vertices in millimetres. Average the original coordinates
    # within each occupied cell to retain the source contour without voxel stairs.
    xyz = np.floor(raw / spacing).astype("int64")
    xyz -= xyz.min(axis=0)
    shape = xyz.max(axis=0) + 1
    keys = (xyz[:, 0] * shape[1] + xyz[:, 1]) * shape[2] + xyz[:, 2]
    _, inv = np.unique(keys, return_inverse=True)
    weights = np.bincount(inv)
    vertices = np.stack([np.bincount(inv, weights=raw[:, k]) / weights for k in range(3)], axis=1)
    faces = inv.reshape(-1, 3)
    faces = faces[(faces[:, 0] != faces[:, 1]) & (faces[:, 0] != faces[:, 2]) & (faces[:, 2] != faces[:, 1])]
    used, indices = np.unique(faces, return_inverse=True)
    vertices = vertices[used]
    # Fixed 0.1 mm quantization, shared across all organs.
    p = np.rint(vertices * 10).astype("<i2")
    ix = indices.astype("<u4" if len(used)>65535 else "<u2")
    print(fma, len(p), ix.size//3, p.min(axis=0)/10, p.max(axis=0)/10, flush=True)
    return dict(fma=fma, p=encode(p), i=encode(ix), wide=ix.itemsize==4)


def main():
    CACHE.mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(download, [i for ids in PARTS.values() for i in ids]))
    output = {}
    for name, ids in PARTS.items():
        fine = {"ears","coronaries","mitral","tricuspid","pulmonaryValve","pancreaticDuct","ureters","hippocampus","appendix"}
        folded = {"heart", "centralGyri", "frontal", "cerebellum", "papillary"}
        spacing = .50 if name in fine else 1.0 if name in folded else 2.4 if name == "intestine" else 1.5
        output[name] = [compact(fma, spacing) for fma in ids]
    target = ROOT / "dist" / "assets" / "human-atlas.js"
    target.write_text("/* BodyParts3D (c) DBCLS, CC BY-SA 2.1 Japan. See ATTRIBUTION. */\nwindow.HUMAN_ATLAS="+json.dumps(output,separators=(",",":"))+";\n",encoding="utf8")


if __name__ == "__main__":
    main()
