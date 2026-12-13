/* Offline regression for disconnected open surfaces and two-way heat maps. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.dirname(__dirname);
const entry=pathToFileURL(path.join(root,'dist','index.html')).href+'#lab/scans/dolphin';
function playwright(){
  if(process.env.PLAYWRIGHT_PATH)return require(process.env.PLAYWRIGHT_PATH);
  try{return require('playwright');}
  catch{return require(path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
}
async function synthetic(page){
  const result=await page.evaluate(async()=>{
    // The first three triangles are joined through a bridge. The last is
    // disjoint. Drop it and the bridge: two groups remain, but both changed.
    const mesh={
      positions:new Float32Array([0,0,0, 1,0,0, 0,1,0, 1,1,0, 0,2,0, 1,2,0, 0,3,0, 8,0,0, 9,0,0, 8,1,0]),
      indices:new Uint32Array([0,1,2, 2,3,4, 4,5,6, 7,8,9])
    };
    const saved=window.createLabSimplifier;
    let rows;
    try{
      // A controlled output tests loss + split and merge independently
      // of changes to the bundled simplifier's collapse priorities.
      window.createLabSimplifier=()=>({
        supported:true,ready:Promise.resolve(),
        simplify:(_indices,_positions,_stride,n)=>[new Uint32Array(n===6?[0,1,2,4,5,6]:[0,2,7])]
      });
      rows=await LabGeometry.analyze(mesh,[100,50,25]).promise;
    }finally{window.createLabSimplifier=saved;}
    const [base,part]=rows;
    const [left,right]=await LabGeometry.heat(base,part).promise;
    const same=await LabGeometry.heat(base,base).promise;
    const unknown={...base,components:undefined};
    const report=rows.map(r=>[r.components,r.missing,r.missingFaces,r.split,r.merged,r.marks.length]);
    return {report,left:[...left],right:[...right],same:same.every(a=>a.every(n=>n===0)),
      best:LabComparison.metrics(rows,100).best?.target,
      unchecked:!!LabComparison.metrics([unknown],100).best};
  });
  assert.deepEqual(result.report,[[2,0,0,0,0,0],[2,1,1,1,0,1],[1,0,0,0,1,0]]);
  assert.equal(result.best,100);assert.equal(result.unchecked,false);
  assert.equal(result.left.length,4);assert.ok(result.left[3]>7);
  assert.deepEqual(result.right,[0,0]);assert.equal(result.same,true);
}
async function check(browser,noGL){
  const page=await browser.newPage({offline:true,viewport:{width:1260,height:930}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
  if(noGL)await page.addInitScript(()=>{
    const ctx=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){
      return /webgl/i.test(kind)?null:ctx.call(this,kind,...args);
    };
  });
  page.setDefaultTimeout(90000);
  await page.goto(entry);
  await page.waitForSelector('#lab-suggestion:visible');
  assert.equal(await page.inputValue('#lab-range'),'50');
  assert.match(await page.innerText('#lab-reliability'),/32 → 31.*缺失 1 片.*10 面.*不参与建议/);
  assert.match(await page.innerText('#lab-recommend'),/75%/);
  assert.match(await page.innerText('#lab-suggestion'),/53,977/);
  const cells=await page.locator('#lab-data tr').evaluateAll(rows=>
    rows.map(r=>[+r.cells[2].textContent,+r.cells[7].textContent]));
  assert.deepEqual(cells,[[71971,32],[53977,32],[35888,31],[17972,31],[7176,31]]);
  if(noGL){
    assert.ok(await page.isVisible('#lab-render-message'));
    assert.ok(await page.isDisabled('#lab-heat'));
    assert.ok(await page.isEnabled('#lab-csv'));
  }else{
    await synthetic(page);
    const [csv]=await Promise.all([page.waitForEvent('download'),page.click('#lab-csv')]);
    const content=fs.readFileSync(await csv.path(),'utf8');
    assert.match(content,/"31","1","10","0","0","缺失 1 片/);
    await page.click('#lab-heat');
    await page.waitForSelector('#heat-scale:visible');
    assert.equal(await page.locator('.lab-markers i:visible').count(),2);
    const peaks=(await page.innerText('#heat-note')).match(/0\.\d+/g).map(Number);
    assert.equal(peaks.length,2);assert.ok(peaks[0]>peaks[1]&&peaks[1]>0);
    assert.equal(parseFloat(await page.innerText('#heat-limit')),peaks[0]);
    const shot=async name=>{
      if(process.argv.includes('--shots'))await page.screenshot({path:path.join(root,'.qa',name+'.jpg'),quality:95});
    };
    await shot('lab-dual-dolphin');
    await page.click('#heat-focus');
    assert.ok(await page.isVisible('#heat-focus-hint'));
    const first=await page.locator('.lab-markers i').first().boundingBox();
    const frame=await page.locator('#lab-canvas').boundingBox();
    assert.ok(Math.abs(first.x+first.width/2-frame.x-frame.width/4)<2);
    assert.ok(Math.abs(first.y+first.height/2-frame.y-frame.height/2)<2);
    await shot('lab-dual-dolphin-focused');
    await page.click('#lab-reset');
    assert.ok(await page.isHidden('#heat-focus-hint'));
    await page.setViewportSize({width:390,height:844});
    await page.locator('.lab-stage').scrollIntoViewIfNeeded();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await shot('lab-dual-dolphin-mobile');
    await page.click('#lab-recommend');
    await page.waitForSelector('#heat-scale:visible');
    assert.equal(await page.inputValue('#lab-range'),'75');
    assert.equal(await page.locator('.lab-markers i').count(),0);
    assert.ok(await page.isHidden('#heat-focus'));
    assert.doesNotMatch(await page.innerText('#lab-reliability'),/缺失/);
    // Trigger and immediately abandon a heat worker. Restoring 100% must
    // leave neither stale markers nor a scale from the preceding level.
    await page.evaluate(()=>{
      const buttons=document.querySelectorAll('#lab-ratios button');
      buttons[2].click();buttons[0].click();
    });
    assert.ok(await page.isHidden('#heat-scale'));
    assert.match(await page.innerText('#heat-note'),/未减面/);
    await page.click('#lab-heat');
    assert.ok(await page.isHidden('#heat-info'));
    assert.equal(await page.locator('.lab-markers i').count(),0);
  }
  assert.deepEqual(errors,[]);
  await page.close();
}
(async()=>{
  const chrome=process.env.CHROME_PATH||path.join(process.env.ProgramFiles||'','Google/Chrome/Application/chrome.exe');
  const downloadsPath=path.join(root,'.qa','topology-downloads');
  fs.mkdirSync(downloadsPath,{recursive:true});
  const browser=await playwright().chromium.launch({downloadsPath,...(fs.existsSync(chrome)?{executablePath:chrome}:{}),
    args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{await check(browser,false);await check(browser,true);}finally{await browser.close();}
  console.log('PASS dolphin 32 -> 31, recommendation 75%, split/merge, two-way heat, markers, CSV, stale request, phone and WebGL fallback');
})().catch(e=>{console.error(e);process.exitCode=1;});
