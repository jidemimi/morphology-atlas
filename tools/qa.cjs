/* Use --models-only for geometry, or --muzzles-only for the read-only close-up regression. */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const out = path.join(root, '.qa');
const models = ['monarch','octopus','bluetit','human','gecko','sunflower','starfish','jelly','rabbit','trout','bee','snail','lily',
  'mouse','hedgehog','pigeon','toad','earthworm','spider','cat','dog','horse','cow','seaturtle','bat','fern','mushroom','axolotl','ladybird','perch','pea',
  'flytrap','penguin','cornsnake','crayfish'];
function loadPlaywright() {
  const candidates = [
    process.env.PLAYWRIGHT_PATH, 'playwright',
    path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),
  ].filter(Boolean);
  for (const candidate of candidates) {
    try { return require(candidate); }
    catch (error) { if (error.code !== 'MODULE_NOT_FOUND') throw error; }
  }
  throw new Error('Install playwright or set PLAYWRIGHT_PATH.');
}

async function checkModels(context) {
  const requested=process.argv.includes('--models-only')?process.argv.slice(process.argv.indexOf('--models-only')+1):[];
  const available=requested.length?requested:models;
  for(const id of available)assert.ok(models.includes(id)&&fs.existsSync(path.join(dist,'models',id+'.js')),'Missing model '+id);
  const harness = path.join(out, 'models.html');
  fs.writeFileSync(harness, '<meta charset="utf-8"><style>*{margin:0}</style>'
    + ['vendor/three.min.js', ...(available.includes('human')?['assets/human-atlas.js']:[]),
        ...(available.includes('cow')||available.includes('horse')?['assets/cow-hair.js']:[]),
        ...(available.includes('mouse')?['assets/mouse-atlas.js','mouse-exterior.js']:[]),
        ...(available.includes('cat')||available.includes('dog')?['models/carnivora-geometry.js']:[]),
        ...(available.includes('horse')||available.includes('cow')?['ungulate-mouth.js']:[]),
        ...(available.includes('monarch')?['assets/monarch-wings.js']:[]),
        ...available.map(id => 'models/' + id + '.js')]
      .map(src => '<script src="../dist/' + src + '"></script>').join(''));
  const page = await context.newPage();
  await page.setViewportSize({ width: 910, height: 660 });
  await page.goto(pathToFileURL(harness).href);
  const reports = [];
  for (const id of available) {
    const report = await page.evaluate(id => {
      const T = window.THREE;
      const spec = window.BIO_MODELS[id];
      const model = spec.build(T);
      const declared = new Set(spec.parts.map(part => part.id));
      if(declared.size!==spec.parts.length)throw new Error(id+': duplicated structure identifier');
      if(spec.parts.some(p=>['name','system','location','role','observe'].some(k=>!p[k]?.trim())))throw new Error(id+': incomplete anatomy note');
      const represented = new Map();
      let triangles = 0, meshes = 0;
      for (const group of [model.outer, model.inner]) {
        group.updateWorldMatrix(true,true);
        group.traverse(obj => {
          if (!obj.isMesh) return;
          const geom = obj.geometry;
          if (!geom.attributes.position.array.every(Number.isFinite)) throw new Error(id + ': invalid coordinates');
          if (geom.attributes.normal && !geom.attributes.normal.array.every(Number.isFinite)) throw new Error(id + ': invalid normals');
          let part = obj;
          while (part && !part.userData.part) part = part.parent;
          if (!part || !declared.has(part.userData.part)) throw new Error(id + ': unmapped mesh ' + obj.name);
          if(!represented.has(part.userData.part))represented.set(part.userData.part,[]);
          represented.get(part.userData.part).push(obj);
          if (geom.attributes.color && geom.attributes.color.count!==geom.attributes.position.count) throw new Error(id+': incomplete vertex colors');
          meshes++;
          triangles += (geom.index ? geom.index.count : geom.attributes.position.count) / 3 * (obj.isInstancedMesh ? obj.count : 1);
        });
      }
      const missing = [...declared].filter(key => !represented.has(key));
      if (missing.length) throw new Error(id + ': missing parts ' + missing.join(', '));
      // An isolated organ may be tiny or hidden behind its neighbours in the whole
      // animal. Probe a real triangle on one of its meshes in world coordinates.
      const ray=new T.Raycaster();
      function triangleHit(mesh){
        const geo=mesh.geometry,pos=geo.attributes.position,index=geo.index;
        const count=Math.floor((index?.count||pos.count)/3),matrix=mesh.matrixWorld.clone();
        if(mesh.isInstancedMesh){
          if(!mesh.count)return false;
          const instance=new T.Matrix4();mesh.getMatrixAt(0,instance);matrix.multiply(instance);
        }
        const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
        const vertex=(i,v)=>v.fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(matrix);
        // A fixed face stride can repeatedly land on the degenerate polar row
        // of every identically tessellated organ lobe.
        for(let i=0;i<Math.min(count,72);i++){
          const tri=count<=72?i:Math.floor(count*((.3471+i*.618033989)%1));
          vertex(tri*3,a);vertex(tri*3+1,b);vertex(tri*3+2,c);
          const n=b.clone().sub(a).cross(c.clone().sub(a)),length=n.length();
          if(length<1e-10)continue;
          const center=a.clone().add(b).add(c).multiplyScalar(1/3),offset=Math.max(1e-6,Math.sqrt(length)*.02);
          n.multiplyScalar(1/length);ray.far=offset*3;
          for(const sign of [1,-1]){
            ray.set(center.clone().addScaledVector(n,sign*offset),n.clone().multiplyScalar(-sign));
            if(ray.intersectObject(mesh,false).length)return true;
          }
        }
        return false;
      }
      for(const [key,meshesForPart] of represented) {
        if(!meshesForPart.some(triangleHit))throw new Error(id+': ray could not pick isolated '+key);
      }
      const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      r.setSize(910, 660);
      r.setScissorTest(true);
      r.setClearColor(0xf0ece3);
      document.body.replaceChildren(r.domElement);
      const settings = { trout: [-.5, .17, 7], lily: [4.4, 3.6, 6.2], jelly: [1.8, 1.3, 7], human:[.5,0,7],snail:[.8,2.9,7],bee:[2,2.3,7],rabbit:[-2,1,7] };
      for (const [index, group] of [model.outer, model.inner].entries()) {
        const scene = new T.Scene();
        scene.add(group);
        scene.add(new T.HemisphereLight(0xfff9ea, 0x8b8980, 2.2));
        const key = new T.DirectionalLight(0xfff7e7, 1.7);
        key.position.set(-3, 4, 4);
        scene.add(key);
        const angles=spec.view; const d=angles?[Math.sin(angles.azimuth)*Math.cos(angles.elevation), Math.sin(angles.elevation), Math.cos(angles.azimuth)*Math.cos(angles.elevation)]:settings[id]||[.7,1.2,7];
        const direction = new T.Vector3(...d).normalize();
        const cam = new T.OrthographicCamera(-3, 3, 2, -2, .01, 40);
        const box = new T.Box3().setFromObject(group);
        const center = box.getCenter(new T.Vector3());
        cam.position.copy(center).addScaledVector(direction, 8);
        cam.lookAt(center);
        cam.updateMatrixWorld(true);
        const points = [];
        for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z])
          points.push(new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse));
        const height = Math.max(...points.map(p => Math.max(Math.abs(p.y), Math.abs(p.x)*330/910))) * 1.09;
        cam.top=height; cam.bottom=-height; cam.left=-height*910/330; cam.right=-cam.left; cam.updateProjectionMatrix();
        r.setViewport(0, 330*(1-index), 910, 330);
        r.setScissor(0, 330*(1-index), 910, 330);
        r.render(scene,cam);
      }
      window.disposePreview = () => {
        const disposed = new Set();
        for (const group of [model.outer, model.inner]) group.traverse(o => {
          for (const item of [o.geometry, ...[].concat(o.material || [])]) {
            if (!item || disposed.has(item)) continue;
            disposed.add(item);
            if (item.map) item.map.dispose();
            item.dispose();
          }
        });
        r.dispose();
        r.forceContextLoss();
      };
      return { model:id, meshes, triangles, selectable:represented.size };
    }, id);
    reports.push(report);
    await page.locator('canvas').screenshot({ path: path.join(out, id + '-model.png') });
    await page.evaluate(() => window.disposePreview());
  }
  await page.close();
  return reports;
}

