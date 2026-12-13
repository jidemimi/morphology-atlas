/* Verify all released section pixels and independently test analytic shapes against known measurements. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {sourcesFor,sourceDigest}=require('./build_model_measurements.cjs');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),models=path.join(dist,'models');
const sandbox=vm.createContext({console:{warn(){}},atob,btoa});
sandbox.window=sandbox;sandbox.self=sandbox;
const run=file=>vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:file});
run(path.join(dist,'vendor/three.min.js'));
run(path.join(dist,'model-measure-data.js'));
run(path.join(__dirname,'model_geometry.js'));
const reader=vm.runInContext('AtlasModelMeasurements',sandbox);
const baker=vm.runInContext('MeasureBaker',sandbox);
const T=sandbox.THREE;
function mesh(id,geometry){
  const m=new T.Mesh(geometry,new T.MeshBasicMaterial());m.userData.part=id;return m;
}
const specimens=['solid','open','union'];
sandbox.BIO_MODELS={fixture:{parts:specimens.map(id=>({id})),build(){
  const outer=new T.Group(),inner=new T.Group();
  const solid=mesh('solid',new T.BoxGeometry(2,3,4));solid.position.set(10,7,-2);solid.scale.set(2,3,.5);
  outer.add(solid,mesh('open',new T.PlaneGeometry(4,2,4,4)));
  const union=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2);union.userData.part='union';
  union.setMatrixAt(0,new T.Matrix4().makeTranslation(-.2,0,0));union.setMatrixAt(1,new T.Matrix4().makeTranslation(.2,0,0));
  inner.add(union);return {outer,inner};
}}};
baker.prepare('fixture');
const solid=baker.part('solid',false),sheet=baker.part('open',false),union=baker.part('union',false);
assert.equal(solid.method,'closed');assert.ok(Math.abs(solid.beforeVolume-72)<1e-8);
assert.ok(Math.abs(solid.beforeArea-124)<1e-8);assert.equal(solid.axis,1);
assert.equal(sheet.method,'surface');assert.equal(sheet.beforeVolume,null);
assert.ok(Math.abs(sheet.beforeArea-8)<1e-7);assert.equal(union.method,'occupancy');
assert.ok(Math.abs(union.beforeVolume-1.4)<.05,'overlapping pieces must be united, not summed');
const center=reader.readSlice(solid,solid.bestSlice);
assert.equal(center[Math.floor(solid.height/2)*solid.width+Math.floor(solid.width/2)],1);
assert.equal(center[0],0);
assert.ok(reader.readSlice(sheet,sheet.bestSlice).some(x=>x===2),'open sheet has an intersection line');

delete sandbox.BIO_MODELS.fixture;
const sources=fs.readdirSync(models).filter(f=>f.endsWith('.js'));
for(const file of ['carnivora-geometry.js',...sources.filter(n=>n!=='carnivora-geometry.js')])run(path.join(models,file));
const ids=Object.keys(sandbox.BIO_MODELS).filter(id=>id!=='mouse').sort();
const directory=path.join(dist,'assets/model-measures');
assert.deepEqual(fs.readdirSync(directory).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)).sort(),ids);
async function verify(){
  const modes={},changes=[],skipped=[];let total=0,oral=0,planes=0;
  for(const id of ids){
    run(path.join(directory,id+'.js'));
    const data=await reader.load(id),spec=sandbox.BIO_MODELS[id];
    assert.equal(data.sourceDigest,sourceDigest(sourcesFor(id)),id+' source model or measurement algorithm changed');
    const keys=Array.from(spec.parts,p=>p.id).concat(Array.from(spec.partGroups||[],p=>p.id)).sort();
    assert.deepEqual(Object.keys(data.organs).sort(),keys,id+' directory');
    assert.deepEqual(Object.keys(data.openOrgans).sort(),Array.from(spec.oralParts||[]).sort(),id+' open poses');
    assert.ok(data.organs[data.defaultPart],id+' default part');assert.equal(data.unit,id==='human'?'mm':'模型单位');
    for(const [collection,pose] of [[data.organs,'rest'],[data.openOrgans,'open']]){
      for(const [key,r] of Object.entries(collection)){
        const name=id+'/'+key+'/'+pose;
        if(pose==='rest')total++;else oral++;
        modes[r.method]=(modes[r.method]||0)+1;
        assert.deepEqual([r.axis,r.uAxis,r.vAxis].sort(),[0,1,2]);assert.equal(r.pose,pose);
        assert.ok(r.lo.every((a,i)=>Number.isFinite(a)&&r.hi[i]>a));
        assert.ok(r.afterFaces>0&&r.afterFaces<=r.beforeFaces,name+' face counts');
        assert.ok(r.afterArea>0&&r.beforeArea>0&&Number.isFinite(r.afterArea),name+' area');
        assert.equal(r.beforeVolume===null,r.method==='surface');
        if(r.method!=='surface')assert.ok(r.beforeVolume>0&&r.afterVolume>0,name+' volumes');
        assert.ok(r.bestSlice>=0&&r.bestSlice<r.sliceCount);
        let bestBefore=0,bestAfter=0,anyAfter=0;
        for(let k=0;k<r.sliceCount;k++){
          for(const stage of ['before','after']){
            const pixels=reader.readSlice(r,k,stage);
            assert.equal(pixels.length,r.width*r.height);
            let touched=0;
            for(let i=0;i<pixels.length;i++){if(pixels[i]>2)throw Error(name+' invalid pixel');if(pixels[i]===2)touched++;}
            if(stage==='after')anyAfter+=touched;
            if(k===r.bestSlice){if(stage==='before')bestBefore=touched;else bestAfter=touched;}
            planes++;
          }
        }
        assert.ok(bestBefore>0&&anyAfter>0,name+' empty geometry');
        if(!bestAfter)skipped.push(name);
        if(r.afterFaces<r.beforeFaces)changes.push(name);
      }
    }
  }
  console.log(JSON.stringify({specimens:ids.length,restRecords:total,oralPoses:oral,stageSlices:planes,methods:modes,reduced:changes.length,afterAbsentAtOriginalPeak:skipped}));
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
