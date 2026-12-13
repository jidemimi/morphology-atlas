/* Build-time geometry calculations for AtlasModelMeasurements. Coordinates are those of the display model. */
const MeasureBaker=(()=>{
  let spec,built,root,entries,scale,cache;
  const ids={perch:'bladder',ladybird:'elytra',axolotl:'gills',pea:'seeds',fern:'sori',mushroom:'gills',bat:'wingMembrane',seaturtle:'lungs',human:'heart',cow:'rumen',trout:'gills',octopus:'heart',sunflower:'ovule'};
  function prepare(id){
    spec=window.BIO_MODELS[id];built=spec.build(THREE);root=new THREE.Group();root.add(built.outer,built.inner);
    built.setGape?.(false);root.updateMatrixWorld(true);entries=[];cache=new WeakMap();
    scale=id==='human'?1/.0027:1;
    for(const [group,outer] of [[built.outer,true],[built.inner,false]])group.traverse(mesh=>{
      if(!mesh.isMesh)return;
      let name,gape=false,closed=false;
      for(let o=mesh;o&&o!==root;o=o.parent){
        name=name||o.userData.part;gape=gape||!!o.userData.gapeOnly;closed=closed||!!o.userData.closedOnly;
      }
      if(name)entries.push({mesh,name,gape,closed,outer});
    });
    const keys=spec.parts.map(p=>p.id),preferred=[ids[id],'heart','gills','stomach','brain','flower','stem'].find(k=>keys.includes(k))||entries.find(e=>!e.outer)?.name||keys[0];
    return {parts:keys.concat((spec.partGroups||[]).map(g=>g.id)),oral:built.setGape?(spec.oralParts||[]):[],preferred};
  }
  function openMouth(){built.setGape?.(true);root.updateMatrixWorld(true);cache=new WeakMap();}
  function box(positions){
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(let i=0;i<positions.length;i++)for(let j=0;j<3;j++){
      lo[j]=Math.min(lo[j],positions[i][j]);hi[j]=Math.max(hi[j],positions[i][j]);
    }
    return {lo,hi};
  }
  // Collapse vertices into cells; the representative is the mean of the distinct input positions.
  // The first (fine) pass welds duplicate seam/pole coordinates before topology inspection.
  function cluster(p,f,divisions,weld){
    const {lo,hi}=box(p),range=lo.map((a,i)=>hi[i]-a),longest=Math.max(...range,1e-16);
    const steps=range.map(span=>weld?longest/divisions:Math.min(longest/divisions,span>0?span/4:longest/divisions));
    const cells=new Map(),sums=[],counts=[],map=new Int32Array(p.length),mult=weld?200003:Math.max(10,divisions+3);
    for(let i=0;i<p.length;i++){
      const v=p[i],q=v.map((x,j)=>Math.round((x-lo[j])/steps[j]));
      const key=(q[0]*mult+q[1])*mult+q[2];
      let k=cells.get(key);
      if(k===undefined){k=sums.length;cells.set(key,k);sums.push([0,0,0]);counts.push(0);}
      map[i]=k;counts[k]++;for(let j=0;j<3;j++)sums[k][j]+=v[j];
    }
    for(let i=0;i<sums.length;i++)for(let j=0;j<3;j++)sums[i][j]/=counts[i];
    const faces=[];
    for(let i=0;i<f.length;i+=3){
      const a=map[f[i]],b=map[f[i+1]],c=map[f[i+2]];
      if(a!==b&&a!==c&&b!==c)faces.push(a,b,c);
    }
    return {p:sums,f:faces};
  }
  function inspect(g){
    const p=g.p,f=g.f,n=p.length,edges=new Map(),parent=Int32Array.from({length:n},(_,i)=>i);
    function rep(i){while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i];}return i;}
    let signed=0,area=0;
    const origin=p[f[0]]||[0,0,0];
    // Signed, translated tetrahedra measure a closed, consistently oriented shell.
    for(let i=0;i<f.length;i+=3){
      const ai=f[i],bi=f[i+1],ci=f[i+2],a=p[ai],b=p[bi],c=p[ci];
      const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
      const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
      area+=Math.hypot(nx,ny,nz)/2;signed+=((a[0]-origin[0])*nx+(a[1]-origin[1])*ny+(a[2]-origin[2])*nz)/6;
      const aRoot=rep(ai);parent[rep(bi)]=aRoot;parent[rep(ci)]=aRoot;
      for(let j=0;j<3;j++){
        const e=f[i+j],v=f[i+(j+1)%3],k=Math.min(e,v)*n+Math.max(e,v);
        // Lower 16 bits count incidences; the signed term in high bits counts orientations.
        edges.set(k,(edges.get(k)||0)+1+(e<v?65536:-65536));
      }
    }
    let closed=f.length>0;
    for(const count of edges.values())if(count!==2){closed=false;break;}
    const shells=new Set();g.component=new Int32Array(f.length/3);
    for(let i=0;i<f.length;i+=3){const s=rep(f[i]);shells.add(s);g.component[i/3]=s;}
    g.closed=closed;g.shells=shells.size;g.volume=Math.abs(signed);g.area=area;
    return g;
  }
  function reduceShell(shell){
    const n=shell.f.length/3;
    if(n<48||!(shell.area>0))return shell;
    const bounds=box(shell.p);
    let divisions=Math.min(120,Math.max(6,Math.round(Math.sqrt(n)*.40)));
    for(let attempt=0;attempt<4;attempt++,divisions=Math.ceil(divisions*1.6)){
      const s=cluster(shell.p,shell.f,divisions,false);
      if(s.f.length<12)continue;
      if(s.f.length>=shell.f.length*.99)return shell;
      inspect(s);
      if(s.shells!==1||s.area/shell.area<.965||s.area/shell.area>1.035)continue;
      if(shell.closed&&(!s.closed||!(shell.volume>0)||Math.abs(s.volume/shell.volume-1)>.035))continue;
      const sb=box(s.p);
      if(sb.lo.some((x,j)=>(sb.hi[j]-x)<.96*(bounds.hi[j]-bounds.lo[j])))continue;
      return s;
    }
    return shell;
  }
  function simplify(original){
    if(original.shells===1)return reduceShell(original);
    const shells=new Map();
    for(let i=0;i<original.f.length;i+=3){
      const key=original.component[i/3];
      let s=shells.get(key);if(!s){shells.set(key,s={p:[],f:[],map:new Map()});}
      for(let j=0;j<3;j++){
        const from=original.f[i+j];
        if(!s.map.has(from)){s.map.set(from,s.p.length);s.p.push(original.p[from]);}
        s.f.push(s.map.get(from));
      }
    }
    const combined={p:[],f:[]};let changed=false;
    for(const shell of shells.values()){
      const s=reduceShell(inspect(shell)),start=combined.p.length;
      changed=changed||s!==shell;
      for(const v of s.p)combined.p.push(v);
      for(const i of s.f)combined.f.push(i+start);
    }
    return changed?inspect(combined):original;
  }
  function geometry(mesh){
    const geo=mesh.geometry,cacheable=!(geo.morphAttributes.position?.length),previous=cacheable&&cache.get(geo);
    if(previous)return previous;
    const attr=geo.getAttribute('position'),ix=geo.index,limit=ix?ix.count:attr.count;
    const p=[],f=[],v=new THREE.Vector3();
    for(let i=0;i<attr.count;i++){
      mesh.getVertexPosition(i,v);p.push([v.x,v.y,v.z]);
    }
    const start=geo.drawRange.start,end=Math.min(limit,start+geo.drawRange.count);
    for(let i=start;i+2<end;i+=3)f.push(ix?ix.getX(i):i,ix?ix.getX(i+1):i+1,ix?ix.getX(i+2):i+2);
    const original=inspect(cluster(p,f,200000,true));
    const simpler=simplify(original);
    // Draw counts, intersections and areas of the original come from the unmodified artist mesh.
    original.p=p;original.f=f;
    const result={original,simpler};if(cacheable)cache.set(geo,result);return result;
  }
  function transform(p,m){
    const e=m.elements;
    return p.map(([x,y,z])=>[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]);
  }
  function placements(items){
    const result=[],instance=new THREE.Matrix4();
    for(const {mesh} of items){
      const pair=geometry(mesh);
      for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
        const matrix=mesh.matrixWorld.clone();if(mesh.isInstancedMesh){mesh.getMatrixAt(i,instance);matrix.multiply(instance);}
        const volumeScale=Math.abs(matrix.determinant());
        const make=g=>({p:transform(g.p,matrix),f:g.f,closed:g.closed,shells:g.shells,volume:g.volume*volumeScale});
        const a=make(pair.original);
        if(!a.f.length)continue;
        result.push([a,pair.simpler===pair.original?a:make(pair.simpler)]);
      }
    }
    return result;
  }
  function frame(pieces){
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    for(const [a,b] of pieces)for(const stage of a===b?[a]:[a,b]){
      const bounds=box(stage.p);for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],bounds.lo[j]);hi[j]=Math.max(hi[j],bounds.hi[j]);}
    }
    const ext=lo.map((v,i)=>hi[i]-v),axis=ext.indexOf(Math.max(...ext));
    const [uAxis,vAxis]=[[2,1],[0,2],[0,1]][axis],sliceCount=48;
    const unit=Math.max(ext[uAxis],ext[vAxis],ext[axis]/500,1e-8)/104;
    const width=Math.max(8,Math.ceil(ext[uAxis]/unit)+6),height=Math.max(8,Math.ceil(ext[vAxis]/unit)+6);
    for(const [j,n] of [[uAxis,width],[vAxis,height]]){
      const mid=(lo[j]+hi[j])/2;lo[j]=mid-unit*n/2;hi[j]=mid+unit*n/2;
    }
    if(!(hi[axis]>lo[axis])){lo[axis]-=unit/2;hi[axis]+=unit/2;}
    return {axis,uAxis,vAxis,lo,hi,width,height,sliceCount};
  }
  function render(pieces,r,stage){
    const {axis,uAxis,vAxis,lo,hi,width:w,height:h,sliceCount:count}=r,size=w*h;
    const uScale=w/(hi[uAxis]-lo[uAxis]),vScale=h/(hi[vAxis]-lo[vAxis]),dScale=count/(hi[axis]-lo[axis]);
    const image=new Uint8Array(size*count),horizontal=new Uint8Array(size*count),vertical=new Uint8Array(size*count);
    let faces=0,area=0,oddH=0,rows=0,oddV=0,cols=0,volume=0;
    function addEvent(events,key,intersection){
      let hits=events.get(key);if(!hits){hits=[];events.set(key,hits);}hits.push(intersection);
    }
    for(const pair of pieces){
      const g=pair[stage],f=g.f;faces+=f.length/3;
      const origin=g.p[f[0]];let signed=0;
      const projected=g.p.map(p=>[(p[uAxis]-lo[uAxis])*uScale,(hi[vAxis]-p[vAxis])*vScale,(p[axis]-lo[axis])*dScale]);
      const crossings=new Map(),columnCrossings=new Map();
      for(let i=0;i<f.length;i+=3){
        const a=g.p[f[i]],b=g.p[f[i+1]],c=g.p[f[i+2]];
        const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
        const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
        area+=Math.hypot(nx,ny,nz)/2;
        signed+=((a[0]-origin[0])*nx+(a[1]-origin[1])*ny+(a[2]-origin[2])*nz)/6;
        const A=projected[f[i]],B=projected[f[i+1]],C=projected[f[i+2]];
        const min=Math.max(0,Math.ceil(Math.min(A[2],B[2],C[2])-.5)),max=Math.min(count,Math.ceil(Math.max(A[2],B[2],C[2])-.5));
        for(let k=min;k<max;k++){
          const plane=k+.5,ah=A[2]>plane,bh=B[2]>plane,ch=C[2]>plane;
          if(ah===bh&&bh===ch)continue;
          const P=ah===bh?C:ah===ch?B:A,Q=P===A?B:A,S=P===C?B:C;
          const t=(plane-P[2])/(Q[2]-P[2]),s=(plane-P[2])/(S[2]-P[2]);
          const x0=P[0]+(Q[0]-P[0])*t,y0=P[1]+(Q[1]-P[1])*t,x1=P[0]+(S[0]-P[0])*s,y1=P[1]+(S[1]-P[1])*s,dx=x1-x0,dy=y1-y0;
          const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*1.5));
          for(let p=0;p<=n;p++){const x=Math.floor(x0+dx*p/n),y=Math.floor(y0+dy*p/n);if(x>=0&&x<w&&y>=0&&y<h)image[k*size+y*w+x]=2;}
          const first=Math.max(0,Math.ceil(Math.min(y0,y1)-.5)),last=Math.min(h,Math.ceil(Math.max(y0,y1)-.5));
          for(let row=first;row<last;row++)addEvent(crossings,k*h+row,x0+(row+.5-y0)*dx/dy);
          const left=Math.max(0,Math.ceil(Math.min(x0,x1)-.5)),right=Math.min(w,Math.ceil(Math.max(x0,x1)-.5));
          for(let col=left;col<right;col++)addEvent(columnCrossings,k*w+col,y0+(col+.5-x0)*dy/dx);
        }
      }
      for(const [key,events] of crossings){
        rows++;if(events.length%2){oddH++;continue;}events.sort((a,b)=>a-b);
        for(let i=0;i<events.length;i+=2){
          const a=Math.max(0,Math.min(w,Math.ceil(events[i]-.5))),b=Math.max(0,Math.min(w,Math.ceil(events[i+1]-.5)));
          horizontal.fill(1,key*w+a,key*w+b);
        }
      }
      for(const [key,events] of columnCrossings){
        cols++;if(events.length%2){oddV++;continue;}events.sort((a,b)=>a-b);
        const offset=Math.floor(key/w)*size+key%w;
        for(let i=0;i<events.length;i+=2){
          const top=Math.max(0,Math.ceil(events[i]-.5)),end=Math.min(h,Math.ceil(events[i+1]-.5));
          for(let y=top;y<end;y++)vertical[offset+y*w]=1;
        }
      }
      volume+=Math.abs(signed);
    }
    let peak=-1,best=0,occupied=0,possible=0,boundaryCells=0;const layers=[];
    for(let k=0;k<count;k++){
      const s=image.subarray(k*size,(k+1)*size);let mass=0;
      for(let i=0;i<size;i++){
        if(s[i])boundaryCells++;
        const index=k*size+i;
        if(horizontal[index]||vertical[index])possible++;
        if(horizontal[index]&&vertical[index]){occupied++;if(!s[i])s[i]=1;}
        if(s[i])mass++;
      }
      if(mass>peak||(mass===peak&&Math.abs(k-count/2)<Math.abs(best-count/2))){peak=mass;best=k;}
      layers.push(s);
    }
    return {layers,faces,area:area*scale**2,signedVolume:volume*scale**3,occupied,
      voxelVolume:occupied*scale**3/(uScale*vScale*dScale),agreement:possible?occupied/possible:0,
      oddFraction:Math.max(rows?oddH/rows:1,cols?oddV/cols:1),boundaryCells,best,peak};
  }
  function encode(s){
    const bytes=[];
    for(let i=0;i<s.length;){
      let end=i+1;while(end<s.length&&s[end]===s[i])end++;
      let v=(end-i)*4+s[i];
      while(v>=128){bytes.push((v%128)+128);v=Math.floor(v/128);}bytes.push(v);i=end;
    }
    return btoa(String.fromCharCode(...bytes));
  }
  function part(key,open){
    const ids=spec.partGroups?.find(x=>x.id===key)?.members||[key],group=entries.filter(e=>ids.includes(e.name));
    const hasRest=new Set(group.filter(e=>!e.gape).map(e=>e.name));
    const selected=group.filter(e=>open?!e.closed:!e.gape||!hasRest.has(e.name));
    const drawn=open&&selected.some(e=>e.outer)?selected.filter(e=>e.outer):selected;
    const pieces=placements(drawn);if(!pieces.length)throw Error('No geometry for '+key);
    const r=frame(pieces),a=render(pieces,r,0),b=pieces.every(pair=>pair[0]===pair[1])?a:render(pieces,r,1);
    const exact=pieces.length===1&&pieces[0].every(g=>g.closed&&g.shells===1&&g.volume>0);
    // Two transverse ray directions must agree. A thin sheet with little interior
    // support at this grid resolution is measured by triangle area instead.
    const resolved=s=>s.occupied>=16&&s.occupied>=s.boundaryCells*.22&&s.agreement>=.85&&s.oddFraction<.10;
    const volume=exact?'closed':resolved(a)&&resolved(b)?'occupancy':'surface';
    const before=[],after=[];
    for(let k=0;k<r.sliceCount;k++){
      before.push(encode(a.layers[k]));
      if(a===b){after.push(null);continue;}
      const x=a.layers[k],y=b.layers[k],delta=new Uint8Array(x.length);let same=true;
      for(let i=0;i<x.length;i++){delta[i]=x[i]^y[i];if(delta[i])same=false;}
      if(same){after.push(null);continue;}
      const diff='~'+encode(delta),full=encode(y);after.push(diff.length<full.length?diff:full);
    }
    return {...r,bestSlice:a.best,beforeFaces:a.faces,afterFaces:b.faces,beforeArea:a.area,afterArea:b.area,
      beforeVolume:volume==='surface'?null:volume==='closed'?a.signedVolume:a.voxelVolume,
      afterVolume:volume==='surface'?null:volume==='closed'?b.signedVolume:b.voxelVolume,
      method:volume,pose:open?'open':'rest',before,after};
  }
  return {prepare,openMouth,part};
})();