const state = page => page.evaluate(() => window.atlasDemo.state());
async function pickOnCanvas(page,id) {
  const canvas=page.locator('#scene');
  await canvas.scrollIntoViewIfNeeded();
  const box=await canvas.boundingBox();
  const initial=(await state(page)).part;
  for (const y of [.51,.45,.57,.34,.64,.74,.26]) {
    for (const x of [.46,.53,.35,.64,.28,.71]) {
      await page.mouse.click(box.x+box.width*x,box.y+box.height*y);
      const current=await state(page);
      if(current.part && current.part!==initial) {
        assert.equal(await page.locator('#part-select').inputValue(),current.part);
        return;
      }
    }
  }
  throw new Error(id+': picking the model did not change the active structure');
}
async function openAtlas(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors=[], remote=[];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => {if (/^https?:/.test(req.url())) remote.push(req.url());});
  await page.goto(pathToFileURL(path.join(dist,'index.html')).href);
  await page.waitForFunction(() => document.body.dataset.ready === 'true' && window.atlasDemo);
  return {page, errors, remote};
}

async function writeThumbnails(page, selected=models) {
  const folder=path.join(dist,'assets');
  for (const id of selected) {
    if (!fs.existsSync(path.join(dist,'models',id+'.js'))) continue;
    const output=await page.evaluate(async id => {
      const source=await window.atlasDemo.thumbnail(id);
      if (!source.startsWith('data:image/png')) throw new Error('Thumbnail PNG missing for '+id);
      const pic=new Image();
      pic.src=source;
      await pic.decode();
      const canvas=document.createElement('canvas');
      canvas.width=pic.naturalWidth;
      canvas.height=pic.naturalHeight;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(pic,0,0);
      const p=ctx.getImageData(0,0,canvas.width,canvas.height).data;
      const colors=new Set();
      for (let i=0;i<p.length;i+=4*29) {
        if (p[i+3]>50) colors.add((p[i]>>4)*256+(p[i+1]>>4)*16+(p[i+2]>>4));
      }
      return {content:canvas.toDataURL('image/webp',.94), w:canvas.width,h:canvas.height,colors:colors.size};
    },id);
    assert.ok(output.w>=128&&output.h>=90&&output.colors>=9,id+' blank or small thumbnail');
    assert.ok(output.content.startsWith('data:image/webp;base64,'),'WebP encoder unavailable');
    fs.writeFileSync(path.join(folder,id+'.webp'),Buffer.from(output.content.split(',')[1],'base64'));
    console.log('Thumbnail',id,output.w,output.h,output.colors);
  }
}

