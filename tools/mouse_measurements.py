"""Build the offline transverse label stack and native-coordinate volumetry for Digimouse."""
import base64
import json

import numpy as np
from scipy import sparse
from scipy.sparse.csgraph import connected_components


SPACING_MM = .2


def mesh_measurement(points, faces):
    """Directed triangle volume: inward-facing cavity shells subtract from the total."""
    points = np.asarray(points, np.float64)
    faces = np.asarray(faces, np.int32)
    vertices = (points - points.mean(axis=0)) * SPACING_MM
    a, b, c = vertices[faces].transpose(1, 0, 2)
    contributions = np.einsum('ij,ij->i', a, np.cross(b, c)) / 6

    # Every directed edge must cancel an opposite directed edge. An edge with
    # four incident faces can still cancel, but is not locally a 2-manifold.
    edges = faces[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
    lo = edges.min(axis=1).astype(np.int64)
    hi = edges.max(axis=1)
    keys, inverse, counts = np.unique(lo * len(points) + hi, return_inverse=True, return_counts=True)
    balance = np.bincount(inverse, weights=np.sign(edges[:, 1] - edges[:, 0]))
    open_edges = int(np.count_nonzero(counts == 1))
    unbalanced = int(np.count_nonzero(balance))
    nonmanifold = int(np.count_nonzero(counts > 2))
    degenerate = int(np.count_nonzero(np.linalg.norm(np.cross(b-a, c-a), axis=1) < 1e-15))

    graph = sparse.coo_matrix((np.ones(len(keys), dtype=np.int8),
                               (keys // len(points), keys % len(points))),
                              shape=(len(points), len(points))).tocsr()
    _, components = connected_components(graph, directed=False)
    face_components = components[faces[:, 0]]
    _, indices = np.unique(face_components, return_inverse=True)
    per_shell = np.bincount(indices, weights=contributions)
    volume = float(per_shell.sum())
    valid = not open_edges and not unbalanced and volume > 0
    return {
        "volume": round(volume, 9) if valid else None,
        "faces": len(faces),
        "audit": {
            "boundaryEdges": open_edges, "unbalancedEdges": unbalanced,
            "nonmanifoldEdges": nonmanifold, "zeroAreaFaces": degenerate,
            "shells": len(per_shell), "inwardShells": int(np.count_nonzero(per_shell < -1e-9)),
        },
    }


def organ_record(mask, label, before, simplified, published):
    # mask axes are left, dorsal, caudal; the transverse stack advances caudally.
    per_slice = np.count_nonzero(mask, axis=(0, 1))
    indices = np.flatnonzero(per_slice)
    peaks = np.flatnonzero(per_slice == per_slice.max())
    count = int(per_slice.sum())
    stages = (before, simplified, published)
    quality = "closed"
    if any(stage["volume"] is None for stage in stages):
        quality = "open"
    elif any(stage["audit"]["nonmanifoldEdges"] for stage in stages):
        quality = "complex"
    return {
        "label": label, "voxels": count, "voxelMm3": round(count * SPACING_MM**3, 6),
        "firstSlice": int(indices[0]), "lastSlice": int(indices[-1]), "bestSlice": int(peaks[len(peaks)//2]),
        "beforeMm3": before["volume"], "simplifiedMm3": simplified["volume"], "afterMm3": published["volume"],
        "beforeFaces": before["faces"], "afterFaces": published["faces"], "quality": quality,
        "audit": dict(zip(("before", "simplified", "published"), (stage["audit"] for stage in stages))),
    }


def encode_plane(plane):
    """Encode single-byte labels and lengths; zero length introduces a little-endian uint16."""
    flat = plane.ravel()
    cuts = np.r_[0, np.flatnonzero(flat[1:] != flat[:-1]) + 1, len(flat)]
    output = bytearray()
    for start, stop in zip(cuts[:-1], cuts[1:]):
        length = int(stop - start)
        output.append(int(flat[start]))
        if length < 256:
            output.append(length)
        else:
            output.extend((0, length & 255, length >> 8))
    return base64.b64encode(output).decode("ascii")


READER = """
  function readSlice(index) {
    if (!Number.isInteger(index) || index < 0 || index >= data.sliceCount)
      throw new RangeError('Digimouse slice index out of range');
    const packed = atob(planes[index]);
    const result = new Uint8Array(data.width * data.height);
    let pos = 0, dest = 0;
    while (pos < packed.length) {
      const label = packed.charCodeAt(pos++);
      let length = packed.charCodeAt(pos++);
      if (!length) length = packed.charCodeAt(pos++) | (packed.charCodeAt(pos++) << 8);
      if (!length || dest + length > result.length) throw new Error('Invalid Digimouse run');
      result.fill(label, dest, dest + length);
      dest += length;
    }
    if (dest !== result.length) throw new Error('Incomplete Digimouse slice');
    return result;
  }
  window.MOUSE_MEASUREMENTS = Object.assign(data, {readSlice});
})();
"""


def write_measurements(path, atlas, organs, source_hash):
    # Viewed from head towards tail, dorsal up: model coordinates in voxels
    # are (slice, height - 1 - pixelY, pixelX), before the viewer normalises them.
    planes = atlas.transpose(2, 1, 0)[:, ::-1, :]
    n, h, w = map(int, planes.shape)
    data = {"width": w, "height": h, "sliceCount": n, "spacingMm": SPACING_MM,
            "sourceSha256": source_hash, "organs": organs}
    compact = dict(separators=(",", ":"), allow_nan=False)
    content = ("/* Digimouse atlas labels and derived measurements. Dogdas et al., USC. CC BY-SA 4.0. */\n"
               "(() => {\n  const data = " + json.dumps(data, **compact) +
               ";\n  const planes = " + json.dumps([encode_plane(p) for p in planes], **compact) + ";"
               + READER)
    path.write_text(content, encoding="utf8", newline="\n")
