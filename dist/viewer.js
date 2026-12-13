/* Offline WebGL specimen viewer. All camera and clipping coordinates are local to this exhibit. */
class MorphologyViewer {
  constructor(canvas, onPick, onMotion) {
    this.canvas=canvas; this.onPick=onPick; this.onMotion=onMotion;
    this.T=window.THREE; const T=this.T;
    this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
    this.compact=matchMedia('(pointer: coarse)').matches||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;
    this.renderer.localClippingEnabled=true;
    this.renderer.outputColorSpace=T.SRGBColorSpace;
    this.renderer.toneMapping=T.ACESFilmicToneMapping; this.renderer.toneMappingExposure=1.08;
    this.scene=this.litScene(); this.camera=new T.PerspectiveCamera(33,1,.009,100);
    this.surfaceMaterials=[0xc4c8b8,0xd7ab76].map(color=>
      new T.MeshStandardMaterial({color,roughness:.83,side:T.DoubleSide}));
    this.center=new T.Vector3(); this.ray=new T.Raycaster(); this.cache=new Map();
    this.plane=new T.Plane(new T.Vector3(0,0,-1),0); this.pointers=new Map();
    this.mode='outer';this.depth=48;this.part=null;this.isolated=false;this.spinning=false;
    if(canvas.id==='scene'&&window.AtlasPhysiology)this.physiology=new AtlasPhysiology(this);
    this.resize=new ResizeObserver(()=>this.syncSize());this.resize.observe(canvas.parentElement);
    if(canvas.id==='scene'){
      this.panelResize=new ResizeObserver(()=>this.layoutDetail());
      this.panelResize.observe(document.getElementById('dock'));
      this.panelResize.observe(document.getElementById('part-detail'));
    }
    this.lastTime=0;
    this.frameId=null;
    this.frame=(time)=>{
      this.frameId=null;
      if(!this.current||document.hidden||!this.canvas.offsetWidth)return;
      const dt=Math.max(0,time-this.lastTime);
      const continuous=this.spinning||this.physiology?.playing;
      if(!this.dirty&&continuous&&dt<1000/(this.compact?30:60)-1){
        this.requestDraw();return;
      }
      if(this.spinning){
        this.azimuth+=Math.min(80,dt)*.00026;this._dirty=true;
      }
      if(this.physiology?.playing)this.physiology.advance(time);
      const shade=this.scene.exteriorShadow;
      if(shade?.deferMotion){
        const moving=this.spinning||time<(this.shadowSettleAt||0);
        if(moving!==shade.moving){
          for(const mesh of shade.receivers)mesh.receiveShadow=!moving;
          shade.moving=moving;this._dirty=true;
        }
      }
      this.lastTime=time;
      if(this.dirty||continuous){this._dirty=false;this.draw();}
      if(continuous)this.requestDraw();
      else if(shade?.moving&&shade.deferMotion&&!this.shadowTimer){
        this.shadowTimer=setTimeout(()=>{this.shadowTimer=null;this.requestDraw();},
          Math.max(0,this.shadowSettleAt-performance.now())+16);
      }
    };
    this.installGestures();this.syncSize();
    this.resumeFrame=()=>{
      this.lastTime=performance.now();
      if(this.physiology)this.physiology.lastTime=null;
      if(!document.hidden&&this.current)this.dirty=true;
    };
  }
  requestDraw(){
    if(this.frameId===null&&this.current&&!document.hidden)this.frameId=requestAnimationFrame(this.frame);
  }
  get dirty(){return this._dirty;}
  set dirty(value){
    this._dirty=value;
    if(value)this.requestDraw();
  }
  get spinning(){return this._spinning;}
  set spinning(value){
    this._spinning=value;
    if(value){this.lastTime=performance.now();this.requestDraw();}
  }
  litScene(){
    const T=this.T,s=new T.Scene();
    s.add(new T.HemisphereLight(0xfffaea,0x627b80,1.38));
    for(const [c,p,i] of [[0xffeada,[-4,6,7],2.6],[0xb6d7e5,[4,2,2],.96],[0xe4eddb,[2,4,-5],2.25]]){
      const l=new T.DirectionalLight(c,i);l.position.set(...p);s.add(l);
    }
    return s;
  }
  configureExteriorShadows(scene,renderer,item,enabled,root=item?.root){
    const T=this.T,caps=renderer.capabilities,ext=renderer.extensions;
    const supported=caps.maxTextureSize>=1024&&caps.maxTextures>=12&&
      (caps.isWebGL2||ext.has('WEBGL_depth_texture'))&&
      (ext.has('EXT_color_buffer_float')||ext.has('EXT_color_buffer_half_float'));
    enabled=!!(enabled&&supported&&item&&!['cow','axolotl','jelly'].includes(item.id)&&
      (item.id!=='mouse'||item.illustrated));
    const main=scene.children.find(light=>light.isDirectionalLight);
    if(!main)return false;
    const state=scene.exteriorShadow;
    if(!enabled){
      if(state){
        main.castShadow=false;
        main.shadow.dispose();main.shadow.map=null;main.shadow.mapPass=null;scene.exteriorShadow=null;
      }
      renderer.shadowMap.enabled=false;return false;
    }
    if(state?.item===item&&state.renderer===renderer&&state.root===root)return true;
    const span=item.bounds.getSize(new T.Vector3()).length();
    if(!item.shadowCasters){
      const candidates=[];
      for(const e of item.entries){
        const m=e.mesh;
        if((!e.outer&&!e.surface)||e.gapeOnly||!([].concat(e.material).every(mat=>
          !mat.userData.base.transparent&&mat.userData.base.depthWrite&&mat.colorWrite)))continue;
        if(m.isInstancedMesh&&m.count>96)continue;
        const geo=m.geometry;
        if(!geo.boundingBox)geo.computeBoundingBox();
        const scale=geo.boundingBox.getSize(new T.Vector3()).length()*m.matrixWorld.getMaxScaleOnAxis();
        if(scale>=.033*span)candidates.push([m,scale]);
      }
      candidates.sort((a,b)=>b[1]-a[1]);
      item.shadowCasters=new Set(candidates.slice(0,144).map(e=>e[0]));
    }
    const receivers=[];let i=0;
    root.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const e=item.entries[i++];
      mesh.castShadow=item.shadowCasters.has(e.mesh);
      mesh.receiveShadow=mesh.castShadow;
      if(mesh.receiveShadow)receivers.push(mesh);
    });
    const light=main;light.castShadow=true;
    const center=item.bounds.getCenter(new T.Vector3()),dir=light.position.clone().normalize();
    const right=new T.Vector3(0,1,0).cross(dir).normalize(),up=dir.clone().cross(right);
    const half=item.bounds.getSize(new T.Vector3()).multiplyScalar(.5);
    const extent=v=>Math.abs(v.x)*half.x+Math.abs(v.y)*half.y+Math.abs(v.z)*half.z+.028*span;
    const x=extent(right),y=extent(up),depth=extent(dir);
    const camera=light.shadow.camera;
    const cx=center.dot(right),cy=center.dot(up),cz=light.position.length()-center.dot(dir);
    Object.assign(camera,{left:cx-x,right:cx+x,bottom:cy-y,top:cy+y,near:Math.max(.01,cz-depth),far:cz+depth});
    camera.updateProjectionMatrix();
    const compact=window.matchMedia('(pointer: coarse)').matches||navigator.hardwareConcurrency<=4;
    const size=compact?512:1024;
    light.shadow.mapSize.set(size,size);light.shadow.normalBias=span*.0011;light.shadow.bias=-.00028;
    light.shadow.radius=2.4;light.shadow.blurSamples=7;
    light.shadow.autoUpdate=false;light.shadow.needsUpdate=true;
    renderer.shadowMap.type=T.VSMShadowMap;renderer.shadowMap.enabled=true;
    renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
    if(renderer.deferAtlasShadow===undefined){
      const debug=renderer.extensions.get('WEBGL_debug_renderer_info');
      const device=debug?renderer.getContext().getParameter(debug.UNMASKED_RENDERER_WEBGL):'';
      renderer.deferAtlasShadow=compact||/swiftshader|llvmpipe|software rasterizer/i.test(device);
    }
    scene.exteriorShadow={item,renderer,root,light,receivers,moving:false,deferMotion:renderer.deferAtlasShadow};
    return true;
  }
  exteriorLight(){
    const ext=this.renderer.extensions;
    if(!ext.has('EXT_color_buffer_float')&&!ext.has('EXT_color_buffer_half_float'))return null;
    return this.studioTexture||(this.studioTexture=window.createAtlasStudioLight(this.T));
  }
  specimen(id,illustrated=false) {
    const model=window.BIO_MODELS[id],key=illustrated?id+'/illustration':id;
    if(this.cache.has(key)){
      const cached=this.cache.get(key);this.cache.delete(key);this.cache.set(key,cached);return cached;
    }
    const T=this.T, data=illustrated?model.buildExterior(T):model.build(T), root=new T.Group();
    root.add(data.outer,data.inner);root.updateMatrixWorld(true);
    const entries=[];
    for(const [branch,isOuter] of [[data.outer,true],[data.inner,false]]){
      branch.traverse(mesh=>{
        if(!mesh.isMesh)return;
        let part=null, surface=false, gapeOnly=false, closedOnly=false;
        for(let node=mesh;node&&node!==root;node=node.parent){
          part=part||node.userData.part;surface=surface||node.userData.surfaceVisible;
          gapeOnly=gapeOnly||!!node.userData.gapeOnly;closedOnly=closedOnly||!!node.userData.closedOnly;
        }
        const copy=m=>m.clone();
        mesh.material=Array.isArray(mesh.material)?mesh.material.map(copy):copy(mesh.material);
        const materials=Array.isArray(mesh.material)?mesh.material:[mesh.material];
        for(const m of materials)m.userData.base={opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite,
          emissive:m.emissive?.clone(),emissiveIntensity:m.emissiveIntensity,side:m.side};
        entries.push({mesh,part,outer:isOuter,surface:!!surface||id==='jelly',gapeOnly,closedOnly,
          material:mesh.material,instanceColor:mesh.instanceColor,originalOrder:mesh.renderOrder});
      });
    }
    const bounds=new T.Box3(),points=[];
    for(const {mesh,gapeOnly} of entries){
      if(gapeOnly)continue;
      bounds.expandByObject(mesh);
      if(mesh.isInstancedMesh){
        const box=new T.Box3().setFromObject(mesh);
        for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])points.push(new T.Vector3(x,y,z));
      }else{
        const pos=mesh.geometry.getAttribute('position');
        const stride=Math.max(1,Math.floor(pos.count/150));
        for(let i=0;i<pos.count;i+=stride)points.push(new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld));
      }
    }
    const nativeParts=new Set(entries.filter(e=>!e.gapeOnly).map(e=>e.part));
    const oralParts=new Set(model.oralParts||[]);
    const item={root,entries,bounds,id,key,illustrated,points,center:data.center,nativeParts,oralParts,
      setGape:data.setGape,setOralPart:data.setOralPart,gaping:false};
    item.ground=createAtlasGround(T,item);
    this.cache.set(key,item);
    if(this.cache.size>(this.compact?2:3)){
      const oldest=[...this.cache.values()].find(o=>o!==item&&o!==this.current);
      if(oldest)this.releaseItem(oldest);
    }
    return item;
  }
  releaseItem(item){
    const resources=new Set();
    if(item.ground){
      item.ground.removeFromParent();resources.add(item.ground.geometry);resources.add(item.ground.material);
      resources.add(item.ground.material.map);
    }
    for(const {mesh,material,instanceColor} of item.entries){
      resources.add(mesh.geometry);
      for(const mat of [].concat(material)){
        resources.add(mat);
        for(const value of Object.values(mat))if(value?.isTexture)resources.add(value);
      }
      if(mesh.isInstancedMesh){mesh.instanceColor=instanceColor;mesh.dispose();}
    }
    for(const resource of resources)resource.dispose();
    this.cache.delete(item.key);
  }
  unload(){
    document.removeEventListener('visibilitychange',this.resumeFrame);
    this.physiology?.stop();
    clearTimeout(this.shadowTimer);this.shadowTimer=null;
    if(this.frameId!==null)cancelAnimationFrame(this.frameId);
    this.frameId=null;
    this.spinning=false;this.cancelGestures();this.clearSection();
    if(this.current)this.scene.remove(this.current.root);
    this.current=null;this.isolated=false;this.part=null;this.anchor=null;this.muzzleFrame=null;
    this.configureExteriorShadows(this.scene,this.renderer,null,false);
    for(const item of this.cache.values())this.releaseItem(item);
    this.scene.environment=null;
    if(this.studioTexture){this.studioTexture.dispose();this.studioTexture=null;}
  }
  select(id){
    document.addEventListener('visibilitychange',this.resumeFrame);
    this.physiology?.stop();
    this.setGape(false);
    this.current?.ground?.removeFromParent();
    if(this.current)this.scene.remove(this.current.root);
    this.preferIllustration=!!window.BIO_MODELS[id].buildExterior;
    this.surfaceView=false;
    this.cancelGestures();this.clearSection();this.current=this.specimen(id,this.preferIllustration);this.scene.add(this.current.root);
    if(this.current.ground)this.scene.add(this.current.ground);
    this.mode='outer';this.part=null;this.isolated=false;this.depth=48;this.spinning=false;
    this.reset();this.appearance();
    this.requestDraw();
  }
  switchGeometry(illustrated){
    if(this.current.illustrated===illustrated)return false;
    const next=this.specimen(this.current.id,illustrated);
    this.current.ground?.removeFromParent();
    this.clearSection();this.scene.remove(this.current.root);this.current=next;this.scene.add(next.root);
    if(next.ground)this.scene.add(next.ground);
    this.reset();return true;
  }
  setExterior(illustrated){
    if(!window.BIO_MODELS[this.current.id].buildExterior){
      this.surfaceView=!illustrated;this.clearSelection();return;
    }
    this.preferIllustration=illustrated;this.clearSelection();
    this.switchGeometry(illustrated);this.appearance();
  }
  matchesPart(key,meshPart){
    if(!key)return false;
    if(key===meshPart)return true;
    return !!window.BIO_MODELS[this.current.id].partGroups?.find(g=>g.id===key)?.members.includes(meshPart);
  }
  reset(){
    this.focusedPart=null;
    this.pickedOrbit=null;
    this.setGape(false);
    this.muzzleFrame=null;
    const angles=this.angles(this.current.id);
    this.azimuth=angles.azimuth;this.elevation=angles.elevation;
    const frame=this.fullFrame();this.center.copy(frame.center);this.distance=frame.distance;
    this.anchor=null;this.pendingPin=false;
    this.positionViewport();this.dirty=true;
  }
  angles(id){
    if(window.BIO_MODELS[id].view)return window.BIO_MODELS[id].view;
    const [azimuth,elevation]=({jelly:[.18,.34],trout:[-.12,.12],lily:[.24,.19],snail:[.13,.18],human:[.04,.01],bee:[.22,.28],rabbit:[-.29,.13]})[id]||[.15,.12];
    return {azimuth,elevation};
  }
  frameMuzzle(frame,keepOrbit=false){
    const previous=keepOrbit&&this.muzzleFrame;
    const yaw=previous?this.azimuth-previous.yaw:0,pitch=previous?this.elevation-previous.pitch:0;
    const zoom=previous?this.distance/this.muzzleDistance(previous):1;
    this.muzzleFrame=frame;this.spinning=false;this.anchor=null;
    this.center.fromArray(frame.center);this.azimuth=frame.yaw+yaw;this.elevation=Math.max(-1.52,Math.min(1.52,frame.pitch+pitch));
    this.distance=Math.max(.035,zoom*this.muzzleDistance(frame));this.positionViewport();this.dirty=true;
  }
  setGape(open){
    const item=this.current;
    if(!item?.setGape||item.gaping===open)return;
    if(!open)item.setOralPart?.(null);
    item.setGape(open);item.gaping=open;item.root.updateMatrixWorld(true);item.partBounds?.clear();
    this.appearance();
  }
  poseShows(entry){
    const item=this.current;
    if(item.gaping)return !entry.closedOnly;
    if(!entry.gapeOnly)return true;
    return (this.isolated||this.mode!=='outer')&&item.oralParts.has(entry.part)&&!item.nativeParts.has(entry.part);
  }
  muzzleDistance(frame){
    const portrait=this.camera.aspect<.85;
    const height=Math.max(frame.height/(portrait?.58:.75),frame.width/(this.camera.aspect*(portrait?.88:.73)));
    return height/(2*Math.tan(this.camera.fov*Math.PI/360));
  }
  frameFor(item,cam,availableX,availableY,angles=this.angles(item.id)){
    const T=this.T,{azimuth:a,elevation:e}=angles;
    const direction=new T.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
    const right=new T.Vector3(Math.cos(a),0,-Math.sin(a)),up=direction.clone().cross(right);
    const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
    const axes=[right,up,direction];
    for(const p of item.points)for(let j=0;j<3;j++){const d=p.dot(axes[j]);low[j]=Math.min(low[j],d);high[j]=Math.max(high[j],d);}
    const center=new T.Vector3();for(let j=0;j<3;j++)center.addScaledVector(axes[j],(low[j]+high[j])*.5);
    const tan=Math.tan(cam.fov*Math.PI/360),tmp=new T.Vector3();let distance=.1;
    for(const p of item.points){
      tmp.copy(p).sub(center);
      const size=Math.max(Math.abs(tmp.dot(right))/(tan*cam.aspect*availableX),Math.abs(tmp.dot(up))/(tan*availableY));
      distance=Math.max(distance,size+tmp.dot(direction));
    }
    return {center,distance};
  }
  fullFrame(){
    const item=this.current,w=this.canvas.parentElement.clientWidth,h=this.canvas.parentElement.clientHeight;
    const key=w+'x'+h+'/'+this.camera.aspect;
    if(item.frameKey!==key){
      const portrait=w<=680&&h>w;
      const top=portrait?Math.min(.34,Math.max(.22,(document.getElementById('summary').getBoundingClientRect().bottom+60)/h)):0;
      item.frame=this.frameFor(item,this.camera,portrait?.89:.70,portrait?Math.max(.49,1-top-.12):.83);
      item.frameKey=key;
    }
    return item.frame;
  }
  fit(box,margin){
    const size=box.getSize(new this.T.Vector3());
    const tan=Math.tan(this.camera.fov*Math.PI/360);
    return Math.max(size.y/tan,Math.sqrt(size.x**2+size.z**2*.20)/(tan*this.camera.aspect))*.5*margin+size.z*.40;
  }
  layoutDetail(){
    if(!this.current||!this.canvas.offsetWidth)return;
    this.positionViewport();
    this.dirty=true;
  }
  dockRows(){
    return Array.from(document.getElementById('dock').children,e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
  }
  // Use the same safe rectangles for whole specimens, close-ups and isolated parts.
  frameSpace(w,h,note){
    const rows=this.dockRows(),gap=Math.min(22,Math.max(10,w*.014));
    const stacked=note&&note.width>w*.78;
    const right=note&&!stacked?note.left-gap:w-gap,bottom=stacked?note.top-gap:h-gap;
    const areas=[],add=(left,top)=>{
      if(right>left+44&&bottom>top+44)areas.push({left,top,width:right-left,height:bottom-top});
    };
    if(!stacked)add(Math.max(0,...rows.map(r=>r.right))+gap,gap);
    add(gap,Math.max(0,...rows.map(r=>r.bottom))+gap);
    if(!areas.length)add(gap,gap);
    return {areas,rows,gap,stacked};
  }
  detailFrame(w,h,note){
    const {areas,rows,gap,stacked}=this.frameSpace(w,h,note);
    if(!areas.length)return null;
    const T=this.T,a=this.azimuth,e=this.elevation;
    const dir=new T.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
    const side=new T.Vector3(Math.cos(a),0,-Math.sin(a)),up=dir.clone().cross(side);
    const f=h/(2*Math.tan(this.camera.fov*Math.PI/360)),delta=new T.Vector3();
    const ref=this.fullFrame(),local=this.isolated||this.focusedPart;
    const close=!local&&this.muzzleFrame;
    const bounds=local&&(this.physiology?.bounds||this.boundsFor(this.part));
    if(bounds&&!bounds.isEmpty()){
      // Fit at the current angle. Magnification is independent of this fit,
      // so a long bone does not leave the canvas when turned broadside.
      bounds.getCenter(this.center);
      for(const r of areas)r.distance=.045;
      for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
        delta.set(x,y,z).sub(this.center);
        const u=2*f*Math.abs(delta.dot(side)),v=2*f*Math.abs(delta.dot(up)),depth=delta.dot(dir);
        for(const r of areas)r.distance=Math.max(r.distance,depth+1.13*Math.max(u/r.width,v/r.height));
      }
      for(const r of areas)r.scale=1/r.distance;
    }else if(close){
      const d=this.muzzleDistance(close);
      for(const r of areas)r.scale=Math.min(1,.87*d*r.width/(f*close.width),.87*d*r.height/(f*close.height));
    }
    // Keep the eye outside the object on deep zoom. Change the lens instead
    // of dollying through the picked point.
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    if(!local&&!close){
      this.renderDistance=Math.max(this.distance,ref.distance);
      for(const p of this.current.points){
        delta.copy(p).sub(ref.center);
        const k=f/Math.max(.01,ref.distance-delta.dot(dir));
        const x=k*delta.dot(side),y=-k*delta.dot(up);
        x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
      }
      if(!Number.isFinite(x0))return null;
      // Leave space for one wheel step without reversing the user's zoom.
      for(const r of areas)r.scale=Math.min(1,.89*r.width/(x1-x0),.89*r.height/(y1-y0));
    }
    const key=[this.current.key,w,h,!!note,local||!!close,stacked,areas.length,rows.length].join('/');
    if(this.layoutKey!==key){
      this.layoutKey=key;
      this.layoutIndex=areas.length===2&&areas[1].scale>areas[0].scale?1:0;
    }
    const box=areas[this.layoutIndex];
    let x=box.left+box.width/2,y=box.top+box.height/2,zoom=box.scale;
    if(local){
      this.distance=box.distance||this.distance;
      zoom=this.focusPower||1;
    }else if(close){
      this.renderDistance=Math.max(this.distance,this.muzzleDistance(close));
      zoom*=this.renderDistance/this.distance;
    }else{
      zoom*=this.renderDistance/this.distance;
      const fit=Math.min(zoom,box.scale*1.12);
      x-=fit*(x0+x1)/2;y-=fit*(y0+y1)/2;
      if(!stacked&&box.top>gap){
        x+=Math.max(0,box.width-fit*(x1-x0))*.16;
        let lift=(box.top-gap)*.9;
        for(const p of this.current.points){
          delta.copy(p).sub(ref.center);
          const k=fit*f/Math.max(.01,ref.distance-delta.dot(dir));
          const px=x+k*delta.dot(side),py=y-k*delta.dot(up);
          if(py-lift>box.top)continue;
          for(const row of rows)lift=Math.min(lift,py-row.bottom-gap+2*Math.max(0,px-row.right-gap));
          if(lift<=0)break;
        }
        y-=Math.max(0,lift);
      }
    }
    if(this.anchor&&!this.isolated){
      delta.copy(this.anchor).sub(this.center);
      const d=(this.renderDistance||this.distance)-delta.dot(dir);
      if(d>this.camera.near){
        const dx=f*zoom*delta.dot(side)/d,dy=-f*zoom*delta.dot(up)/d;
        x=T.MathUtils.clamp(x+dx,box.left+5,box.left+box.width-5)-dx;
        let top=stacked?box.top:gap;
        for(const row of rows)if(x+dx<row.right+gap)top=Math.max(top,row.bottom+gap);
        y=T.MathUtils.clamp(y+dy,top+5,box.top+box.height-5)-dy;
      }
    }
    return {x,y,zoom,width:box.width,height:box.height};
  }
  positionViewport(){
    const w=this.canvas.parentElement.clientWidth,h=this.canvas.parentElement.clientHeight;
    if(w<1||h<1)return;
    const portrait=w<=680&&h>w;
    let x=portrait?w*.5:w*.565,y=portrait?h*(.5+Math.min(.15,Math.max(.11,110/h))):h*.5;
    let width=w,height=h;
    const note=document.getElementById('part-detail');
    this.camera.zoom=1;this.renderDistance=null;
    if(this.canvas.id==='scene'&&this.current&&this.center&&this.distance&&(!note.hidden||!this.muzzleFrame)){
      const r=this.detailFrame(w,h,note.hidden?null:note.getBoundingClientRect());
      if(r){x=r.x;y=r.y;width=r.width;height=r.height;this.camera.zoom=r.zoom;}
    }
    this.camera.setViewOffset(w,h,w*.5-x,h*.5-y,w,h);
    this.layoutYaw=this.azimuth;this.layoutPitch=this.elevation;
    return {width:width/w,height:height/h};
  }
  syncSize(){
    const w=this.canvas.parentElement.clientWidth,h=this.canvas.parentElement.clientHeight;
    if(w<1||h<1)return;
    const previous=this.muzzleFrame?this.muzzleDistance(this.muzzleFrame):this.current?.frame?.distance;
    this.camera.aspect=w/h;
    if(previous&&!this.isolated)this.distance*=(this.muzzleFrame?this.muzzleDistance(this.muzzleFrame):this.fullFrame().distance)/previous;
    this.positionViewport();
    // Cap the backing buffer on high-DPI phones and large external screens.
    const maxPixels=this.compact?1750000:5300000;
    const ratio=Math.min(devicePixelRatio,this.compact?1.5:1.8,Math.sqrt(maxPixels/(w*h)));
    this.renderer.setDrawingBufferSize(w,h,ratio);
    if(this.isolated&&this.part&&this.canvas.id!=='scene')this.focus();
    this.dirty=true;
  }
  cameraAt(camera,center,dist,a,e){
    camera.position.set(center.x+dist*Math.sin(a)*Math.cos(e),center.y+dist*Math.sin(e),center.z+dist*Math.cos(a)*Math.cos(e));
    camera.lookAt(center);camera.updateMatrixWorld();
  }
  draw(){
    if(this.canvas.id==='scene'&&(this.layoutYaw!==this.azimuth||this.layoutPitch!==this.elevation))this.positionViewport();
    this.cameraAt(this.camera,this.center,this.renderDistance||this.distance,this.azimuth,this.elevation);
    if(this.physiology?.stage){
      // The teaching pose is independent of the measurement mesh and slice outlines.
      this.current.root.visible=false;
      try{this.renderer.render(this.scene,this.camera);}
      finally{this.current.root.visible=true;}
    }else this.renderer.render(this.scene,this.camera);
    if(this.onMotion){
      if(this.pendingPin&&this.part&&!this.isolated){this.pendingPin=false;this.locateSurface();}
      const blocked=this.anchorBlocked();
      this.onMotion(this.anchor&&!blocked?this.anchor.clone().project(this.camera):null,blocked&&!!this.pickedOrbit);
    }
  }
  // Only solid, rendered pixels can hide an actual surface point. In internal
  // mode the transparent exterior must not suppress the organ beneath it.
  renderedHit(hit){
    if(this.mode==='section'&&hit.point.z>this.cutZ+1e-5)return false;
    const m=hit.object.material;
    const mat=Array.isArray(m)?m[hit.face?.materialIndex||0]:m;
    if(!mat?.visible)return false;
    const image=mat.map?.image;
    if(mat.alphaTest>0&&hit.uv&&image?.data?.length===image.width*image.height*4){
      const uv=mat.map.transformUv(hit.uv.clone());
      const x=this.T.MathUtils.clamp(Math.floor(uv.x*image.width),0,image.width-1);
      const y=this.T.MathUtils.clamp(Math.floor(uv.y*image.height),0,image.height-1);
      if(image.data[(y*image.width+x)*4+3]*mat.opacity<255*mat.alphaTest)return false;
    }
    return true;
  }
  attached(mesh){
    for(let n=mesh;n;n=n.parent)if(!n.visible)return false;
    return true;
  }
  // A bounding-box midpoint can lie in empty space between paired organs.
  // Use a real intersection on a visible component for catalogue selections.
  locateSurface(){
    const T=this.T,eye=this.camera.position,ray=new T.Raycaster(),box=new T.Box3();
    const entries=[];
    for(const {mesh,part} of this.current.entries){
      if(!this.matchesPart(this.part,part)||!this.attached(mesh))continue;
      box.setFromObject(mesh);
      if(box.isEmpty())continue;
      const size=box.getSize(new T.Vector3()),p=box.getCenter(new T.Vector3());
      entries.push({mesh,p,score:size.lengthSq()/Math.max(.0001,eye.distanceToSquared(p))});
    }
    entries.sort((a,b)=>b.score-a.score);
    for(const {mesh,p} of entries.slice(0,12)){
      ray.set(eye,p.sub(eye).normalize());
      const hit=ray.intersectObject(mesh,false).find(h=>this.renderedHit(h));
      if(!hit)continue;
      this.anchor=hit.point;
      if(!this.anchorBlocked())return;
    }
    this.anchor=null;
  }
  anchorBlocked(){
    if(!this.anchor||!this.part||this.isolated||this.canvas.id!=='scene')return false;
    if(this.mode==='section'&&(this.anchor.z>this.cutZ+1e-5||
        this.pickedOrbit?.cap&&this.depth!==this.pickedOrbit.depth))return true;
    const T=this.T,origin=this.camera.position;
    const ray=this.sightRay??=new T.Raycaster();
    const length=origin.distanceTo(this.anchor);
    if(length<=this.camera.near)return true;
    ray.ray.origin.copy(origin);
    ray.ray.direction.subVectors(this.anchor,origin).normalize();
    ray.near=this.camera.near;
    ray.far=length-Math.max(1e-6,length*1e-5);
    const hits=[];
    const blocks=mesh=>{
      if(!this.attached(mesh)||mesh.material.depthWrite===false)return false;
      hits.length=0;
      mesh.raycast(ray,hits);
      return hits.some(h=>this.renderedHit(h));
    };
    for(const {mesh,part} of this.current.entries)if(part&&blocks(mesh))return true;
    return this.section?.children.some(mesh=>mesh.isMesh&&blocks(mesh))||false;
  }
  returnToPick(){
    const saved=this.pickedOrbit;
    if(!saved||!this.anchor||this.isolated)return;
    this.spinning=false;
    this.focusedPart=saved.focusedPart;this.focusPower=saved.power;
    this.muzzleFrame=saved.muzzle;
    this.center.copy(saved.center);
    this.azimuth=saved.azimuth;this.elevation=saved.elevation;
    this.distance=(saved.muzzle?this.muzzleDistance(saved.muzzle):this.fullFrame().distance)*saved.ratio;
    if(this.mode==='section'&&saved.depth!==this.depth){
      this.depth=saved.depth;this.appearance();
    }
    this.layoutDetail();
  }
  clearSection(){
    if(this.section){this.scene.remove(this.section);window.AtlasSection.dispose(this.section);this.section=null;}
  }
  appearance(){
    this.physiology?.sync();
    this.clearSection();
    const data=this.current, physical=this.mode==='section';
    const litExterior=this.mode==='outer'&&!this.surfaceView&&(data.id!=='mouse'||data.illustrated);
    this.scene.environment=litExterior||data.id==='cow'||data.id==='axolotl'?this.exteriorLight():null;
    this.configureExteriorShadows(this.scene,this.renderer,data,litExterior&&!this.isolated&&!data.gaping);
    if(data.ground)data.ground.visible=this.mode==='outer'&&!this.isolated&&!this.surfaceView;
    const volume=this.isolated&&this.part?this.boundsFor(this.part):data.bounds;
    this.cutZ=volume.max.z-(volume.max.z-volume.min.z)*this.depth/100;
    this.plane.constant=this.cutZ;
    for(const entry of data.entries){
      const {mesh,part,outer,surface,originalOrder}=entry;
      const ghost=this.mode==='inner'&&outer&&!entry.gapeOnly&&!this.isolated;
      const selected=this.matchesPart(this.part,part);
      const highlight=selected&&this.emphasize;
      mesh.visible=this.poseShows(entry)&&(this.isolated?selected:this.mode==='outer'?outer||surface:true);
      mesh.renderOrder=ghost?20:originalOrder;
      const plain=this.surfaceView&&this.mode==='outer'&&!this.isolated;
      if(mesh.isInstancedMesh)mesh.instanceColor=plain?null:entry.instanceColor;
      mesh.material=plain?this.surfaceMaterials[highlight?1:0]:entry.material;
      if(plain)continue;
      const mats=Array.isArray(mesh.material)?mesh.material:[mesh.material];
      for(const m of mats){
        const orig=m.userData.base,trans=ghost||orig.transparent;
        const modesChanged=m.transparent!==trans||!!m.clippingPlanes?.length!==physical;
        m.opacity=ghost?Math.min(orig.opacity,.085):orig.opacity;m.transparent=trans;
        m.depthWrite=ghost?false:orig.depthWrite;m.clippingPlanes=physical?[this.plane]:null;
        if(m.emissive&&orig.emissive){
          m.emissive.copy(orig.emissive);m.emissiveIntensity=orig.emissiveIntensity;
          if(highlight){m.emissive.add(new this.T.Color(0x49311a));m.emissiveIntensity=Math.max(.45,m.emissiveIntensity);}
        }
        if(modesChanged)m.needsUpdate=true;
      }
    }
    if(physical&&window.AtlasSection){
      this.section=window.AtlasSection.build(this.T,data.root,this.cutZ,data.entries.filter(e=>e.mesh.visible));
      this.scene.add(this.section);
    }
    this.dirty=true;
  }
  boundsFor(part){
    const data=this.current;data.partBounds??=new Map();
    if(!data.partBounds.has(part)){
      const box=new this.T.Box3();
      for(const e of data.entries)if(this.matchesPart(part,e.part)&&this.poseShows(e)&&
        !(data.gaping&&data.oralParts.has(part)&&!e.outer))box.expandByObject(e.mesh);
      data.partBounds.set(part,box);
    }
    return data.partBounds.get(part);
  }
  choose(part,point,emphasize=true){
    this.physiology?.stop();
    const scale=this.muzzleFrame?this.muzzleDistance(this.muzzleFrame):this.fullFrame().distance;
    this.pickedOrbit=point&&this.canvas.id==='scene'&&!this.isolated
      ?{azimuth:this.azimuth,elevation:this.elevation,center:this.center.clone(),
        ratio:this.distance/scale,focusedPart:this.focusedPart,power:this.focusPower,
        muzzle:this.muzzleFrame,depth:this.depth,cap:this.mode==='section'&&Math.abs(this.cutZ-point.z)<1e-5}:null;
    if(!this.isolated&&this.focusedPart&&!this.muzzleFrame&&this.canvas.id==='scene'){
      const frame=this.fullFrame();this.center.copy(frame.center);this.distance=frame.distance;
    }
    this.focusedPart=null;
    if(this.current.illustrated&&!this.current.entries.some(e=>e.part===part))this.switchGeometry(false);
    this.part=part;this.emphasize=emphasize;this.spinning=false;
    if(this.current.gaping&&this.current.setOralPart){
      this.current.setOralPart(this.current.oralParts.has(part)?part:null);
      this.current.root.updateMatrixWorld(true);this.current.partBounds?.clear();
    }
    const group=this.current.entries.filter(e=>this.matchesPart(part,e.part));
    if(this.mode==='outer'&&group.length&&group.every(e=>!e.outer&&!e.surface)){
      if(this.muzzleFrame)this.reset();
      this.mode='inner';
    }
    else if(this.mode==='inner'&&group.length&&group.every(e=>e.outer))this.mode='outer';
    this.anchor=point?.clone()||null;
    this.pendingPin=!this.anchor&&this.canvas.id==='scene';
    this.appearance();
  }
  focus(){
    if(!this.current.gaping)this.muzzleFrame=null;
    const bounds=this.physiology?.bounds||this.boundsFor(this.part);if(bounds.isEmpty())return;
    this.focusedPart=this.part;this.focusPower=1;
    if(this.canvas.id==='scene'){this.layoutDetail();return;}
    const space=this.positionViewport();
    bounds.getCenter(this.center);
    if(space&&this.isolated){
      const T=this.T,dir=new T.Vector3(Math.sin(this.azimuth)*Math.cos(this.elevation),Math.sin(this.elevation),Math.cos(this.azimuth)*Math.cos(this.elevation));
      const right=new T.Vector3(Math.cos(this.azimuth),0,-Math.sin(this.azimuth)),up=dir.clone().cross(right);
      const tan=Math.tan(this.camera.fov*Math.PI/360),offset=new T.Vector3();let distance=.045;
      for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
        offset.set(x,y,z).sub(this.center);
        const across=Math.abs(offset.dot(right))/(tan*this.camera.aspect*space.width);
        const vertical=Math.abs(offset.dot(up))/(tan*space.height);
        distance=Math.max(distance,offset.dot(dir)+1.06*Math.max(across,vertical));
      }
      this.distance=distance;
    }else this.distance=Math.min(this.fullFrame().distance,Math.max(.045,this.fit(bounds,1.48)));
    this.dirty=true;
  }
  isolate(value){
    if(value===this.isolated)return;
    if(value){
      this.beforeIsolation={part:this.part,anchor:this.anchor,orbit:this.pickedOrbit,
        yaw:this.azimuth,pitch:this.elevation,gaping:this.current.gaping};
      this.setGape(false);
      this.wholeDepth=this.depth;this.depth=48;
    }else this.depth=this.wholeDepth??48;
    this.current.partBounds?.clear();
    this.isolated=value;this.appearance();
    if(value){this.focus();return;}
    const saved=this.beforeIsolation;this.beforeIsolation=null;
    this.reset();
    if(this.canvas.id==='scene'&&saved?.part===this.part&&!saved.gaping){
      this.anchor=saved.anchor;this.pickedOrbit=saved.orbit;
      this.azimuth=saved.yaw;this.elevation=saved.pitch;
      this.layoutDetail();
    }
    this.pendingPin=!this.anchor&&this.canvas.id==='scene';
  }
  clearSelection(){
    const wasFocused=this.focusedPart;
    this.pickedOrbit=null;this.beforeIsolation=null;
    this.focusedPart=null;
    if(this.current.gaping&&this.current.setOralPart){
      this.current.setOralPart(null);this.current.root.updateMatrixWorld(true);this.current.partBounds?.clear();
    }
    if(this.isolated){this.isolated=false;this.depth=this.wholeDepth??48;this.reset();}
    else if(wasFocused&&!this.muzzleFrame&&this.canvas.id==='scene'){
      const frame=this.fullFrame();this.center.copy(frame.center);this.distance=frame.distance;
    }
    this.part=null;this.emphasize=false;this.anchor=null;this.appearance();
  }
  cancelGestures(){
    this.physiology?.stop();
    if(this.slicePending){cancelAnimationFrame(this.slicePending);this.slicePending=null;}
    this.pointers.clear();
  }
  setMode(mode){
    this.physiology?.stop();
    this.pickedOrbit=null;
    this.focusedPart=null;
    if(this.muzzleFrame&&mode!=='outer')this.reset();
    const facingBack=mode==='section'&&this.mode!=='section'&&Math.cos(this.azimuth)<.3;
    if(!(this.isolated&&mode==='section')){
      if(this.isolated){this.isolated=false;this.depth=this.wholeDepth??48;this.reset();}
      this.isolated=false;this.part=null;this.anchor=null;
    }
    this.spinning=false;this.mode=mode;
    this.current.partBounds?.clear();
    const changed=this.switchGeometry(mode==='outer'&&this.preferIllustration);
    // Material clipping removes the positive Z half. Bring the cut face into view
    // when the user enters section mode from the far side of an isolated specimen.
    if(facingBack)this.azimuth=Math.atan2(.35*Math.sin(this.azimuth),1);
    this.appearance();if((changed||facingBack)&&this.isolated&&this.part)this.focus();
  }
  reframeSelection(){
    if(this.canvas.id==='scene')this.layoutDetail();
  }
  zoom(factor){
    if(this.canvas.id==='scene'&&(this.focusedPart||this.isolated)){
      this.focusPower=this.T.MathUtils.clamp((this.focusPower||1)/factor,.3,14);
    }else this.distance=Math.max(.035,Math.min(this.fullFrame().distance*3,this.distance*factor));
    this.reframeSelection();this.shadowSettleAt=performance.now()+140;this.dirty=true;
  }
  turn(dx,dy){this.azimuth-=dx;this.elevation=Math.max(-1.52,Math.min(1.52,this.elevation+dy));this.shadowSettleAt=performance.now()+140;this.dirty=true;}
  pick(x,y){
    if(this.physiology?.stage)return;
    const r=this.canvas.getBoundingClientRect();
    this.ray.setFromCamera({x:(x-r.left)/r.width*2-1,y:-(y-r.top)/r.height*2+1},this.camera);
    const attached=e=>this.attached(e.mesh);
    const byMesh=new Map(this.current.entries.filter(e=>e.part&&attached(e)).map(e=>[e.mesh,e]));
    if(this.section)for(const cap of this.section.children){
      if(cap.isMesh&&cap.userData.part)byMesh.set(cap,{part:cap.userData.part,outer:false});
    }
    const hits=this.ray.intersectObjects([...byMesh.keys()],false).filter(h=>this.renderedHit(h));
    const hit=(this.mode==='inner'&&!this.isolated&&hits.find(h=>{
      const entry=byMesh.get(h.object);return !entry.outer||entry.gapeOnly&&this.current.oralParts.has(entry.part);
    }))||hits[0];
    if(hit)this.onPick(byMesh.get(hit.object).part,hit.point);else this.onPick(null);
  }
  installGestures(){
    const c=this.canvas, active=this.pointers;
    const span=()=>{const [a,b]=Array.from(active.values());return Math.hypot(a.x-b.x,a.y-b.y);};
    c.addEventListener('pointerdown',ev=>{
      if(ev.button!==0)return;c.setPointerCapture(ev.pointerId);
      active.set(ev.pointerId,{x:ev.clientX,y:ev.clientY,startX:ev.clientX,startY:ev.clientY,drag:false});
      if(active.size>1)for(const p of active.values())p.drag=true;
    });
    c.addEventListener('pointermove',ev=>{
      const p=active.get(ev.pointerId);if(!p)return;
      const dx=ev.clientX-p.x,dy=ev.clientY-p.y,before=active.size===2?span():0;
      p.x=ev.clientX;p.y=ev.clientY;if(Math.hypot(p.x-p.startX,p.y-p.startY)>4)p.drag=true;
      if(active.size===2){const after=span();if(before>2&&after>2)this.zoom(before/after);}
      else if(p.drag)this.turn(dx*.008,dy*.008);
    });
    c.addEventListener('pointerup',ev=>{
      const p=active.get(ev.pointerId);active.delete(ev.pointerId);
      if(p&&!p.drag)this.pick(ev.clientX,ev.clientY);
      else if(p&&!active.size)this.reframeSelection();
    });
    c.addEventListener('keyup',ev=>{if(ev.key.startsWith('Arrow'))this.reframeSelection();});
    c.addEventListener('pointercancel',ev=>active.delete(ev.pointerId));
    c.addEventListener('wheel',ev=>{ev.preventDefault();this.zoom(Math.exp(Math.sign(ev.deltaY)*.095));},{passive:false});
    c.addEventListener('keydown',ev=>{const action={ArrowLeft:()=>this.turn(.13,0),ArrowRight:()=>this.turn(-.13,0),ArrowUp:()=>this.turn(0,.13),ArrowDown:()=>this.turn(0,-.13),'+':()=>this.zoom(.8),'=':()=>this.zoom(.8),'-':()=>this.zoom(1.25)}[ev.key];if(action){ev.preventDefault();action();}});
  }
  thumbnail(id){
    const T=this.T,item=this.specimen(id,!!window.BIO_MODELS[id].buildExterior),s=this.litScene(),clone=item.root.clone(true);
    let i=0;clone.traverse(m=>{if(!m.isMesh)return;
      const e=item.entries[i++];m.visible=!e.gapeOnly&&(e.outer||e.surface);
      const copy=source=>{
        const mat=source.clone(),orig=source.userData.base;
        mat.opacity=orig.opacity;mat.transparent=orig.transparent;mat.depthWrite=orig.depthWrite;mat.clippingPlanes=null;
        if(orig.emissive)mat.emissive.copy(orig.emissive);
        return mat;
      };
      if(m.isInstancedMesh)m.instanceColor=e.instanceColor;
      m.material=Array.isArray(e.material)?e.material.map(copy):copy(e.material);
    });
    s.add(clone);s.environment=this.exteriorLight();
    if(item.ground){const ground=item.ground.clone();ground.visible=true;s.add(ground);}
    if(!this.thumbRenderer){this.thumbRenderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});this.thumbRenderer.toneMapping=T.ACESFilmicToneMapping;this.thumbRenderer.toneMappingExposure=1.12;}
    const featured=id==='cow',width=featured?1440:760,height=featured?840:485;this.thumbRenderer.setSize(width,height);
    const cam=new T.PerspectiveCamera(32,width/height,.03,100);
    const frame=this.frameFor(item,cam,.88,.88),angles=this.angles(id);
    this.cameraAt(cam,frame.center,frame.distance,angles.azimuth,angles.elevation);
    this.configureExteriorShadows(s,this.thumbRenderer,item,true,clone);
    this.thumbRenderer.render(s,cam);
    const result=this.thumbRenderer.domElement.toDataURL('image/png');
    this.configureExteriorShadows(s,this.thumbRenderer,null,false);
    clone.traverse(m=>{if(m.isMesh)for(const mat of [].concat(m.material))mat.dispose();});
    return result;
  }
}