async function checkLibrary(page) {
  assert.ok(await page.locator('#catalog').isVisible(),'library is the opening page');
  assert.ok(await page.locator('#viewer').isHidden());
  assert.equal((await state(page)).species,null);
  const cards=page.locator('#catalog-cards .spec-card');
  assert.equal(await cards.count(),models.length);
  assert.deepEqual([...await cards.evaluateAll(items=>items.map(b=>b.dataset.species))].sort(), [...models].sort());
  // The catalogue defers offscreen previews. Scroll through lazy images as
  // a visitor would so a missing file still fails this full-gallery check.
  await page.evaluate(async()=>{
    const top=window.scrollY;
    for(const img of document.querySelectorAll('#catalog-cards img[loading=lazy]')){
      if(!img.complete){
        img.scrollIntoView({block:'center',behavior:'instant'});
        await new Promise(resolve=>requestAnimationFrame(resolve));
      }
    }
    window.scrollTo({top,behavior:'instant'});
  });
  await page.waitForFunction(()=>[...document.querySelectorAll('#catalog-cards img,#feature-image')].every(i=>i.complete&&i.naturalWidth));
  await page.screenshot({path:path.join(out,'catalog-v2.png')});
  for(const [category,count] of [['陆生动物',19],['水生动物',9],['人体',1],['植物',5],['真菌',1],['全部',35]]) {
    await page.locator('#taxa').getByRole('button',{name:category,exact:true}).click();
    assert.equal(await cards.count(),count,'filter '+category);
  }
  await page.locator('#search').fill('Oncorhynchus');
  assert.equal(await cards.count(),1);assert.equal(await cards.first().getAttribute('data-species'),'trout');
  await page.locator('#search').fill('Bufo bufo');
  assert.equal(await cards.count(),1);assert.equal(await cards.first().getAttribute('data-species'),'toad');
  await page.locator('#search').fill('墨囊');assert.equal(await cards.count(),1);
  assert.equal(await cards.first().getAttribute('data-species'),'octopus');
  for(const [term,id] of [['皇帝企鹅','penguin'],['玉米锦蛇','cornsnake'],['小龙虾','crayfish'],['触发毛','flytrap']]){
    await page.locator('#search').fill(term);assert.equal(await cards.count(),1,'search '+term);
    assert.equal(await cards.first().getAttribute('data-species'),id);
  }
  for(const [term,id] of [['蝙蝠','bat'],['Chelonia mydas','seaturtle'],['孢子囊群','fern'],['短菌褶','mushroom']]){
    await page.locator('#search').fill(term);assert.equal(await cards.count(),1,'search '+term);
    assert.equal(await cards.first().getAttribute('data-species'),id);
  }
  await page.locator('#search').fill('no_such_organ');
  assert.ok(await page.locator('#empty').isVisible());
  await page.locator('#clear-search').click();
  await page.locator('#guide').click();assert.ok(await page.locator('#modal').isVisible());
  await page.keyboard.press('Escape');assert.ok(await page.locator('#modal').isHidden());
}
async function enterCard(page,id) {
  await page.locator('.spec-card[data-species="'+id+'"]').click();
  await page.waitForFunction(id=>window.atlasDemo.state().species===id
    &&window.atlasDemo.state().meshCount>0&&document.querySelector('#viewer').getAttribute('aria-busy')==='false',id);
  assert.ok(await page.locator('#catalog').isHidden());
  assert.ok(await page.locator('#scene').isVisible());
  const covers=await page.locator('#viewer').evaluate(el=>{const r=el.getBoundingClientRect();
    return Math.abs(r.left)<2&&Math.abs(r.top)<2&&Math.abs(r.width-innerWidth)<2&&Math.abs(r.height-innerHeight)<2;
  });
  assert.ok(covers,'observer fills viewport');
  assert.equal((await state(page)).part,null);
  assert.ok(await page.locator('#part-detail').isHidden());
  assert.ok(await page.locator('#tools-panel').isHidden());
}
async function openTools(page) {
  if(await page.locator('#tools-panel').isHidden())await page.locator('#tools-toggle').click();
}
async function returnToLibrary(page,via) {
  if(via==='history') await page.goBack();
  else if(via==='escape') await page.keyboard.press('Escape');
  else await page.locator('#leave').click();
  await page.waitForFunction(()=>window.atlasDemo.state().species===null);
  assert.ok(await page.locator('#catalog').isVisible());
}
async function checkOrganSection(page,chosen,exitMode,direct){
  const shortcut=page.locator('#section-part');
  if(direct)await shortcut.click();
  else await page.locator('[data-mode="section"]').click();
  const selected=await state(page), note=page.locator('#part-detail'), slider=page.locator('#slice');
  assert.equal(selected.mode,'section');assert.equal(selected.isolated,true);
  assert.equal(selected.part,chosen,'isolating an organ then switching to section lost its selection');
  assert.equal(await page.locator('#part-select').inputValue(),chosen);
  assert.ok(await slider.isVisible(),'organ-only section slider hidden');
  assert.equal(await shortcut.getAttribute('aria-pressed'),'true');
  assert.equal(await shortcut.textContent(),'合拢切面');
  await page.waitForFunction(id=>window.organFrameQA?.id===id,chosen);
  assert.ok(await page.evaluate(()=>window.organFrameQA.clear),'focused organ center is hidden behind its note or viewport edge');
  let previous=null;
  for(const depth of [32,71]){
    const revision=await page.evaluate(()=>window.sectionQA.revision);
    await slider.fill(String(depth));
    await page.waitForFunction(n=>window.sectionQA.revision>n,revision);
    const cut=await page.evaluate(()=>window.sectionQA);
    assert.deepEqual(cut.parts,[chosen],'another organ was passed to the clipping overlay');
    assert.deepEqual(await page.evaluate(()=>window.appearanceQA.parts),[chosen],'unselected organ remained visible');
    assert.ok(cut.contours>0,'isolated organ has no section at '+depth+'%');
    assert.ok(cut.z>=cut.zMin-.0001&&cut.z<=cut.zMax+.0001,'cut plane lies outside organ bounds');
    if(previous!==null)assert.ok(cut.z<previous-.00001,'isolated cut did not advance within organ');
    previous=cut.z;
  }
  if(direct){
    await shortcut.click();
    const uncut=await state(page);
    assert.equal(uncut.isolated,true,'closing cut must retain single-organ view');
    assert.equal(uncut.part,chosen);assert.notEqual(uncut.mode,'section');
    assert.ok(await slider.isHidden());assert.equal(await shortcut.textContent(),'单独剖开');
    assert.deepEqual(await page.evaluate(()=>window.appearanceQA.parts),[chosen]);
    await shortcut.click();assert.ok(await slider.isVisible());
  }
  await page.locator('[data-mode="'+exitMode+'"]').click();
  const restored=await state(page);
  assert.equal(restored.mode,exitMode);assert.equal(restored.isolated,false);
  assert.equal(restored.part,null);assert.ok(await note.isHidden());
  assert.ok(await slider.isHidden());
  const visible=await page.evaluate(()=>window.appearanceQA);
  assert.deepEqual(visible.parts,visible.whole,'whole specimen failed to return');
}
function observeOrganFrame(){
  const draw=MorphologyViewer.prototype.draw;
  MorphologyViewer.prototype.draw=function(...args){
    const result=draw.apply(this,args);
    window.organFrameQA=null;
    if(this.isolated&&this.part){
      const p=this.boundsFor(this.part).getCenter(new THREE.Vector3()).project(this.camera);
      const viewport=this.canvas.getBoundingClientRect(),note=document.getElementById('part-detail').getBoundingClientRect();
      const x=viewport.x+(1+p.x)*viewport.width/2,y=viewport.y+(1-p.y)*viewport.height/2;
      const behind=x>=note.left&&x<=note.right&&y>=note.top&&y<=note.bottom;
      window.organFrameQA={id:this.part,clear:!behind&&Math.abs(p.x)<1&&Math.abs(p.y)<1};
    }
    return result;
  };
}
async function clickVisibleStomach(page){
  const pixel=await page.evaluate(()=>{
    const v=window.pickViewerQA,canvas=v.canvas,rect=canvas.getBoundingClientRect();
    const original=v.onPick,ids=window.BIO_MODELS.cow.partGroups[0].members;
    let hit=null;
    v.onPick=id=>{hit=id;};
    try{
      v.draw();
      for(let row=1;row<22;row++)for(let col=1;col<39;col++){
        const x=rect.left+rect.width*col/39,y=rect.top+rect.height*row/22;
        if(document.elementFromPoint(x,y)!==canvas)continue;
        hit=null;v.pick(x,y);
        if(ids.includes(hit))return {x,y,id:hit};
      }
      return null;
    }finally{v.onPick=original;}
  });
  assert.ok(pixel,'no stomach chamber visible to the user');await page.mouse.click(pixel.x,pixel.y);return pixel.id;
}
async function testInteractions(context) {
  const {page,errors,remote}=await openAtlas(context);
  await checkLibrary(page);
  await page.evaluate(observeOrganFrame);
  await page.evaluate(()=>{
    const appearance=MorphologyViewer.prototype.appearance;
    MorphologyViewer.prototype.appearance=function(...args){
      const result=appearance.apply(this,args);
      window.pickViewerQA=this;
      const unique=entries=>[...new Set(entries.map(e=>e.part))].sort();
      window.appearanceQA={parts:unique(this.current.entries.filter(e=>e.mesh.visible)),
        whole:unique(this.current.entries.filter(e=>this.mode!=='outer'||e.outer||e.surface))};
      return result;
    };
    const section=window.AtlasSection;
    if (!section) throw new Error('Section geometry not loaded');
    const original=section.build;
    section.build=(...args)=>{
      const result=original(...args);
      const targets=args[3],bounds=new THREE.Box3();
      for(const {mesh} of targets)bounds.expandByObject(mesh);
      window.sectionQA={
        revision:(window.sectionQA?.revision||0)+1,
        parts:[...new Set(targets.map(e=>e.part))],z:args[2],zMin:bounds.min.z,zMax:bounds.max.z,
        filled:result.children.filter(o=>o.isMesh&&o.geometry.attributes.position.count>0).length,
        contours:result.children.filter(o=>o.isLineSegments&&o.geometry.attributes.position.count>0).length,
      };
      window.fishCapQA=null;
      for(const cap of result.children.filter(o=>window.atlasDemo.state().species==='trout'&&o.isMesh&&o.userData.part==='bladder')) {
        cap.onBeforeRender=(renderer,scene,camera)=>{
          const attr=cap.geometry.attributes.position;
          let best=null, maxArea=0;
          for(let i=0;i+2<attr.count;i+=3) {
            const points=[i,i+1,i+2].map(n=>new THREE.Vector3().fromBufferAttribute(attr,n).applyMatrix4(cap.matrixWorld).project(camera));
            const [a,b,c]=points;
            const area=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x));
            if(area>maxArea){maxArea=area;best={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3};}
          }
          if(best)window.fishCapQA=best;
        };
      }
      return result;
    };
  });

  const list=[];
  for(const id of models){
    await enterCard(page,id);
    if(id==='cow'){
      const chambers=['rumen','reticulum','omasum','abomasum'];
      await page.locator('#group-tour').click();
      assert.equal((await state(page)).part,'stomach');assert.equal((await state(page)).isolated,true);
      assert.deepEqual(await page.evaluate(()=>window.appearanceQA.parts),[...chambers].sort());
      const choices=page.locator('#group-guide button:not(.back-group)');
      for(const [i,chamber] of chambers.entries()){
        await choices.nth(i).click();assert.equal((await state(page)).part,chamber);
        assert.equal((await state(page)).mode,'section');
        assert.deepEqual(await page.evaluate(()=>window.sectionQA.parts),[chamber]);
        assert.ok(await page.evaluate(()=>window.sectionQA.contours>0));
        assert.ok((await page.locator('#role').textContent()).length>8);
      }
      await page.locator('#group-guide .back-group').click();
      assert.equal((await state(page)).mode,'inner');
      assert.deepEqual(await page.evaluate(()=>window.appearanceQA.parts),[...chambers].sort());
      await page.locator('#dismiss-detail').click();
      await clickVisibleStomach(page);assert.equal((await state(page)).part,'stomach');
      const hit=await clickVisibleStomach(page);assert.equal((await state(page)).part,hit);assert.equal((await state(page)).mode,'section');
      await page.locator('[data-mode="outer"]').click();
    }
    if(id==='mouse'){
      assert.ok((await state(page)).illustrated);
      await page.locator('[data-exterior="scan"]').click();assert.equal((await state(page)).illustrated,false);
      await page.locator('[data-exterior="art"]').click();
      await openTools(page);await page.locator('#part-select').selectOption('surface');await page.locator('#section-part').click();
      assert.equal((await state(page)).illustrated,false);assert.equal((await state(page)).mode,'section');
      await page.locator('[data-mode="outer"]').click();assert.ok((await state(page)).illustrated);
    }
    if(id==='monarch')await page.screenshot({path:path.join(out,'observer-v2.png')});
    await page.locator('[data-mode="inner"]').click();
    assert.equal((await state(page)).part,null);
    assert.ok(await page.locator('#part-detail').isHidden(),'mode switch opened a note');
    await pickOnCanvas(page,id);
    assert.ok(await page.locator('#part-detail').isVisible());
    await page.locator('#dismiss-detail').click();
    assert.ok(await page.locator('#part-detail').isHidden());
    assert.equal((await state(page)).part,null);
    await page.locator('[data-mode="section"]').click();
    assert.ok(await page.locator('#part-detail').isHidden());
    const range=page.locator('#slice');
    assert.ok(await range.isVisible());
    const info=await page.evaluate(()=>window.sectionQA);
    assert.ok(info.contours>0,id+': no section outlines');
    if(id==='trout'){
      await page.waitForFunction(()=>!!window.fishCapQA);
      const target=await page.evaluate(()=>window.fishCapQA),box=await page.locator('#scene').boundingBox();
      await page.mouse.click(box.x+(target.x+1)*box.width/2,box.y+(1-target.y)*box.height/2);
      assert.equal((await state(page)).part,'bladder','real click on swim-bladder section cap');
      assert.ok(await page.locator('#part-detail').isVisible());
      await page.keyboard.press('Escape');
      assert.ok(await page.locator('#part-detail').isHidden());
    }
    await range.fill('24');await page.waitForFunction(()=>document.getElementById('slice-value').value==='24%'||document.getElementById('slice-value').textContent==='24%');
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const before=id==='trout'?await page.locator('#scene').screenshot():null;
    await range.fill('75');await page.waitForFunction(()=>document.getElementById('slice-value').textContent==='75%');
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    if(before)assert.ok(!before.equals(await page.locator('#scene').screenshot()),'slice did not redraw');
    await page.locator('[data-mode="outer"]').click();assert.ok(await range.isHidden());
    await openTools(page);
    const select=page.locator('#part-select'),keys=await select.locator('option:not([data-assembly])').evaluateAll(items=>items.map(o=>o.value).filter(Boolean));
    const checked=await select.evaluate(el=>{
      const verified=[];
      for(const opt of [...el.options].filter(item=>item.value&&!item.hasAttribute('data-assembly'))){
        const current=window.atlasDemo.state().species,structure=window.BIO_MODELS[current].parts.find(p=>p.id===opt.value);
        if(!structure||opt.parentElement.tagName!=='OPTGROUP'||opt.parentElement.label!==structure.system)return null;
        el.value=opt.value;el.dispatchEvent(new Event('change',{bubbles:true}));
        if(window.atlasDemo.state().part!==opt.value||document.getElementById('part-name').textContent!==opt.textContent)return null;
        verified.push(opt.value);
      }
      return verified;
    });
    assert.deepEqual(checked,keys,'directory must expose every annotated structure');
    await openTools(page);
    const chosen=id==='trout'?'gills':id==='human'?'lung':keys.at(-1);
    await select.selectOption(chosen);
    assert.equal((await state(page)).part,chosen,'directory selection');
    assert.ok(await page.locator('#part-detail').isVisible());
    assert.ok(await page.locator('#tools-panel').isHidden());
    assert.ok((await page.locator('#location').textContent()).trim()&&(await page.locator('#role').textContent()).trim());
    if(id==='trout')await page.screenshot({path:path.join(out,'detail-v2.png')});
    await page.locator('#focus').click();
    await page.locator('#isolate').click();assert.equal((await state(page)).isolated,true);
    // Paired gill arches encompass an empty medial space. Use the broad, central swim bladder
    // for a precise two-depth intersection in the local-section regression.
    const sectionOrgan={trout:'bladder',toad:'stomach',human:'lung',mouse:'heart',hedgehog:'uterus'}[id];
    if(sectionOrgan){
      await page.locator('#isolate').click();
      await openTools(page);await select.selectOption(sectionOrgan);
      const direct=id==='mouse'||id==='human'||id==='hedgehog';
      if(!direct)await page.locator('#isolate').click();
      await checkOrganSection(page,sectionOrgan,id==='trout'||id==='mouse'?'inner':'outer',direct);
    }else{
      await page.locator('#isolate').click();assert.equal((await state(page)).isolated,false);
      await page.keyboard.press('Escape');assert.ok(await page.locator('#part-detail').isHidden());
    }
    await openTools(page);await page.locator('#references').click();
    assert.ok(await page.locator('#modal').isVisible());assert.ok(await page.locator('#dialog-content a').count()>0);
    await page.keyboard.press('Escape');assert.ok(await page.locator('#modal').isHidden());
    assert.ok(await page.locator('#tools-panel').isVisible());
    if(id==='monarch'){
      const full=page.locator('#fullscreen');
      if(await full.isVisible()){
        await full.click();await page.waitForFunction(()=>document.fullscreenElement?.id==='viewer');
        await openTools(page);await full.click();await page.waitForFunction(()=>!document.fullscreenElement);
        await openTools(page);
      }
      await page.locator('#plus').click();await page.locator('#minus').click();await page.locator('#rotate').click();
      assert.equal(await page.locator('#rotate').getAttribute('aria-pressed'),'true');await page.locator('#rotate').click();
      await page.locator('#reset').click();const canvas=page.locator('#scene'),box=await canvas.boundingBox();
      await page.mouse.move(box.x+box.width*.58,box.y+box.height*.42);await page.mouse.down();
      await page.mouse.move(box.x+box.width*.65,box.y+box.height*.50,{steps:8});await page.mouse.up();
      await page.mouse.wheel(0,-140);await canvas.focus();await page.keyboard.press('ArrowLeft');
      assert.ok(await page.locator('#part-detail').isHidden(),'drag created a note');
      await openTools(page);
    }
    await page.keyboard.press('Escape');assert.ok(await page.locator('#tools-panel').isHidden());
    await returnToLibrary(page,id==='octopus'?'history':id==='monarch'?'escape':'button');
    console.log('Interactive',id,keys.length);
    list.push({species:id,parts:keys.length});
  }
  await page.locator('#taxa').getByRole('button',{name:'植物',exact:true}).click();
  const plantIds=()=>page.locator('.spec-card').evaluateAll(cards=>cards.map(card=>card.dataset.species));
  const filtered=await plantIds();
  await enterCard(page,'lily');await returnToLibrary(page,'history');
  assert.deepEqual(await plantIds(),filtered,'browser back lost filter');
  assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
  await page.close();return list;
}
async function testPhone(browser) {
  const context=await browser.newContext({offline:true,isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:1});
  const {page,errors,remote}=await openAtlas(context);
  await page.evaluate(observeOrganFrame);
  assert.ok(await page.locator('#catalog').isVisible());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'phone horizontal overflow');
  await page.locator('#search').fill('虹鳟');await enterCard(page,'trout');
  await page.locator('[data-mode="section"]').tap();assert.ok(await page.locator('#part-detail').isHidden());
  await page.locator('#slice').fill('70');await page.locator('[data-mode="outer"]').tap();
  await page.screenshot({path:path.join(out,'mobile-v2.png')});
  await openTools(page);await page.locator('#part-select').selectOption('gills');
  assert.ok(await page.locator('#part-detail').isVisible());await page.locator('#section-part').tap();
  assert.equal((await state(page)).part,'gills');assert.equal((await state(page)).isolated,true);
  await page.waitForFunction(()=>window.organFrameQA?.id==='gills'&&window.organFrameQA.clear);
  assert.ok(await page.locator('#slice').isVisible());
  await page.locator('#slice').fill('63');await page.waitForFunction(()=>document.getElementById('slice-value').textContent==='63%');
  await page.locator('[data-mode="outer"]').tap();
  assert.equal((await state(page)).isolated,false);assert.ok(await page.locator('#part-detail').isHidden());
  await returnToLibrary(page,'button');assert.equal(await page.locator('.spec-card').count(),1);
  assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);await context.close();
}

