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
    const page=await browser.newPage({offline:true,viewport:{width:1366,height:768}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(60000);
    await page.goto(entry);
    await page.waitForFunction(()=>document.body.dataset.ready==='true');
    await page.evaluate(()=>{
      const draw=MorphologyViewer.prototype.draw;
      MorphologyViewer.prototype.draw=function(){
        if(this.canvas.id==='scene')window.v=this;
        return draw.call(this);
      };
      location.hash='#observe/perch';
    });
    await page.waitForFunction(()=>window.v?.current?.id==='perch'&&document.querySelector('#viewer').getAttribute('aria-busy')==='false');
    const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
    const waitNote=async()=>{
      await page.waitForSelector('#model-measure-body:visible');
      await settle();
    };
    const click=async selector=>{await page.click(selector);await settle();};
    const drag=async dx=>{
      await page.mouse.move(570,430);await page.mouse.down();
      await page.mouse.move(570+dx,430,{steps:3});await page.mouse.up();await settle();
    };
    const anchor=()=>page.evaluate(()=>v.anchor?.toArray());
    const bladder=async cut=>{
      // Aim off-centre so replacing a hit with the bounding-box centre fails.
      const point=await page.evaluate(cut=>{
        const mesh=cut?v.section.children.find(m=>m.isMesh&&m.userData.part==='bladder')
          :v.current.entries.find(e=>e.part==='bladder').mesh;
        if(!mesh)throw Error('Bladder mesh or section cap missing');
        const box=new THREE.Box3().setFromObject(mesh);
        const q=box.getCenter(new THREE.Vector3());
        q.x+=(box.max.x-box.min.x)*.14;
        q.project(v.camera);
        return [(1+q.x)*innerWidth/2,(1-q.y)*innerHeight/2];
      },cut);
      await page.mouse.click(...point);await waitNote();
      assert.equal(await page.inputValue('#model-measure-parts'),'bladder');
      assert.equal(await page.isVisible('#tag'),true,'selected bladder should be visible');
      const hit=await anchor();
      assert.ok(hit&&hit.every(Number.isFinite),'missing pin');
      return hit;
    };
    await click('#tools-toggle');
    await page.selectOption('#part-select','eye');await waitNote();
    assert.equal(await page.inputValue('#model-measure-parts'),'eye');
    const eye=await page.evaluate(()=>{
      const shown=!document.querySelector('#tag').hidden;
      const meshes=v.current.entries.filter(e=>e.part==='eye').map(e=>e.mesh);
      // A pair's combined centre is in the head, in neither eye.
      const onEye=!!v.anchor&&meshes.some(m=>new THREE.Box3().setFromObject(m).expandByScalar(1e-5).containsPoint(v.anchor));
      return {shown,hasAnchor:!!v.anchor,onEye};
    });
    assert.ok(eye.onEye||(!eye.shown&&!eye.hasAnchor),'directory pin in the gap between eyes');
    await click('#dismiss-detail');
    await click('[data-mode=inner]');
    await page.evaluate(()=>{v.azimuth=0;v.elevation=0;v.draw();});
    const first=await bladder(false);
    await click('#focus');
    assert.deepEqual(await anchor(),first,'focus replaced the internal hit');
    await drag(-32);
    assert.deepEqual(await anchor(),first,'rotating moved the internal hit');
    await drag(32);
    await click('#isolate');
    assert.ok(await page.evaluate(()=>v.isolated));
    // Focus down the long axis and turn broadside again. Use the actual
    // mesh vertices, independently of the viewer's framing samples.
    await drag(-196);await click('#focus');
    const checkFit=async()=>{
      const outside=await page.evaluate(()=>{
        const mesh=v.current.entries.find(e=>e.part==='bladder').mesh;
        const pos=mesh.geometry.getAttribute('position'),q=new THREE.Vector3();
        const panels=[...document.querySelectorAll('#part-detail,#dock > *')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
        for(let i=0;i<pos.count;i++){
          q.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).project(v.camera);
          const x=(1+q.x)*innerWidth/2,y=(1-q.y)*innerHeight/2;
          if(Math.abs(q.z)>1||x<0||x>innerWidth||y<0||y>innerHeight||
             panels.some(r=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom))return {x,y,z:q.z,azimuth:v.azimuth};
        }
        return null;
      });
      assert.equal(outside,null,'isolated bladder clipped or covered '+JSON.stringify(outside));
    };
    await checkFit();await drag(196);await checkFit();
    await click('#isolate');await click('#dismiss-detail');
    await click('[data-mode=section]');
    await page.evaluate(()=>{v.azimuth=0;v.elevation=0;v.draw();});
    const depth=await page.inputValue('#slice');
    const cap=await bladder(true);
    assert.ok(await page.evaluate(z=>Math.abs(z-v.cutZ)<1e-5,cap[2]),'expected a cap hit');
    await page.locator('#slice').fill('87');await settle();
    assert.ok(await page.evaluate(z=>v.cutZ<z,cap[2]));
    assert.equal(await page.isVisible('#tag'),false,'pin remained after clipping away its point');
    await page.locator('#slice').fill(depth);await settle();
    assert.equal(await page.isVisible('#tag'),true,'pin missing after restoring the original depth');
    assert.deepEqual(await anchor(),cap);
    assert.deepEqual(errors,[]);
    console.log('PASS directory eyes, internal pick, isolated bladder rotation and restored section cap.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
