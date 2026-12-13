/* Check native units, all offline structure records, and the controls in actual offline browsers. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL}=require('node:url');
const root=path.join(__dirname,'..'),out=path.join(root,'.qa');
function playwright(){
  for(const lib of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(lib);}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH.');
}
async function verify(browser,phone,staticOnly){
  const ctx=await browser.newContext({offline:true,hasTouch:phone,isMobile:phone,viewport:phone?{width:390,height:844}:{width:1440,height:900}});
  const p=await ctx.newPage();p.setDefaultTimeout(40000);
  const errors=[],remote=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url());});
  if(staticOnly)await p.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){return /webgl/i.test(kind)?null:get.call(this,kind,...args);};
  });
  try{
    await p.goto(pathToFileURL(path.resolve(root,'dist/index.html')).href);
    await p.waitForFunction(()=>document.body.dataset.ready==='true');
    const ids=await p.locator('.spec-card').evaluateAll(cards=>cards.map(c=>c.dataset.species).filter(id=>id!=='mouse'));
    assert.equal(ids.length,34);
    if(staticOnly){
      const count=await p.evaluate(async ids=>{
        let total=0;
        for(const id of ids){
          const data=await AtlasModelMeasurements.load(id),model=window.BIO_MODELS[id];
          if(data.unit!==(id==='human'?'mm':'模型单位'))throw Error(id+' unit');
          for(const part of model.parts){
            const r=data.organs[part.id];total++;
            if(!r||r.beforeFaces<1||r.afterFaces<1||r.afterFaces>r.beforeFaces)throw Error(id+'/'+part.id+' mesh');
            if(!(r.beforeArea>0)||!(r.afterArea>0))throw Error(id+'/'+part.id+' area');
            if(r.method!=='surface'&&!(r.beforeVolume>0))throw Error(id+'/'+part.id+' volume');
            if(!Number.isInteger(r.bestSlice)||r.bestSlice<0||r.bestSlice>=r.sliceCount)throw Error(id+'/'+part.id+' depth');
            for(const stage of ['before','after']){
              const plane=AtlasModelMeasurements.readSlice(r,r.bestSlice,stage);
              if(plane.length!==r.width*r.height||plane.some(x=>x>2))throw Error(id+'/'+part.id+' pixels');
              if(stage==='before'&&!plane.some(Boolean))throw Error(id+'/'+part.id+' empty default');
            }
          }
          if(!data.organs[data.defaultPart])throw Error(id+' default');
        }
        return total;
      },ids);
      console.log('Validated measurement records for',count,'structures.');
    }
    const selected=staticOnly?ids:phone?['pea','perch','flytrap']:['axolotl','ladybird','human','cow','mushroom','penguin','crayfish','cornsnake','flytrap'];
    const ready=()=>p.waitForFunction(()=>document.getElementById('model-measure-body').hidden===false&&!document.getElementById('model-measure').hidden&&document.getElementById('model-measure').getAttribute('aria-busy')==='false');
    for(const id of selected){
      await p.locator('.spec-card[data-species="'+id+'"]').click();
      await p.waitForFunction(id=>document.getElementById('viewer').dataset.species===id&&document.getElementById('viewer').getAttribute('aria-busy')==='false',id);
      if(!staticOnly){
        await p.locator('[data-exterior=scan]').click();
        assert.equal(await p.locator('[data-exterior=scan]').getAttribute('aria-pressed'),'true');
        await p.locator('[data-exterior=art]').click();
        assert.equal(await p.locator('[data-exterior=art]').getAttribute('aria-pressed'),'true');
        if(id!=='cow'){
          await p.locator('#tools-toggle').click();
          await p.locator('#structure-focus').click();
          await ready();
          assert.ok(await p.evaluate(()=>atlasDemo.state().isolated),'close-up '+id);
          await p.locator('#dismiss-detail').click();
        }
      }
      await p.locator('#mouse-measure-open').click();await ready();
      const key=await p.locator('#model-measure-parts').inputValue();
      assert.equal(await p.locator('#part-select').inputValue(),key);
      assert.ok((await p.locator('#model-before').textContent()).includes(id==='human'?'mm':'模型单位'));
      await p.locator('[data-model-layer=after]').click();
      assert.equal(await p.locator('#model-slice-image').getAttribute('data-layer'),'after');
      const slider=p.locator('#model-slice'),old=await slider.inputValue(),max=await slider.getAttribute('max');
      if(Number(max)>1){
        const change=old===max?Number(old)-1:Number(old)+1;
        await slider.fill(String(change));
        assert.equal(await p.locator('#model-slice-image').getAttribute('data-index'),String(change-1));
      }
      await p.locator('#model-contour').uncheck();await p.locator('#model-contour').check();
      await p.locator('[data-model-layer=before]').click();
      const next=await p.locator('#model-measure-parts option').evaluateAll((options,key)=>options.find(o=>o.value!==key).value,key);
      await p.locator('#model-measure-parts').selectOption(next);await ready();
      assert.equal(await p.locator('#part-select').inputValue(),next);
      if(!staticOnly&&['axolotl','pea','human'].includes(id)){
        await p.locator('#model-measure-parts').selectOption(key);await ready();
        await p.screenshot({path:path.join(out,'section-'+id+(phone?'-phone':'')+'.png')});
      }
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow '+id);
      await p.locator('#leave').click();
      await p.waitForFunction(()=>!document.getElementById('catalog').hidden);
      assert.ok(await p.locator('#model-measure').isHidden());
    }
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Offline controls passed for',selected.length,'specimens',staticOnly?'static':phone?'mobile WebGL':'desktop WebGL');
  }finally{await ctx.close();}
}
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const chrome=process.env.CHROME_PATH||(process.platform==='win32'&&path.join(process.env.PROGRAMFILES,'Google/Chrome/Application/chrome.exe'));
  const browser=await playwright().chromium.launch({...(chrome&&fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
  try{await verify(browser,false,true);await verify(browser,false,false);await verify(browser,true,false);}
  finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
