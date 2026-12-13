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
    await page.setViewportSize({width:1684,height:923});
    await page.goto(entry);
    await page.waitForFunction(()=>document.body.dataset.ready==='true');
    await page.evaluate(()=>{
      const draw=MorphologyViewer.prototype.draw;
      MorphologyViewer.prototype.draw=function(){
        if(this.canvas.id==='scene')window.v=this;
        return draw.call(this);
      };
      location.hash='#observe/perch';
    });
    await page.waitForFunction(()=>window.v?.current?.id==='perch'&&document.querySelector('#viewer').getAttribute('aria-busy')==='false');
    const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
    const shot=async label=>{
      if(!process.argv.includes('--shots'))return;
      fs.mkdirSync(path.join(root,'.qa'),{recursive:true});
      await page.screenshot({path:path.join(root,'.qa','perch-eye-'+label+'.jpg'),quality:94});
    };
    // Click a real vertex of the far-side eye with its surface facing the camera.
    // The original report showed slice 4 of 48, not the eye on the opposite cheek.
    const clickEye=async(index)=>{
      const target=await page.evaluate(async index=>{
        const r=(await AtlasModelMeasurements.load('perch')).organs.eye;
        const step=(r.hi[r.axis]-r.lo[r.axis])/r.sliceCount;
        const layer=r.lo[r.axis]+(index-.5)*step;
        let best=Infinity,hit;
        for(const {mesh,part} of v.current.entries){
          if(part!=='eye')continue;
          const attr=mesh.geometry.getAttribute('position');
          for(let i=0;i<attr.count;i++){
            const p=new THREE.Vector3().fromBufferAttribute(attr,i);
            if(Math.abs(p.getComponent(r.axis)-layer)>.20*step)continue;
            const d=Math.hypot(p.x+1.685,p.y-.212);
            if(d<best){best=d;hit=mesh.localToWorld(p);}
          }
        }
        const q=hit.project(v.camera);
        return [innerWidth*(q.x+1)/2,innerHeight*(1-q.y)/2];
      },index);
      await page.mouse.click(...target);
      await page.waitForSelector('#model-measure-body:visible');
      await settle();
      assert.equal(await page.inputValue('#model-measure-parts'),'eye');
      assert.equal(await page.inputValue('#model-slice'),String(index));
    };
    // Compare rendered pixels with/without the orange line. A hidden HTML
    // label alone must never qualify as hiding the section through the skull.
    const sample=()=>page.evaluate(()=>{
      const line=v.current.root.children.find(o=>o.isLineSegments&&o.renderOrder===25);
      const gl=v.renderer.getContext();
      const pin=v.anchor.clone().project(v.camera);
      const x=(pin.x+1)*innerWidth/2,y=(1-pin.y)*innerHeight/2;
      const pixels=on=>{
        line.visible=on;v.draw();
        const data=new Uint8Array(144*144*4);
        gl.readPixels(Math.round(x)-72,innerHeight-Math.round(y)-72,144,144,gl.RGBA,gl.UNSIGNED_BYTE,data);
        return data;
      };
      const off=pixels(false),on=pixels(true);
      let changes=0;
      for(let i=0;i<off.length;i+=4)if(Math.abs(off[i]-on[i])+Math.abs(off[i+1]-on[i+1])+Math.abs(off[i+2]-on[i+2])>10)changes++;
      const tag=document.getElementById('tag'),rect=tag.getBoundingClientRect(),dot=getComputedStyle(tag,'::before');
      const error=tag.hidden?null:Math.hypot(rect.x+tag.clientLeft+parseFloat(dot.left)-x,rect.y+tag.clientTop+parseFloat(dot.top)-y);
      let bottom=0;
      for(const p of v.current.points)bottom=Math.max(bottom,(1-p.clone().project(v.camera).y)*innerHeight/2);
      return {changes,error,azimuth:v.azimuth,z:v.anchor.z,layer:document.getElementById('model-slice').value,
        labeled:!tag.hidden,returnable:!document.getElementById('return-to-pick').hidden,bottomGap:innerHeight-bottom};
    });
    await page.evaluate(()=>{v.azimuth=Math.PI;v.elevation=.055;v.draw();});
    await clickEye(4);
    const front=await sample();
    console.log('Facing the selected eye',front);
    assert.ok(front.z<0&&front.labeled&&!front.returnable&&front.changes>0&&front.error<1);
    await shot('selected');
    const turn=async()=>{
      await page.mouse.move(530,470);await page.mouse.down();
      await page.mouse.move(886,468,{steps:3});await settle();
      assert.equal(await page.isVisible('#tag'),false,'hide while dragging');
      await page.mouse.up();await page.mouse.wheel(0,-110);await settle();
    };
    await turn();
    const away=await sample();
    console.log('Facing the other eye',away);
    assert.equal(away.z,front.z);
    assert.equal(away.layer,'4');
    assert.ok(!away.labeled&&away.returnable&&away.changes===0&&away.bottomGap>12);
    await shot('hidden');
    await page.click('#return-to-pick');await settle();
    const restored=await sample();
    assert.equal(restored.layer,'4');
    assert.equal(restored.z,front.z);
    assert.ok(restored.labeled&&!restored.returnable&&restored.changes>0&&restored.error<1);
    assert.ok(Math.abs(restored.azimuth-front.azimuth)<1e-6);
    await turn();
    await clickEye(45);
    const other=await sample();
    console.log('Clicked the visible eye',other);
    assert.ok(other.z>0&&other.labeled&&!other.returnable&&other.changes>0&&other.error<1);
    await shot('visible');
    await page.click('#dismiss-detail');await settle();
    assert.equal(await page.isVisible('#return-to-pick'),false);
    assert.equal(await page.isVisible('#tag'),false);
    console.log('PASS opposite eyes, projected pins, true occlusion, original slice and return to pick.');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
