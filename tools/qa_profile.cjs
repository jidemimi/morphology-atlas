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
  const downloadsPath=path.join(root,'.qa','profile-downloads');
  fs.mkdirSync(downloadsPath,{recursive:true});
  const browser=await playwright().chromium.launch({downloadsPath,...(fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const entry=pathToFileURL(path.join(root,'dist','index.html')).href;
    const page=await browser.newPage({offline:true,viewport:{width:1260,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(60000);
    await page.goto(entry+'#lab/profile');
    await page.waitForSelector('.profile-plate .profile-value');
    const values=()=>page.locator('.profile-value strong').allTextContents();
    const expected=['34.23%','26.53%','7.80%'];
    assert.deepEqual(await values(),expected);
    assert.equal(await page.locator('.profile-static').count(),0);
    assert.equal(await page.locator('.profile-plate').count(),3);
    assert.ok(await page.evaluate(()=>{
      const sections=ScanProfile.measure({positions:[0,0,0, 2,0,0, 2,0,1, 0,0,1],indices:[0,1,2,0,2,3]});
      return sections.planes.slice(1,-1).every(s=>s.percent===50);
    }));
    const checkWidth=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await checkWidth();
    await page.click('[data-angle="0"]');
    assert.equal(await page.getAttribute('[data-angle="0"]','aria-pressed'),'true');
    assert.deepEqual(await values(),expected);
    await page.click('[data-station="50"]');
    assert.notDeepEqual(await values(),expected);
    await page.focus('#profile-range');await page.keyboard.press('ArrowRight');
    assert.equal(await page.innerText('#profile-pos'),'51%');
    await page.click('#profile-save');await page.click('#study-compose button[type=submit]');
    await page.click('#study-compose a');await page.waitForSelector('.note-entry');
    assert.equal(await page.locator('.note-entry table tr').count(),4);
    await page.click('.note-entry [href="#lab/profile?at=51"]');
    await page.waitForSelector('#profile-range');
    assert.equal(await page.inputValue('#profile-range'),'51');
    const [download]=await Promise.all([page.waitForEvent('download'),page.click('#profile-csv')]);
    const lines=fs.readFileSync(await download.path(),'utf8').trim().split(/\r?\n/);
    assert.equal(lines.length,298);assert.match(lines[1],/Alligator_mississippiensis/);
    assert.match(lines[297],/Gavialis_gangeticus/);
    for(const row of lines.slice(1)){
      const parts=row.slice(1,-1).split('","');
      assert.ok(Math.abs(+parts[7]-100*parts[8]/parts[9])<1e-7);
      assert.ok(+parts[6]>=1&&+parts[6]<=99);
    }
    await page.click('[data-station="25"]');
    const frame=await page.locator('.profile-view').first().boundingBox();
    const pt=f=>[frame.x+frame.width*f,frame.y+frame.height/2];
    await page.mouse.move(...pt(.25));await page.mouse.down();await page.mouse.move(...pt(.65),{steps:4});await page.mouse.up();
    assert.equal(await page.inputValue('#profile-range'),'65');
    await page.setViewportSize({width:360,height:800});await checkWidth();
    await page.locator('.profile-open').last().click();
    await page.waitForSelector('#lab-scan');
    assert.equal(await page.inputValue('#lab-scan'),'gharial');
    await page.addInitScript(()=>{
      const previous=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...rest){return type.includes('webgl')?null:previous.call(this,type,...rest);};
    });
    await page.reload();await page.goto(entry+'#lab/profile?at=250');
    await page.waitForSelector('.profile-static .profile-outline svg');
    assert.deepEqual(await values(),expected);
    await checkWidth();
    console.log('PASS three aligned specimens, 297 section ratios, CSV, view, touch layout, offline fallback and saved replay');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
