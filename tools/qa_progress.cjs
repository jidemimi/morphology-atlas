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
    await page.goto(entry);
    await page.evaluate(()=>localStorage.setItem('morpho-atlas.trails.v1',JSON.stringify({cow:2,cat:99,unknown:1})));
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>AtlasLearning.table().slice(1).map(row=>row.slice(2,8))),[['荷斯坦奶牛','探索中',0,0,2,2]]);
    await page.goto(entry+'#observe/mushroom/trail');
    await page.waitForSelector('#scene:visible');
    await page.waitForSelector('.trail-go[data-target=cap]');
    // Use an actual pointer click. Locate an uncovered part of the cap in the
    // initial camera framing without calling any progress or selection helpers.
    for(const [x,y] of [[600,315],[620,345],[710,320],[680,265],[740,375],[590,395],[650,215]]){
      await page.mouse.click(x,y);
      if(await page.evaluate(()=>atlasDemo.state().part==='cap'))break;
    }
    assert.equal(await page.evaluate(()=>atlasDemo.state().part),'cap');
    assert.equal(await page.evaluate(()=>AtlasLearning.marks('mushroom')),'i');
    await page.click('[data-target=gills]');
    assert.equal(await page.evaluate(()=>AtlasLearning.marks('mushroom')),'ia');
    await page.reload();
    await page.waitForSelector('[data-target=hymenium]');
    await page.click('[data-target=hymenium]');
    assert.equal(await page.evaluate(()=>AtlasLearning.marks('mushroom')),'iaa');
    assert.equal(await page.evaluate(()=>AtlasLearning.marks('cow')),'uu');
    await page.goto(entry+'#quiz');
    await page.click('#quiz-log');
    assert.match(await page.innerText('.learn-metrics'),/完整配对\s*0 轮/);
    await page.click('.learning-dialog .explore-close');
    await page.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage unavailable');}});});
    await page.reload();await page.click('#quiz-log');
    assert.match(await page.innerText('.learning-dialog'),/未能保存|暂存/);
    console.log('PASS old progress marked unknown, pointer vs hint, reload, no fake learning pairs and storage fallback');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
