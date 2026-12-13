/* Offline sections of the actual specimen meshes, in the specimen's local coordinate system. */
class ModelMeasurement {
  constructor(selectPart,getView){
    this.find=id=>document.getElementById(id);
    this.getView=getView;
    this.panel=this.find('model-measure');
    this.picker=this.find('model-measure-parts');
    this.slider=this.find('model-slice');
    this.jump=this.find('model-slice-jump');
    this.jump.querySelector('button').onclick=()=>{
      if(!this.record)return;
      this.slice(this.index===this.record.bestSlice?this.hitSlice:this.record.bestSlice);
    };
    this.canvas=this.find('model-slice-image');
    this.contour=this.find('model-contour');
    this.raster=document.createElement('canvas');
    this.revision=0;
    this.stage='before';
    this.picker.onchange=()=>selectPart(this.picker.value);
    this.slider.oninput=()=>this.slice(Number(this.slider.value)-1);
    this.contour.onchange=()=>this.paint();
    for(const button of this.panel.querySelectorAll('[data-model-layer]')){
      button.onclick=()=>{this.stage=button.dataset.modelLayer;this.slice(this.index);};
    }
  }
  close(){
    this.revision++;this.removeOutline();this.panel.hidden=true;
    this.data=null;this.record=null;this.item=null;
    this.find('viewer').classList.remove('measuring');
  }
  removeOutline(){
    if(!this.outline)return;
    this.outline.removeFromParent();this.outline.geometry.dispose();this.outline.material.dispose();this.outline=null;
    const v=this.getView();if(v)v.dirty=true;
  }
  async select(id,item,point){
    this.close();
    const revision=this.revision,model=window.BIO_MODELS[id];
    this.species=id;this.item=item;
    if(this.pickerSpecies!==id){
      this.picker.replaceChildren(...[...model.parts,...(model.partGroups||[])].map(p=>new Option(p.name,p.id)));this.pickerSpecies=id;
    }
    this.picker.value=item.id;this.stage='before';
    this.panel.hidden=false;this.panel.setAttribute('aria-busy','true');
    this.find('viewer').classList.add('measuring');
    this.find('model-measure-body').hidden=true;this.find('model-measure-method').open=false;
    const status=this.find('model-measure-status');status.hidden=false;status.textContent='正在读取模型切片…';
    try{
      const data=await AtlasModelMeasurements.load(id);
      if(this.revision!==revision)return;
      if(!data.organs[item.id])throw Error('Missing geometry');
      this.data=data;this.find('model-measure-body').hidden=false;status.hidden=true;
      this.syncPose(point);
    }catch(error){
      if(this.revision!==revision)return;
      this.data=null;this.record=null;this.find('model-measure-body').hidden=true;status.hidden=false;
      status.textContent='这份切片数据未能读取。';
      const retry=document.createElement('button');retry.type='button';retry.textContent='重新载入';
      retry.onclick=()=>this.select(id,item,point);status.append(retry);
    }finally{if(revision===this.revision)this.panel.setAttribute('aria-busy','false');}
  }
  syncPose(point){
    if(!this.data)return;
    const v=this.getView(),open=!!v?.current?.gaping;
    const openRecord=open&&this.data.openOrgans?.[this.item.id];
    const record=openRecord||this.data.organs[this.item.id];
    if(this.record!==record||this.gaping!==open){
      this.record=record;this.gaping=open;
      // Jaw articulation can move the model away from its reference pose.
      this.aligned=!open||!!openRecord;
      this.slider.min='1';this.slider.max=String(record.sliceCount);
      this.slider.disabled=record.sliceCount<2;
      this.panel.querySelector('.section-source').textContent=this.species==='human'?'人体参考图谱切片':'教学模型切片';
      this.stats();
      const local=point&&v&&this.aligned?v.current.root.worldToLocal(point.clone()):null;
      const span=record.hi[record.axis]-record.lo[record.axis];
      const picked=local&&span>0?Math.floor((local.getComponent(record.axis)-record.lo[record.axis])*record.sliceCount/span):record.bestSlice;
      this.hitSlice=Math.max(0,Math.min(record.sliceCount-1,picked));
      this.slice(this.hitSlice);
    }
    if(this.outline){
      this.outline.material.depthTest=!v?.isolated;
      const planes=v?.mode==='section'?[v.plane]:null;
      if(!!this.outline.material.clippingPlanes!==!!planes){
        this.outline.material.clippingPlanes=planes;this.outline.material.needsUpdate=true;
      }
    }
  }
  stats(){
    const r=this.record,area=r.method==='surface'||!Number.isFinite(r.beforeVolume)||!Number.isFinite(r.afterVolume);
    const type=area?'表面积':r.method==='occupancy'?'占据体积':'体积';
    const unit=this.data.unit+(area?'²':'³'),before=area?r.beforeArea:r.beforeVolume,after=area?r.afterArea:r.afterVolume;
    const format=n=>n.toLocaleString('zh-CN',{maximumSignificantDigits:5});
    const quantity=(out,n)=>{
      out.textContent=format(n);
      const small=document.createElement('small');small.textContent=' '+unit;out.append(small);
    };
    this.find('model-before-label').textContent='原网格'+type;
    this.find('model-after-label').textContent='简化后'+type;
    quantity(this.find('model-before'),before);quantity(this.find('model-after'),after);
    const delta=after-before;
    const signed=n=>(n<0?'−':n>0?'+':'')+format(Math.abs(n));
    this.find('model-change-label').textContent=type+'变化';
    this.find('model-change').textContent=signed(delta)+' '+unit+(before>0?'（'+signed(delta/before*100)+'%）':'');
    const source=this.species==='human'?'按 BodyParts3D 原图谱的毫米坐标换算。':'此教学模型按自身坐标取景，读数用于同一结构的网格比较。';
    const explanation=area?'开放或薄片结构按三角面表面积比较。':r.method==='occupancy'?'对多壳结构采样估计几何并集，可能计入封闭空腔。采样分辨率也会影响读数。':'按封闭几何的定向三角面计算。';
    const alert=this.find('model-quality');
    alert.hidden=r.method!=='occupancy'&&r.beforeFaces!==r.afterFaces;
    alert.textContent=[r.method==='occupancy'?'占据量为估计值，可能包含内腔。':'',r.beforeFaces===r.afterFaces?'该结构保留原面数，不用于评价减面效果。':''].join('');
    this.find('model-measure-description').textContent=explanation+'原网格 '+r.beforeFaces.toLocaleString('zh-CN')+' 面，简化网格 '+r.afterFaces.toLocaleString('zh-CN')+' 面。';
    const poseNote=r.pose==='open'&&r.method!==this.data.organs[this.item.id].method
      ?'张嘴和合嘴采用的测量方法不同，请在同一姿态内比较简化前后的读数。':'';
    this.find('model-measure-units').textContent=source+poseNote+'切片由模型生成。三维视图保留展厅网格，描线标出当前切层。';
  }
  slice(index){
    if(!this.record)return;
    const r=this.record;
    this.index=index;this.slider.value=String(index+1);
    const label=(index+1)+' / '+r.sliceCount;
    this.find('model-slice-index').textContent=label;
    const atPeak=index===r.bestSlice;
    this.jump.hidden=atPeak&&this.hitSlice===r.bestSlice;
    this.jump.querySelector('span').textContent=atPeak?'原网格最大截面':index===this.hitSlice?'当前为点选位置':'当前为手动切层';
    this.jump.querySelector('button').textContent=atPeak?'返回点选层 · '+(this.hitSlice+1):'原网格最大截面 · '+(r.bestSlice+1);
    this.slider.setAttribute('aria-valuetext','第 '+label+' 层');
    this.pixels=AtlasModelMeasurements.readSlice(r,index,this.stage);
    this.paint();this.trace();
    const hint=[];
    if(!this.pixels.some(Boolean))hint.push('这层没有所选结构。');
    if(!this.aligned)hint.push('切片取自静息姿态，合嘴后可与三维轮廓对照。');
    this.find('model-slice-info').textContent=hint.join(' ');
  }
  paint(){
    if(!this.record)return;
    const r=this.record,w=r.width,h=r.height,ctx=this.raster.getContext('2d');
    this.raster.width=w;this.raster.height=h;
    const img=ctx.createImageData(w,h);
    for(let i=0;i<this.pixels.length;i++){
      const k=i*4,val=this.pixels[i],edge=val===2&&this.contour.checked;
      img.data[k]=edge?253:val?136:22;img.data[k+1]=edge?187:val?164:39;img.data[k+2]=edge?103:val?144:34;img.data[k+3]=255;
    }
    ctx.putImageData(img,0,0);
    const u=r.hi[r.uAxis]-r.lo[r.uAxis],v=r.hi[r.vAxis]-r.lo[r.vAxis],scale=360/Math.max(u,v,1e-12);
    this.canvas.width=Math.max(1,Math.round(u*scale));this.canvas.height=Math.max(1,Math.round(v*scale));
    const out=this.canvas.getContext('2d');out.imageSmoothingEnabled=false;
    out.drawImage(this.raster,0,0,this.canvas.width,this.canvas.height);
    this.canvas.dataset.index=this.index;this.canvas.dataset.layer=this.stage;
    this.canvas.setAttribute('aria-label',this.item.name+'的'+(this.stage==='before'?'原网格':'简化网格')+'几何截面，第 '+(this.index+1)+' 层');
    for(const b of this.panel.querySelectorAll('[data-model-layer]'))b.setAttribute('aria-pressed',String(b.dataset.modelLayer===this.stage));
  }
  trace(){
    this.removeOutline();
    const view=this.getView();
    if(!view||!this.aligned)return;
    const r=this.record,w=r.width,h=r.height,points=[],xyz=[0,0,0];
    const du=(r.hi[r.uAxis]-r.lo[r.uAxis])/w,dv=(r.hi[r.vAxis]-r.lo[r.vAxis])/h;
    xyz[r.axis]=r.lo[r.axis]+(this.index+.5)/r.sliceCount*(r.hi[r.axis]-r.lo[r.axis]);
    const vertex=(x,y)=>{xyz[r.uAxis]=r.lo[r.uAxis]+x*du;xyz[r.vAxis]=r.hi[r.vAxis]-y*dv;points.push(...xyz);};
    const line=(x1,y1,x2,y2)=>{vertex(x1,y1);vertex(x2,y2);};
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;if(!this.pixels[i])continue;
      if(!x||!this.pixels[i-1])line(x,y,x,y+1);
      if(x===w-1||!this.pixels[i+1])line(x+1,y,x+1,y+1);
      if(!y||!this.pixels[i-w])line(x,y,x+1,y);
      if(y===h-1||!this.pixels[i+w])line(x,y+1,x+1,y+1);
    }
    if(!points.length)return;
    const T=view.T,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    // Solid foreground organs also occlude contours. Only the isolated
    // study view needs the complete outline through the selected structure.
    const mat=new T.LineBasicMaterial({color:0xffbc70,depthTest:!view.isolated,depthWrite:false,toneMapped:false,
      clippingPlanes:view.mode==='section'?[view.plane]:null});
    this.outline=new T.LineSegments(g,mat);this.outline.renderOrder=25;
    view.current.root.add(this.outline);view.dirty=true;
  }
}