const muzzleLandmarks={
  cat:[-1.39,.56,.18],dog:[-1.70,.53,.20],horse:[-1.97,.65,0],
  cow:[-2.15,.45,.27],rabbit:[-1.82,.36,0],hedgehog:[-2.00,.05,0],mouse:[-1.62,.15,0],
};

async function checkMuzzles(browser,phone,gl){
  const viewport=phone?{width:390,height:844}:{width:1440,height:940};
  const context=await browser.newContext({offline:true,viewport,isMobile:phone,hasTouch:phone,deviceScaleFactor:1});
  if(!gl)await context.addInitScript(()=>{
    const native=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...opts){
      return /webgl/i.test(kind)?null:native.call(this,kind,...opts);
    };
  });
  try{
    const {page,errors,remote}=await openAtlas(context);
    // Observe the real viewer after user input. All state changes are driven by DOM or pointer input.
    if(gl)await page.evaluate(()=>{
      const original=MorphologyViewer.prototype.select;
      MorphologyViewer.prototype.select=function(...args){
        const result=original.apply(this,args),viewer=this;
        window.inspectMuzzleQA=landmark=>{
          const p=new THREE.Vector3(...landmark).project(viewer.camera),r=viewer.canvas.getBoundingClientRect();
          const x=r.x+(p.x+1)*r.width/2,y=r.y+(1-p.y)*r.height/2;
          return {close:!!viewer.muzzleFrame,center:viewer.center.toArray(),distance:viewer.distance,
            azimuth:viewer.azimuth,elevation:viewer.elevation,fullScale:viewer.distance/viewer.fullFrame().distance,
            x,y,landmarkOnStage:p.z>=-1&&p.z<=1&&document.elementFromPoint(x,y)===viewer.canvas};
        };
        return result;
      };
    });
    const inspect=id=>page.evaluate(async point=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      return window.inspectMuzzleQA(point);
    },muzzleLandmarks[id]);
    const press=locator=>phone?locator.tap():locator.click();
    const tool=page.locator('#muzzle-focus'),drawer=page.locator('#tools-panel');
    const open=async()=>{if(await drawer.isHidden())await press(page.locator('#tools-toggle'));};
    const cdp=phone&&gl?await context.newCDPSession(page):null;
    const sameFrame=(actual,expected,label)=>{
      for(const k of ['distance','azimuth','elevation'])assert.ok(Math.abs(actual[k]-expected[k])<1e-4,label+' '+k);
      assert.ok(actual.center.every((n,i)=>Math.abs(n-expected.center[i])<1e-4),label+' center');
      assert.equal(actual.close,false,label+' close-up flag');
    };
    for(const id of Object.keys(muzzleLandmarks)){
      await press(page.locator('.spec-card[data-species="'+id+'"]'));
      await page.waitForFunction(id=>window.atlasDemo.state().species===id&&document.getElementById('viewer').getAttribute('aria-busy')==='false',id);
      assert.equal(await page.locator('#scene').isVisible(),gl,id+' renderer');
      await open();
      if(!gl){
        assert.ok(await tool.isHidden(),id+' shortcut exposed without WebGL');
        await page.locator('#part-select').selectOption('heart');assert.equal((await state(page)).part,'heart');
        assert.ok(await page.locator('#role').innerText());
      }else{
        assert.ok(await tool.isVisible(),id+' missing exterior shortcut');const full=await inspect(id);
        await press(tool);const close=await inspect(id);
        assert.ok(close.close&&close.distance<full.distance*.85,id+' did not move camera closer');
        assert.ok(close.landmarkOnStage,id+' mouth obscured or off screen');
        assert.ok(await drawer.isHidden()&&await page.locator('#part-detail').isHidden());
        if(id==='cat'||id==='dog'){
          if(phone)await page.touchscreen.tap(close.x,close.y);else await page.mouse.click(close.x,close.y);
          assert.equal((await state(page)).part,'muzzle',id+' ray-pick at lips');
          await press(page.locator('#dismiss-detail'));
        }
        const x=Math.round(viewport.width*.54),y=Math.round(viewport.height*.58);
        if(cdp){
          await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
          // Finish the drag at rest. A high-velocity synthetic flick makes Chromium
          // use the next tap to stop a fling instead of sending its button click.
          for(const dx of [12,30,48,58,62]){
            await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dx/4}]});
            await new Promise(resolve=>setTimeout(resolve,32));
          }
          await new Promise(resolve=>setTimeout(resolve,130));
          await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        }else{
          await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+62,y+16,{steps:6});await page.mouse.up();
        }
        const rotated=await inspect(id);assert.ok(rotated.close&&Math.abs(rotated.azimuth-close.azimuth)>.20,id+' drag failed');
        assert.equal((await state(page)).part,null,'drag opened an anatomy note');
        await open();await press(page.locator('#reset'));sameFrame(await inspect(id),full,id+' reset');
        await open();await press(tool);await press(page.locator('[data-mode=inner]'));
        assert.equal((await state(page)).mode,'inner');const inside=await inspect(id);
        assert.ok(!inside.close&&Math.abs(inside.fullScale-1)<1e-4,id+' inner mode did not restore the whole body');
        await open();assert.ok(await tool.isHidden(),id+' shortcut exposed in inner mode');
        await press(page.locator('[data-mode=outer]'));await open();await press(tool);await open();
        await page.locator('#part-select').selectOption('heart');const selected=await state(page);
        assert.equal(selected.part,'heart');assert.equal(selected.mode,'inner');
        const organFrame=await inspect(id);
        assert.ok(!organFrame.close&&Math.abs(organFrame.fullScale-1)<1e-4&&await page.locator('#part-detail').isVisible(),id+' organ selection retained close-up');
        await press(page.locator('[data-mode=outer]'));await open();await press(tool);
        if(id==='mouse'){
          await press(page.locator('[data-exterior=scan]'));assert.equal((await state(page)).illustrated,false);
          assert.equal((await inspect(id)).close,false);await open();assert.ok(await tool.isHidden());
          await press(page.locator('[data-exterior=art]'));await open();assert.ok(await tool.isVisible());
          await press(tool);assert.ok((await inspect(id)).close);
        }
      }
      await press(page.locator('#leave'));await page.waitForFunction(()=>!window.atlasDemo.state().species);
    }
    for(const id of ['lily','trout']){
      await press(page.locator('.spec-card[data-species="'+id+'"]'));
      await page.waitForFunction(id=>window.atlasDemo.state().species===id&&document.getElementById('viewer').getAttribute('aria-busy')==='false',id);
      await open();assert.ok(await tool.isHidden(),id+' inherited exterior shortcut');
      if(gl)assert.equal((await inspect('rabbit')).close,false,id+' inherited close-up camera');
      await press(page.locator('#leave'));
    }
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Muzzle close-ups passed:',viewport.width+'x'+viewport.height,gl?'WebGL':'fallback',Object.keys(muzzleLandmarks).join(', '));
  }finally{await context.close();}
}

