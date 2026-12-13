/* Standalone, offline mesh experiment. All calculations use the caller's units. */
(() => {
  'use strict';

  function runWorker(createSimplifier) {
    const sampleCount = 2048;
    const gridSize = 96;

    function bounds(positions, indices) {
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      for (const vertex of indices) {
        for (let axis = 0; axis < 3; axis++) {
          const value = positions[3 * vertex + axis];
          if (!Number.isFinite(value)) throw Error('顶点坐标或面索引无效。');
          lo[axis] = Math.min(lo[axis], value);
          hi[axis] = Math.max(hi[axis], value);
        }
      }
      const extent = hi.map((value, axis) => value - lo[axis]);
      return {lo, extent, diagonal: Math.hypot(...extent)};
    }

    // Join duplicate coordinates along UV seams and in unindexed STL triangles.
    // Hash collisions are resolved by checking all three quantized coordinates.
    function weld(positions, indices) {
      const {lo, diagonal} = bounds(positions, indices);
      if (!diagonal) throw Error('模型缺少有效的三维坐标。');
      const scale = 1e7 / diagonal;
      const count = positions.length / 3;
      const mask = 2 ** Math.ceil(Math.log2(count * 1.5)) - 1;
      const table = new Uint32Array(mask + 1);
      const remap = new Uint32Array(count);
      const key = (offset, axis) => Math.round((positions[offset + axis] - lo[axis]) * scale);
      for (const id of indices) {
        if (remap[id]) continue;
        const offset = 3 * id;
        const x = key(offset, 0), y = key(offset, 1), z = key(offset, 2);
        let slot = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & mask;
        while (table[slot]) {
          const other = 3 * (table[slot] - 1);
          if (key(other, 0) === x && key(other, 1) === y && key(other, 2) === z) break;
          slot = (slot + 1) & mask;
        }
        table[slot] ||= id + 1;
        remap[id] = table[slot];
      }
      const faces = new Uint32Array(indices.length);
      let written = 0;
      for (let j = 0; j < indices.length; j += 3) {
        const a = remap[indices[j]] - 1, b = remap[indices[j+1]] - 1, c = remap[indices[j+2]] - 1;
        if (a === b || b === c || c === a || !triangleArea(positions, 3*a, 3*b, 3*c)) continue;
        faces[written++] = a;
        faces[written++] = b;
        faces[written++] = c;
      }
      if (!written) throw Error('网格中没有有效的三角面。');
      return compact(positions, faces.subarray(0, written));
    }

    function compact(positions, indices) {
      const remap = new Uint32Array(positions.length / 3);
      let size = 0;
      for (const id of indices) if (!remap[id]) remap[id] = ++size;
      const vertices = new Float32Array(3 * size);
      for (let id = 0; id < remap.length; id++) {
        if (!remap[id]) continue;
        const offset = 3 * (remap[id] - 1);
        for (let axis = 0; axis < 3; axis++) vertices[offset+axis] = positions[3*id+axis];
      }
      return {positions: vertices, indices: indices.map(id => remap[id] - 1)};
    }

    function triangleArea(p, a, b, c) {
      const x = p[b]-p[a], y = p[b+1]-p[a+1], z = p[b+2]-p[a+2];
      const u = p[c]-p[a], v = p[c+1]-p[a+1], w = p[c+2]-p[a+2];
      return Math.hypot(y*w-z*v, z*u-x*w, x*v-y*u) / 2;
    }

    // Same edge incidence rule as tools/model_geometry.js. Connected components
    // are inspected separately so two disjoint organs can have opposite winding.
    function topology({positions, indices, orientedLabel}, method) {
      const count = positions.length / 3;
      const parents = new Uint32Array(count);
      for (let i = 0; i < count; i++) parents[i] = i;
      function root(vertex) {
        while (parents[vertex] !== vertex) {
          parents[vertex] = parents[parents[vertex]];
          vertex = parents[vertex];
        }
        return vertex;
      }
      // Even on an open surface we need *all* vertex-connected components.
      // Once area is the reference metric, edge incidence is no longer needed.
      let surface = method === 'surface';
      const edges = surface ? null : new Map();
      for (let i = 0; i < indices.length; i++) {
        const a = indices[i], b = indices[i % 3 === 2 ? i - 2 : i + 1];
        if (edges) {
          const key = Math.min(a,b) * count + Math.max(a,b);
          edges.set(key, (edges.get(key) || 0) + 1 + (a < b ? 65536 : -65536));
        }
        parents[root(a)] = root(b);
      }
      let closed = method !== 'occupancy';
      let complex = false;
      if (edges) for (const signedIncidence of edges.values()) {
        if (signedIncidence & 1) {surface = true; break;}
        if (signedIncidence !== 2) complex = true;
        // A collapse can make two patches touch along an edge. The signed
        // integral still uses the same closed cycle if all directions cancel.
        if (signedIncidence >>> 16) closed = false;
      }
      let groups = 0;
      for (let vertex = 0; vertex < count; vertex++) {
        parents[vertex] = root(vertex);
        if (parents[vertex] === vertex) groups++;
      }
      if (surface || (orientedLabel && !closed)) return {method:'surface', parents, groups};
      if (complex && method !== 'closed' && !orientedLabel) closed = false;
      const shells = new Map();
      for (let vertex = 0; vertex < count; vertex++) {
        const id = parents[vertex];
        if (!shells.has(id)) shells.set(id, {lo:[Infinity,Infinity,Infinity], hi:[-Infinity,-Infinity,-Infinity], signed:0});
        const shell = shells.get(id);
        for (let axis = 0; axis < 3; axis++) {
          shell.lo[axis] = Math.min(shell.lo[axis], positions[3*vertex+axis]);
          shell.hi[axis] = Math.max(shell.hi[axis], positions[3*vertex+axis]);
        }
      }
      const components = Array.from(shells.values());
      // A segmentation is a single oriented boundary. Signed integration
      // subtracts its cavities, even if the affine flips the input axes.
      if (orientedLabel) return {method:'closed', shells, parents, complex};
      // With arbitrary meshes we cannot assume consistent inner wall winding.
      // Flag potentially nested shells for the reader. Retain a union for
      // overlapping solids and never treat that union as tissue volume.
      let nested = false;
      if (components.length <= 128) {
        for (let i = 0; i < components.length; i++) {
          const a = components[i];
          for (let j = i + 1; j < components.length; j++) {
            const b = components[j];
            const inside=(x,y)=>x.lo.every((l,k)=>l>y.lo[k]&&x.hi[k]<y.hi[k]);
            nested ||= inside(a,b)||inside(b,a);
            if (a.hi.every((h, k) => h > b.lo[k] && a.lo[k] < b.hi[k])) closed = false;
          }
        }
      } else closed = false;
      return {method:closed ? 'closed' : 'occupancy', shells, parents, complex, nested};
    }

    // Fixed 96 × 96 ray lattice. Pair intersections within each component,
    // then merge the intervals at each ray, even for intersecting shells.
    function rayIntegral({positions:p, indices:f}, parents, frame, axis) {
      const u = (axis + 1) % 3, v = (axis + 2) % 3;
      const {lo, extent} = frame;
      const lines = new Map();
      const dx = extent[u] / gridSize, dy = extent[v] / gridSize;
      // Extremely overlapping imported surfaces can produce millions of
      // intersections with no stable interior. Prefer an area comparison.
      let tested = 0;
      // Offset the origin slightly to avoid coincident rays along shared edges.
      const x0 = lo[u] + dx * .500000019, y0 = lo[v] + dy * .500000037;
      for (let i = 0; i < f.length; i += 3) {
        const a = f[i]*3, b = f[i+1]*3, c = f[i+2]*3;
        const ax = p[a+u], ay = p[a+v], bx = p[b+u], by = p[b+v], cx = p[c+u], cy = p[c+v];
        const det = (bx-ax)*(cy-ay) - (by-ay)*(cx-ax);
        if (!det) continue;
        const xStart = Math.ceil((Math.min(ax,bx,cx)-x0)/dx), xEnd = Math.floor((Math.max(ax,bx,cx)-x0)/dx);
        const yStart = Math.ceil((Math.min(ay,by,cy)-y0)/dy), yEnd = Math.floor((Math.max(ay,by,cy)-y0)/dy);
        tested += (xEnd-xStart+1) * (yEnd-yStart+1);
        if (tested > 4000000) return null;
        for (let y = yStart; y <= yEnd; y++) {
          for (let x = xStart; x <= xEnd; x++) {
            const px = x0 + x*dx - ax, py = y0 + y*dy - ay;
            const s = (px*(cy-ay)-py*(cx-ax))/det, t = (py*(bx-ax)-px*(by-ay))/det;
            if (s < 0 || t < 0 || s+t > 1) continue;
            const key = parents[f[i]] * gridSize**2 + y*gridSize + x;
            if (!lines.has(key)) lines.set(key, []);
            lines.get(key).push(p[a+axis] + s*(p[b+axis]-p[a+axis]) + t*(p[c+axis]-p[a+axis]));
          }
        }
      }
      const rays = new Map();
      for (const [key, hits] of lines) {
        if (hits.length % 2) continue;
        hits.sort((a,b) => a-b);
        const ray = key % (gridSize**2);
        if (!rays.has(ray)) rays.set(ray, []);
        for (let i = 0; i < hits.length; i += 2) rays.get(ray).push([hits[i],hits[i+1]]);
      }
      let length = 0;
      for (const intervals of rays.values()) {
        intervals.sort((a,b) => a[0]-b[0]);
        let end = -Infinity;
        for (const [left,right] of intervals) {
          length += Math.max(0, right - Math.max(left, end));
          end = Math.max(end, right);
        }
      }
      return length * dx * dy;
    }

    function measure(mesh, frame, referenceMethod) {
      const {positions:p, indices:f} = mesh;
      const {method, shells, parents, groups, complex, nested} = topology(mesh, referenceMethod);
      const cumulative = new Float64Array(f.length / 3);
      let area = 0, volume = null;
      for (let i = 0; i < f.length; i += 3) {
        const a = f[i]*3, b = f[i+1]*3, c = f[i+2]*3;
        area += triangleArea(p, a, b, c);
        cumulative[i/3] = area;
        if (method !== 'closed') continue;
        const shell = shells.get(parents[f[i]]), origin = shell.lo;
        const x = p[b]-p[a], y = p[b+1]-p[a+1], z = p[b+2]-p[a+2];
        const u = p[c]-p[a], v = p[c+1]-p[a+1], w = p[c+2]-p[a+2];
        shell.signed += ((p[a]-origin[0])*(y*w-z*v) + (p[a+1]-origin[1])*(z*u-x*w) + (p[a+2]-origin[2])*(x*v-y*u))/6;
      }
      if (method === 'closed') {
        volume = 0;
        for (const shell of shells.values()) volume += mesh.orientedLabel ? shell.signed : Math.abs(shell.signed);
      } else if (method === 'occupancy' && frame.extent.every(v => v > 0)) {
        const a = rayIntegral(mesh, parents, frame, 0);
        const b = rayIntegral(mesh, parents, frame, 1);
        if (a > 0 && b > 0 && Math.min(a,b) >= .85 * Math.max(a,b)) volume = (a+b)/2;
      }
      if (!(volume > 0)) volume = null;
      return {area, cumulative, volume, method:volume === null ? 'surface' : method,
        parents, shells:groups ?? shells.size, complex, nested};
    }

    // meshoptimizer reuses source indices. Pair their roots before and after
    // compaction: a lost island and a split elsewhere can leave the count equal.
    function correspondence(original, before, indices, reduced, after) {
      const destinations = new Int32Array(before.length);
      const sources = new Int32Array(after.length);
      let split = 0, merged = 0, missing = 0, missingFaces = 0;
      const marks = [];
      for (let i = 0; i < indices.length; i += 3) {
        const target = after[reduced.indices[i]];
        if (!triangleArea(original.positions,3*indices[i],3*indices[i+1],3*indices[i+2])) continue;
        for (let j = i; j < i+3; j++) {
          const source = before[indices[j]];
          if (!destinations[source]) destinations[source] = target+1;
          else if (destinations[source] > 0 && destinations[source] !== target+1) {
            destinations[source] = -1;
            split++;
          }
          if (!sources[target]) sources[target] = source+1;
          else if (sources[target] > 0 && sources[target] !== source+1) {
            sources[target] = -1;
            merged++;
          }
        }
      }
      // Keep a point on the first triangle of each lost component, with
      // a display cap so triangle soups cannot create unbounded marker lists.
      const {positions:p, indices:f} = original;
      for (let i = 0; i < f.length; i += 3) {
        const source = before[f[i]];
        if (destinations[source] === 0) {
          missing++;
          destinations[source] = -2;
          if (marks.length < 8) marks.push([0,1,2].map(k=>
            (p[3*f[i]+k]+p[3*f[i+1]+k]+p[3*f[i+2]+k])/3));
        }
        if (destinations[source] === -2) missingFaces++;
      }
      return {missing, missingFaces, split, merged, marks};
    }

    function segmentSquared(x,y,z, dx,dy,dz) {
      const t = Math.max(0, Math.min(1, (x*dx + y*dy + z*dz)/(dx*dx+dy*dy+dz*dz)));
      return (x-t*dx)**2 + (y-t*dy)**2 + (z-t*dz)**2;
    }

    function triangleSquared(p, a,b,c, point) {
      const x = p[b]-p[a], y = p[b+1]-p[a+1], z = p[b+2]-p[a+2];
      const u = p[c]-p[a], v = p[c+1]-p[a+1], w = p[c+2]-p[a+2];
      const px = point[0]-p[a], py = point[1]-p[a+1], pz = point[2]-p[a+2];
      const xx = x*x+y*y+z*z, uv = u*u+v*v+w*w, xu = x*u+y*v+z*w;
      const pu = px*u+py*v+pz*w, qx = px*x+py*y+pz*z;
      const det = xx*uv-xu*xu;
      const s = uv*qx-xu*pu, t = xx*pu-xu*qx;
      if (det > 0 && s >= 0 && t >= 0 && s+t <= det) {
        const h = px*(y*w-z*v) + py*(z*u-x*w) + pz*(x*v-y*u);
        return h*h / det;
      }
      return Math.min(segmentSquared(px,py,pz,x,y,z), segmentSquared(px,py,pz,u,v,w),
        segmentSquared(px-x,py-y,pz-z,u-x,v-y,w-z));
    }

    // Spatial subdivision keeps nearest-surface queries independent of vertex density.
    function distanceQuery({positions:p, indices:f}) {
      const order = new Uint32Array(f.length/3);
      for (let i = 0; i < order.length; i++) order[i] = i*3;
      function split(start, end) {
        const lo = [Infinity,Infinity,Infinity], hi = [-Infinity,-Infinity,-Infinity];
        for (let i = start; i < end; i++) for (let j = 0; j < 3; j++) {
          const base = 3*f[order[i]+j];
          for (let axis = 0; axis < 3; axis++) {
            lo[axis] = Math.min(lo[axis], p[base+axis]);
            hi[axis] = Math.max(hi[axis], p[base+axis]);
          }
        }
        if (end-start <= 12) return {lo,hi,start,end};
        const extent = hi.map((value,i) => value-lo[i]);
        const axis = extent.indexOf(Math.max(...extent));
        const pivot = (lo[axis]+hi[axis])*1.5;
        let mid = start;
        for (let i = start; i < end; i++) {
          const j = order[i];
          if (p[3*f[j]+axis]+p[3*f[j+1]+axis]+p[3*f[j+2]+axis] < pivot) {
            order[i] = order[mid];
            order[mid++] = j;
          }
        }
        if (Math.min(mid-start,end-mid) < .1*(end-start)) mid = (start+end) >> 1;
        return {lo,hi,left:split(start,mid),right:split(mid,end)};
      }
      const tree = split(0, order.length);
      function limit(node, point) {
        let sum = 0;
        for (let i = 0; i < 3; i++) sum += Math.max(0,node.lo[i]-point[i],point[i]-node.hi[i])**2;
        return sum;
      }
      function query(node, point, best) {
        if (!node.left) {
          for (let i = node.start; i < node.end; i++) {
            const j = order[i];
            best = Math.min(best, triangleSquared(p, 3*f[j], 3*f[j+1], 3*f[j+2], point));
          }
          return best;
        }
        const l = limit(node.left, point), r = limit(node.right, point);
        if (Math.min(l,r) < best) best = query(l < r ? node.left : node.right, point, best);
        if (Math.max(l,r) < best) best = query(l < r ? node.right : node.left, point, best);
        return best;
      }
      return point => query(tree, point, Infinity);
    }

    // Deterministic equal-area strata on the source, barycentric samples inside each face.
    function directedMSE({positions:p, indices:f}, stats, nearestSquared) {
      let sum = 0, face = 0;
      const point = [0,0,0];
      for (let i = 0; i < sampleCount; i++) {
        const target = stats.area*(i+.5)/sampleCount;
        while (stats.cumulative[face] < target) face++;
        const a = 3*f[3*face], b = 3*f[3*face+1], c = 3*f[3*face+2];
        const s = Math.sqrt(((i+1)*Math.SQRT2) % 1), t = ((i+1)*Math.sqrt(3)) % 1;
        for (let axis = 0; axis < 3; axis++) {
          point[axis] = (1-s)*p[a+axis] + s*((1-t)*p[b+axis] + t*p[c+axis]);
        }
        sum += nearestSquared(point);
      }
      return sum/sampleCount;
    }

    // A simplifier reuses vertices of its input. Vertex-to-original distances
    // would therefore be zero. Sample each triangle centroid in both
    // directions, including faces that no longer have a reduced counterpart.
    function faceDistances(from, to) {
      const nearest=distanceQuery(to);
      const {positions:p,indices:f}=from;
      const distances=new Float32Array(f.length/3), point=[0,0,0];
      for(let i=0;i<f.length;i+=3){
        for(let k=0;k<3;k++)point[k]=(p[3*f[i]+k]+p[3*f[i+1]+k]+p[3*f[i+2]+k])/3;
        distances[i/3]=Math.sqrt(nearest(point));
      }
      return distances;
    }

    async function experiment({geometry, ratios, reducedMesh}) {
      if (reducedMesh) {
        const distances = [faceDistances(geometry,reducedMesh), faceDistances(reducedMesh,geometry)];
        self.postMessage({distances},distances.map(values=>values.buffer));
        return;
      }
      const simplifier = createSimplifier();
      if (!simplifier.supported) throw Error('当前浏览器缺少 WebAssembly 支持。');
      await simplifier.ready;
      const original = weld(geometry.positions, geometry.indices);
      original.orientedLabel = geometry.orientedLabel;
      const frame = bounds(original.positions, original.indices);
      const baseline = measure(original, frame);
      const originalDistance = distanceQuery(original);
      const levels = new Map(), targets = [...new Set(ratios)].sort((a,b) => b-a);
      let mesh = original, stats = baseline, error = 0;
      let mapping = {missing:0, missingFaces:0, split:0, merged:0, marks:[]};
      for (const target of targets) {
        const minimum = baseline.method === 'surface' ? 1 : 4*baseline.shells;
        const count = Math.max(minimum, Math.round(original.indices.length/3 * target/100));
        if (count*3 < mesh.indices.length) {
          const [indices] = simplifier.simplify(original.indices, original.positions, 3, count*3, 1, ['Regularize']);
          if (indices.length >= minimum*3 && indices.length < mesh.indices.length) {
            const reduced = compact(original.positions, indices);
            reduced.orientedLabel = original.orientedLabel;
            const result = measure(reduced, frame, baseline.method);
            const links = correspondence(original, baseline.parents, indices, reduced, result.parents);
            // Signed comparisons require the same number of isolated shells.
            // For the union estimate we always integrate in the original frame,
            // even if a small component was lost or a nonmanifold seam closed.
            const validSolid = baseline.method === 'surface' ||
              (result.method === baseline.method && result.volume > baseline.volume * 1e-6 &&
                (baseline.method === 'occupancy' || (result.shells === baseline.shells &&
                  !links.missing && !links.split && !links.merged)));
            if (validSolid && result.area > 0) {
              mesh = reduced;
              stats = result;
              mapping = links;
              const forward = directedMSE(original, baseline, distanceQuery(reduced));
              const backward = directedMSE(reduced, result, originalDistance);
              error = Math.sqrt((forward+backward)/2);
            }
          }
        }
        levels.set(target, {target, ...mesh, faces:mesh.indices.length/3, actual:100*mesh.indices.length/original.indices.length,
          area:stats.area, volume:baseline.method === 'surface' ? null : stats.volume,
          method:baseline.method, error, errorPercent:100*error/frame.diagonal,
          components:stats.shells, ...mapping, complex:stats.complex, nested:stats.nested});
        self.postMessage({done:levels.size, total:targets.length});
      }
      const records = ratios.map(target => levels.get(target));
      const buffers = new Set(records.flatMap(record => [record.positions.buffer, record.indices.buffer]));
      self.postMessage({records}, [...buffers]);
    }

    self.onmessage = event => {
      experiment(event.data).catch(error => self.postMessage({failure:error.message}));
    };
  }

  function analyze(geometry, ratios, onProgress, reducedMesh) {
    let worker, url, stop;
    const promise = new Promise((resolve, reject) => {
      stop = () => reject(new DOMException('实验已停止', 'AbortError'));
      if (!(geometry?.positions instanceof Float32Array) || !geometry.positions.length || !geometry.indices?.length ||
          geometry.positions.length % 3 || geometry.indices.length % 3) throw Error('需要三角网格坐标与面索引。');
      if (!ratios?.length || !ratios.every(value => Number.isFinite(value) && value > 0 && value <= 100)) {
        throw Error('保留率必须大于 0 且不超过 100%。');
      }
      if (!window.createLabSimplifier) throw Error('未载入本地减面组件。');
      const source = '(' + runWorker.toString() + ')(' + window.createLabSimplifier.toString() + ');';
      url = URL.createObjectURL(new Blob([source], {type:'text/javascript'}));
      worker = new Worker(url);
      worker.onerror = event => reject(Error(event.message || '无法启动本地分析。'));
      worker.onmessage = ({data}) => {
        if (data.failure) reject(Error(data.failure));
        else if (data.records || data.distances) resolve(data.records || data.distances);
        else onProgress?.(data.done, data.total);
      };
      const pack=mesh=>({positions:mesh.positions,indices:mesh.indices,orientedLabel:!!mesh.orientedLabel});
      worker.postMessage({geometry:pack(geometry), ratios, reducedMesh:reducedMesh && pack(reducedMesh)});
    }).finally(() => {
      worker?.terminate();
      if (url) URL.revokeObjectURL(url);
    });
    return {promise, cancel:() => stop()};
  }
  window.LabGeometry = {analyze, heat:(original,reduced)=>analyze(original,[100],null,reduced)};
})();
