/* The 2D overlay and its 3D outline share the Digimouse segmentation voxel grid. */
class MouseMeasurement{
  constructor(selectPart,getView){
    this.element=id=>document.getElementById(id);
    this.panel=this.element('mouse-measure');
    this.canvas=this.element('mouse-slice-image');
    this.layerCanvas=document.createElement('canvas');
    this.slider=this.element('mouse-slice');
    this.contour=this.element('mouse-contour');
    this.picker=this.element('mouse-measure-parts');
    this.body=this.element('mouse-measure-body');
    this.status=this.element('mouse-measure-status');
    this.getView=getView;
    this.layer='ct';
    this.tiles=new Map();
    this.version=0;
    for(const p of window.BIO_MODELS.mouse.parts)if(p.id!=='surface')this.picker.append(new Option(p.name,p.id));
    this.picker.onchange=()=>selectPart(this.picker.value);
    this.slider.oninput=()=>this.slice(Number(this.slider.value)-1);
    this.contour.onchange=()=>this.paint();
    for(const button of this.panel.querySelectorAll('[data-mouse-layer]')){
      button.onclick=()=>{
        this.layer=button.dataset.mouseLayer;
        const block=Math.floor(this.index/16);
        if(this.layer==='ct'&&this.tiles.get(block)?.state==='missing')this.tiles.delete(block);
        this.paint();
      };
    }
  }
  load(){
    if(window.MOUSE_MEASUREMENTS)return Promise.resolve(window.MOUSE_MEASUREMENTS);
    if(!this.pending){
      this.pending=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        const failed=()=>{script.remove();this.pending=null;reject(new Error('切片数据未载入'));};
        script.src='assets/mouse-measurements.js';
        script.onload=()=>window.MOUSE_MEASUREMENTS?resolve(window.MOUSE_MEASUREMENTS):failed();
        script.onerror=failed;document.head.append(script);
      });
    }
    return this.pending;
  }
  clearOutline(){
    if(!this.outline)return;
    const view=this.getView();
    this.outline.removeFromParent();this.outline.geometry.dispose();this.outline.material.dispose();
    this.outline=null;if(view)view.dirty=true;
  }
  close(){
    this.version++;this.clearOutline();
    this.item=null;this.record=null;this.section=null;this.panel.hidden=true;
    this.element('viewer').classList.remove('measuring');
  }
  async select(item,point){
    this.close();
    if(!item||item.id==='surface')return;
    const version=this.version;
    this.item=item;this.picker.value=item.id;this.panel.hidden=false;this.body.hidden=true;
    this.element('viewer').classList.add('measuring');
    this.element('mouse-measure-method').open=false;this.panel.setAttribute('aria-busy','true');
    this.status.hidden=false;this.status.textContent='正在读取组织标注…';
    try{
      const data=await this.load();
      if(this.version!==version)return;
      this.data=data;this.record=data.organs[item.id];
      if(!this.record)throw new Error('缺少结构标注');
      const r=this.record;
      const view=this.getView(),scanPoint=point&&view?.current.root.worldToLocal(point.clone());
      const index=scanPoint?Math.round(scanPoint.x/.0102+248):r.bestSlice;
      const chosen=Math.max(r.firstSlice,Math.min(r.lastSlice,index));
      this.slider.min=String(r.firstSlice+1);this.slider.max=String(r.lastSlice+1);
      this.canvas.width=this.layerCanvas.width=data.width;this.canvas.height=this.layerCanvas.height=data.height;
      this.volumes();this.body.hidden=false;this.status.hidden=true;this.slice(chosen);
    }catch(error){
      if(this.version!==version)return;
      this.status.textContent='无法读取该结构的测量数据。';
      const retry=document.createElement('button');retry.type='button';retry.textContent='重新读取';
      retry.onclick=()=>this.select(item,point);this.status.append(retry);
    }finally{if(this.version===version)this.panel.setAttribute('aria-busy','false');}
  }
  volumes(){
    const r=this.record,number=(n,d=3)=>n.toLocaleString('zh-CN',{minimumFractionDigits:d,maximumFractionDigits:d});
    for(const [id,value] of [['label',r.voxelMm3],['before',r.beforeMm3],['after',r.simplifiedMm3]]){
      const out=this.element('mouse-volume-'+id);
      out.textContent=value==null?'无法积分':number(value);
      if(value!=null){const unit=document.createElement('small');unit.textContent=' mm³';out.append(unit);}
    }
    const signed=value=>{
      if(value===0)return '0.000';
      const sign=value<0?'−':'+';
      if(Math.abs(value)<.001)return sign+Math.abs(value).toPrecision(2);
      return sign+number(Math.abs(value));
    };
    const measurable=r.simplifiedMm3!=null&&r.beforeMm3>0;
    const change=measurable?r.simplifiedMm3-r.beforeMm3:0;
    this.element('mouse-volume-change').textContent=measurable
      ?signed(change)+' mm³（'+signed(change/r.beforeMm3*100)+'%）':'无法计算';
    const quality=this.element('mouse-measure-quality');
    quality.hidden=r.quality==='closed';
    quality.textContent=r.quality==='complex'?'网格局部有多面共边，网格体积为定向积分估计。':'网格未通过闭合与绕序检查。';
    const faceChange=r.beforeFaces===r.afterFaces?'此结构未触发减面。':'';
    this.element('mouse-measure-description').textContent='Digimouse 重采样标注，'+number(r.voxels,0)+' 个体素 × '+number(this.data.spacingMm**3,3)+' mm³。三角面从 '+number(r.beforeFaces,0)+' 个到 '+number(r.afterFaces,0)+' 个。'+faceChange;
    const published=r.afterMm3==null?'无法积分':number(r.afterMm3)+' mm³';
    this.element('mouse-measure-export').textContent='上方体积变化只比较减面步骤。实际显示网格的坐标按 1/32 体素编码，编码后体积为 '+published+'。';
  }
  slice(index){
    if(!this.record)return;
    this.index=index;this.slider.value=String(index+1);
    this.element('mouse-slice-index').textContent=(index+1)+' / '+this.data.sliceCount;
    this.slider.setAttribute('aria-valuetext','从头向尾第 '+(index+1)+' 层，共 '+this.data.sliceCount+' 层');
    this.section=this.data.readSlice(index);
    this.trace();this.paint();
  }
  trace(){
    this.clearOutline();
    const {width:w,height:h}=this.data,labels=this.section,target=this.record.label;
    this.edges=new Uint8Array(labels.length);
    const view=this.getView(),points=[],worldX=(this.index-248)*.0102;
    const edge=(x1,y1,x2,y2)=>{
      if(view)points.push(worldX,(103-y1-52)*.0102,(x1-95)*.0102,worldX,(103-y2-52)*.0102,(x2-95)*.0102);
    };
    this.present=false;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;if(labels[i]!==target)continue;
      this.present=true;
      if(!x||labels[i-1]!==target){this.edges[i]=1;edge(x-.5,y-.5,x-.5,y+.5);}
      if(x===w-1||labels[i+1]!==target){this.edges[i]=1;edge(x+.5,y-.5,x+.5,y+.5);}
      if(!y||labels[i-w]!==target){this.edges[i]=1;edge(x-.5,y-.5,x+.5,y-.5);}
      if(y===h-1||labels[i+w]!==target){this.edges[i]=1;edge(x-.5,y+.5,x+.5,y+.5);}
    }
    if(!points.length||!view)return;
    const T=view.T,geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
    const material=new T.LineBasicMaterial({color:0xffbc70,depthTest:false,depthWrite:false,toneMapped:false});
    this.outline=new T.LineSegments(geometry,material);this.outline.renderOrder=25;
    view.current.root.add(this.outline);this.updateClip();view.dirty=true;
  }
  updateClip(){
    const view=this.getView();
    if(!view||!this.outline)return;
    const material=this.outline.material,cut=view.mode==='section';
    material.depthTest=!view.isolated;
    if(cut!==!!material.clippingPlanes?.length){
      material.clippingPlanes=cut?[view.plane]:null;material.needsUpdate=true;view.dirty=true;
    }
  }
  tile(block){
    if(this.tiles.has(block))return this.tiles.get(block);
    if(this.tiles.size>=4)this.tiles.delete(this.tiles.keys().next().value);
    const tile={image:new Image(),state:'loading'};this.tiles.set(block,tile);
    const settle=state=>{
      tile.state=state;
      if(this.record&&this.layer==='ct'&&Math.floor(this.index/16)===block&&this.tiles.get(block)===tile)this.paint();
    };
    tile.image.onload=()=>settle('ready');tile.image.onerror=()=>settle('missing');
    tile.image.src='assets/mouse-ct/'+String(block).padStart(2,'0')+'.webp';
    return tile;
  }
  paint(){
    if(!this.record||!this.section)return;
    const {width:w,height:h}=this.data,tile=this.layer==='ct'?this.tile(Math.floor(this.index/16)):null;
    const ct=tile?.state==='ready',ctx=this.canvas.getContext('2d');
    if(ct)ctx.drawImage(tile.image,(this.index%4)*w,(Math.floor(this.index%16/4))*h,w,h,0,0,w,h);
    const layer=this.layerCanvas.getContext('2d'),pixels=layer.createImageData(w,h),rgba=pixels.data;
    for(let i=0;i<this.section.length;i++){
      const label=this.section[i],n=i*4;
      if(this.contour.checked&&this.edges[i]){
        rgba[n]=255;rgba[n+1]=181;rgba[n+2]=89;rgba[n+3]=255;
      }else if(!ct){
        const gray=label===0?22:label===1?70:label===2?178:84+(label*19)%72;
        rgba[n]=gray-3;rgba[n+1]=gray+5;rgba[n+2]=gray;rgba[n+3]=255;
      }
    }
    layer.putImageData(pixels,0,0);ctx.drawImage(this.layerCanvas,0,0);
    const displayed=ct?'ct':'labels';
    this.canvas.dataset.layer=displayed;this.canvas.dataset.index=String(this.index);
    const border=this.present?(this.contour.checked?'，橙色为器官边界':'，轮廓已隐藏'):'，该层无此结构';
    this.canvas.setAttribute('aria-label',this.item.name+'，第 '+(this.index+1)+' 层'+(ct?'配准 CT':'原始组织标注')+border);
    this.panel.querySelectorAll('[data-mouse-layer]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mouseLayer===displayed)));
    const notices=[];
    if(tile&&!ct)notices.push(tile.state==='loading'?'正在载入同层 CT…':'本层 CT 无法读取，当前显示原始组织标注。');
    if(!this.present)notices.push('当前层未含所选结构。');
    this.element('mouse-slice-info').textContent=notices.join(' ');
  }
}