// Render visible teeth against a black depth mask. The resulting screen point is sent
// through the browser's ordinary click/tap handler; a label or hidden mesh cannot pass.
function visibleOralPoint(id){
  const v=window.oralViewerQA,T=window.THREE,r=v.renderer,canvas=v.canvas.getBoundingClientRect();
  const width=Math.min(480,Math.round(canvas.width)),height=Math.round(width*canvas.height/canvas.width);
  const target=new T.WebGLRenderTarget(width,height),previous=r.getRenderTarget(),saved=[],mats=[];
  const pixels=new Uint8Array(width*height*4);
  try{
    for(const e of v.current.entries){
      if(!e.mesh.visible)continue;
      const material=new T.MeshBasicMaterial({color:e.part===id?0xff0000:0,side:T.DoubleSide,toneMapped:false});
      mats.push(material);saved.push([e.mesh,e.mesh.material]);e.mesh.material=material;
    }
    v.draw();r.setRenderTarget(target);r.clear();r.render(v.scene,v.camera);
    r.readRenderTargetPixels(target,0,0,width,height,pixels);
  }finally{
    for(const [mesh,material] of saved)mesh.material=material;
    r.setRenderTarget(previous);for(const m of mats)m.dispose();target.dispose();v.draw();
  }
  const red=(x,y)=>pixels[4*(y*width+x)]>160;
  const visible=v.current.entries.filter(e=>{
    for(let n=e.mesh;n&&n!==v.current.root;n=n.parent)if(!n.visible)return false;
    return !!e.part;
  });
  const meshParts=new Map(visible.map(e=>[e.mesh,e.part])),ray=new T.Raycaster(),meshes=[...meshParts.keys()];
  function hitsPart(x,y){
    ray.setFromCamera({x:2*(x-canvas.x)/canvas.width-1,y:1-2*(y-canvas.y)/canvas.height},v.camera);
    const first=ray.intersectObjects(meshes,false)[0];return first&&meshParts.get(first.object)===id;
  }
  // Prefer the interior of a crown to pixels shared with the gum line.
  for(const step of [3,2,1,0])for(let y=3;y<height-3;y++)for(let x=3;x<width-3;x++){
    if(!red(x,y)||!red(x-step,y)||!red(x+step,y)||!red(x,y-step)||!red(x,y+step))continue;
    const px=Math.round(canvas.x+(x+.5)*canvas.width/width),py=Math.round(canvas.y+(height-y-.5)*canvas.height/height);
    if(document.elementFromPoint(px,py)===v.canvas&&hitsPart(px,py))return [px,py];
  }
  return null;
}

