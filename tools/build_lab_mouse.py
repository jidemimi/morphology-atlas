"""Export full-resolution Digimouse organ meshes for interactive simplification."""
import base64
import gzip
import hashlib
import json
import struct
import sys

import numpy as np
from scipy import ndimage
from scipy.io import loadmat

from build_mouse import ROOT, CACHE, LABELS, SHA256, encode
from mouse_measurements import SPACING_MM, mesh_measurement

sys.path.append(str(CACHE / "skin-python"))

def write_example(atlas, dest):
    # NIfTI-1 single-file, indexed labels. Preserve original voxel order and
    # spacing. No scanner-world orientation is claimed for the MCX resampling.
    codes = [LABELS.index(name) + 1 for name in ('spleen', 'kidneys')]
    subset = np.where(np.isin(atlas, codes), atlas, 0).astype(np.uint8)
    box = ndimage.find_objects(subset > 0, max_label=1)[0]
    subset = np.pad(subset[box], 2)
    header = bytearray(352)
    struct.pack_into('<i', header, 0, 348)
    struct.pack_into('<8h', header, 40, 3, *subset.shape, 1, 1, 1, 1)
    struct.pack_into('<3h', header, 68, 1002, 2, 8)
    struct.pack_into('<8f', header, 76, 1, *([SPACING_MM] * 3), 1, 1, 1, 1)
    struct.pack_into('<ff', header, 108, 352, 1)
    header[123] = 2
    struct.pack_into('80s', header, 148, b'Digimouse, Dogdas et al., USC. CC BY-SA 4.0. 16 spleen, 19 kidneys. MCX crop')
    header[344:348] = b'n+1\x00'
    raw = gzip.compress(header + subset.tobytes(order='F'), mtime=0)
    dest.write_bytes(raw)
    # Mirror the small sample so a browser can open it over file:// without fetch.
    dest.with_name('digimouse-example.js').write_text(
        '/* Digimouse, Dogdas et al., USC. CC BY-SA 4.0. See ATTRIBUTION.txt */\n'
        f'window.DIGIMOUSE_EXAMPLE = "{base64.b64encode(raw).decode("ascii")}";\n',
        encoding='utf8')
    for code in codes:
        count = np.count_nonzero(subset == code)
        print('NIfTI', code, count, round(count * SPACING_MM ** 3, 6))


def main():
    source = CACHE / "digimouse.mat"
    if hashlib.sha256(source.read_bytes()).hexdigest() != SHA256:
        raise ValueError("Run build_mouse.py with the pinned Digimouse source first.")
    raw = loadmat(source)["digimouse"]
    dist = ROOT / "dist/assets"
    write_example(raw, dist / "digimouse-labels.nii.gz")
    if "--example-only" in sys.argv:
        return
    from skin_surface import surface_nets
    atlas = raw.transpose(0, 2, 1)
    script = (dist / "mouse-measurements.js").read_text(encoding="utf8")
    records = json.JSONDecoder().raw_decode(script.split("const data = ", 1)[1])[0]["organs"]
    out = dist / "mouse-original"
    out.mkdir(exist_ok=True)
    for label, name in enumerate(LABELS[1:], 2):
        mask = atlas == label
        box = ndimage.find_objects(mask, max_label=1)[0]
        points, faces = surface_nets(np.pad(mask[box], 3), sigma=.65, level=.48)
        check = mesh_measurement(points, faces)
        record = records[name]
        if check["faces"] != record["beforeFaces"] or check["volume"] != record["beforeMm3"]:
            raise ValueError(f"Mesh and measurement differ for {name}")
        # Keep both sides of paired organs in one local frame, in millimetres.
        data = {"p": encode((points * SPACING_MM).astype("<f4")), "i": encode(faces.astype("<u4"))}
        script = ("/* Digimouse, Dogdas et al., USC. CC BY-SA 4.0. See ATTRIBUTION.txt */\n"
                  f"window.ATLAS_MOUSE_ORIGINAL.{name} = {json.dumps(data)};\n")
        (out / (name + ".js")).write_text(script, encoding="utf8")
        print(name, len(faces))


if __name__ == "__main__":
    main()
