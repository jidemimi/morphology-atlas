/* Bake local model measurements. Run node tools/build_model_measurements.cjs [specimen ...]. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
function sourcesFor(id){
  const scripts=['vendor/three.min.js'];
  if(id==='human')scripts.push('assets/human-atlas.js');
  if(id==='monarch')scripts.push('assets/monarch-wings.js');
  if(['cow','horse'].includes(id))scripts.push('assets/cow-hair.js');
  if(['cat','dog'].includes(id))scripts.push('models/carnivora-geometry.js');
  if(['cow','horse'].includes(id))scripts.push('ungulate-mouth.js');
  return scripts.concat('models/'+id+'.js').map(f=>path.join(dist,f)).concat(path.join(__dirname,'model_geometry.js'));
}
function sourceDigest(files){
  const hash=createHash('sha256');
  for(const file of files){
    hash.update(path.relative(root,file).split(path.sep).join('/')+'\0');
    // Ignore checkout line endings when comparing two installations.
    hash.update(fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n')+'\0');
  }
  return hash.digest('hex');
}
function playwright(){
  for(const name of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(name);}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH');
}
async function build(){
  const chromepath=process.env.CHROME_PATH||(process.platform==='win32'?path.join(process.env.ProgramFiles,'Google/Chrome/Application/chrome.exe'):null);
  const browser=await playwright().chromium.launch(chromepath&&fs.existsSync(chromepath)?{executablePath:chromepath}:{});
  const assets=path.join(dist,'assets','model-measures');fs.mkdirSync(assets,{recursive:true});
  const requested=process.argv.slice(2);
  const ids=requested.length?requested:fs.readdirSync(path.join(dist,'models')).filter(n=>n.endsWith('.js')&&!['carnivora-geometry.js','mouse.js'].includes(n)).map(n=>n.slice(0,-3));
  try{
    for(const id of ids){
      const ctx=await browser.newContext({offline:true}),page=await ctx.newPage();
      try{
        const scripts=sourcesFor(id),digest=sourceDigest(scripts);
        for(const f of scripts)await page.addScriptTag({path:f});
        const {parts,oral,preferred}=await page.evaluate(id=>MeasureBaker.prepare(id),id);
        const result={organs:{},openOrgans:{},defaultPart:preferred,unit:id==='human'?'mm':'模型单位',sourceDigest:digest};
        for(const [keys,target,open] of [[parts,result.organs,false],[oral,result.openOrgans,true]]){
          if(open&&keys.length)await page.evaluate(()=>MeasureBaker.openMouth());
          for(const key of keys)target[key]=await page.evaluate(([key,open])=>MeasureBaker.part(key,open),[key,open]);
        }
        const dest=path.join(assets,id+'.js'),tmp=dest+'.'+process.pid+'.tmp';
        fs.writeFileSync(tmp,'/* Model-derived sections and measurements. See ATTRIBUTION.txt. */\nAtlasModelMeasurements.register('+JSON.stringify(id)+','+JSON.stringify(result)+');\n');
        fs.renameSync(tmp,dest);
        console.log(id,parts.length,'parts',oral.length,'open poses',fs.statSync(dest).size,'bytes');
      }finally{await ctx.close();}
    }
  }finally{await browser.close();}
}
module.exports={sourcesFor,sourceDigest};
if(require.main===module)build().catch(err=>{console.error(err);process.exitCode=1;});
