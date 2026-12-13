/* Teaching animation only. Build a temporary world-space surface for display.
   Neither the anatomical meshes nor their fixed measurements are updated. */
window.AtlasPhysiology=class AtlasPhysiology{
  constructor(view){
    this.view=view;
    this.detail=document.getElementById('part-detail');
    const box=this.box=document.createElement('section');
    box.id='physiology';box.hidden=true;box.setAttribute('aria-label','生理过程演示');
    box.innerHTML=`
      <button type="button" id="physio-open" aria-controls="physio-lesson" aria-expanded="false">
        <svg width="22" height="18" viewBox="0 0 22 18" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M0 10h5l2.5-7 4 12 3-8 2 3H22"/></svg>
        <strong></strong><span>三维示意 ›</span>
      </button>
      <div id="physio-lesson" hidden>
        <div class="physio-head"><strong></strong><button type="button" id="physio-stop">结束演示</button></div>
        <div class="physio-info"><b></b><span></span></div>
        <div class="physio-time">
          <svg viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true">
            <path class="physio-area"/><path class="physio-curve"/><line y1="0" y2="36"/>
          </svg>
          <input id="physio-time" type="range" min="0" max="1000" step="1" value="0" aria-label="演示进度，拖动可暂停并逐帧观察">
        </div>
        <div class="physio-actions">
          <button type="button" id="physio-play">暂停</button>
          <button type="button" id="physio-first"></button><button type="button" id="physio-second"></button>
          <select aria-label="演示速度" id="physio-speed">
            <option value=".5">0.5 倍</option><option value="1" selected>1 倍</option><option value="2">2 倍</option>
          </select>
        </div>
        <p>教学慢放 · 曲线仅示意形变程度。<a href="#" target="_blank" rel="noopener noreferrer">原理 ↗</a></p>
      </div>`;
    this.detail.querySelector('.detail-title').after(box);
    const get=id=>box.querySelector('#physio-'+id);
    this.lesson=get('lesson');this.open=get('open');this.play=get('play');
    this.line=box.querySelector('line');this.slider=get('time');this.speed=get('speed');
    this.first=get('first');this.second=get('second');
    this.open.onclick=()=>this.start();
    this.play.onclick=()=>this.setPlaying(!this.playing);
    this.slider.oninput=()=>this.seek(Number(this.slider.value)/1000);
    this.first.onclick=()=>this.seek(this.peak);
    this.second.onclick=()=>this.seek(1);
    get('stop').onclick=()=>this.stop(true);
  }
  sync(){
    const {current,part,isolated,mode}=this.view;
    if(this.stage&&(!isolated||mode==='section'||this.part!==part))this.stop();
    const cardiac=part==='heart';
    const supported=['human','mouse','cat','dog','horse','cow','rabbit','hedgehog','bat'].includes(current?.id);
    this.box.hidden=!(supported&&(cardiac||part==='lung'||part==='lungs'));
    if(this.box.hidden)return;
    this.open.querySelector('strong').textContent=cardiac?'观察心搏':'观察呼吸';
  }
  start(){
    const v=this.view;
    if(this.stage||this.box.hidden||!v.current||!v.part)return;
    this.part=v.part;
    this.original={isolated:v.isolated,section:v.mode==='section',center:v.center.clone(),distance:v.distance};
    if(!v.isolated)document.getElementById('isolate').click();
    if(v.mode==='section')document.getElementById('section-part').click();
    this.cardiac=this.part==='heart';
    this.peak=this.cardiac ? .35 : .42;
    this.period=this.cardiac?4200:6400;
    this.makeStage();
    this.open.hidden=true;this.open.setAttribute('aria-expanded','true');this.lesson.hidden=false;
    this.detail.classList.add('in-physiology');this.detail.scrollTop=0;
    this.box.querySelector('.physio-head strong').textContent=this.cardiac?'心室活动示意':'平静呼吸示意';
    this.first.textContent=this.cardiac?'收缩末':'吸气末';
    this.second.textContent=this.cardiac?'舒张末':'呼气末';
    this.box.querySelector('a').href='https://www.nhlbi.nih.gov/health/'+(this.cardiac?'heart/blood-flow':'lungs/breathing-benefits');
    this.box.querySelector('a').title='美国国家心肺血液研究所 · 人体生理科普';
    this.info=this.box.querySelector('.physio-info');
    const curve=Array.from({length:101},(_,i)=>[i*3,(32-this.amount(i/100)*27).toFixed(2)].join(' ')).join('L');
    this.box.querySelector('.physio-curve').setAttribute('d','M'+curve);
    this.box.querySelector('.physio-area').setAttribute('d','M'+curve+'L300 36H0Z');
    this.speed.value='1';this.activeStep=-1;
    this.setTime(0);this.setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    v.focus();this.play.focus({preventScroll:true});
  }
  setPlaying(on){
    this.playing=on;this.lastTime=null;this.play.textContent=on?'暂停':'播放';
    this.view.dirty=true;
  }
  amount(t){
    const u=t<=this.peak?t/this.peak:(1-t)/(1-this.peak);
    return .5-.5*Math.cos(Math.PI*u);
  }
  advance(now){
    const delta=this.lastTime===null?0:now-this.lastTime;
    this.lastTime=now;
    this.setTime((this.t+Math.max(0,Math.min(150,delta))*Number(this.speed.value)/this.period)%1);
  }
  seek(t){this.setPlaying(false);this.setTime(t);}
  setTime(t){
    this.t=t;
    const weight=this.amount(t);
    for(const m of this.stage.children)m.morphTargetInfluences[0]=weight;
    this.slider.value=String(Math.round(t*1000));
    const x=(300*t).toFixed(1);
    this.line.setAttribute('x1',x);this.line.setAttribute('x2',x);
    const step=t<=this.peak?0:1;
    if(step!==this.activeStep){
      this.activeStep=step;
      const [name,explain]=(this.cardiac
        ?[['收缩','心室收缩，将血液分别泵向肺和全身。'],['舒张','心室舒张，血液从心房流入心室。']]
        :[['吸气','膈肌收缩，胸腔扩大，空气进入肺内。'],['呼气','膈肌放松，肺弹性回缩，空气排出。']])[step];
      this.info.querySelector('b').textContent=name;this.info.querySelector('span').textContent=explain;
      this.slider.setAttribute('aria-valuetext',name);
    }
  }
  stop(restore=false){
    if(!this.stage)return;
    this.playing=false;
    this.stage.removeFromParent();
    for(const m of this.stage.children){m.geometry.dispose();m.material.dispose();}
    this.stage=null;this.bounds=null;
    this.open.hidden=false;this.open.setAttribute('aria-expanded','false');this.lesson.hidden=true;
    this.detail.classList.remove('in-physiology');
    const v=this.view;
    if(restore){
      if(this.original.section&&v.mode!=='section')document.getElementById('section-part').click();
      if(!this.original.isolated&&v.isolated)document.getElementById('isolate').click();
      if(this.original.isolated)v.focus();
      else{v.center.copy(this.original.center);v.distance=this.original.distance;}
      this.detail.scrollTop=0;this.open.focus({preventScroll:true});
    }
    v.dirty=true;
  }
  makeStage(){
    const v=this.view,T=v.T,id=v.current.id;
    const upright=id==='human'||id==='bat';
    const entries=v.current.entries.filter(e=>e.part===this.part&&e.mesh.visible);
    v.current.root.updateMatrixWorld(true);
    // In composite labels the first heart surface is myocardium. The large
    // vessels use the same spatial displacement near the base, fading distally.
    const box=this.cardiac?new T.Box3().setFromObject(entries[0].mesh):v.boundsFor(this.part).clone();
    const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3());
    this.bounds=box.clone().expandByVector(s.clone().multiplyScalar(this.cardiac ? .19 : .16));
    this.stage=new T.Group();
    const p=new T.Vector3(),clamp=x=>Math.min(1,Math.max(0,x));
    for(const {mesh} of entries){
      const g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
      const original=g.attributes.position;
      const target=original.clone();
      for(let i=0;i<original.count;i++){
        p.fromBufferAttribute(original,i);
        const x=p.x-c.x,y=p.y-c.y,z=p.z-c.z;
        if(this.cardiac){
          // Weight the ventricular region more than the base. Preserve the
          // vascular attachment by fading to zero outside the cardiac body.
          const level=clamp(.73-y/s.y);
          const inside=clamp((.87-Math.hypot(x/s.x,y/s.y,z/s.z))/.28);
          const f=inside*level;
          const angle=.13*f,cos=Math.cos(angle),sin=Math.sin(angle);
          p.x=c.x+(x*cos-z*sin)*(1-.16*f);
          p.z=c.z+(z*cos+x*sin)*(1-.14*f);
          p.y+=f*(.22*s.y-y)*.105;
        }else{
          // Use one continuous displacement field across lobes. Displace
          // basal vertices towards the diaphragm and leave the apex steadier.
          const depth=clamp(.5+(upright?-y/s.y:x/s.x));
          const basal=.24+.76*depth;
          if(upright){
            p.y-=s.y*.115*depth*basal;
            p.x+=x*.104*basal;
          }else{
            p.x+=s.x*.105*depth*basal;
            p.y+=(y-.2*s.y)*.105*basal;
          }
          p.z+=z*.115*basal;
        }
        target.setXYZ(i,p.x,p.y,p.z);
      }
      const expanded=new T.BufferGeometry();
      expanded.setIndex(g.index);expanded.setAttribute('position',target);expanded.computeVertexNormals();
      g.morphAttributes.position=[target];
      g.morphAttributes.normal=[expanded.attributes.normal];
      g.computeBoundingSphere();
      this.stage.add(new T.Mesh(g,mesh.material.clone()));
    }
    v.scene.add(this.stage);
  }
};
