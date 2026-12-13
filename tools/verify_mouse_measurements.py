"""Read-only verification of Digimouse volumes, transverse labels, and USC grayscale tiles.

First cache the source data with build_mouse_ct.py. Requires Node.js, NumPy, SciPy,
Pillow with WebP support, and fast-simplification 0.2.0 for the pre-encoding meshes.
"""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import struct
import subprocess
import sys
import zipfile

import numpy as np
from PIL import Image
from scipy.io import loadmat

from build_mouse import LABELS, ROOT, SHA256
from build_mouse_ct import ATLAS_HASH, CT_HASH


def require(condition, problem):
    if not condition:
        raise ValueError(problem)


def source(cache, name, digest):
    path = cache / name
    if not path.is_file():
        raise FileNotFoundError(f"Missing {path}. Populate the source cache with tools/build_mouse_ct.py.")
    require(hashlib.sha256(path.read_bytes()).hexdigest() == digest, f"Source SHA-256 mismatch: {name}")
    return path


def analyze_zyx(path):
    # Read the on-disk raster as rows of consecutive x samples. No builder
    # transpose or tiling routine is used by this verifier.
    with zipfile.ZipFile(path) as archive:
        header_name, = [name for name in archive.namelist() if name.endswith('.hdr')]
        header = archive.read(header_name)
        shape = struct.unpack_from('<3h', header, 42)
        require(struct.unpack_from('<i', header)[0] == len(header) == 348 and shape == (380, 992, 208),
                f"Unexpected ANALYZE header dimensions: {path.name}")
        require(struct.unpack_from('<hh', header, 70) == (2, 8), f"Expected unsigned 8-bit image: {path.name}")
        require(np.allclose(struct.unpack_from('<3f', header, 80), .1), f"Unexpected native spacing: {path.name}")
        offset, = struct.unpack_from('<f', header, 108)
        require(offset == 0, f"Unexpected image offset: {path.name}")
        pixels = archive.read(header_name[:-4]+'.img')
        return np.frombuffer(pixels, dtype=np.uint8).reshape(shape[::-1])


def browser_metrics():
    # Exercise the actual public decoder on file-backed JS and hash its full output.
    script = """
const crypto = require('node:crypto');
global.window = {};
require('./dist/assets/mouse-measurements.js');
const {width, height, sliceCount, spacingMm, sourceSha256, organs, readSlice} = window.MOUSE_MEASUREMENTS;
const hash = crypto.createHash('sha256');
for (let s = 0; s < sliceCount; s++) {
  const pixels = readSlice(s);
  if (!(pixels instanceof Uint8Array) || pixels.length !== width*height) throw Error('Wrong slice dimensions');
  hash.update(pixels);
}
for (const invalid of [-1, sliceCount, 1.1]) {
  try { readSlice(invalid); throw Error('Missing range check'); }
  catch (error) { if (!(error instanceof RangeError)) throw error; }
}
console.log(JSON.stringify({digest:hash.digest('hex'), width,height,sliceCount,spacingMm,sourceSha256,organs}));
"""
    return json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT))


def verify_slices(cache, assets, labels, measurements):
    ct = analyze_zyx(source(cache, "digimouse-usc-ct.zip", CT_HASH))
    tissue = analyze_zyx(source(cache, "digimouse-usc-labels.zip", ATLAS_HASH))
    tiles = assets / "mouse-ct"
    require({p.name for p in tiles.glob("*.webp")} == {f"{i:02d}.webp" for i in range(31)},
            "Expected exactly 31 numbered CT tiles")
    require((measurements["width"], measurements["height"], measurements["sliceCount"]) == (190, 104, 496)
            and labels.shape == (190, 496, 104), "Unexpected delivered raster dimensions")
    digest = hashlib.sha256()
    for block in range(31):
        with Image.open(tiles / f"{block:02d}.webp") as tile:
            require(tile.format == "WEBP" and tile.size == (760, 416), f"Wrong tile format/size in block {block}")
            pixels = np.asarray(tile.convert("RGBA"))
        require(np.all(pixels[:, :, 3] == 255), f"Transparent pixels in CT block {block}")
        for local in range(16):
            s = block*16 + local
            # Odd-indexed 0.1 mm USC samples gave the 0.2 mm MCX labels.
            # Keep dorsal up; screen column zero corresponds to native x=1.
            native_y = 2*s+1
            reference = ct[207::-2, native_y, 1::2]
            from_usc = tissue[207::-2, native_y, 1::2]
            from_mcx = labels[:, s, ::-1].T
            require(np.array_equal(from_usc, from_mcx), f"USC/MCX registration mismatch at layer {s}")
            digest.update(from_usc.tobytes())
            row, col = divmod(local, 4)
            displayed = pixels[row*104:(row+1)*104, col*190:(col+1)*190, :3]
            require(np.all(displayed == reference[:, :, None]), f"CT intensity/registration mismatch at layer {s}")
    require(digest.hexdigest() == measurements["digest"], "Browser label stack differs from native USC/MCX labels")


