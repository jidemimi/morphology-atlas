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
  const downloadsPath=path.join(root,'.qa','batch-downloads');
  fs.mkdirSync(downloadsPath,{recursive:true});
  const browser=await playwright().chromium.launch({downloadsPath,...(fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const entry=pathToFileURL(path.join(root,'dist','index.html')).href;
    const page=await browser.newPage({offline:true,viewport:{width:1260,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(60000);
    page.setDefaultTimeout(210000);
    await page.goto(entry+'#lab/mouse/kidneys');
    await page.waitForSelector('#lab-results:visible');
    await page.click('#batch-panel summary');
    await page.click('#batch-mouse');
    assert.equal(await page.locator('#batch-items input:checked').count(),20);
    assert.equal(await page.isChecked('#batch-items [value=surface]'),false);
    await page.fill('#lab-tolerance','1');
    await page.click('#batch-start');
    await page.waitForFunction(()=>document.querySelector('#batch-status').textContent.includes('已完成 20 / 20'));
    assert.match(await page.innerText('#batch-scope'),/18 项.*73.68%/);
    assert.match(await page.innerText('#batch-baseline'),/50%/);
    assert.match(await page.innerText('#batch-uniform'),/156,986/);
    assert.match(await page.innerText('#batch-individual'),/41,326/);
    assert.match(await page.innerText('#batch-boundary'),/骨骼.*脑的其余标注区/);
    const [file]=await Promise.all([page.waitForEvent('download'),page.click('#batch-csv')]);
    const csv=fs.readFileSync(await file.path(),'utf8');
    assert.equal(csv.trim().split(/\r?\n/).length,101);
    if(process.argv.includes('--shots')){
      await page.setViewportSize({width:1360,height:930});
      await page.locator('#batch-panel').evaluate(n=>n.scrollIntoView({block:'start'}));
      await page.screenshot({path:path.join(root,'.qa','measured-batch.jpg'),quality:94});
      fs.writeFileSync(path.join(root,'.qa','measured-batch.csv'),csv,'utf8');
    }
    for(const [limit,faces] of [['0.5','68,282'],['2','35,156']]){
      await page.fill('#lab-tolerance',limit);
      assert.equal(await page.innerText('#batch-individual'),faces+' 面');
      assert.match(await page.innerText('#batch-scope'),/18 项/);
    }
    await page.fill('#lab-tolerance','');
    assert.ok(await page.isHidden('#batch-benchmark'));
    await page.fill('#lab-tolerance','1');
    await page.setViewportSize({width:375,height:800});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    // A non-monotone synthetic case. A bad 50% row must not disqualify 25%.
    const bench=await page.evaluate(()=>{
      const row=(target,faces,area,missing=0)=>({target,faces,area,components:2,missing,split:0,merged:0,method:'surface'});
      const entries=[
        {rows:[row(100,100,100),row(50,50,95),row(25,25,100),row(10,10,100)]},
        {rows:[row(100,100,100),row(50,50,100),row(25,25,100),row(10,10,100,1)]}];
      return LabComparison.benchmark(entries,1);
    });
    assert.equal(bench.common.target,25);
    assert.equal(bench.chosen,35);assert.equal(bench.common.faces,50);
    console.log('PASS 20 mouse structures, five targets, three tolerances, common eligible set, CSV & small screen');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