async function checkOpenMouths(browser,phone){
  const viewport=phone?{width:390,height:844}:{width:1440,height:940};
  const context=await browser.newContext({offline:true,viewport,hasTouch:phone,isMobile:phone});
  try{
    const {page,errors,remote}=await openAtlas(context);page.setDefaultTimeout(20000);
    await page.evaluate(()=>{
      const select=MorphologyViewer.prototype.select;
      MorphologyViewer.prototype.select=function(...args){const result=select.apply(this,args);window.oralViewerQA=this;return result;};
    });
    const act=async locator=>phone?locator.tap():locator.click();
    const button=page.locator('#gape'),oral=page.locator('#oral-select');
    const requested=process.argv.slice(process.argv.indexOf('--oral-only')+1);
    for(const id of requested)assert.ok(['cat','dog','rabbit','horse','cow'].includes(id),'Unknown mouth '+id);
    for(const [id,feature,tongue] of [['cat','canines','tongue'],['dog','canines','tongue'],['rabbit','incisors','tongue'],
      ['cow','cheekTeeth','mouth'],['horse','incisors','tongue']]){
      if(requested.length&&!requested.includes(id))continue;
      await enterCard(page,id);assert.ok(await button.isHidden());
      await act(page.locator('#tools-toggle'));await act(page.locator('#muzzle-focus'));
      assert.equal(await button.getAttribute('aria-pressed'),'false');
      await act(button);assert.ok((await state(page)).gaping);assert.ok(await oral.isVisible());
      for(const part of [feature,tongue]){
        let xy=await page.evaluate(visibleOralPoint,part);
        if(!xy){await oral.selectOption(part);xy=await page.evaluate(visibleOralPoint,part);}
        assert.ok(xy,id+' '+part+' must have exposed clickable pixels');
        if(phone)await page.touchscreen.tap(...xy);else await page.mouse.click(...xy);
        assert.equal((await state(page)).part,part,id+' actual ray hit');
        assert.ok((await page.locator('#role').textContent()).trim().length>3);
        await act(page.locator('#dismiss-detail'));
      }
      for(const key of await oral.locator('option').evaluateAll(opts=>opts.map(o=>o.value).filter(Boolean))){
        await oral.selectOption(key);assert.equal((await state(page)).part,key);
      }
      await act(button);assert.equal((await state(page)).gaping,false);assert.ok(await oral.isHidden());
      assert.ok(await page.locator('#part-detail').isHidden());
      await act(button);await oral.selectOption(feature);await act(page.locator('#isolate'));
      assert.ok((await state(page)).isolated);assert.ok(await page.evaluate(visibleOralPoint,feature),id+' isolated dentition');
      await act(page.locator('[data-mode=outer]'));
      await act(page.locator('#tools-toggle'));await act(page.locator('#muzzle-focus'));
      await act(button);await act(page.locator('[data-mode=inner]'));
      assert.equal((await state(page)).gaping,false);assert.ok(await button.isHidden());
      await act(page.locator('#leave'));
      console.log('Oral picking',viewport.width,id,feature,tongue);
    }
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
  }finally{await context.close();}
}

