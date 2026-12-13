// A single WebGL context and one camera keep both surfaces at exactly the same scale.
class LabPreview {
  constructor(canvas){
    this.canvas=canvas;
    this.overlay=canvas.parentElement.querySelector('.lab-markers');
    this.renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    this.renderer.setPixelRatio(Math.min(innerWidth<680?1.35:1.7,devicePixelRatio));
    this.camera=new THREE.PerspectiveCamera(33,1,.01,60);
    this.panels=[0x90c7ad,0xf1b882].map(color=>{
      const scene=new THREE.Scene(),group=new THREE.Group();
      const key=new THREE.DirectionalLight(0xfff7e9,2.35),rim=new THREE.DirectionalLight(0xd9edff,1.8);
      key.position.set(-4,5,3);rim.position.set(3,2,-3);
      scene.add(group,new THREE.HemisphereLight(0xf5fff7,0xa3a897,1.42),key,rim);
      return {scene,group,material:new THREE.MeshStandardMaterial({color,roughness:.67,side:THREE.DoubleSide,flatShading:false}),
        wire:new THREE.MeshBasicMaterial({wireframe:true,color:0x153125,transparent:true,opacity:.35,depthWrite:false})};
    });
    this.points=new Map();
    this.reset();
    this.resize=new ResizeObserver(()=>this.draw());
    this.resize.observe(canvas);
    const separation=()=>{
      const [a,b]=this.points.values();
      return Math.hypot(a.x-b.x,a.y-b.y);
    };
    canvas.onpointerdown=e=>{
      canvas.setPointerCapture(e.pointerId);this.points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    };
    canvas.onpointermove=e=>{
      const last=this.points.get(e.pointerId);
      if(!last)return;
      const gap=this.points.size===2?separation():0;
      this.points.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(gap)this.zoom(gap/Math.max(1,separation()));
      else if(this.points.size===1){
        this.yaw+=(e.clientX-last.x)*.011;
        this.pitch+=(e.clientY-last.y)*.011;
        this.draw();
      }
    };
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>this.points.delete(e.pointerId);
    canvas.onwheel=e=>{e.preventDefault();this.zoom(Math.exp(e.deltaY*.001));};
    canvas.onkeydown=e=>{
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','-','='].includes(e.key))return;
      e.preventDefault();
      if(e.key==='ArrowUp')this.pitch-=.12;
      else if(e.key==='ArrowDown')this.pitch+=.12;
      else if(e.key==='ArrowLeft')this.yaw-=.12;
      else if(e.key==='ArrowRight')this.yaw+=.12;
      else this.zoom(e.key==='-'?1.16:.86);
      this.draw();
    };
  }
  reset(yaw=this.initialYaw??-.26,voxel=this.voxel??false){
    this.initialYaw=yaw;
    this.focus=null;
    if(this.voxel!==voxel){
      this.voxel=voxel;
      for(const panel of this.panels){
        panel.material.flatShading=voxel;panel.material.needsUpdate=true;
      }
    }
    this.pitch=.15;this.yaw=yaw;this.distance=1;
    this.draw();
  }
  zoom(by){this.distance=THREE.MathUtils.clamp(this.distance*by,.34,3);this.draw();}
  focusNext(){
    if(!this.markers?.length)return;
    const index=this.focus===null?0:this.focus+1;
    this.focus=index<this.markers.length?index:null;
    this.distance=1;this.draw();
  }
  clearHeat(){
    if(this.focus!==null){this.focus=null;this.distance=1;}
    if(this.markers){this.overlay.replaceChildren();this.markers=null;}
    for(const panel of this.panels){
      if(!panel.heatLayer)continue;
      panel.group.remove(panel.heatLayer);
      panel.material.visible=true;
      panel.heatLayer.geometry.dispose();
      panel.heatLayer.material.dispose();
      panel.heatLayer=null;
    }
  }
  showHeat(distances,limit,marks=[]){
    this.clearHeat();
    const stops=[0x20647a,0x46bdaf,0xf0e395,0xf19950,0xc4433e].map(c=>new THREE.Color(c));
    this.panels.forEach((panel,i)=>this.paint(panel,distances[i],limit,stops));
    if(marks.length&&this.overlay){
      this.markers=marks.map(point=>{
        const center=new THREE.Vector3().fromArray(point).sub(this.center).multiplyScalar(this.scale);
        const dots=this.panels.map(()=>this.overlay.appendChild(document.createElement('i')));
        return {center,dots};
      });
    }
    this.draw();
  }
  paint(panel,distances,limit,stops){
    const mesh=panel.group.children[0];
    const color=new THREE.Color(), geometry=new THREE.BufferGeometry();
    const {indices,positions}=panel.row;
    const vertices=new Float32Array(indices.length*3),rgb=new Uint8ClampedArray(vertices.length);
    for(let i=0;i<distances.length;i++){
      const value=limit?Math.min(1,distances[i]/limit)*4:0;
      const k=Math.min(3,Math.floor(value));
      color.lerpColors(stops[k],stops[k+1],value-k).multiplyScalar(255);
      for(let j=3*i;j<3*i+3;j++){
        const offset=3*indices[j];
        for(let t=0;t<3;t++)vertices[3*j+t]=positions[offset+t];
        color.toArray(rgb,3*j);
      }
    }
    geometry.setAttribute('position',new THREE.BufferAttribute(vertices,3));
    geometry.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(rgb.buffer),3,true));
    const layer=panel.heatLayer=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
    layer.scale.copy(mesh.scale);
    layer.position.copy(mesh.position);
    panel.material.visible=false;
    panel.group.add(layer);
  }
  show(panel,row){
    const p=this.panels[panel];
    if(p.row===row)return;
    this.clearHeat();
    p.geometry?.dispose();p.group.clear();p.row=row;
    const g=p.geometry=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(row.positions,3));
    g.setIndex(new THREE.BufferAttribute(row.indices,1));
    g.computeVertexNormals();
    if(panel===0){
      g.computeBoundingSphere();
      this.center=g.boundingSphere.center;
      this.scale=1/Math.max(g.boundingSphere.radius,1e-10);
      this.fitWidth=0;this.fitHeight=0;this.fitDepth=0;
      const position=new THREE.Vector3(),rotation=new THREE.Euler(.15,this.initialYaw,0);
      for(let i=0;i<row.positions.length;i+=3){
        position.fromArray(row.positions,i).sub(this.center).multiplyScalar(this.scale).applyEuler(rotation);
        this.fitWidth=Math.max(this.fitWidth,Math.abs(position.x));
        this.fitHeight=Math.max(this.fitHeight,Math.abs(position.y));
        this.fitDepth=Math.max(this.fitDepth,position.z);
      }
    }
    for(const material of [p.material,p.wire]){
      const mesh=new THREE.Mesh(g,material);
      mesh.scale.setScalar(this.scale);
      mesh.position.copy(this.center).multiplyScalar(-this.scale);
      p.group.add(mesh);
    }
    this.draw();
  }
  draw(){
    const w=this.canvas.clientWidth,h=this.canvas.clientHeight;
    if(!w||!h)return;
    const r=this.renderer,half=Math.floor(w/2),cam=this.camera;
    if(w!==this.width||h!==this.height){
      r.setSize(w,h,false);this.width=w;this.height=h;
    }
    cam.aspect=half/h;
    const extent=Math.max((this.fitWidth||1)/(.85*cam.aspect),(this.fitHeight||.7)/.74);
    const anchor=this.focus!==null?this.markers?.[this.focus].center:null;
    cam.position.z=anchor ? .08*this.distance :
      Math.max(1.1,(extent/Math.tan(cam.fov*Math.PI/360)+(this.fitDepth||0))*this.distance);
    // In local inspection, clip foreground occluders in both views at the
    // same depth. Neither the two measured meshes nor their colors change.
    cam.near=anchor ? .9*cam.position.z : .01;
    cam.updateProjectionMatrix();
    r.setScissorTest(true);
    this.panels.forEach((panel,i)=>{
      r.setScissor(i*half,0,half,h);r.setViewport(i*half,0,half,h);
      panel.group.rotation.set(this.pitch,this.yaw,0);
      if(anchor)panel.group.position.copy(anchor).applyEuler(panel.group.rotation).negate();
      else panel.group.position.set(0,0,0);
      panel.wire.visible=!!this.wire;
      r.render(panel.scene,cam);
    });
    // Mark the same original coordinates on both views. A screen-space ring
    // stays visible even when a vanished fragment was under a pixel wide.
    if(this.markers)for(const {center,dots} of this.markers){
      const p=center.clone().applyMatrix4(this.panels[0].group.matrixWorld).project(cam);
      dots.forEach((dot,i)=>{
        dot.hidden=Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))>1;
        dot.classList.toggle('focused',center===anchor);
        dot.style.left=half*(i+(p.x+1)/2)+'px';
        dot.style.top=h*(1-p.y)/2+'px';
      });
    }
  }
  clear(){
    this.clearHeat();
    for(const panel of this.panels){
      panel.row=null;panel.geometry?.dispose();panel.group.clear();
    }
    this.points.clear();
    this.draw();
  }
  dispose(){
    this.clear();this.resize.disconnect();
    for(const panel of this.panels){panel.material.dispose();panel.wire.dispose();}
    this.renderer.dispose();
  }
}
