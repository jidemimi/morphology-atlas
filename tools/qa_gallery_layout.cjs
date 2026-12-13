const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.dirname(__dirname);
function playwright(){
  for(const id of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(id);}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH');
}
(async()=>{
  const chrome=process.env.CHROME_PATH||path.join(process.env.ProgramFiles||'','Google/Chrome/Application/chrome.exe');
  const browser=await playwright().chromium.launch({...(fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const entry=pathToFileURL(path.join(root,'dist','index.html')).href;
    const page=await browser.newPage({offline:true,viewport:{width:1260,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(60000);
    const fast=process.argv.includes('--fast'),shots=process.argv.includes('--shots');
    const dir=path.join(root,'.qa');fs.mkdirSync(dir,{recursive:true});
    const log=path.join(dir,process.argv.some(s=>s.startsWith('--only='))?'gallery-sample.json':'gallery-layout.json');
    await page.goto(entry);
    await page.waitForFunction(()=>document.body.dataset.ready==='true');
    const ids=await page.evaluate(()=>[...document.querySelectorAll('.spec-card')].map(c=>c.dataset.species));
    assert.equal(new Set(ids).size,35);
    await page.evaluate(()=>{
      // Execute all real camera and hit-test code. Skip GPU submission during
      // the projection sweep, then render the inspected pose with WebGL.
      const proto=MorphologyViewer.prototype,draw=proto.draw;
      proto.draw=function(){
        if(this.canvas.id!=='scene')return draw.call(this);
        window.v=this;
        const render=this.renderer.render;
        if(!window.submitGPU)this.renderer.render=scene=>scene.updateMatrixWorld(true);
        try{return draw.call(this);}finally{this.renderer.render=render;}
      };
      window.el=id=>document.getElementById(id);
      window.xy=p=>{const q=p.clone().project(v.camera);return [(q.x+1)*innerWidth/2,(1-q.y)*innerHeight/2,q.z];};
      window.orbit=(a,e,factor=1)=>{
        const angles=v.angles(v.current.id);
        v.azimuth=angles.azimuth+a;v.elevation=Math.max(-1.49,Math.min(1.49,angles.elevation+e));
        if(!v.isolated&&!v.focusedPart&&!v.muzzleFrame)v.distance=v.fullFrame().distance*factor;
        v.reframeSelection();v.draw();
      };
      window.choosePoint=()=>{
        v.reset();v.draw();
        const points=v.current.points,step=Math.max(1,Math.floor(points.length/250));
        const candidates=[];
        // Rank samples in the original catalogue orientation. A change in
        // framing must not silently replace a leg with the centre of the body.
        const ref=v.camera.clone(),phone=innerWidth<=680&&innerHeight>innerWidth;
        ref.zoom=1;
        ref.setViewOffset(innerWidth,innerHeight,phone?0:-innerWidth*.065,
          phone?-innerHeight*Math.min(.15,Math.max(.11,110/innerHeight)):0,innerWidth,innerHeight);
        for(let i=0;i<points.length;i+=step){
          const [x,y]=xy(points[i]);
          const q=points[i].clone().project(ref);
          if(document.elementFromPoint(x,y)===v.canvas)candidates.push([x,y,Math.abs((1-q.y)/2-.52)+Math.abs((1+q.x)/2-.37)]);
        }
        candidates.sort((a,b)=>a[2]-b[2]);
        for(const [x,y] of candidates.slice(0,45)){
          v.pick(x,y);
          if(v.part&&v.anchor)return v.part;
        }
        throw Error('No pick on '+v.current.id);
      };
      window.inspectPose=(kind,points,checkPin,checkBody)=>{
        const tag=el('tag'),note=el('part-detail');
        const traps=Array.from(el('dock').children,e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
        if(!note.hidden)traps.push(note.getBoundingClientRect());
        const inPanel=(x,y)=>traps.some(r=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom);
        const out=(x,y,z)=>x<0||x>innerWidth||y<0||y>innerHeight||z>1||z< -1;
        const issues=[];
        if(checkBody){
          let clipped=0,obscured=0;
          const mat=new THREE.Matrix4().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse);
          const q=new THREE.Vector3();
          for(const p of points){
            q.copy(p).applyMatrix4(mat);
            const x=(q.x+1)*innerWidth/2,y=(1-q.y)*innerHeight/2;
            if(out(x,y,q.z))clipped++;
            if(inPanel(x,y))obscured++;
          }
          if(clipped)issues.push('cropped');
          if(obscured)issues.push('covered');
        }
        let visible=null;
        if(checkPin){
          if(!v.anchor)issues.push('lost');
          else{
            const [x,y,z]=xy(v.anchor),covered=v.anchorBlocked();
            visible=!covered;
            if(!covered){
              if(out(x,y,z)||inPanel(x,y))issues.push('point');
              if(tag.hidden)issues.push('missing');
            }else if(!tag.hidden||el('return-to-pick').hidden)issues.push('back');
            if(!tag.hidden){
              const r=tag.getBoundingClientRect(),dot=getComputedStyle(tag,'::before');
              const d=Math.hypot(r.x+tag.clientLeft+parseFloat(dot.left)-x,r.y+tag.clientTop+parseFloat(dot.top)-y);
              if(!(d<1))issues.push('drift');
              if(traps.some(t=>r.left<t.right&&r.right>t.left&&r.top<t.bottom&&r.bottom>t.top))issues.push('tag');
            }
          }
        }
        const extra=issues.length?{at:v.anchor&&xy(v.anchor),traps:traps.map(t=>[t.left,t.top,t.right,t.bottom].map(Math.round))}:null;
        return {kind,issues,visible,extra};
      };
      window.checkGallery=()=>{
        const result=[],points=v.current.points;
        const take=(name,pts,pin,body)=>result.push(inspectPose(name,pts,pin,body));
        const angles=[[0,0],[.8,.4],[Math.PI/2,-.32],[Math.PI,0],[-.55,.95]];
        const current=v.anchor.clone();
        for(const [i,[a,e]] of angles.entries()){
          orbit(a,e);take('whole'+i,points,true,true);
          if(i===0&&el('tag').hidden)throw Error(v.current.id+' first hit hidden');
          orbit(a,e,.91);take('wheel'+i,points,true,true);
          orbit(a,e,.48);take('zoom'+i,points,true,false);
          if(!v.anchor.equals(current))throw Error('Anchor moved '+v.current.id);
        }
        orbit(0,0);el('focus').click();v.draw();
        const subset=[];
        for(const e of v.current.entries){
          if(!e.mesh.visible||!v.matchesPart(v.part,e.part))continue;
          const pos=e.mesh.geometry.getAttribute('position');
          if(e.mesh.isInstancedMesh){
            const b=new THREE.Box3().setFromObject(e.mesh);
            for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])subset.push(new THREE.Vector3(x,y,z));
          }else for(let i=0;i<pos.count;i+=Math.max(1,Math.floor(pos.count/300)))subset.push(new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(e.mesh.matrixWorld));
        }
        for(const [i,[a,e]] of angles.entries()){
          orbit(a,e);take('focus'+i,subset,true,true);
          v.zoom(.91);v.draw();take('focusWheel'+i,subset,true,true);v.zoom(1/.91);
        }
        el('isolate').click();v.draw();
        for(const [i,[a,e]] of angles.entries()){
          orbit(a,e);take('solo'+i,subset,false,true);
          v.zoom(.91);v.draw();take('soloWheel'+i,subset,false,true);v.zoom(1/.91);
        }
        el('isolate').click();v.draw();
        take('restored',points,true,true);
        if(!v.anchor?.equals(current))throw Error(v.current.id+' lost surface point after isolation');
        if(!el('return-to-pick').hidden){
          el('return-to-pick').click();v.draw();
          if(el('tag').hidden||!v.anchor.equals(current))throw Error(v.current.id+' could not restore the selected surface');
        }
        return result;
      };
    });
    const all=[];
    const only=process.argv.find(s=>s.startsWith('--only='))?.slice(7).split(',');
    for(const id of ids.filter(s=>!only||only.includes(s))){
      await page.setViewportSize({width:1366,height:768});
      await page.evaluate(async id=>{await atlasDemo.select(id);},id);
      await page.waitForFunction(id=>window.v?.current?.id===id&&!el('scene').hidden&&el('viewer').getAttribute('aria-busy')==='false',id);
      const rec={id,name:await page.textContent('#spec-name'),runs:[]};
      for(const [width,height] of [[1366,768],[390,844],[844,390]]){
        await page.setViewportSize({width,height});
        const {part,plain}=await page.evaluate(()=>{
          if(!el('part-detail').hidden)el('dismiss-detail').click();
          v.syncSize();v.reset();
          const plain=[[0,0],[.8,.4],[Math.PI/2,-.32],[Math.PI,0],[-.55,.95]].map(([a,e],i)=>{
            orbit(a,e);return inspectPose('plain'+i,v.current.points,false,true);
          });
          return {part:choosePoint(),plain};
        });
        await page.waitForFunction(()=>!el('part-detail').hidden&&!document.querySelector('#part-detail [aria-busy=true]'));
        const poses=await page.evaluate(()=>checkGallery());
        rec.runs.push({width,height,part,poses:[...plain,...poses]});
        if(!fast&&width===1366){
          await page.evaluate(()=>{
            document.activeElement.blur();orbit(0,0,.91);window.submitGPU=true;
            try{v.draw();}finally{window.submitGPU=false;}
          });
          if(shots)await page.screenshot({path:path.join(dir,'gallery-'+id+'.jpg'),quality:86});
        }
      }
      all.push(rec);
      const failing=rec.runs.flatMap(r=>r.poses.filter(p=>p.issues.length));
      console.log(id,rec.runs[0].part,failing.length,[...new Set(failing.flatMap(p=>p.issues))].join(','));
      fs.writeFileSync(log,JSON.stringify(all));
    }
    const poses=all.flatMap(r=>r.runs.flatMap(s=>s.poses));
    const failures=poses.filter(p=>p.issues.length);
    console.log('Specimens',all.length,'poses',poses.length,'failed',failures.length);
    assert.equal(failures.length,0,'See '+log);
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