async function checkComparison(browser,phone,noGL=false){
  const context=await browser.newContext({offline:true,viewport:phone?{width:390,height:844}:{width:1400,height:940},hasTouch:phone,isMobile:phone});
  if(noGL)await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){return /webgl/i.test(kind)?null:get.call(this,kind,...args);};
  });
  try{
    const {page,errors,remote}=await openAtlas(context);page.setDefaultTimeout(25000);
    await page.evaluate(()=>{
      window.compareModelsQA=new Set();
      const original=ComparisonViewer.prototype.select;
      ComparisonViewer.prototype.select=function(...args){window.compareModelsQA.add(this);return original.apply(this,args);};
    });
    const panels=page.locator('#compare-room .compare-pane'),left=panels.nth(0),right=panels.nth(1);
    const wait=()=>page.waitForFunction(()=>!document.getElementById('compare-room').hidden&&
      [...document.querySelectorAll('.compare-pane')].every(p=>p.getAttribute('aria-busy')==='false'));
    await page.locator('a.compare-link').click();await wait();
    for(const [theme,a,b,x,y] of [['flight','bat','pigeon','wingMembrane','wings'],['breathing','seaturtle','trout','lungs','gills'],
      ['plants','fern','sunflower','sori','ovule'],['spores','mushroom','fern','gills','sori']]){
      await page.locator('[data-theme="'+theme+'"]').click();await wait();
      assert.equal(await left.locator('.compare-species').inputValue(),a);assert.equal(await right.locator('.compare-species').inputValue(),b);
      assert.equal(await left.locator('.compare-part').inputValue(),x);assert.equal(await right.locator('.compare-part').inputValue(),y);
      assert.ok((await left.locator('.compare-role').textContent()).trim());assert.ok((await right.locator('.compare-role').textContent()).trim());
    }
    assert.equal(await left.locator('.compare-preview').isVisible(),noGL);
    assert.ok(await left.locator('.compare-isolate').isDisabled()===noGL);
    if(!noGL){
      const cameras=()=>page.evaluate(()=>[...window.compareModelsQA].map(v=>[v.azimuth,v.distance]));
      const before=await cameras();await left.locator('canvas').focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('-');
      const linked=await cameras();for(let i=0;i<2;i++){assert.ok(linked[i][0]!==before[i][0]);assert.ok(linked[i][1]>before[i][1]);}
      await page.locator('#compare-link-views').uncheck();await left.locator('canvas').focus();await page.keyboard.press('ArrowRight');
      assert.equal((await cameras())[1][0],linked[1][0]);
      await left.locator('.compare-isolate').click();assert.equal(await left.locator('.compare-isolate').getAttribute('aria-pressed'),'true');
      await left.locator('[data-layer=inner]').click();assert.equal(await left.locator('.compare-isolate').getAttribute('aria-pressed'),'false');
      await left.locator('[data-layer=outer]').click();await page.locator('#compare-reset').click();
      const surface=left.locator('canvas');await surface.scrollIntoViewIfNeeded();
      const bounds=await surface.boundingBox();
      for(const fraction of [.39,.46,.53,.61]){
        const point={x:bounds.width*.50,y:bounds.height*fraction};
        if(phone)await surface.tap({position:point});else await surface.click({position:point});
        if(await left.locator('.compare-part').inputValue())break;
      }
      assert.ok(await left.locator('.compare-part').inputValue(),'clicking the mushroom sets its anatomy note');
    }
    await right.locator('.compare-species').selectOption('human');await wait();
    await right.locator('.compare-part').selectOption('heart');assert.ok((await right.locator('.compare-note h2').textContent()).includes('心'));
    assert.ok(await left.locator('.compare-species option[value=human]').evaluate(option=>option.disabled));
    await right.locator('.compare-detail').click();await page.waitForFunction(()=>atlasDemo.state().species==='human');
    assert.equal(await page.locator('#leave-label').textContent(),'返回对照');
    await page.locator('#leave').click();await wait();assert.equal(await right.locator('.compare-species').inputValue(),'human');
    assert.equal(await right.locator('.compare-part').inputValue(),'heart','return restores the selected structure');
    await page.locator('[data-theme=flight]').click();await wait();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'comparison overflow');
    const shot='comparison-'+(phone?'phone':'desktop')+(noGL?'-fallback':'')+'.png';
    await page.screenshot({path:path.join(out,shot),fullPage:true});
    await page.locator('.compare-back').click();assert.ok(await page.locator('#collection').isVisible());
    assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
    console.log('Comparison passed',phone?'phone':'desktop',noGL?'fallback':'WebGL');
  }finally{await context.close();}
}

