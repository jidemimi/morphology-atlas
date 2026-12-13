// World-space section curves for the clipping half-space z <= cut.
(() => {
  'use strict';
  const cache = new WeakMap();
  const bucketCount = 56;
  const ignorePointer = () => {};

  function prepared(T, mesh) {
    const geometry = mesh.geometry, pos = geometry.getAttribute('position'), ix = geometry.index;
    if (!pos || pos.itemSize < 3) return null;
    const matrix = mesh.matrixWorld;
    const instances = mesh.isInstancedMesh ? mesh.count : 1;
    const instanceVersion = mesh.isInstancedMesh ? mesh.instanceMatrix.version : 0;
    const positionVersion = pos.isInterleavedBufferAttribute ? pos.data.version : pos.version;
    let record = cache.get(mesh);
    if (record && record.pos === pos && record.ix === ix && record.pv === positionVersion
      && record.iv === (ix ? ix.version : 0) && record.imv === instanceVersion
      && record.instances === instances && record.start === geometry.drawRange.start
      && record.count === geometry.drawRange.count && record.matrix.equals(matrix)) return record;

    // The draw range is measured in index entries (or vertices on a triangle soup).
    const localBox = new T.Box3().setFromBufferAttribute(pos);
    const placements = [], instance = new T.Matrix4();
    for (let i = 0; i < instances; i++) {
      const world = matrix.clone();
      if (mesh.isInstancedMesh) { mesh.getMatrixAt(i, instance); world.multiply(instance); }
      placements.push({ world, bounds: localBox.clone().applyMatrix4(world), triangles: null });
    }
    record = {
      pos, ix, pv: positionVersion, iv: ix ? ix.version : 0, imv: instanceVersion,
      instances, matrix: matrix.clone(), placements, start: geometry.drawRange.start,
      count: geometry.drawRange.count
    };
    cache.set(mesh, record);
    return record;
  }

  function bucket(z, low, high) {
    return Math.min(bucketCount-1, Math.max(0, Math.floor((z - low) / (high-low) * bucketCount)));
  }
  function indexPlacement(record, item) {
    const {pos, ix} = record, e = item.world.elements;
    const xyz = new Float64Array(3*pos.count);
    let low = Infinity, high = -Infinity;
    for (let i=0; i<pos.count; i++) {
      const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), j=i*3;
      xyz[j]=e[0]*x+e[4]*y+e[8]*z+e[12];
      xyz[j+1]=e[1]*x+e[5]*y+e[9]*z+e[13];
      xyz[j+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
      low=Math.min(low,xyz[j+2]); high=Math.max(high,xyz[j+2]);
    }
    const bins = Array.from({length:bucketCount},()=>[]), broad=[];
    // Assign each triangle only to Z slabs it can cross. Very long triangles
    // stay in one shared list to bound memory on long, thin anatomical meshes.
    if (high > low) {
      const end=Math.min(ix ? ix.count : pos.count, record.start+record.count);
      for (let i=record.start; i+2<end; i+=3) {
        const a=xyz[(ix ? ix.getX(i) : i)*3+2];
        const b=xyz[(ix ? ix.getX(i+1) : i+1)*3+2];
        const c=xyz[(ix ? ix.getX(i+2) : i+2)*3+2];
        const first=bucket(Math.min(a,b,c),low,high), last=bucket(Math.max(a,b,c),low,high);
        if (last-first > 14) broad.push(i);
        else for(let j=first;j<=last;j++) bins[j].push(i);
      }
    }
    item.triangles={xyz,low,high,bins,broad};
    return item.triangles;
  }

  function contours(record,item,z) {
    const {xyz,low,high,bins,broad}=item.triangles || indexPlacement(record,item);
    if (!(z>=low && z<high)) return null;
    const ix=record.ix, bounds=item.bounds;
    const epsilon = Math.max(1e-8, 2e-6*Math.max(bounds.max.x-bounds.min.x,
      bounds.max.y-bounds.min.y,high-low));
    const planeTolerance = epsilon*.03;
    const cells=new Map(), points=[], neighbors=[], edges=new Set(), segments=[];
    // Nearby seam vertices can fall on opposite sides of a quantization cell.
    // Inspect adjacent cells too, and only weld genuinely near endpoints.
    function vertex(x,y) {
      const cx=Math.floor(x/epsilon), cy=Math.floor(y/epsilon);
      for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) {
        const near=cells.get((cx+dx)+','+(cy+dy));
        if (!near) continue;
        for(const id of near) {
          const p=points[id];
          if ((p.x-x)**2+(p.y-y)**2<=epsilon*epsilon) return id;
        }
      }
      const id=points.length, key=cx+','+cy;
      points.push({x,y}); neighbors.push([]);
      if (!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(id); return id;
    }
    function cutEdge(i,j) {
      const zi=xyz[i+2], zj=xyz[j+2];
      const t=Math.abs(zi-z)<planeTolerance ? 0
        : Math.abs(zj-z)<planeTolerance ? 1 : (z-zi)/(zj-zi);
      return vertex(xyz[i]+(xyz[j]-xyz[i])*t,xyz[i+1]+(xyz[j+1]-xyz[i+1])*t);
    }
    function intersect(i) {
      const a=3*(ix ? ix.getX(i) : i), b=3*(ix ? ix.getX(i+1) : i+1), c=3*(ix ? ix.getX(i+2) : i+2);
      const A=xyz[a+2]>z+planeTolerance, B=xyz[b+2]>z+planeTolerance, C=xyz[c+2]>z+planeTolerance;
      if (A===B && B===C) return;
      const lone=A===B ? c : A===C ? b : a;
      const j=lone===a ? b : a, k=lone===c ? b : c;
      const u=cutEdge(lone,j), v=cutEdge(lone,k);
      if(u===v) return;
      const key=u<v ? u+','+v : v+','+u;
      if(edges.has(key)) return;
      edges.add(key); neighbors[u].push(v); neighbors[v].push(u);
      const p=points[u], q=points[v];
      segments.push(p.x,p.y,z,q.x,q.y,z);
    }
    for(const i of bins[bucket(z,low,high)]) intersect(i);
    for(const i of broad) intersect(i);
    return {points,neighbors,segments,epsilon};
  }

  function loopsFrom(graph) {
    const {points,neighbors,epsilon}=graph, seen=new Uint8Array(points.length), rings=[];
    for(let i=0;i<points.length;i++) {
      if (seen[i] || !neighbors[i].length) continue;
      const component=[i]; seen[i]=1;
      let closed=true;
      for(let j=0;j<component.length;j++) {
        const edges=neighbors[component[j]];
        if(edges.length!==2) closed=false;
        for(const k of edges) if(!seen[k]) {seen[k]=1;component.push(k);}
      }
      // A sheet or a non-manifold branch still gets its exact outline above.
      if(!closed || component.length<3) continue;
      const ring=[]; let last=-1, current=i;
      do {
        ring.push(points[current]); const [a,b]=neighbors[current];
        const next=a===last ? b : a; last=current; current=next;
      } while(current!==i && ring.length<=component.length);
      if(current!==i) continue;
      const polygon = ring.filter((p,k)=>{
        const a=ring[(k+ring.length-1)%ring.length], b=ring[(k+1)%ring.length];
        return Math.abs((p.x-a.x)*(b.y-p.y)-(p.y-a.y)*(b.x-p.x)) >
          epsilon*.12*Math.hypot(b.x-a.x,b.y-a.y);
      });
      if(polygon.length<3) continue;
      let signed=0, minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
      for(let k=0;k<polygon.length;k++) {
        const p=polygon[k], q=polygon[(k+1)%polygon.length];
        signed+=p.x*q.y-p.y*q.x;
        minX=Math.min(minX,p.x);minY=Math.min(minY,p.y);
        maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y);
      }
      if(Math.abs(signed)>epsilon*epsilon) rings.push({polygon,area:Math.abs(signed),minX,minY,maxX,maxY,depth:0,holes:[]});
    }
    return rings;
  }

  function contains(ring,p) {
    if(p.x<ring.minX||p.x>ring.maxX||p.y<ring.minY||p.y>ring.maxY) return false;
    let inside=false;
    const poly=ring.polygon;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++) {
      const a=poly[j],b=poly[i];
      if ((a.y>p.y)!==(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) inside=!inside;
    }
    return inside;
  }
  function triangulate(T,graph,z,out) {
    const rings=loopsFrom(graph).sort((a,b)=>b.area-a.area);
    // The first enclosing, smaller-area parent in reverse order determines
    // nesting. Odd-depth loops are holes; each even-depth island gets a cap.
    for(let i=0;i<rings.length;i++) {
      const r=rings[i];
      for(let j=i-1;j>=0;j--) {
        const p=rings[j];
        if(contains(p,r.polygon[0])) {
          r.depth=p.depth+1; if(r.depth%2===1) p.holes.push(r); break;
        }
      }
    }
    const vectors=ring=>ring.polygon.map(p=>new T.Vector2(p.x,p.y));
    for(const r of rings) {
      if(r.depth%2) continue;
      const boundary=vectors(r), holes=r.holes.map(vectors);
      const faces=T.ShapeUtils.triangulateShape(boundary,holes);
      const list=boundary.concat(...holes);
      for(const tri of faces) for(const i of tri) out.push(list[i].x,list[i].y,z);
    }
  }

  function tissueColor(T,mesh) {
    const material=Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    const color=material && material.color ? material.color.clone() : new T.Color('#bb897a');
    const attr=mesh.geometry.getAttribute('color');
    if (attr && attr.count && material && material.vertexColors) {
      const mean=new T.Color(0,0,0); let count=0;
      for(let i=0;i<attr.count;i+=Math.max(1,Math.floor(attr.count/32))) {
        mean.r+=attr.getX(i);mean.g+=attr.getY(i);mean.b+=attr.getZ(i);count++;
      }
      color.multiply(mean.multiplyScalar(1/count));
    }
    return color;
  }
  function addOverlay(T,group,xyz,part,color,lines) {
    if(!xyz.length) return;
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    const material=lines
      ? new T.LineBasicMaterial({color,transparent:true,opacity:.95,depthWrite:false})
      : new T.MeshBasicMaterial({color,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
    const object=lines ? new T.LineSegments(geometry,material) : new T.Mesh(geometry,material);
    object.userData.part=part;
    if(lines)object.raycast=ignorePointer;
    object.renderOrder=lines ? 9 : 0;
    group.add(object);
  }
  function build(T,root,worldCutZ,targets) {
    const group=new T.Group();group.name='Anatomical section';
    if(!Number.isFinite(worldCutZ) || !Array.isArray(targets)) return group;
    if(root) root.updateWorldMatrix(true,true);
    for(const {mesh,part,outer} of targets) {
      if(!mesh || !mesh.isMesh || !mesh.geometry) continue;
      mesh.updateWorldMatrix(true,false);
      const record=prepared(T,mesh);
      if(!record) continue;
      const lines=[], cap=[];
      for(const item of record.placements) {
        if(worldCutZ<item.bounds.min.z || worldCutZ>item.bounds.max.z) continue;
        const graph=contours(record,item,worldCutZ);
        if(!graph) continue;
        for(const coord of graph.segments) lines.push(coord);
        if(!outer) triangulate(T,graph,worldCutZ,cap);
      }
      const base=tissueColor(T,mesh);
      addOverlay(T,group,cap,part,base.clone().lerp(new T.Color('#eadac0'),.18),false);
      const edge=outer ? new T.Color('#68594c') : base.clone().lerp(new T.Color('#332b28'),.62);
      addOverlay(T,group,lines,part,edge,true);
    }
    return group;
  }
  function dispose(group) {
    if(!group) return;
    group.traverse(o=>{
      if(o.geometry) o.geometry.dispose();
      if(o.material) o.material.dispose();
    });
    group.removeFromParent();group.clear();
  }
  window.AtlasSection={build,dispose};
})();
