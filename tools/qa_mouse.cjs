/* Run with node tools/qa_mouse.cjs. Uses the released files over file:// in offline Chrome. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {pathToFileURL}=require('node:url');

const project=path.resolve(__dirname,'..');
const entry=pathToFileURL(path.join(project,'dist','index.html')).href;
const output=path.join(project,'.qa');
const pinned={
  kidneys:{voxel:495.376,before:494.985,after:494.936,change:'−0.050',percent:'−0.010',published:494.944},
  heart:{voxel:222.768,before:222.503,after:222.503,change:'0.000',percent:'0.000',published:222.502},
  liver:{voxel:2007.984,before:2012.330,after:2011.937,change:'−0.394',percent:'−0.020',published:2011.973}
};

function playwright(){
  const bundled=path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
  for(const name of [process.env.PLAYWRIGHT_PATH,'playwright',bundled].filter(Boolean)){
    try{return require(name);}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH.');
}

async function enter(page,id){
  await page.locator('.spec-card[data-species="'+id+'"]').click();
  await page.waitForFunction(id=>window.atlasDemo.state().species===id&&document.getElementById('viewer').getAttribute('aria-busy')==='false',id);
}

async function selection(page,key,layer){
  await page.waitForFunction(({key,layer})=>{
    const panel=document.getElementById('mouse-measure'),image=document.getElementById('mouse-slice-image');
    return !panel.hidden&&panel.getAttribute('aria-busy')==='false'&&document.getElementById('mouse-measure-parts').value===key&&
      window.atlasDemo.state().part===key&&image.dataset.layer===layer;
  },{key,layer});
}

async function checkVolumes(page,key){
  const row=pinned[key];
  for(const [id,expected] of [['label',row.voxel],['before',row.before],['after',row.after]]){
    const text=await page.locator('#mouse-volume-'+id).innerText();
    assert.ok(text.includes('mm³'),key+' unit');
    assert.equal(Number.parseFloat(text.replaceAll(',','')),expected,key+' '+id);
  }
  const change=await page.locator('#mouse-volume-change').innerText();
  assert.ok(change.includes(row.change+' mm³')&&change.includes(row.percent+'%'),key+' signed difference: '+change);
  assert.equal(await page.locator('#mouse-measure-quality').isVisible(),key==='liver',key+' edge audit');
  const meta=page.locator('#mouse-measure-method');
  await meta.locator('summary').click();
  assert.ok((await page.locator('#mouse-measure-export').innerText()).includes(row.published.toLocaleString('zh-CN',{minimumFractionDigits:3,maximumFractionDigits:3})));
  if(key==='heart')assert.match(await page.locator('#mouse-measure-description').innerText(),/未触发减面/);
  await meta.locator('summary').click();
}

// Independently sample the local image and label matrix. All pixels except the
// selected organ boundary should match the original CT tile at the same level.
async function sampleSlice(page,key,layer,withOutline=true){
  // file:// images taint a canvas for script readback in Chrome. Capture its
  // exact native-size pixels through the browser without changing that policy.
  const index=await page.evaluate(()=>{
    const canvas=document.getElementById('mouse-slice-image'),copy=document.createElement('canvas');
    copy.id='qa-mouse-slice-copy';copy.width=canvas.width;copy.height=canvas.height;
    copy.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;';
    copy.getContext('2d').drawImage(canvas,0,0);document.body.append(copy);
    return Number(canvas.dataset.index);
  });
  const copy=page.locator('#qa-mouse-slice-copy');
  let screenshot;
  try{screenshot=await copy.screenshot({scale:'css'});}finally{await copy.evaluate(c=>c.remove());}
  const tileName=String(Math.floor(index/16)).padStart(2,'0')+'.webp';
  const tileBytes=layer==='ct'?fs.readFileSync(path.join(project,'dist','assets','mouse-ct',tileName)).toString('base64'):null;
  const result=await page.evaluate(async({key,layer,withOutline,screenshot,tileBytes})=>{
    const data=window.MOUSE_MEASUREMENTS,image=document.getElementById('mouse-slice-image');
    const {width:w,height:h}=image,index=Number(image.dataset.index),label=data.organs[key].label;
    const picture=new Image();picture.src='data:image/png;base64,'+screenshot;await picture.decode();
    if(picture.width!==w||picture.height!==h)throw Error('Slice capture changed the native pixel dimensions');
    const capture=document.createElement('canvas');capture.width=w;capture.height=h;
    const ctx=capture.getContext('2d');ctx.drawImage(picture,0,0);
    const mask=data.readSlice(index),pixels=ctx.getImageData(0,0,w,h).data;
    let raw;
    if(layer==='ct'){
      const tile=new Image();
      tile.src='data:image/webp;base64,'+tileBytes;
      await tile.decode();
      const scratch=document.createElement('canvas');scratch.width=w;scratch.height=h;
      const c=scratch.getContext('2d');
      c.drawImage(tile,index%4*w,Math.floor(index%16/4)*h,w,h,0,0,w,h);
      raw=c.getImageData(0,0,w,h).data;
    }
    const tones=new Set();
    let edgeCount=0,incorrect=0,hash=2166136261;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,b=i*4,r=pixels[b],g=pixels[b+1],blue=pixels[b+2];
      const edge=mask[i]===label&&(x===0||y===0||x===w-1||y===h-1||
        mask[i-1]!==label||mask[i+1]!==label||mask[i-w]!==label||mask[i+w]!==label);
      if(edge)edgeCount++;
      if(edge&&withOutline){
        if(!(r>g+30&&g>blue+30))incorrect++;
      }else{
        if(raw&&(raw[b]!==r||raw[b+1]!==g||raw[b+2]!==blue))incorrect++;
        if(mask[i])tones.add(r);
      }
      hash=Math.imul(hash^r,16777619);
      hash=Math.imul(hash^g,16777619);
    }
    return {index,shown:Number(document.getElementById('mouse-slice').value),w,h,hash,edgeCount,incorrect,tones:tones.size};
  },{key,layer,withOutline,screenshot:screenshot.toString('base64'),tileBytes});
  assert.equal(result.w,190);assert.equal(result.h,104);
  assert.equal(result.shown,result.index+1,'human-readable slice number');
  assert.ok(result.edgeCount>0,'missing measured organ in source data');
  assert.equal(result.incorrect,0,'CT image or organ contour does not match its source');
  if(layer==='ct')assert.ok(result.tones>20,'CT anatomical contrast is missing');
  return result;
}

async function moveRange(page,phone){
  const range=page.locator('#mouse-slice');
  await range.scrollIntoViewIfNeeded();
  const b=await range.boundingBox(),y=b.y+b.height/2;
  if(phone)await page.touchscreen.tap(b.x+b.width*.70,y);
  else{
    await page.mouse.move(b.x+b.width*.42,y);await page.mouse.down();
    await page.mouse.move(b.x+b.width*.70,y,{steps:6});await page.mouse.up();
  }
}

// Read the camera and geometry to find an unobscured organ on the actual
// screen. Its selection and the measurement are triggered by a real pointer.
async function clickOrganOnModel(page,phone){
  await page.locator('#dismiss-detail').click();
  await page.locator('[data-mode=inner]').click();
  const target=await page.evaluate(async()=>{
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const view=window.mouseQAView,canvas=view.canvas,rect=canvas.getBoundingClientRect();
    const T=window.THREE,ray=new T.Raycaster(),p=new T.Vector3(),ndc=new T.Vector2();
    const entries=view.current.entries.filter(e=>!e.outer&&e.mesh.visible);
    const ids=new Map(entries.map(e=>[e.mesh,e.part]));
    const objects=[...ids.keys()];
    for(const organ of ['liver','heart','kidneys','lungs']){
      for(const e of entries.filter(e=>e.part===organ)){
        const attr=e.mesh.geometry.getAttribute('position'),step=Math.max(1,Math.floor(attr.count/20));
        for(let i=0;i<attr.count;i+=step){
          p.fromBufferAttribute(attr,i).applyMatrix4(e.mesh.matrixWorld).project(view.camera);
          const x=Math.round(rect.x+(p.x+1)*rect.width/2),y=Math.round(rect.y+(1-p.y)*rect.height/2);
          if(document.elementFromPoint(x,y)!==canvas)continue;
          ndc.set((x-rect.x)/rect.width*2-1,1-(y-rect.y)/rect.height*2);ray.setFromCamera(ndc,view.camera);
          const hit=ray.intersectObjects(objects,false)[0];
          if(hit&&ids.get(hit.object)===organ){
            const r=window.MOUSE_MEASUREMENTS.organs[organ];
            return {x,y,organ,index:Math.max(r.firstSlice,Math.min(r.lastSlice,Math.round(hit.point.x/.0102+248)))};
          }
        }
      }
    }
  });
  assert.ok(target,'there is no visible organ to click on the scan');
  if(phone)await page.touchscreen.tap(target.x,target.y);else await page.mouse.click(target.x,target.y);
  await selection(page,target.organ,'ct');
  const observed=await sampleSlice(page,target.organ,'ct');
  assert.ok(Math.abs(observed.index-target.index)<=1,'click must open the slice through the picked 3D point');
  return target.organ;
}

async function check(browser,phone,noGL){
  const context=await browser.newContext({offline:true,viewport:phone?{width:390,height:844}:{width:1440,height:940},hasTouch:phone,isMobile:phone});
  if(noGL)await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){return /webgl/i.test(kind)?null:get.call(this,kind,...args);};
  });
  const page=await context.newPage(),errors=[],remote=[];page.setDefaultTimeout(40000);
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url());});
  try{
    await page.goto(entry);await page.waitForFunction(()=>document.body.dataset.ready==='true');
    if(!noGL)await page.evaluate(()=>{
      const orig=MorphologyViewer.prototype.draw;
      MorphologyViewer.prototype.draw=function(){if(this.canvas.id==='scene')window.mouseQAView=this;return orig.call(this);};
    });
    await enter(page,'mouse');
    assert.equal(await page.locator('#specimen-origin').getAttribute('data-origin'),'teaching');
    await page.locator('#mouse-measure-open').click();await selection(page,'kidneys','ct');
    assert.equal(await page.locator('#mouse-measure-parts option').count(),20);
    assert.equal(await page.locator('#scene').isVisible(),!noGL);
    assert.equal(await page.locator('#specimen-origin').getAttribute('data-origin'),noGL?'teaching':'scan');
    const first=await sampleSlice(page,'kidneys','ct');
    const tag=phone?(noGL?'phone-fallback':'phone'):'desktop';
    await page.screenshot({path:path.join(output,'mouse-measure-'+tag+'.png')});
    const contour=page.locator('#mouse-contour');
    assert.ok(await contour.isChecked());
    await contour.uncheck();
    const raw=await sampleSlice(page,'kidneys','ct',false);
    assert.equal(raw.index,first.index);assert.notEqual(raw.hash,first.hash,'turning off the outline must expose the plain CT');
    await contour.check();
    assert.equal((await sampleSlice(page,'kidneys','ct')).hash,first.hash);
    await checkVolumes(page,'kidneys');
    await page.locator('[data-mouse-layer=labels]').click();await selection(page,'kidneys','labels');
    const labels=await sampleSlice(page,'kidneys','labels');
    assert.equal(first.index,labels.index);assert.notEqual(first.hash,labels.hash,'switching the base image should change the pixels');
    await moveRange(page,phone);
    const displaced=await sampleSlice(page,'kidneys','labels');
    assert.notEqual(displaced.index,labels.index);assert.notEqual(displaced.hash,labels.hash,'moving the slider should change the slice');
    await page.locator('[data-mouse-layer=ct]').click();await selection(page,'kidneys','ct');
    assert.equal((await sampleSlice(page,'kidneys','ct')).index,displaced.index);
    for(const key of ['heart','liver']){
      await page.locator('#mouse-measure-parts').selectOption(key);await selection(page,key,'ct');
      await checkVolumes(page,key);await sampleSlice(page,key,'ct');
    }
    const clicked=noGL?'static':await clickOrganOnModel(page,phone);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
    await page.locator('#leave').click();await page.locator('#catalog').waitFor({state:'visible'});
    await enter(page,'cow');
    assert.ok(await page.locator('#mouse-measure').isHidden());
    assert.equal(await page.locator('#mouse-measure-open').getAttribute('aria-controls'),'model-measure');
    assert.ok(await page.locator('#mouse-measure-open').isVisible());
    await page.locator('#leave').click();await page.locator('#catalog').waitFor({state:'visible'});
    await enter(page,'mouse');assert.ok(await page.locator('#mouse-measure').isHidden());
    await page.locator('#mouse-measure-open').click();await selection(page,'kidneys','ct');
    assert.equal((await sampleSlice(page,'kidneys','ct')).index,first.index);
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Mouse volume and slices passed',tag,'3D pick',clicked);
  }finally{await context.close();}
}

(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const local=process.platform==='win32'?path.join(process.env.PROGRAMFILES||'C:/Program Files','Google/Chrome/Application/chrome.exe'):'';
  const executablePath=process.env.CHROME_PATH||(local&&fs.existsSync(local)?local:undefined);
  const browser=await playwright().chromium.launch({executablePath,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']});
  try{for(const [phone,noGL] of [[false,false],[true,false],[true,true]])await check(browser,phone,noGL);}
  finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
