/* Verify the offline study workflows and the exported data using the deployed UI. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
function loadPlaywright(){
  if(process.env.PLAYWRIGHT_PATH)return require(process.env.PLAYWRIGHT_PATH);
  try{return require('playwright');}
  catch{return require(path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
}
const {chromium}=loadPlaywright();
const root=path.dirname(__dirname),entry=pathToFileURL(path.join(root,'dist/index.html')).href;
const cube='v 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\nv 0 0 1\nv 1 0 1\nv 1 1 1\nv 0 1 1\n'+
  'f 4 3 2 1\nf 5 6 7 8\nf 1 2 6 5\nf 2 3 7 6\nf 3 4 8 7\nf -5 -8 -4 -1\n';
async function ready(page,n=5){
  await page.waitForFunction(n=>!document.getElementById('lab-run').hidden&&document.querySelectorAll('#lab-data tr').length===n&&!document.getElementById('lab-run-button').disabled,n);
}
async function save(page,button){
  await page.click(button);
  await page.fill('#study-compose textarea','视角一致 <img src=x onerror=alert(1)>');
  await page.click('#study-compose [type=submit]');
  await page.click('#study-compose a');
  await page.waitForSelector('.note-entry h2');
}
async function download(page,selector){
  const [file]=await Promise.all([page.waitForEvent('download'),page.click(selector)]);
  return fs.readFileSync(await file.path(),'utf8');
}
async function test(browser){
  const page=await browser.newPage({viewport:{width:1440,height:958},acceptDownloads:true});
  await page.route(/^https?:/,route=>route.abort());
  page.setDefaultTimeout(100000);
  const errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack);});
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
  await page.goto(entry);
  await page.click('.mast [href="#lab"]');
  await ready(page);
  assert.equal(await page.textContent('#lab-from'),'30,300 面');
  const volume=Number(await page.textContent('#lab-data tr:first-child td:nth-child(6)'));
  assert.ok(Math.abs(volume-494.985)<.001);
  assert.match(await page.innerText('#lab-suggestion'),/建议保留 10%/);
  await page.fill('#lab-tolerance','0');
  assert.match(await page.innerText('#lab-suggestion'),/建议保留起始网格/);
  await page.fill('#lab-tolerance','1');
  await page.click('#lab-recommend');
  assert.equal(await page.inputValue('#lab-range'),'10');
  await page.click('#lab-heat');
  await page.waitForSelector('#heat-scale:visible');
  assert.ok(parseFloat(await page.innerText('#heat-limit'))>0);
  await page.click('#batch-panel summary');
  await page.click('#batch-start');
  await page.waitForFunction(()=>document.querySelector('#batch-status').textContent.includes('已完成 4 / 4'));
  assert.match(await page.innerText('#batch-data'),/12.53/);
  const batch=await download(page,'#batch-csv');
  assert.ok(batch.includes('眼球')&&batch.includes('肾脏')&&batch.includes('1488'));
  assert.match(batch,/独立网格片数.*缺失片数.*缺片原面数.*拆分原片数.*合并后片数.*核验提示/);
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.setViewportSize({width:1440,height:958});
  await page.click('#lab-heat');
  await page.click('#batch-panel summary');
  await page.fill('#lab-range','37');
  await page.click('#lab-run-button');
  await ready(page,6);
  assert.match(await page.innerText('#lab-status'),/37%/);
  const csv=await download(page,'#lab-csv');
  assert.match(csv,/实验小鼠 · 肾脏/);assert.match(csv,/"37"/);
  assert.match(csv,/独立网格片数.*缺失片数/);
  await page.fill('#lab-range','61');
  await page.click('#lab-run-button');
  await ready(page,7);
  const allLevels=await page.innerText('#lab-data');
  await save(page,'#lab-save');
  await page.reload();
  await page.waitForSelector('.note-entry table');
  const html=await download(page,'.note-entry button:has-text("导出报告")');
  assert.match(html,/&lt;img/);assert.ok(!html.includes('<img src=x'));
  assert.match(html,/<table/);assert.match(html,/<svg/);assert.match(html,/494\.985/);
  await page.click('.note-entry a[href^="#lab/"]');
  await ready(page,7);
  assert.equal(await page.inputValue('#lab-range'),'61');
  assert.equal(await page.innerText('#lab-data'),allLevels);
  await page.click('#lab-observe');
  await page.waitForSelector('#mouse-measure-body');
  assert.equal(await page.textContent('#part-name'),'肾脏');
  assert.equal(await page.textContent('#leave-label'),'返回实验室');
  await page.click('#leave');
  await ready(page,7);
  assert.equal(await page.innerText('#lab-data'),allLevels);
  await page.selectOption('#lab-specimen','human');
  await page.selectOption('#lab-specimen','cow');
  await page.selectOption('#lab-part','cheekTeeth');
  await page.selectOption('#lab-pose','open');
  await ready(page);
  assert.match(page.url(),/cow\/cheekTeeth\/open/);
  await page.click('.work-tabs [href="#lab/scans"]');
  await ready(page);
  for(const id of ['pigeon','loggerhead','crocodile']){
    await page.selectOption('#lab-scan',id);
    await page.waitForFunction(()=>document.querySelector('#lab-data tr')&&!document.querySelector('#lab-run-button').disabled&&!document.querySelector('#lab-run').hidden);
    const names=await page.textContent('#lab-head');
    assert.equal(names.includes('体积'),id!=='pigeon',id);
  }
  await page.click('.work-tabs [href="#lab/import"]');
  await page.click('#lab-example');await ready(page);
  assert.match(await page.innerText('#lab-source'),/双肾.*495\.376 mm³/);
  assert.ok(Math.abs(Number(await page.textContent('#lab-data tr:first-child td:nth-child(6)'))-495.376)<.001);
  await page.selectOption('#lab-label','16');await ready(page);
  assert.match(await page.innerText('#lab-source'),/脾脏.*139\.152 mm³/);
  assert.ok(Math.abs(Number(await page.textContent('#lab-data tr:first-child td:nth-child(6)'))-139.152)<.001);
  assert.match(await page.innerText('#lab-reliability'),/起始网格相对标签/);
  const upload=(name,buffer)=>page.setInputFiles('#lab-file',{name,mimeType:'application/octet-stream',buffer:Buffer.from(buffer)});
  // Four voxel phantoms exercise true cavities vs through holes and disjoint solids.
  for(const [kind,expected] of [['solid',512],['closedVoid',448],['openTunnel',384],['twoBlocks',256]]){
    const buf=Buffer.alloc(352+512);
    buf.writeInt32LE(348,0);
    [3,8,8,8,1,1,1,1].forEach((n,i)=>buf.writeInt16LE(n,40+2*i));
    buf.writeInt16LE(2,70);buf.writeInt16LE(8,72);
    for(let i=0;i<8;i++)buf.writeFloatLE(1,76+4*i);
    buf.writeFloatLE(352,108);buf[123]=2;buf.write('n+1\0',344);
    const inside=n=>n>=2&&n<6;
    for(let i=0;i<512;i++){
      const x=inside(i%8),y=inside((i>>3)%8),z=inside(i>>6);
      if(kind==='closedVoid'&&x&&y&&z||kind==='openTunnel'&&x&&y||kind==='twoBlocks'&&z)continue;
      buf[352+i]=1;
    }
    await upload(kind+'.nii',buf);await ready(page);
    assert.equal(Number(await page.textContent('#lab-data tr:first-child td:nth-child(6)')),expected,kind);
    assert.equal(Number(await page.textContent('#lab-data tr:first-child td:nth-child(10)')),expected,kind+' label');
    if(kind==='closedVoid')assert.equal(Number(await page.textContent('#lab-data tr:last-child td:nth-child(6)')),448);
  }
  await upload('broken.stl','solid foo');
  await page.waitForFunction(()=>document.querySelector('#lab-prompt').textContent.includes('不完整'));
  await upload('cube.obj',cube);await ready(page);
  await page.selectOption('#lab-unit','mm');
  await page.waitForFunction(()=>document.getElementById('lab-head').textContent.includes('mm³')&&!document.getElementById('lab-run-button').disabled);
  assert.equal(await page.textContent('#lab-data tr:first-child td:nth-child(6)'),'1');
  assert.equal(await page.textContent('#lab-data tr:first-child td:nth-child(4)'),'6');
  const binary=Buffer.alloc(134);binary.writeUInt32LE(1,80);binary.writeFloatLE(2,108);binary.writeFloatLE(3,124);
  const ascii='solid a\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 2 0 0\nvertex 0 3 0\nendloop\nendfacet\nendsolid a';
  for(const [file,data] of [['binary.stl',binary],['ascii.stl',ascii]]){
    await upload(file,data);
    await page.waitForFunction(file=>document.querySelector('#lab-source').textContent.includes(file)&&!document.querySelector('#lab-run-button').disabled,file);
    assert.equal(await page.textContent('#lab-data tr:first-child td:nth-child(4)'),'3');
    assert.ok(!(await page.textContent('#lab-head')).includes('体积'));
  }
  await page.click('.work-top a[href="#collection"]');
  await page.click('.spec-card[data-species="mouse"]');
  await page.click('#mouse-measure-open');
  await page.waitForSelector('#mouse-measure-body');
  await save(page,'#note-open');
  await page.click('.note-entry a[href^="#observe/"]');
  await page.waitForSelector('#mouse-measure-body');
  assert.equal(await page.textContent('#part-name'),'肾脏');
  await page.click('#part-lab');await ready(page);
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('PASS · recommendations, heat, batch, custom levels, paired kidneys, saved views, CSV/HTML, stale request, open jaw, scan examples, NIfTI labels and four phantoms, OBJ, ASCII and binary STL, bad file recovery, phone, offline');
}
(async()=>{
 const options={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']};
 const chrome=process.env.CHROME_PATH||path.join(process.env.ProgramFiles||'','Google/Chrome/Application/chrome.exe');
 if(fs.existsSync(chrome))options.executablePath=chrome;
 options.downloadsPath=path.join(root,'.qa','workbench-downloads');
 fs.mkdirSync(options.downloadsPath,{recursive:true});
 const browser=await chromium.launch(options);
 try{await test(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
