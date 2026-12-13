"""Build browser meshes from the Pisa osteological scans. See docs/扫描标本来源.md."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import sys
import urllib.request

import numpy as np


ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".mesh-cache" / "scans"
DESTINATION = ROOT / "dist" / "assets" / "scans"
SOURCES = {
    "alligator": (
        "3/39/Alligator_mississippiensis_3d_scan_Natural_History_Museum_University_of_Pisa_B_2160.stl",
        "fe6c0c1dad6e6bdfc626a1ecaa0c4f54b284e32e28aaa9a047de771fb4069fc0",
        "Patrizia17",
        54000,
    ),
    "gharial": (
        "f/fe/Gavialis_gangeticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_57.stl",
        "643cc2e50da1a64cabed0092747d4064cc58c0741a2cce91eabbd08bb7510552",
        "Patrizia17",
        72000,
    ),
    "loggerhead-jaw": (
        "1/1e/Caretta_caretta_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl",
        "1664ef0a9256181958a79398da2ef890d9b1d795fe8b5b4aa3881ea4b4944a09",
        "Patrizia17",
        36000,
    ),
    "crocodile-jaw": (
        "1/11/Crocodylus_niloticus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl",
        "8f80bcb2d826f32b9cca3fa454fb537deec241baf0c70b489fd11fa5f22312fe",
        "Patrizia17",
        48000,
    ),
    "elephant": (
        "a/a2/Elephas_maximus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_1449.stl",
        "70affdc2959148625f1eb599c31f6124818ec50c3a6705789d9dc55bf20f0050",
        "SimoneFarina77",
        58000,
    ),
    "dolphin": (
        "e/e6/Grampus_griseus_%28right_forelimb%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_3257.stl",
        "f008564c068b727cfee87084245f81fbaab067f2de857e3dc530e097cb5f83f5",
        "SimoneFarina77",
        72000,
    ),
    "pigeon": (
        "5/50/Columba_livia_3d_scan_Natural_History_Museum_University_of_Pisa_AV_6664.stl",
        "7d2f5cecbb6aaccb164643b7efc101cd774e0638c1e923709e11926fd1c780df",
        "SimoneFarina77",
        36000,
    ),
    "loggerhead": (
        "4/43/Caretta_caretta_skull_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl",
        "69ea8f612a0b00c129ebbec1cf1f071417dae89a1485bf626e301385b8d0943f",
        "Patrizia17",
        42000,
    ),
    "crocodile": (
        "4/49/Crocodylus_niloticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl",
        "acf6e632142b2ee5395a3258e2a5383fd460bbea0d090e98c15ead450909d643",
        "Patrizia17",
        54000,
    ),
}

# Column vectors in each STL's native coordinates. Skull front is -x, dorsal is +y.
# These rotations were fitted to the pinned specimens and checked in three views.
ORIENTATION = {
    "alligator": [
        [-.39627146, -.14698056, .90629225],
        [.89547257, -.27982647, .34615895],
        [.20272593, .94873277, .24250431],
    ],
    "gharial": [
        [-.67022470, .10617861, .73452362],
        [.69950088, -.24032929, .67300844],
        [.24798664, .96486680, .08680260],
    ],
    "loggerhead-jaw": [
        [-.23270406, -.27672543, .93234750],
        [.88580186, -.45607790, .08572054],
        [.40150204, .84582267, .35125509],
    ],
    "crocodile-jaw": [
        [-.19237569, -.21333109, .95785252],
        [.95048611, -.28326934, .12780701],
        [.24406504, .93501247, .25726237],
    ],
    "elephant": [
        [.69205662, -.71942588, -.05902577],
        [-.00398291, .07796389, -.99694823],
        [.72183223, .69017972, .05109001],
    ],
    "dolphin": [
        [-.52420323, -.20456596, .82665818],
        [.83320790, .07741539, .54751388],
        [-.17599877, .97578667, .12986458],
    ],
    "pigeon": [
        [-.55985712, -.01255285, .82849407],
        [.82627719, -.08309998, .55709998],
        [.06185465, .99646215, .05689625],
    ],
    "loggerhead": [
        [-.40082116, -.02648960, .91577328],
        [.89781706, -.21035822, .38687716],
        [.18239221, .97726543, .10809883],
    ],
    "crocodile": [
        [-.33118247, .00798931, .94353291],
        [.88109238, -.35519239, .31227325],
        [.33763056, .93475908, .11059417],
    ],
}


# Count edges with no oppositely oriented mate after preparation. A change in
# these counts can change which quantities the lab reports for the specimen.
BOUNDARY_EDGES = {
    "pigeon": 25, "loggerhead": 0, "crocodile": 0,
    "elephant": 50, "dolphin": 399,
    "alligator": 0, "gharial": 11, "loggerhead-jaw": 0, "crocodile-jaw": 131,
}


def source_data(specimen):
    path = CACHE / (specimen + ".stl")
    remote, checksum, _, _ = SOURCES[specimen]
    if path.is_file():
        data = path.read_bytes()
    else:
        request = urllib.request.Request(
            "https://upload.wikimedia.org/wikipedia/commons/" + remote,
            headers={"User-Agent": "MorphologyAtlas/1.0 (offline comparative anatomy course, Pisa scans)"},
        )
        with urllib.request.urlopen(request, timeout=90) as response:
            data = response.read()
    digest = hashlib.sha256(data).hexdigest()
    if digest != checksum:
        raise ValueError(f"{specimen}: source SHA-256 mismatch")
    if len(data) != 84 + 50 * int.from_bytes(data[80:84], "little"):
        raise ValueError(f"{specimen}: invalid binary STL")
    if not path.exists():
        path.write_bytes(data)
    return data


def read_scan(specimen):
    data = source_data(specimen)
    stl = np.frombuffer(data, offset=84, dtype="3f4,(3,3)f4,u2")
    triangles = stl["f1"]
    axes = np.array(ORIENTATION[specimen])
    if not np.isclose(np.linalg.det(axes), 1):
        raise ValueError("Unexpected coordinate transform")
    if specimen == "pigeon":
        # In this mounted specimen the wire runs from the base up to the
        # ventral surface. Retain the lower bill in front of the wire.
        centers = triangles.mean(axis=1) @ axes
        centers -= (centers.min(axis=0) + centers.max(axis=0)) / 2
        x, y, z = centers.T
        wire = (x > 4) & (x < 9) & (np.abs(z - 1) < 1.5)
        triangles = triangles[(y > 13) & ~(wire & (y < 21.3))]
    if specimen not in ("pigeon", "loggerhead", "crocodile"):
        # Avoid a multi-million-row lexicographic sort of floating-point triples.
        # Preserve the older vertex ordering for the first three reference scans.
        flat = triangles.reshape(-1, 3).copy()
        flat[flat == 0] = 0
        packed, remap = np.unique(flat.view('V12'), return_inverse=True)
        points = packed.view('<f4').reshape(-1, 3)
    else:
        points, remap = np.unique(triangles.reshape(-1, 3), axis=0, return_inverse=True)
    return points.astype(np.float64), remap.reshape(-1, 3).astype(np.int32)


def build(specimen):
    import pymeshlab as ml

    remote, _, author, target = SOURCES[specimen]
    points, faces = read_scan(specimen)
    if specimen in ("elephant", "dolphin"):
        # Bound the memory needed by MeshLab for the large multi-bone scans.
        import fast_simplification
        points, faces = fast_simplification.simplify(points, faces, target_count=target * 4)
    model = ml.MeshSet()
    model.add_mesh(ml.Mesh(vertex_matrix=points, face_matrix=faces))
    partial = specimen in ("elephant", "dolphin")
    if partial:
        model.meshing_remove_duplicate_faces()
        model.meshing_remove_null_faces()
        model.meshing_repair_non_manifold_edges(method="Remove Faces")
        model.meshing_repair_non_manifold_vertices()
        model.meshing_remove_unreferenced_vertices()
    model.meshing_remove_connected_component_by_face_number(mincomponentsize=24)
    model.meshing_decimation_quadric_edge_collapse(
        targetfacenum=target, preservetopology=True, preservenormal=True,
        preserveboundary=True, autoclean=True,
    )
    vertices = model.current_mesh().vertex_matrix()
    indices = model.current_mesh().face_matrix()
    if partial:
        # Discard the residual conflicting triangles, leaving open margins
        # visible rather than inventing a closure for a volume measurement.
        a, b, c = vertices[indices].transpose(1, 0, 2)
        area = np.linalg.norm(np.cross(b - a, c - a), axis=1)
        indices = indices[area > 0]
        directed = indices.astype(np.int64) * len(vertices) + np.roll(indices, -1, axis=1)
        _, keep = np.unique(directed, return_index=True)
        valid = np.zeros(directed.size, dtype=bool)
        valid[keep] = True
        observed = valid.reshape(-1, 3).all(axis=1)
        if observed.mean() < 0.998:
            raise ValueError(f"{specimen}: check conflicting orientations")
        indices = indices[observed]
        used, inverse = np.unique(indices, return_inverse=True)
        vertices, indices = vertices[used], inverse.reshape(-1, 3)
    vertices = vertices @ ORIENTATION[specimen]
    vertices -= (vertices.min(axis=0) + vertices.max(axis=0)) / 2
    if not np.isfinite(vertices).all() or len(vertices) > 65535:
        raise ValueError("Invalid vertex data or index range")
    if indices.min() < 0 or indices.max() >= len(vertices):
        raise ValueError("Invalid triangle indices")
    # A closed, oriented edge must occur once in each direction. The cropped
    # pigeon has a boundary around the former mounting wire.
    starts = indices.ravel().astype(np.int64)
    ends = np.roll(indices, -1, axis=1).ravel()
    forward = starts * len(vertices) + ends
    reverse = ends * len(vertices) + starts
    boundary = np.setdiff1d(forward, reverse)
    print(specimen, 'result', len(indices), 'boundary', len(boundary))
    if len(np.unique(forward)) != len(forward) or len(boundary) != BOUNDARY_EDGES[specimen]:
        raise ValueError(f"{specimen}: unexpected mesh topology after simplification")
    blob = vertices.astype("<f4").tobytes() + indices.astype("<u2").tobytes()
    payload = {"vertices": len(vertices), "mesh": base64.b64encode(blob).decode("ascii")}
    url = "https://commons.wikimedia.org/wiki/File:" + remote.split("/")[-1]
    header = (f"/* {author}, Natural History Museum, University of Pisa. {url}\n"
              " * Adapted in tools/build_scans.py. CC BY-SA 4.0, "
              "https://creativecommons.org/licenses/by-sa/4.0/ */\n")
    path = DESTINATION / (specimen + ".js")
    content = header + f"window.ATLAS_SCAN_DATA[{json.dumps(specimen)}] = {json.dumps(payload)};\n"
    temporary = path.with_suffix(".js.tmp")
    temporary.write_text(content, encoding="utf8", newline="\n")
    temporary.replace(path)
    print(specimen, "processed", len(faces), "faces into", len(indices), "with", len(vertices), "vertices", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*", default=list(SOURCES))
    args = parser.parse_args()
    CACHE.mkdir(exist_ok=True, parents=True)
    DESTINATION.mkdir(exist_ok=True, parents=True)
    sys.path.append(str(ROOT / ".mesh-cache" / "scans-tools"))
    sys.path.append(str(ROOT / ".mesh-cache" / "skin-python"))
    for specimen in args.ids:
        if specimen not in SOURCES:
            parser.error(f"Unknown specimen {specimen!r}")
        build(specimen)


if __name__ == "__main__":
    main()
