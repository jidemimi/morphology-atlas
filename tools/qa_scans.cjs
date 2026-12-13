/* Offline regression for all museum scans. Run with --shots to capture the lab stage. */
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.dirname(__dirname);
function playwright(){
  for(const id of [process.env.PLAYWRIGHT_PATH,'playwright',path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')].filter(Boolean)){
    try{return require(id);}catch(error){if(error.code!=='MODULE_NOT_FOUND') throw error;}
  }
  throw Error('Install Playwright or set PLAYWRIGHT_PATH');
}
(async()=>{
  const chrome=process.env.CHROME_PATH||path.join(process.env.ProgramFiles||'','Google/Chrome/Application/chrome.exe');
  const browser=await playwright().chromium.launch({...(fs.existsSync(chrome)?{executablePath:chrome}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({offline:true,viewport:{width:1260,height:840}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url());});
    page.setDefaultTimeout(80000);
    await page.goto(pathToFileURL(path.join(root,'dist','index.html')).href+'#lab/scans/elephant');
    // id, prepared faces, boundary edges, components, author, accession.
    // Two separate pairs deliberately share accession numbers.
    const cases=[
      ['elephant',57994,50,1,'SimoneFarina77','C 1449'],
      ['dolphin',71971,399,32,'SimoneFarina77','C 3257'],
      ['pigeon',35999,25,1,'SimoneFarina77','AV 6664'],
      ['loggerhead',42000,0,1,'Patrizia17','B 32'],
      ['crocodile',54000,0,1,'Patrizia17','B 2163'],
      ['loggerhead-jaw',36000,0,1,'Patrizia17','B 32'],
      ['crocodile-jaw',47999,131,1,'Patrizia17','B 2163'],
      ['alligator',54000,0,1,'Patrizia17','B 2160'],
      ['gharial',71999,11,2,'Patrizia17','B 57']
    ];
    for(const [id,count,boundary,components,author,accession] of cases){
      await page.waitForSelector('#lab-scan');
      if(await page.inputValue('#lab-scan')!==id)await page.selectOption('#lab-scan',id);
      await page.waitForFunction(n=>!document.getElementById('lab-run').hidden&&!document.getElementById('lab-results').hidden&&
        document.querySelectorAll('#lab-data tr').length===5&&Number(document.querySelector('#lab-data td:nth-child(3)')?.textContent)===n&&
        !document.getElementById('lab-run-button').disabled,count);
      assert.equal(await page.inputValue('#lab-scan'),id);
      assert.equal(await page.locator('#lab-scan option').count(),cases.length);
      assert.match(await page.innerText('#lab-head'),/表面积/);
      assert.equal((await page.innerText('#lab-head')).includes('体积'),boundary===0,id+' measurement type');
      const origin=await page.innerText('#lab-origin');
      assert.ok(origin.includes(author)&&origin.includes(accession),id+' attribution');
      assert.ok((await page.locator('#lab-origin').getAttribute('href')).startsWith('https://commons.wikimedia.org/wiki/File:'));
      assert.equal(await page.locator('#lab-license').getAttribute('href'),'https://creativecommons.org/licenses/by-sa/4.0/');
      assert.ok(await page.isVisible('#lab-canvas'));
      const geometry=await page.evaluate(async name=>{
        const {positions,indices}=await ATLAS_SCANS.find(s=>s.id===name).load();
        const n=positions.length/3,edges=new Set(),adjacency=Array.from({length:n},()=>[]);
        for(let i=0;i<indices.length;i++){
          const a=indices[i],b=indices[i%3===2?i-2:i+1];
          if(a===b||edges.has(a*n+b)) throw new Error('Degenerate or repeated directed edge in '+name);
          edges.add(a*n+b);
          adjacency[a].push(b);adjacency[b].push(a);
        }
        const seen=new Uint8Array(n);
        let boundary=0,components=0;
        for(const edge of edges)if(!edges.has((edge%n)*n+Math.floor(edge/n)))boundary++;
        for(let v=0;v<n;v++) if(!seen[v]){
          if(!adjacency[v].length)throw new Error('Unused vertex in '+name);
          const stack=[v];seen[v]=1;components++;
          while(stack.length)for(const next of adjacency[stack.pop()])if(!seen[next]){
            stack.push(next);seen[next]=1;
          }
        }
        return {boundary,components};
      },id);
      assert.deepEqual(geometry,{boundary,components},id+' offline mesh');
      assert.equal(Number(await page.innerText('#lab-data tr:first-child td:nth-last-child(2)')),components,id+' lab components');
      if(id==='dolphin'||id==='gharial'){
        // The 50% surface loses one small island on both specimens, even
        // though the total area change can be below the teaching tolerance.
        const half=page.locator('#lab-data tr').filter({has:page.locator('td:first-child',{hasText:/^50%$/})});
        assert.equal(Number(await half.locator('td:nth-last-child(2)').innerText()),components-1);
        assert.match(await half.locator('td:last-child').innerText(),/缺失/);
        assert.equal(await page.innerText('#lab-recommend'),id==='dolphin'?'查看 75% 档':'查看 100% 档');
      }
      console.log(id,count,await page.innerText('#lab-suggestion'));
      if(process.argv.includes('--shots')){
        fs.mkdirSync(path.join(root,'.qa'),{recursive:true});
        await page.screenshot({path:path.join(root,'.qa',id+'-lab.jpg'),quality:93});
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',cases.length,'scans, boundaries and components, measurement type, five levels, attribution and offline rendering');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
