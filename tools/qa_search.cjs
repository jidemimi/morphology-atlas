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
    await page.goto(entry);
    const results=await page.evaluate(()=>{
      const field=document.getElementById('search');
      function search(q){field.value=q;field.dispatchEvent(new Event('input'));}
      const suffixes=['在哪里','有什么用','有什么作用','有什么功能','的作用是什么','是干什么的'];
      const counts={},misses=[];
      for(const suffix of suffixes){
        counts[suffix]=0;
        for(const [id,m] of Object.entries(BIO_MODELS)){
          for(const p of m.parts){
            search(m.name+'的'+p.name+suffix);
            const first=document.querySelector('.spec-card');
            if(first?.dataset.species===id&&first.querySelector('.spec-match')?.textContent==='定位 · '+p.name+' ↗')counts[suffix]++;
            else if(misses.length<10)misses.push([field.value,first?.dataset.species,first?.innerText]);
          }
        }
      }
      return {counts,misses};
    });
    assert.deepEqual(results.misses,[]);
    for(const n of Object.values(results.counts))assert.equal(n,650);
    for(const [query,id,key] of [
      ['请问奶牛的胃有什么作用？','cow','stomach'],['牛怎么消化草','cow','stomach'],
      ['人为什么有两个肺','human','lung'],['为什么人有两个肺','human','lung'],
      ['蜜蜂怎么采蜜','bee','mouth'],['豌豆怎么发芽','pea','embryo'],['猫的犬齿','cat','canines'],
      ['蜘蛛怎么结网','spider','spinner'],['虹鳟怎么呼吸','trout','gills'],
      ['蝙蝠怎么飞','bat','wingMembrane'],['蜗牛的心脏','snail','heart']
    ]){
      await page.fill('#search',query);
      const answer=await page.locator('.spec-card').first().evaluate(el=>[el.dataset.species,el.querySelector('.spec-match')?.textContent]);
      const name=await page.evaluate(([id,key])=>[...BIO_MODELS[id].partGroups||[],...BIO_MODELS[id].parts].find(x=>x.id===key).name,[id,key]);
      assert.deepEqual(answer,[id,'定位 · '+name+' ↗'],query+' '+JSON.stringify(answer));
    }
    await page.fill('#search','鱼怎么呼吸');
    assert.equal(await page.locator('.spec-card').count(),2);
    assert.match(await page.innerText('#search-note'),/相关结构/);
    for(const [query,n] of [['鳄鱼',4],['实物扫描',9],['灰海豚',1],['蠵龟',2],['蠵龟下颌骨',1]]){
      await page.fill('#search',query);
      assert.equal(await page.locator('#search-scans a[href^="#lab/scans/"]').count(),n,query);
      assert.ok(await page.isHidden('#empty'));
    }
    await page.fill('#search','羊');
    assert.equal(await page.locator('.spec-card').count(),0);
    await page.fill('#search','奶牛的翅膀');
    assert.equal(await page.locator('.spec-match').count(),0);
    assert.match(await page.innerText('#search-note'),/仅匹配到标本/);
    await page.click('#taxa button:text-is("植物")');
    await page.fill('#search','奶牛的胃有什么功能');
    assert.equal(await page.locator('.spec-card').count(),0);
    await page.click('#clear-search');
    assert.equal(await page.inputValue('#search'),'奶牛的胃有什么功能');
    assert.equal(await page.locator('.spec-card').count(),1);
    await page.setViewportSize({width:360,height:756});
    await page.fill('#search','<img src=x>xyz');
    assert.equal(await page.locator('.spec-card').count(),0);
    assert.equal(await page.locator('[src=x]').count(),0);
    await page.click('#search-examples button:text-is("豌豆怎么发芽")');
    assert.equal(await page.locator('.spec-card').first().getAttribute('data-species'),'pea');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log('PASS',results.counts,'related results, category recovery, mobile, safe empty state');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
