/* Run node tools/verify_geometry.cjs [specimen ...] with Playwright and Chromium.
 * This is a buffer-integrity check. Anatomical quality still needs visual review. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL}=require('node:url');
const dist=path.resolve(__dirname,'../dist');
function playwright(){
  for(const name of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(name);}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH');
}

function verifySpecimen(id){
  const spec=BIO_MODELS[id],built=spec.build(THREE),errors=[],poses=[];
  const size={position:[3],normal:[3],uv:[2],uv1:[2],uv2:[2],color:[3,4],tangent:[4]};
  function inspect(model,pose){
    const report={pose,meshes:0,geometries:0,vertices:0,triangles:0},seen=new Set();
    for(const layer of ['outer','inner']){
      const root=model[layer];root.updateMatrixWorld(true);
      // Include hidden geometry as well as the meshes currently visible.
      root.traverse(obj=>{
        if(!obj.geometry)return;
        const g=obj.geometry;
        const name=[id,pose,layer,obj.userData.part||obj.name||'unnamed',report.meshes++].join('/');
        const fail=why=>errors.push(name+' '+why);
        function finite(arr,attr){
          for(let i=0;i<arr.length;i++)if(!Number.isFinite(arr[i])){fail(attr+'['+i+']='+arr[i]);return;}
        }
        function attribute(attr,key,expected,allowed){
          if(!attr||!attr.array)return fail('missing '+key);
          if(allowed&&!allowed.includes(attr.itemSize))fail(key+' width '+attr.itemSize);
          if(!Number.isInteger(attr.count)||attr.count!==expected)fail(key+' count '+attr.count+' expected '+expected);
          if(attr.isInterleavedBufferAttribute){
            if(attr.offset+attr.itemSize>attr.data.stride)fail(key+' exceeds stride');
          }else if(attr.array.length!==attr.count*attr.itemSize)fail(key+' incomplete buffer');
          finite(attr.array,key);
        }
        finite(obj.matrixWorld.elements,'matrixWorld');
        if(obj.morphTargetInfluences)finite(obj.morphTargetInfluences,'morph weight');
        if(obj.isInstancedMesh){
          if(!Number.isInteger(obj.count)||obj.count<0||obj.count>obj.instanceMatrix.count)fail('invalid instance count');
          attribute(obj.instanceMatrix,'instanceMatrix',obj.instanceMatrix.count,[16]);
          if(obj.instanceColor)attribute(obj.instanceColor,'instanceColor',obj.instanceMatrix.count,[3]);
        }
        if(seen.has(g))return;
        seen.add(g);report.geometries++;
        const n=g.getAttribute('position')?.count;
        if(!Number.isInteger(n)||n<1)return fail('missing or invalid positions');
        report.vertices+=n;
        for(const [k,a] of Object.entries(g.attributes)){
          attribute(a,k,a.isInstancedBufferAttribute?obj.count:n,size[k]);
        }
        for(const [k,targets] of Object.entries(g.morphAttributes)){
          targets.forEach((a,j)=>attribute(a,'morph '+k+' '+j,n,size[k]));
        }
        const total=g.index?g.index.count:n;
        if(g.index){
          attribute(g.index,'index',total,[1]);
          const arr=g.index.array;
          for(let j=0;j<total;j++)if(!Number.isInteger(arr[j])||arr[j]<0||arr[j]>=n){
            fail('index['+j+']='+arr[j]+' vertices='+n);break;
          }
        }
        if(!obj.isMesh)return;
        if(!total||total%3!==0)fail('incomplete triangle buffer '+total);
        report.triangles+=total/3;
        function range(r,label){
          const count=r.count===Infinity?total-r.start:r.count;
          if(!Number.isInteger(r.start)||!Number.isInteger(count)||r.start<0||count<0||
             r.start%3||count%3||r.start+count>total)fail(label+' '+r.start+' + '+count+' of '+total);
        }
        range(g.drawRange,'drawRange');
        g.groups.forEach((r,j)=>range(r,'group '+j));
      });
    }
    if(!report.meshes)throw Error(id+' '+pose+' missing meshes');
    // In the throat, both air and food passages must fit between the ventral
    // and dorsal surfaces, including when the lower jaw swings open.
    if(id==='cow'&&(pose==='closed'||pose==='open')){
      const skin=[],ray=new THREE.Raycaster(),v=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
      model.outer.traverseVisible(o=>{
        if(o.isMesh&&['face','coat'].includes(o.userData.part)&&o.geometry.attributes.uv)skin.push(o);
      });
      const totals={lungs:0,esophagus:0};
      model.inner.traverse(o=>{
        const part=o.userData.part;
        if(!o.isMesh||!Object.hasOwn(totals,part))return;
        const p=o.geometry.attributes.position;
        for(let i=0;i<p.count;i++){
          const {x,y,z}=v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
          if(x< -1.73||x> -1.15)continue;
          totals[part]++;
          ray.set(v.set(x,-.6,z),up);
          const hits=ray.intersectObjects(skin,false);
          if(hits.length<2||hits[0].point.y>y||hits.at(-1).point.y<y)errors.push(id+'/'+pose+'/'+part+' outside neck '+i);
        }
      });
      if(!totals.lungs||!totals.esophagus)errors.push('No bovine neck samples for '+pose);
    }
    poses.push(report);
  }
  inspect(built,'closed');
  if(spec.buildExterior)inspect(spec.buildExterior(THREE),'teaching');
  if(spec.oralParts?.length){
    built.setGape(true);inspect(built,'open');
    if(built.setOralPart){
      for(const key of spec.oralParts){built.setOralPart(key);inspect(built,'open-'+key);}
      built.setOralPart(null);
    }
    built.setGape(false);inspect(built,'reclosed');
  }
  return {id,poses,errors};
}
async function run(){
  const chrome=process.env.CHROME_PATH||(process.platform==='win32'?path.join(process.env.ProgramFiles,'Google/Chrome/Application/chrome.exe'):null);
  const browser=await playwright().chromium.launch(chrome&&fs.existsSync(chrome)?{executablePath:chrome}:{});
  try{
    const page=await browser.newPage({offline:true});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto(pathToFileURL(path.join(dist,'index.html')).href);
    for(const asset of ['human-atlas','mouse-atlas','monarch-wings']){
      await page.addScriptTag({url:pathToFileURL(path.join(dist,'assets',asset+'.js')).href});
    }
    const all=await page.evaluate(()=>Object.keys(BIO_MODELS).sort());
    if(all.length!==35)errors.push('Expected 35 specimens, got '+all.length);
    const requested=process.argv.slice(2),ids=requested.length?requested:all;
    let count=0;
    for(const id of ids){
      if(!all.includes(id))throw Error('Unknown specimen '+id);
      try{
        const result=await page.evaluate(verifySpecimen,id);
        count+=result.poses.length;
        console.log(id,result.poses.map(p=>p.pose).join(','),result.poses[0].geometries+' buffers');
        errors.push(...result.errors);
        if(result.errors.length)console.error(result.errors.slice(0,8));
      }catch(e){errors.push(id+' '+e.message);console.error(id,e.message);}
    }
    if(errors.length)throw Error(errors.length+' failures\n'+errors.slice(0,24).join('\n'));
    console.log('PASS',ids.length,'specimens',count,'states');
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