async function run() {
  fs.mkdirSync(out, { recursive:true });
  const chrome = process.env.CHROME_PATH || (process.platform === 'win32'
    && path.join(process.env.PROGRAMFILES || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'));
  const browser = await loadPlaywright().chromium.launch({
    ...(chrome && fs.existsSync(chrome) ? {executablePath:chrome} : {}),
    headless:true,
    args:['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-sandbox'],
  });
  try {
    if(process.argv.includes('--compare-only')){
      for(const phone of [false,true])await checkComparison(browser,phone);
      await checkComparison(browser,true,true);return;
    }
    if(process.argv.includes('--oral-only')){
      for(const phone of [false,true])await checkOpenMouths(browser,phone);
      return;
    }
    if(process.argv.includes('--muzzles-only')){
      for(const phone of [false,true])for(const gl of [true,false])await checkMuzzles(browser,phone,gl);
      return;
    }
    const context = await browser.newContext({ offline: true, viewport:{width:1440,height:940} });
    if (process.argv.includes('--thumbnails-only')) {
      const {page}=await openAtlas(context);
      const ids=process.argv.slice(process.argv.indexOf('--thumbnails-only')+1);
      assert.ok(ids.every(id=>models.includes(id)),'unknown specimen');
      await writeThumbnails(page,ids.length?ids:models);
      await context.close();
      return;
    }
    if(!process.argv.includes('--models-only')&&!process.argv.includes('--reuse-thumbnails')) {
      const {page}=await openAtlas(context);await writeThumbnails(page);await page.close();
    }
    const reports = await checkModels(context);
    if (!process.argv.includes('--models-only')) {
      assert.equal(reports.length,models.length,'missing model');
      const tested=await testInteractions(context);
      console.log('Desktop',JSON.stringify(tested));
      await testPhone(browser);
      console.log('Mobile passed at 390 × 844');
    }
    console.log(JSON.stringify(reports,null,2));
    await context.close();
  } finally {
    await browser.close();
  }
}
run().catch(e => { console.error(e); process.exitCode=1; });
