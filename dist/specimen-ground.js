/* Soft contact shadow. The four contact points follow the current cow's actual hooves. */
function createAtlasCowGround(T,item){
  if(item.id!=='cow')return null;
  const body=new T.Box3(),face=new T.Box3(),feet=new Map(),box=new T.Box3(),center=new T.Vector3();
  const floor=item.bounds.min.y;
  for(const e of item.entries){
    if(!e.outer||e.gapeOnly)continue;
    if(e.part==='coat')body.expandByObject(e.mesh);
    if(e.part==='face')face.expandByObject(e.mesh);
    if(e.part!=='hooves')continue;
    box.setFromObject(e.mesh);
    if(box.min.y>floor+.09)continue;
    box.getCenter(center);
    const limb=(center.x>0?'hind':'fore')+(center.z>0?'L':'R');
    if(!feet.has(limb))feet.set(limb,box.clone());else feet.get(limb).union(box);
  }
  if(body.isEmpty()||!feet.size)return null;
  const width=item.bounds.max.x-item.bounds.min.x+1.1,depth=3.2;
  const midX=(item.bounds.max.x+item.bounds.min.x)/2,midZ=(body.max.z+body.min.z)/2;
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;
  const ctx=canvas.getContext('2d');
  function shade(x,z,rx,rz,alpha){
    ctx.save();
    ctx.translate((.5+(x-midX)/width)*canvas.width,(.5+(z-midZ)/depth)*canvas.height);
    ctx.scale(rx/width*canvas.width,rz/depth*canvas.height);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(0,0,0,'+alpha+')');g.addColorStop(.46,'rgba(0,0,0,'+(alpha*.59)+')');
    g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  body.getCenter(center);
  shade(center.x+.12,center.z-.18,(body.max.x-body.min.x)*.64,.95,.25);
  if(!face.isEmpty()){face.getCenter(center);shade(center.x+.18,center.z-.22,.69,.44,.09);}
  for(const foot of feet.values()){
    foot.getCenter(center);
    const rx=Math.max(.095,(foot.max.x-foot.min.x)*.53),rz=Math.max(.065,(foot.max.z-foot.min.z)*.51);
    shade(center.x+.025,center.z-.035,rx*2.15,rz*2.45,.23);
    shade(center.x,center.z,rx*1.09,rz*1.20,.46);
  }
  const texture=new T.CanvasTexture(canvas);
  const geometry=new T.PlaneGeometry(width,depth);
  const material=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false});
  const ground=new T.Mesh(geometry,material);ground.name='Hoof contact shadow';
  ground.rotation.x=-Math.PI/2;ground.position.set(midX,floor-.002,midZ);ground.renderOrder=-10;
  return ground;
}

// In standing and crouching exhibits the contact areas follow the actual feet.
// Use the exterior mesh rather than four fixed ellipses: a hand, a tucked paw
// or a long hind foot has a different footprint, even on the same animal.
function createAtlasGround(T,item){
  if(item.id==='cow')return createAtlasCowGround(T,item);
  if(!['horse','cat','dog','rabbit','hedgehog','gecko','toad','human','mouse'].includes(item.id))return null;
  if(item.id==='mouse'&&!item.illustrated)return null;
  const bounds=item.bounds,size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  const w=size.x+size.y*.85,d=size.z+size.y*.75,floor=bounds.min.y;
  if(!(w>0&&d>0&&size.y>0))return null;
  const width=288,height=Math.max(88,Math.round(width*d/w));
  const make=()=>{const c=document.createElement('canvas');c.width=width;c.height=height;return c;};
  const body=make(),feet=make(),bctx=body.getContext('2d'),fctx=feet.getContext('2d');
  bctx.fillStyle=fctx.fillStyle='#000';
  const dot=new T.Vector3();
  const solid=item.entries.filter(e=>e.outer&&!e.gapeOnly&&!e.mesh.isInstancedMesh);
  const stride=Math.max(1,Math.ceil(solid.reduce((n,e)=>n+e.mesh.geometry.attributes.position.count,0)/20000));
  for(const e of solid){
    const mesh=e.mesh,points=mesh.geometry.attributes.position;
    const step=Math.max(stride,Math.ceil(points.count/2400));
    for(let k=0;k<points.count;k+=step){
      dot.fromBufferAttribute(points,k).applyMatrix4(mesh.matrixWorld);
      const h=Math.max(0,(dot.y-floor)/size.y);
      const x=(.5+(dot.x-mid.x)/w)*width,y=(.5+(dot.z-mid.z)/d)*height;
      bctx.fillRect(x+h*size.y/w*width*.09-2,y-h*size.y/d*height*.08-2,4,4);
      if(h<.048)fctx.fillRect(x-1.6,y-1.6,3.2,3.2);
    }
  }
  const canvas=make(),ctx=canvas.getContext('2d');
  for(const [mask,radius,alpha] of [[body,Math.max(5,width*size.y/w*.077),.25],[feet,3.2,.28],[feet,1.1,.31]]){
    ctx.filter='blur('+radius+'px)';ctx.globalAlpha=alpha;ctx.drawImage(mask,0,0);
  }
  const map=new T.CanvasTexture(canvas),material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
  const plane=new T.Mesh(new T.PlaneGeometry(w,d),material);
  plane.name='Ground contact';plane.rotation.x=-Math.PI/2;plane.position.set(mid.x,floor-.002,mid.z);plane.renderOrder=-10;
  return plane;
}
