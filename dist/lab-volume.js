/* Single-file NIfTI-1 segmentation reader. Header fields and voxel coordinates:
 * https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields
 * https://github.com/NIFTI-Imaging/nifti_clib/blob/master/niftilib/nifti1.h
 */
(() => {
  'use strict';
  const MAX_BYTES = 64 * 1024 * 1024;
  const MAX_VOXELS = 256 ** 3;
  const MAX_TRIANGLES = 500000;
  const integers = new Map([
    [2, [1, 'getUint8']], [4, [2, 'getInt16']], [8, [4, 'getInt32']],
    [256, [1, 'getInt8']], [512, [2, 'getUint16']], [768, [4, 'getUint32']],
    [1024, [8, 'getBigInt64']], [1280, [8, 'getBigUint64']]
  ]);
  const pause = () => new Promise(resolve => setTimeout(resolve, 0));

  async function readBytes(file) {
    if (!file.size || file.size > MAX_BYTES) throw new Error('请选择大小在 64 MiB 以内的分割文件。');
    const signature = new Uint8Array(await file.slice(0, 2).arrayBuffer());
    if (signature[0] !== 31 || signature[1] !== 139) return file.arrayBuffer();
    if (!window.DecompressionStream) throw new Error('此浏览器缺少 gzip 解压支持，请先解压为 .nii。');
    const reader = file.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
    const chunks = [];
    let total = 0;
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_BYTES) {
          await reader.cancel();
          break;
        }
        chunks.push(value);
      }
    } catch {
      throw new Error('gzip 分割文件损坏或内容不完整。');
    } finally {
      reader.releaseLock();
    }
    if (total > MAX_BYTES) throw new Error('解压后的 NIfTI 文件超过 64 MiB。');
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    return bytes.buffer;
  }

  function quaternionRows(f32) {
    let [b, c, d] = [256, 260, 264].map(f32);
    const squared = b * b + c * c + d * d;
    if (!Number.isFinite(squared) || squared > 1.00001) throw new Error('NIfTI 的旋转四元数无效。');
    const a = Math.sqrt(Math.max(0, 1 - squared));
    if (squared > 1) {
      const norm = Math.sqrt(squared);
      b /= norm;
      c /= norm;
      d /= norm;
    }
    return [
      [1 - 2 * (c*c + d*d), 2 * (b*c - a*d), 2 * (b*d + a*c)],
      [2 * (b*c + a*d), 1 - 2 * (b*b + d*d), 2 * (c*d - a*b)],
      [2 * (b*d - a*c), 2 * (c*d + a*b), 1 - 2 * (b*b + c*c)]
    ];
  }

  function coordinates(i16, f32, spatialUnit) {
    const sform = i16(254) > 0;
    const qform = i16(252) > 0;
    const scale = [1, 1000, 1, 0.001][spatialUnit];
    if (!scale) throw new Error('NIfTI 空间单位代码无效。');
    let rows;
    if (sform) {
      rows = [280, 296, 312].map(offset => [0, 4, 8, 12].map(k => f32(offset + k)));
    } else {
      const spacing = [80, 84, 88].map(f32);
      if (!spacing.every(n => n > 0 && Number.isFinite(n))) throw new Error('请检查 NIfTI 的三轴体素间距。');
      if (qform && f32(76) < 0) spacing[2] *= -1;
      const basis = qform ? quaternionRows(f32) : [[1,0,0], [0,1,0], [0,0,1]];
      rows = basis.map((row, i) => [
        ...row.map((v, j) => v * spacing[j]), qform ? f32(268 + 4 * i) : 0
      ]);
    }
    const matrix = rows.map(row => row.map(v => v * scale));
    const [[a,b,c], [d,e,f], [g,h,i]] = matrix;
    const determinant = a*(e*i - f*h) - b*(d*i - f*g) + c*(d*h - e*g);
    const bound = Math.hypot(a,d,g) * Math.hypot(b,e,h) * Math.hypot(c,f,i);
    if (!matrix.flat().every(Number.isFinite) || Math.abs(determinant) <= 1e-10 * bound) {
      throw new Error('NIfTI 空间变换含无效数值或无法区分三个坐标轴。');
    }
    return {
      matrix, reversed: determinant < 0, voxelVolume: Math.abs(determinant),
      unit: spatialUnit ? 'mm' : '原文件单位',
      source: sform ? 'sform' : qform ? 'qform' : '体素间距（方向未标注）'
    };
  }

  function header(bytes) {
    const view = new DataView(bytes);
    if (bytes.byteLength < 352 || view.getUint32(344) !== 0x6e2b3100) {
      throw new Error('需要 NIfTI-1 单文件分割数据（.nii 或 .nii.gz）。');
    }
    const little = view.getInt32(0, true) === 348;
    if (!little && view.getInt32(0) !== 348) throw new Error('NIfTI-1 文件头长度有误。');
    const i16 = p => view.getInt16(p, little);
    const f32 = p => view.getFloat32(p, little);
    const rank = i16(40);
    if (rank < 3 || rank > 7) throw new Error('需要三维分割标签。');
    for (let i = 4; i <= rank; i++) {
      if (i16(40 + i * 2) !== 1) throw new Error('包含多个时间点或通道，请先选取一份三维分割标签。');
    }
    const size = [42, 44, 46].map(i16);
    const count = size[0] * size[1] * size[2];
    if (size.some(v => v < 1) || count > MAX_VOXELS) throw new Error('三轴尺寸须为正，总体素数上限为 16,777,216。');
    const type = integers.get(i16(70));
    if (!type) throw new Error('请提供整数类型的分割标签，支持 8、16、32、64 位。');
    const [width, getter] = type;
    const offset = f32(108);
    if (i16(72) !== 8 * width || !Number.isInteger(offset) || offset < 352 || offset + count * width > bytes.byteLength) {
      throw new Error('标签位数、数据起点或文件大小与 NIfTI 文件头不符。');
    }
    const space = coordinates(i16, f32, view.getUint8(123) & 7);
    const slope = f32(112);
    const intercept = f32(116);
    const useScale = slope !== 0 && !Number.isNaN(slope);
    if (useScale && (!Number.isFinite(slope) || !Number.isFinite(intercept))) {
      throw new Error('标签缩放系数无效。');
    }
    return { view, little, size, count, offset, width, getter, space, slope, intercept, useScale };
  }

  // Compact arbitrary integer values into byte codes. Code zero denotes background.
  async function indexLabels(meta) {
    const { view, little, count, offset, width, getter, useScale, slope, intercept } = meta;
    const codes = new Map();
    const voxels = new Uint8Array(count);
    for (let p = 0; p < count; p++) {
      if (p && p % 524288 === 0) await pause();
      const raw = Number(view[getter](offset + p * width, little));
      const label = useScale ? raw * slope + intercept : raw;
      if (!Number.isSafeInteger(raw) || !Number.isSafeInteger(label)) {
        throw new Error('标签超出安全整数范围，或缩放后含小数。');
      }
      if (label === 0) continue;
      if (!codes.has(label)) {
        if (codes.size === 255) throw new Error('超过 255 个非零标签，请确认导入的是分割标注。');
        codes.set(label, codes.size + 1);
      }
      voxels[p] = codes.get(label);
    }
    if (!codes.size) throw new Error('文件中仅有背景值 0，请选择包含分割标签的文件。');
    return { codes, voxels };
  }

  // Adjacent voxels share grid corners. Emit only exposed quads, in right-handed
  // order before applying the affine. Integer NIfTI coordinates are voxel centers.
  async function buildMesh(voxels, code, size, space) {
    if (!code) throw new Error('当前文件中找不到这个标签。');
    const [nx, ny] = size;
    const row = nx + 1, plane = row * (ny + 1);
    const gridStep = [1, row, plane], step = [1, nx, nx * ny];
    const vertices = new Map(), positions = [], indices = [];
    function vertex(key) {
      const known = vertices.get(key);
      if (known !== undefined) return known;
      const x = key % row - 0.5;
      const y = Math.floor(key % plane / row) - 0.5;
      const z = Math.floor(key / plane) - 0.5;
      const index = vertices.size;
      vertices.set(key, index);
      for (const [a,b,c,d] of space.matrix) {
        const value = Math.fround(a*x + b*y + c*z + d);
        if (!Number.isFinite(value)) throw new Error('空间坐标超出网格数值范围。');
        positions.push(value);
      }
      return index;
    }
    function quad(origin, axis, positive) {
      if (indices.length >= MAX_TRIANGLES * 3) throw new Error('此标签的表面超过 50 万个三角面，请先裁剪或降低分辨率。');
      const base = origin + (positive ? gridStep[axis] : 0);
      const u = gridStep[(axis + 1) % 3], v = gridStep[(axis + 2) % 3];
      const a = vertex(base), b = vertex(base + u), c = vertex(base + u + v), d = vertex(base + v);
      if (positive !== space.reversed) indices.push(a,b,c, a,c,d);
      else indices.push(a,d,c, a,c,b);
    }
    const xyz = [0, 0, 0];
    for (let p = 0; p < voxels.length; p++) {
      if (p && p % 131072 === 0) await pause();
      if (voxels[p] !== code) continue;
      xyz[0] = p % nx;
      xyz[1] = Math.floor(p / nx) % ny;
      xyz[2] = Math.floor(p / step[2]);
      const origin = xyz[0] + row * xyz[1] + plane * xyz[2];
      for (let axis = 0; axis < 3; axis++) {
        if (xyz[axis] === 0 || voxels[p - step[axis]] !== code) quad(origin, axis, false);
        if (xyz[axis] === size[axis] - 1 || voxels[p + step[axis]] !== code) quad(origin, axis, true);
      }
    }
    // Orientation is known even when voxel corners or edges touch. The inner
    // walls of a cavity wind opposite to the outer boundary of its label.
    return { positions: Float32Array.from(positions), indices: Uint32Array.from(indices), orientedLabel:true };
  }

  async function read(file) {
    const meta = header(await readBytes(file));
    const { size, space } = meta;
    const { codes, voxels } = await indexLabels(meta);
    const counts = new Uint32Array(codes.size + 1);
    for (let i = 0; i < voxels.length; i++) counts[voxels[i]]++;
    return {
      labels: [...codes.keys()].sort((a,b) => a - b),
      unit: space.unit,
      volume: label => counts[codes.get(Number(label))] * space.voxelVolume,
      reference(label) {
        const count = counts[codes.get(Number(label))];
        const volume = Number((count * space.voxelVolume).toPrecision(7));
        return '标签 '+label+' 共 '+count.toLocaleString('zh-CN')+' 个体素，按体素计数的体积为 '+volume+' '+space.unit+'³。';
      },
      description: 'NIfTI-1 · ' + size.join(' × ') + ' 体素 · ' + space.source +
        '。0 为背景，沿选中标签的体素边界提取表面，保留阶梯状细节。',
      mesh: label => buildMesh(voxels, codes.get(Number(label)), size, space)
    };
  }
  window.LabVolume = { read };
})();
