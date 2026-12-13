// Compare projected widths of three particular, uncalibrated museum meshes.
// The scan builder orients X anterior-to-posterior and Y dorsally. Changing
// the view only rolls the mesh about X. Everything measured stays in specimen space.
class ScanProfile {
  static measure({positions:p,indices:idx}){
    let start=Infinity,end=-Infinity;
    for(const k of idx){start=Math.min(start,p[3*k]);end=Math.max(end,p[3*k]);}
    const length=end-start;
    if(!(length>0))throw Error('扫描长轴无效。');
    const planes=Array.from({length:101},(_,i)=>({x:start+i*length/100,min:Infinity,max:-Infinity}));
    // Intersect each triangle edge with just the planes it can cross.
    // Duplicates are harmless for extrema. Parallel edges on a plane contribute
    // both endpoints. No artificial closing faces are added to an open surface.
    function cross(a,b){
      if(p[a]>p[b]){const swap=a;a=b;b=swap;}
      const x0=p[a],dx=p[b]-x0,z0=p[a+2],dz=p[b+2]-z0;
      const first=Math.max(1,Math.ceil(100*(x0-start)/length-1e-9));
      const last=Math.min(99,Math.floor(100*(p[b]-start)/length+1e-9));
      for(let i=first;i<=last;i++){
        const s=planes[i];
        const z=dx?z0+dz*Math.min(1,Math.max(0,(s.x-x0)/dx)):z0;
        s.min=Math.min(s.min,z,dx?z:z0+dz);
        s.max=Math.max(s.max,z,dx?z:z0+dz);
      }
    }
    for(let j=0;j<idx.length;j+=3){
      const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3;
      cross(a,b);cross(b,c);cross(c,a);
    }
    for(const s of planes){
      s.width=s.max>=s.min?s.max-s.min:null;
      s.percent=s.width===null?null:100*s.width/length;
    }
    return {start,length,planes};
  }
  constructor(body,replay,replaceHash){
    this.replaceHash=replaceHash;
    this.angle=Math.PI/2;
    this.station=Math.round(Number(replay.get('at')));
    if(!(this.station>=1&&this.station<=99))this.station=25;
    this.root=document.createElement('section');
    this.root.className='scan-profile';
    body.append(this.root);
    this.root.innerHTML=`
      <header><div><p class="eyebrow">COMPARATIVE MORPHOLOGY</p>
        <h2>沿吻端到颅后，宽度怎样变化？</h2></div>
        <div class="work-actions"><button data-angle="90" aria-pressed="true">背面</button><button data-angle="0" aria-pressed="false">侧面</button><button data-angle="-90" aria-pressed="false">腹面</button></div>
      </header>
      <p class="profile-status" role="status">正在从三份扫描读取横截面…</p>
      <div class="profile-ready" hidden>
        <div class="profile-position">
          <label for="profile-range">距最前端 <output id="profile-pos" for="profile-range"></output></label>
          <input type="range" min="1" max="99" step="1" id="profile-range">
          <div class="work-actions"><button data-station="25">前 ¼</button><button data-station="50">中点</button><button data-station="75">后 ¼</button></div>
        </div>
        <div class="profile-plates"><canvas class="profile-webgl" aria-hidden="true"></canvas></div>
        <p class="profile-tip"></p>
        <section class="profile-footer">
          <div><b>同一位置，不同的相对宽度</b>
            <p>金线标示横截面。取截面上最左与最右两点的横向距离，除以这份扫描的前后总长。下方曲线从前往后显示 99 个截面的宽长比，三图采用相同刻度。</p></div>
          <div class="work-actions"><button id="profile-save">保存记录</button><button class="work-primary" id="profile-csv">导出 297 条读数</button></div>
        </section>
        <details><summary>扫描范围与测量限制</summary>
          <p>使用比萨大学自然史博物馆的三份扫描，经简化和定向，图中等长显示。沿前后轴每隔全长的 1% 切一次，用三角形边与截面的交点计算左右跨度。旋转视图不会改变测量方向。</p>
          <p>密西西比短吻鳄与尼罗鳄仅取颅骨，恒河鳄含张开的下颌。牙齿、缺损、孤立碎片、标本姿态及扫描范围都可能改变极值。这些截面未按解剖标志点配准，只描述这三份文件，不能推算物种平均值、实际尺寸或咬合关系。</p>
          <p>原件由 Patrizia17 发布，派生扫描采用 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>。查看原件　<span class="profile-links"></span></p>
        </details>
      </div>`;
    this.get=selector=>this.root.querySelector(selector);
    this.range=this.get('#profile-range');
    this.range.value=this.station;
    this.range.oninput=()=>this.setStation(this.range.valueAsNumber);
    for(const b of this.root.querySelectorAll('[data-station]'))b.onclick=()=>this.setStation(+b.dataset.station);
    for(const b of this.root.querySelectorAll('[data-angle]'))b.onclick=()=>this.setAngle(+b.dataset.angle*Math.PI/180);
    this.get('#profile-save').onclick=()=>AtlasNotebook.compose(this.record(false));
    this.get('#profile-csv').onclick=()=>AtlasNotebook.csv(this.record(true));
    this.get('header .work-actions').hidden=true;
    this.start().catch(error=>{
      if(this.closed)return;
      this.get('.profile-ready').hidden=true;
      this.get('.profile-status').textContent='无法完成对照。请检查扫描目录是否完整。'+error.message;
    });
  }
  async start(){
    this.items=await Promise.all(['alligator','crocodile','gharial'].map(async id=>{
      const source=ATLAS_SCANS.find(s=>s.id===id);
      const data=await source.load();
      return {source,data,...ScanProfile.measure(data)};
    }));
    if(this.closed)return;
    this.scale=Math.ceil(Math.max(...this.items.flatMap(r=>r.planes.map(s=>s.percent||0)))/10)*10;
    this.get('.profile-status').textContent='三件扫描按前后全长对齐。短吻鳄与尼罗鳄不含下颌，恒河鳄含张开的下颌。';
    this.get('.profile-ready').hidden=false;
    this.canvas=this.get('.profile-webgl');
    this.items.forEach(r=>this.plate(r));
    try{
      this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,alpha:true,antialias:true});
      this.setupScene();
    }catch{this.flat();}
    this.canvas.addEventListener('webglcontextlost',()=>this.flat());
    this.get('header .work-actions').hidden=!this.renderer;
    if(this.renderer)this.get('.profile-tip').textContent='在模型上左右拖动选择截面，上下拖动联动翻转。曲线和读数始终按背面方向计算。';
    this.resize=new ResizeObserver(()=>this.draw());
    this.resize.observe(this.canvas.parentElement);
    this.setStation(this.station);
    this.draw();
  }
  plate(item){
    const {source:s}=item,el=document.createElement('article');
    el.className='profile-plate';
    el.innerHTML=`<div class="profile-title"><h3></h3><em></em></div>
      <div class="profile-view"><div class="profile-outline"></div><i></i></div>
      <div class="profile-value"><span>截面宽长比</span><strong></strong></div>
      <div class="profile-graph"><i></i></div>
      <a class="profile-open"></a>`;
    const name=s.name.split('颅')[0];
    el.querySelector('h3').textContent=name;
    el.querySelector('em').textContent=s.latin;
    const link=el.querySelector('a');
    link.href='#lab/scans/'+s.id;
    link.textContent=s.source.match(/B \d+/)[0]+'　单独测量 ↗';
    const original=document.createElement('a');
    original.href=s.url;original.target='_blank';original.rel='noopener noreferrer';original.textContent=name+' ↗';
    this.get('.profile-links').append(original,'　');
    this.get('.profile-plates').append(el);
    item.plate=el;item.view=el.querySelector('.profile-view');item.value=el.querySelector('strong');
    const points=item.planes.slice(1,-1).filter(s=>s.percent!==null);
    const shape=points.map(s=>[(s.x-item.start)/item.length*100,100-s.percent*100/this.scale].join(',')).join(' ');
    this.line(el.querySelector('.profile-graph'),shape,'polyline');
    const center=(Math.max(...points.map(s=>s.max))+Math.min(...points.map(s=>s.min)))/2;
    const coords=(s,key)=>[(s.x-item.start)/item.length*100,50+(s[key]-center)/item.length*100/.72].join(',');
    this.line(el.querySelector('.profile-outline'),points.map(s=>coords(s,'min')).concat(points.reverse().map(s=>coords(s,'max'))).join(' '),'polygon');
    const move=(node,canRoll)=>{
      let drag=null;
      node.onpointerdown=e=>{
        if(drag||e.button!==0)return;
        node.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:this.angle};
      };
      const choose=x=>{
        const box=node.getBoundingClientRect();
        this.setStation(Math.round((x-box.left)*100/box.width));
      };
      node.onpointermove=e=>{
        if(e.pointerId!==drag?.id)return;
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>4)drag.axis=canRoll&&this.renderer&&Math.abs(dx)<Math.abs(dy)?'y':'x';
        if(drag.axis==='x')choose(e.clientX);
        if(drag.axis==='y')this.setAngle(drag.angle+dy*.018);
      };
      node.onpointerup=e=>{if(e.pointerId===drag?.id&&!drag.axis)choose(e.clientX);};
      node.onlostpointercapture=node.onpointercancel=()=>{drag=null;};
    };
    move(item.view,true);move(el.querySelector('.profile-graph'),false);
  }
  line(parent,points,kind){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
    const line=document.createElementNS(svg.namespaceURI,kind);
    line.setAttribute('points',points);line.setAttribute('vector-effect','non-scaling-stroke');
    svg.append(line);parent.append(svg);
  }
  setupScene(){
    const T=THREE;
    this.scene=new T.Scene();
    this.camera=new T.OrthographicCamera(-.5,.5,.36,-.36,.01,8);
    this.camera.position.z=2;
    this.scene.add(new T.HemisphereLight(0xfff4df,0x8ba098,1.42));
    for(const [color,power,pos] of [[0xfff2db,2.5,[-4,6,3]],[0xc6e4f6,.72,[3,-1,2]],[0xffedd0,1.4,[0,5,-4]]]){
      const light=new T.DirectionalLight(color,power);
      light.position.set(...pos);this.scene.add(light);
    }
    this.material=new T.MeshStandardMaterial({color:0xdecfb3,roughness:.89,side:T.DoubleSide});
    this.renderer.toneMapping=T.ACESFilmicToneMapping;
    this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    this.renderer.autoClear=false;
    for(const r of this.items){
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(r.data.positions,3));
      geo.setIndex(new T.BufferAttribute(r.data.indices,1));
      geo.computeVertexNormals();geo.center();
      r.mesh=new T.Mesh(geo,this.material);
      r.mesh.scale.setScalar(1/r.length);
    }
  }
  draw(){
    if(this.closed||!this.renderer||this.frame)return;
    this.frame=requestAnimationFrame(()=>{
      this.frame=null;
      if(this.closed||!this.renderer)return;
      const renderer=this.renderer,area=this.canvas.getBoundingClientRect();
      if(!area.width||!area.height)return;
      renderer.setSize(area.width,area.height,false);renderer.clear();
      for(const item of this.items){
        const box=item.view.getBoundingClientRect();
        renderer.setViewport(box.left-area.left,area.bottom-box.bottom,box.width,box.height);
        item.mesh.rotation.x=this.angle;
        this.scene.add(item.mesh);
        renderer.render(this.scene,this.camera);
        this.scene.remove(item.mesh);
      }
    });
  }
  setAngle(angle){
    this.angle=angle;
    for(const b of this.root.querySelectorAll('[data-angle]'))b.setAttribute('aria-pressed',String(Math.cos(angle-(+b.dataset.angle)*Math.PI/180)>.9999));
    this.draw();
  }
  setStation(percent){
    const n=this.station=Math.min(99,Math.max(1,percent));
    this.range.value=n;
    this.get('#profile-pos').textContent=n+'%';
    this.root.style.setProperty('--station',n+'%');
    this.replaceHash('#lab/profile?at='+n);
    for(const b of this.root.querySelectorAll('[data-station]'))b.setAttribute('aria-pressed',String(+b.dataset.station===n));
    const announcement=[];
    for(const item of this.items){
      const width=item.planes[n].percent;
      item.value.textContent=width==null?'无交点':width.toFixed(2)+'%';
      announcement.push(item.source.name+' '+item.value.textContent);
    }
    this.range.setAttribute('aria-valuetext','距前端 '+n+'%，截面宽长比，'+announcement.join('，'));
  }
  record(all){
    const table={columns:['标本','馆号与作者','距前端 (%)','宽长比 (%)','截面宽度（原文件单位）','全长（原文件单位）','原件链接'],data:[]};
    for(const item of this.items){
      for(let n=1;n<=99;n++){
        if(!all&&n!==this.station)continue;
        const {width,percent}=item.planes[n],s=item.source;
        table.data.push([s.name,s.source,n,percent??'无交点',width??'无交点',item.length,s.url]);
      }
    }
    return {kind:'对照',title:'三件鳄类扫描 · '+(all?'沿轴测量':'距前端 '+this.station+'%'),
      link:'#lab/profile?at='+this.station,origin:'比萨大学自然史博物馆 · Patrizia17 · CC BY-SA 4.0',
      url:'https://creativecommons.org/licenses/by-sa/4.0/',
      summary:'截面横向跨度除以扫描前后总长。模型经定向、减面，无实物长度标定。恒河鳄含张开的下颌，另外两件不含下颌。仅比较本次扫描，不能代表物种平均值。',table};
  }
  flat(){
    if(this.closed)return;
    this.renderer?.dispose();this.renderer=null;
    this.root.classList.add('profile-static');
    this.get('header .work-actions').hidden=true;
    this.get('.profile-tip').textContent='未启用三维预览。这里显示 99 个截面左右极值连成的背面轮廓，仍可调整截面和导出读数。';
  }
  dispose(){
    this.closed=true;
    cancelAnimationFrame(this.frame);
    this.resize?.disconnect();
    for(const r of this.items||[])r.mesh?.geometry.dispose();
    this.material?.dispose();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
  }
}
