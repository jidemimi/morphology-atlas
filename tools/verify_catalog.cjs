const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'..');
const text=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox=vm.createContext({window:{}});
const shared='carnivora-geometry.js';
for(const name of [shared,...fs.readdirSync(path.join(root,'dist/models')).filter(n=>n!==shared)]) vm.runInContext(text('dist/models/'+name),sandbox);
const models=sandbox.window.BIO_MODELS,readme=text('README.md'),md=text('ATTRIBUTION.md'),txt=text('dist/ATTRIBUTION.txt');
let count=0,sources=0;
for(const [id,m] of Object.entries(models)){
 count+=m.parts.length;sources+=m.sources.length;
 assert.ok(readme.includes('| '+m.name+' | *'+m.latin+'* | '+m.parts.length+' |'),id);
 assert.equal(m.parts.length,new Set(m.parts.map(p=>p.id)).size);
 if(m.oralParts){
  assert.ok(m.oralParts.every(key=>m.parts.some(p=>p.id===key)),id+' oral directory');
  assert.ok(m.mouthView?.center?.length===3&&m.mouthView.width>0&&m.mouthView.height>0,id+' open camera');
 }
 assert.ok(m.parts.every(p=>['id','name','location','role','observe'].every(k=>p[k]?.length)),id);
 for(const s of m.sources){assert.ok(md.includes(s.url),id+' Markdown '+s.url);assert.ok(txt.includes(s.url),id+' Text '+s.url)}
}
for(const id of ['human','mouse']){
 vm.runInContext(text('dist/assets/'+id+'-atlas.js'),sandbox);
 assert.deepEqual([...new Set(models[id].parts.map(p=>p.id))].sort(),Object.keys(sandbox.window[id.toUpperCase()+'_ATLAS']).sort());
}
assert.equal(count,650);assert.equal(Object.keys(models).length,35);
assert.ok(readme.includes('共 '+count+' 项'));
const evidence=text('docs/扫描标本来源.md');
sandbox.document={currentScript:{src:'file:///dist/assets/scans/catalog.js'}};
sandbox.URL=URL;
vm.runInContext(text('dist/assets/scans/catalog.js'),sandbox);
const scans=sandbox.window.ATLAS_SCANS;
assert.equal(scans.length,9);
assert.equal(new Set(scans.map(s=>s.id)).size,scans.length);
for(const scan of scans){
  assert.ok([evidence,md,txt].every(page=>page.includes(scan.url)&&page.includes(scan.licenseUrl)),scan.id+' missing source or license');
  assert.ok(fs.statSync(path.join(root,'dist/assets/scans/'+scan.id+'.js')).size>1000,scan.id+' missing mesh');
}
console.log(count+' structures across 35 specimens, '+sources+' catalogue references, '+scans.length+' scans with matching offline credits.');