def directed_volume(points, faces):
    # Independent flux integral of (x,0,0) over triangles. Cavity shells
    # subtract automatically. Coordinates use physical mm before integration.
    a, b, c = (np.asarray(points, dtype=np.float64)[faces]*.2).transpose(1, 0, 2)
    area_x = np.cross(b-a, c-a)[:, 0]/2
    return np.sum((a[:, 0]+b[:, 0]+c[:, 0])/3 * area_x)


def verify_edges(faces, audit, name):
    # Compare the complete multiset of directed edges with its reversal.
    starts = faces.ravel().astype(np.int64)
    ends = faces[:, [1, 2, 0]].ravel().astype(np.int64)
    stride = int(starts.max()) + 1
    require(np.array_equal(np.sort(starts*stride + ends), np.sort(ends*stride + starts)),
            f"{name}: unbalanced oriented mesh")
    key = np.minimum(starts, ends)*stride + np.maximum(starts, ends)
    _, counts = np.unique(key, return_counts=True)
    require(int((counts == 1).sum()) == audit["boundaryEdges"] == 0 and audit["unbalancedEdges"] == 0
            and int((counts > 2).sum()) == audit["nonmanifoldEdges"], f"{name}: edge-incidence audit")


def verify_organs(cache, assets, labels, records):
    sys.path.append(str(cache / "skin-python"))
    from fast_simplification import simplify
    from skin_surface import surface_nets

    packed = (assets / "mouse-atlas.js").read_text(encoding="utf8").split("window.MOUSE_ATLAS=", 1)[1]
    meshes = json.loads(packed.strip().removesuffix(";"))
    require(set(records) == set(LABELS[1:]) and set(meshes) == set(LABELS), "Organ directory mismatch")
    for label, name in enumerate(LABELS[1:], 2):
        organ = records[name]
        mask = labels == label
        counts = np.count_nonzero(mask, axis=(0, 2))
        require(organ["label"] == label and organ["voxels"] == counts.sum(), f"{name}: label count/ID")
        require(abs(organ["voxelMm3"] - counts.sum()*.008) < 1e-8, f"{name}: raw volume")
        layers = np.flatnonzero(counts)
        require((organ["firstSlice"], organ["lastSlice"]) == (layers[0], layers[-1])
                and counts[organ["bestSlice"]] == counts.max(), f"{name}: representative layers")
        # Reconstruct with the documented settings to independently integrate
        # the two floating-point surfaces, in addition to the actual quantised asset.
        axes = np.where(mask.swapaxes(1, 2))
        cropped = mask.swapaxes(1, 2)[tuple(slice(int(axis.min()), int(axis.max())+1) for axis in axes)]
        points, triangles = surface_nets(np.pad(cropped, 3), sigma=.65, level=.48)
        require(organ["beforeFaces"] == len(triangles)
                and abs(organ["beforeMm3"] - directed_volume(points, triangles)) < 1e-7, f"{name}: before reduction")
        verify_edges(triangles, organ["audit"]["before"], name)
        target_count = 85000 if name == "skeleton" else 18000
        if len(triangles) > target_count:
            points, triangles = simplify(points, triangles.astype(np.int32), target_count=target_count, agg=5)
        require(organ["afterFaces"] == len(triangles)
                and abs(organ["simplifiedMm3"] - directed_volume(points, triangles)) < 1e-7, f"{name}: after reduction")
        verify_edges(triangles, organ["audit"]["simplified"], name)
        item = meshes[name]
        published = np.frombuffer(base64.b64decode(item["p"]), "<i2").reshape(-1, 3)/32
        index = np.frombuffer(base64.b64decode(item["i"]), "<u4" if item["wide"] else "<u2").reshape(-1, 3)
        require(organ["afterFaces"] == len(index)
                and abs(organ["afterMm3"] - directed_volume(published, index)) < 1e-7, f"{name}: published mesh")
        verify_edges(index, organ["audit"]["published"], name)
        expected_quality = "complex" if any(s["nonmanifoldEdges"] for s in organ["audit"].values()) else "closed"
        require(organ["quality"] == expected_quality, f"{name}: volume interpretation flag")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, default=ROOT / ".mesh-cache",
                        help="directory containing the fixed MATLAB atlas and two USC ZIP archives")
    cache = parser.parse_args().cache_dir.resolve()
    labels = loadmat(source(cache, "digimouse.mat", SHA256))["digimouse"]
    data = browser_metrics()
    require(data["sourceSha256"] == SHA256 and data["spacingMm"] == .2, "Wrong source or voxel spacing")
    verify_slices(cache, ROOT / "dist/assets", labels, data)
    verify_organs(cache, ROOT / "dist/assets", labels, data["organs"])
    print("Verified 31 CT tiles, 496 registered sections, 9,800,960 grayscale and label samples each, "
          "and all four volume estimates for 20 structures.")


if __name__ == "__main__":
    main()
