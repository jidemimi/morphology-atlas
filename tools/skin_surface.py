"""Recover the external envelope of BodyParts3D's layered skin, in its native mm frame.

Adapted geometry: BodyParts3D, © DBCLS, CC BY-SA 2.1 Japan.
Requires NumPy, SciPy and fast-simplification (tested with 0.2.0).
"""
import numpy as np
from scipy import ndimage
from fast_simplification import simplify


def fill_sections(triangles, step):
    minimum = np.floor(triangles.min(axis=(0, 1)) / step) * step - 3 * step
    maximum = triangles.max(axis=(0, 1))
    nx, ny, nz = np.ceil((maximum - minimum) / step).astype(int) + 4
    volume = np.zeros((nz, ny, nx), dtype=bool)
    low = triangles[:, :, 2].min(axis=1)
    high = triangles[:, :, 2].max(axis=1)
    starts = low.argsort()
    stops = high.argsort()
    low_sort, high_sort = low[starts], high[stops]
    active = set()
    si = ei = 0
    for k in range(nz):
        z = minimum[2] + k * step
        sj = low_sort.searchsorted(z, side="right")
        ej = high_sort.searchsorted(z, side="right")
        active.update(starts[si:sj])
        active.difference_update(stops[ei:ej])
        si, ei = sj, ej
        if not active:
            continue
        tri = triangles[np.fromiter(active, dtype=np.int64)]
        h = tri[:, :, 2] > z
        m = np.where(h[:, 0] == h[:, 1], 2, np.where(h[:, 0] == h[:, 2], 1, 0))
        rows = np.arange(len(m))
        a, b, c = tri[rows, m], tri[rows, (m+1) % 3], tri[rows, (m+2) % 3]
        def cross(other):
            t = (z - a[:, 2]) / (other[:, 2] - a[:, 2])
            return (a[:, :2] + t[:, None] * (other[:, :2] - a[:, :2]) - minimum[:2]) / step
        p, q = cross(b), cross(c)
        delta = q - p
        count = np.maximum(1, np.ceil(2.1 * np.abs(delta).max(axis=1)).astype(int))
        lengths = count + 1
        segment = np.repeat(rows, lengths)
        offset = np.arange(len(segment)) - np.repeat(np.cumsum(lengths) - lengths, lengths)
        xy = np.rint(p[segment] + delta[segment] * (offset / count[segment])[:, None]).astype(int)
        boundary = volume[k]
        boundary[xy[:, 1], xy[:, 0]] = True
        # Contours may be diagonally adjacent. Flood using four-connectivity so
        # those contours remain barriers while genuinely separate limbs stay apart.
        volume[k] = ndimage.binary_fill_holes(boundary)
    return minimum, volume


def surface_nets(volume, sigma=.85, level=.60):
    """Sub-voxel surface-nets vertices; consistently outside-facing quad winding."""
    field = ndimage.gaussian_filter(volume.astype(np.float32), sigma=sigma, mode="constant", truncate=3)
    # The contour rasterizer marks the outermost pixels too. A slightly raised
    # isovalue compensates for that roughly half-voxel shell.
    nz, ny, nx = field.shape
    prev = np.full((ny-1, nx-1), -1, np.int32)
    vertices, face_batches = [], []
    offsets = np.array([(x,y,z) for z in (0,1) for y in (0,1) for x in (0,1)])
    edges = [(a,b) for a in range(8) for b in range(a+1,8)
             if np.abs(offsets[a]-offsets[b]).sum() == 1]
    count = 0
    def emit(ids, positive):
        q = np.stack(ids, axis=1)
        valid = (q >= 0).all(axis=1)
        q, positive = q[valid], positive[valid]
        if not len(q):
            return
        q[~positive] = q[~positive, ::-1]
        face_batches.extend((q[:, [0,1,2]], q[:, [0,2,3]]))
    for k in range(nz-1):
        slices = [field[k+z, y:y+ny-1, x:x+nx-1] for x,y,z in offsets]
        lo = np.minimum.reduce(slices)
        hi = np.maximum.reduce(slices)
        j,i = np.where((lo <= level) & (hi > level))
        curr = np.full(prev.shape, -1, dtype=np.int32)
        if len(j):
            values = np.stack([s[j,i] for s in slices], axis=1)
            sub = np.zeros((len(i),3)); degree = np.zeros(len(i))
            for a,b in edges:
                left, right = values[:,a], values[:,b]
                mask = (left > level) != (right > level)
                t = (level-left[mask])/(right[mask]-left[mask])
                sub[mask] += offsets[a] + t[:,None] * (offsets[b]-offsets[a])
                degree[mask] += 1
            vertices.append(sub/degree[:,None] + np.column_stack((i,j,np.full(len(i),k))))
            curr[j,i] = count + np.arange(len(j))
            count += len(j)
        inside = field[k] > level
        j,i = np.where(inside[1:-1,:-1] != inside[1:-1,1:])
        j += 1
        emit((prev[j-1,i],prev[j,i],curr[j,i],curr[j-1,i]),inside[j,i])
        j,i = np.where(inside[:-1,1:-1] != inside[1:,1:-1])
        i += 1
        emit((prev[j,i-1],curr[j,i-1],curr[j,i],prev[j,i]),inside[j,i])
        j,i = np.where(inside[1:-1,1:-1] != (field[k+1,1:-1,1:-1] > level))
        i += 1; j += 1
        emit((curr[j-1,i-1],curr[j-1,i],curr[j,i],curr[j,i-1]),inside[j,i])
        prev = curr
    return np.concatenate(vertices), np.concatenate(face_batches)


def outer_skin(triangles, step=1.20):
    origin, volume = fill_sections(triangles, step)
    # Seal pockets disconnected from external air in three dimensions. The
    # open space between fingers and between the legs remains connected to air.
    volume = ndimage.binary_fill_holes(volume)
    points, faces = surface_nets(volume)
    # Quadric edge-collapse allocates detail to curved regions such as the
    # eyelids, lips and fingertips instead of merging nearby parallel surfaces.
    return simplify(origin + step*points, faces.astype(np.int32),
                    target_count=345000, agg=5)
