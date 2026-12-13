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
  const downloadsPath=path.join(root,'.qa','trial-downloads');
  fs.mkdirSync(downloadsPath,{recursive:true});
  const browser=await playwright().chromium.launch({downloadsPath,...(fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const entry=pathToFileURL(path.join(root,'dist','index.html')).href;
    const page=await browser.newPage({offline:true,viewport:{width:1260,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(60000);
    // In-memory fixtures only. They are not evidence about actual learners.
    const sheet=pathToFileURL(path.join(root,'docs','课堂试用记录.html')).href;
    await page.goto(sheet);
    assert.ok(await page.isDisabled('#save'));
    const count=await page.locator('.start').count();
    assert.equal(count,5);
    await page.locator('.start').first().click();
    assert.ok(await page.locator('.start').nth(1).isDisabled());
    await page.locator('.stop').first().click();
    await page.locator('article select').first().selectOption({label:'独立完成'});
    await page.locator('article textarea').first().fill('=test,"测试"\n第二行');
    await page.setViewportSize({width:375,height:820});
    async function download(button){
      const [file]=await Promise.all([page.waitForEvent('download'),page.click(button)]);
      return fs.readFileSync(await file.path(),'utf8');
    }
    const source=await download('#save');
    assert.ok(source.includes("'=test"));
    const a=source.replace(/,"[0-9.]+","独立完成"/,',"12.4","独立完成"');
    const b=a.replace('12.4","独立完成','9.2","提示后完成');
    const files=[a,b,b,'bad'].map((text,i)=>({name:i+'.csv',mimeType:'text/csv',buffer:Buffer.from(text)}));
    await page.setInputFiles('#trial-files',files);
    await page.waitForSelector('#trial-totals td');
    assert.match(await page.innerText('#trial-status'),/有效 2 份，重复 1 份，格式错误或读取失败 1 份/);
    assert.deepEqual(await page.locator('#trial-totals td').allTextContents(),['找到牛的胃室','2','1','1','0','50.0%','10.80']);
    const totals=await download('#trial-export');
    assert.ok(totals.includes('50.0%')&&!totals.includes('=test'));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.click('#trial-clear');assert.ok(await page.isHidden('#trial-totals'));
    assert.ok(await page.isEnabled('#save'));
    console.log('PASS trial timer, recorded-only counts, CSV roundtrip, duplicates, errors, clear and phone');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
