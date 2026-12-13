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
    await page.setViewportSize({width:1650,height:905});
    await page.goto(entry);
    await page.waitForFunction(()=>document.body.dataset.ready==='true');
    await page.evaluate(()=>{
      const original=MorphologyViewer.prototype.draw;
      MorphologyViewer.prototype.draw=function(){
        if(this.canvas.id==='scene')window.testView=this;
        return original.call(this);
      };
      location.hash='#observe/perch';
    });
    await page.waitForFunction(()=>window.testView?.current?.id==='perch'&&document.querySelector('#viewer').getAttribute('aria-busy')==='false');
    const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
    const read=()=>page.evaluate(()=>{
      const v=window.testView;
      const bounds=id=>{
        const {left,top,right,bottom}=document.getElementById(id).getBoundingClientRect();
        return {left,top,right,bottom};
      };
      const dock=Array.from(document.querySelectorAll('#dock > *'),el=>el.getBoundingClientRect().toJSON()).filter(r=>r.height);
      const model={left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
      let hitsDock=false;
      for(const p of v.current.points){
        const q=p.clone().project(v.camera);
        const x=(1+q.x)*innerWidth/2,y=(1-q.y)*innerHeight/2;
        if(dock.some(row=>x>=row.left&&x<=row.right&&y>=row.top&&y<=row.bottom))hitsDock=true;
        model.left=Math.min(model.left,x);model.right=Math.max(model.right,x);
        model.top=Math.min(model.top,y);model.bottom=Math.max(model.bottom,y);
      }
      return {model,tag:bounds('tag'),note:bounds('part-detail'),dock,hitsDock,azimuth:v.azimuth,
        elevation:v.elevation,distance:v.distance,width:innerWidth,height:innerHeight};
    });
    const clear=(a,b)=>a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;
    const checkView=async(name)=>{
      await settle();
      const state=await read(),{note,model,tag,dock,width,height}=state;
      const detail=JSON.stringify(state);
      assert.ok(note.right>note.left&&tag.right>tag.left,detail);
      assert.ok(!state.hitsDock&&dock.every(row=>clear(tag,row)),detail);
      for(const rect of [model,tag]){
        assert.ok(clear(rect,note),detail);
        assert.ok(rect.left>=0&&rect.top>=0&&rect.right<=width&&rect.bottom<=height,detail);
      }
      if(name&&process.argv.includes('--shots')){
        fs.mkdirSync(path.join(root,'.qa'),{recursive:true});
        await page.screenshot({path:path.join(root,'.qa',name+'.jpg'),quality:94});
      }
    };
    await page.evaluate(()=>{testView.azimuth+=Math.PI;testView.draw();});
    const before=await read();
    // A real pointer click near the snout, facing right as in the reported overlap.
    await page.mouse.click(before.model.right-6,before.model.top+.562*(before.model.bottom-before.model.top));
    await page.waitForSelector('#model-measure-body:visible');
    assert.equal(await page.inputValue('#model-measure-parts'),'skin');
    const layer=()=>page.inputValue('#model-slice');
    const jump=()=>page.click('#model-slice-jump button');
    const first=await layer();
    assert.equal(first,'1');
    await checkView('perch-right-after');
    await jump();
    assert.equal(await layer(),'23');
    await checkView('perch-peak');
    await page.click('[data-model-layer=after]');
    assert.equal(await layer(),'23');
    await jump();
    assert.equal(await layer(),first);
    assert.equal(await page.getAttribute('#model-slice-image','data-layer'),'after');
    await page.locator('#model-slice').fill('12');
    await jump();assert.equal(await layer(),'23');
    await page.click('[data-model-layer=before]');
    await page.locator('#scene').press('=');
    await settle();
    const zoomed=await read();
    assert.ok(zoomed.distance<before.distance);
    assert.ok(zoomed.tag.right>zoomed.tag.left&&clear(zoomed.tag,zoomed.note));
    const hit=await page.evaluate(()=>{
      const p=testView.anchor.clone().project(testView.camera);
      return {x:(1+p.x)*innerWidth/2,y:(1-p.y)*innerHeight/2};
    });
    assert.ok(hit.x>0&&hit.x<zoomed.note.left&&hit.y>0&&hit.y<zoomed.height,JSON.stringify(hit));
    await page.locator('#scene').press('-');
    await page.locator('#scene').press('ArrowRight');
    await checkView();
    await page.locator('#scene').press('ArrowLeft');
    for(const [width,height] of [[390,844],[844,390],[1366,768],[768,1024],[1650,905]]){
      await page.setViewportSize({width,height});
      await checkView('perch-'+width);
      assert.equal(await layer(),'23');
    }
    await page.click('#dismiss-detail');
    await settle();
    const after=await read();
    for(const prop of ['azimuth','elevation','distance'])assert.ok(Math.abs(after[prop]-before[prop])<1e-6,prop);
    for(const prop of Object.keys(before.model))assert.ok(Math.abs(after.model[prop]-before.model[prop])<1,prop);
    assert.equal(await page.isVisible('#tag'),false);
    console.log('Offline perch: snout pick, layer 1 ↔ 23, mesh toggle, zoom, rotation, five viewports and original orbit passed.');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
