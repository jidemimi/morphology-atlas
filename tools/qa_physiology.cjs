/* Offline WebGL tests for illustrative motion, unmodified base meshes, and idle rendering. */
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
function loadPlaywright(){
  for(const lib of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(lib);}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH.');
}
async function verify(browser){
  const page=await browser.newPage({offline:true,viewport:{width:1240,height:820},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
  page.setDefaultTimeout(50000);
  await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href);
  await page.evaluate(()=>{
    const proto=MorphologyViewer.prototype,select=proto.select;
    proto.select=function(...args){if(this.canvas.id==='scene')window.exhibit=this;return select.apply(this,args);};
  });
  const species=['human','mouse','dog','cat','horse','cow','hedgehog','bat','rabbit'];
  for(const id of species){
    if(id==='mouse')await page.setViewportSize({width:390,height:844});
    if(id==='dog')await page.setViewportSize({width:1140,height:760});
    await page.evaluate(id=>{location.hash='#observe/'+id+'/heart';},id);
    await page.waitForFunction(id=>window.exhibit?.current?.id===id&&exhibit.part==='heart',id);
    for(const part of ['heart',id==='human'?'lung':'lungs']){
      if(part!=='heart'){
        await page.selectOption(id==='mouse'?'#mouse-measure-parts':'#model-measure-parts',part);
      }
      await page.waitForFunction(key=>exhibit.part===key,part);
      await page.evaluate(()=>{
        window.original=exhibit.current.entries.filter(e=>e.part===exhibit.part).map(e=>[e.mesh,e.mesh.geometry,e.mesh.geometry.attributes.position.version]);
      });
      await page.click('#physio-open');
      assert.equal(await page.textContent('#physio-play'),'播放');
      await page.click('#physio-first');
      const pose=await page.evaluate(()=>{
        const f=exhibit.physiology;
        const moves=f.stage.children.some(m=>{
          const g=m.geometry,attr=g.attributes.position.array,target=g.morphAttributes.position[0].array;
          return m.morphTargetInfluences[0]>.99&&target.some((v,i)=>Math.abs(v-attr[i])>1e-5);
        });
        const fits=document.getElementById('part-detail');
        return [moves,fits.scrollWidth<=fits.clientWidth+1,exhibit.current.root.visible];
      });
      assert.deepEqual(pose,[true,true,true],id+'/'+part);
      await page.click('#physio-second');
      await page.waitForFunction(()=>exhibit.physiology.stage.children.every(m=>m.morphTargetInfluences[0]===0));
      if(id==='human'&&part==='heart'){
        await page.selectOption('#physio-speed','2');
        await page.click('#physio-play');
        await page.waitForFunction(()=>exhibit.physiology.t>0&&exhibit.physiology.t<1);
        await page.click('#physio-play');
        await page.waitForFunction(()=>exhibit.frameId===null&&!exhibit.dirty);
      }
      await page.click('#physio-stop');
      assert.equal(await page.evaluate(()=>!exhibit.physiology.stage&&original.every(([mesh,g,n])=>
        mesh.geometry===g&&g.attributes.position.version===n)&&!document.querySelector('#part-detail').classList.contains('in-physiology')),true);
    }
    console.log('PASS',id,'heart and lungs');
  }
  await page.click('#physio-open');
  await page.click('[data-mode=section]');
  assert.equal(await page.evaluate(()=>!exhibit.physiology.stage&&exhibit.mode==='section'),true);
  await page.click('#physio-open');
  await page.click('#physio-stop');
  assert.equal(await page.evaluate(()=>exhibit.mode==='section'&&exhibit.isolated),true);
  await page.click('#physio-open');
  await page.click('#leave');
  await page.waitForFunction(()=>!exhibit.physiology.stage&&exhibit.frameId===null);
  assert.deepEqual(errors,[]);
  console.log('PASS · '+species.length+' mammals, desktop, narrow screen, pause, section restore, idle renderer, no external requests');
}
(async()=>{
  const chrome=process.env.CHROME_PATH||(process.platform==='win32'?path.join(process.env.ProgramFiles,'Google/Chrome/Application/chrome.exe'):null);
  const browser=await loadPlaywright().chromium.launch({...(chrome&&fs.existsSync(chrome)?{executablePath:chrome}:{}),
    args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{await verify(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
