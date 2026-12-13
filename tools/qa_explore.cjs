// Offline regression checks for the catalogue, trail progress, related parts and distractors.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
let pw;
try{pw=require(process.env.PLAYWRIGHT_PATH||'playwright');}
catch{pw=require(path.join(require('node:os').homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));}
const chrome=process.env.CHROME_PATH||path.join(process.env.ProgramFiles||'','Google/Chrome/Application/chrome.exe');
const entry=pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href;
async function test(browser){
  const errors=[];
  const page=await browser.newPage({offline:true,viewport:{width:390,height:844},acceptDownloads:true});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return type.includes('webgl')?null:original.call(this,type,...args);
    };
  });
  await page.goto(entry);
  const report=await page.evaluate(()=>{
    const input=document.querySelector('#search');
    const report={tested:0,missing:[],prompts:0,routes:0,steps:0};
    const search=q=>{input.value=q;input.dispatchEvent(new Event('input'));};
    for(const [id,m] of Object.entries(BIO_MODELS)){
      for(const p of m.parts){
        for(const prefix of ['',m.name+' ',m.name+'的']){
          const q=prefix+p.name;
          search(q);report.tested++;
          const target=document.querySelector('.spec-card[data-species="'+id+'"] .spec-match');
          if(target?.textContent!=='定位 · '+p.name+' ↗')report.missing.push([id,q,target?.textContent]);
        }
      }
    }
    search('');
    const quiz=new AtlasQuiz();
    for(const [,questions] of quiz.topics){
      for(const [id,key] of questions){
        const choices=new Set([key,...quiz.alternatives[id][key]]);
        if(choices.size!==4||![...choices].every(v=>BIO_MODELS[id].parts.some(p=>p.id===v)))throw Error(id+' '+key);
        report.prompts++;
      }
    }
    const click=id=>document.getElementById(id).click();
    click('explore-index');const ids=Array.from(document.querySelectorAll('[data-trail]'),b=>b.dataset.trail);
    document.querySelector('.explore-close').click();
    for(const id of ids){
      const targets=AtlasExploration.routes[id].parts;
      const a=AtlasLearning.questions(id,'pre'),b=AtlasLearning.questions(id,'post');
      if(new Set(a.map(q=>q[1])).size!==3||b.length!==3)throw Error('route '+id);
      for(const [i,[,key,prompt,mode,other,skill]] of a.entries()){
        if(!skill||!mode||!targets.some(p=>p.id===key)||key!==b[i][1]||prompt===b[i][2])throw Error('prompt '+id+key);
        const choices=new Set([key,...other]);
        if(choices.size!==4||![...choices].every(v=>BIO_MODELS[id].parts.some(p=>p.id===v)))throw Error(id+' '+key);
        report.prompts+=2;
      }
    }
    return {...report,ids};
  });
  assert.equal(report.tested,1950);assert.deepEqual(report.missing,[]);
  assert.equal(report.prompts,235);assert.equal(report.ids.length,35);
  for(const id of report.ids){
    await page.evaluate(id=>{
      document.getElementById('explore-index').click();
      document.querySelector('[data-trail="'+id+'"]').click();
    },id);
    await page.waitForFunction(id=>window.atlasDemo.state().species===id&&!document.getElementById('explore-tracker').hidden,id);
    const n=await page.evaluate(()=>{
      document.getElementById('explore-open').click();
      const nodes=Array.from(document.querySelectorAll('.explore-step'),b=>b.dataset.node);
      if(nodes.length<3||nodes.length!==document.querySelectorAll('.explore-chain li p').length+1)throw Error(nodes);
      document.querySelector('.explore-close').click();
      const select=document.getElementById('part-select'),progress=document.querySelector('.explore-tracker progress');
      if(!progress)throw Error('Missing trail progress for '+JSON.stringify(window.atlasDemo.state()));
      const choose=id=>{select.value=id;select.dispatchEvent(new Event('change'));};
      choose(nodes[1]);
      if(progress.value!==0)throw Error('out-of-order credit');
      nodes.forEach((key,i)=>{
        const button=document.querySelector('.trail-go');
        if(button.dataset.target!==key)throw Error(key);
        if(i===0)choose(key);else button.click();
        if(window.atlasDemo.state().part!==key||document.querySelector('.explore-tracker progress').value!==i+1)throw Error(key);
      });
      document.getElementById('leave').click();
      return nodes.length;
    });
    report.routes++;report.steps+=n;
    await page.waitForFunction(()=>!document.querySelector('#catalog').hidden);
  }
  await page.reload();await page.click('#explore-index');
  assert.equal(await page.locator('.explore-status').filter({hasText:'已完成'}).count(),35);
  assert.ok(await page.evaluate(()=>document.querySelector('#explore-map').scrollWidth<=document.querySelector('#explore-map').clientWidth));
  await page.click('.explore-close');
  for(const [q,part] of [['家马的牙齿','incisors'],['小鼠 肾脏','kidneys'],['牛的胃','stomach'],['奶牛 瘤胃','rumen']]){
    await page.fill('#search',q);assert.equal(await page.locator('.spec-card').count(),1);
    await page.click('.spec-card');
    await page.waitForFunction(part=>atlasDemo.state().part===part,part);
    assert.equal(await page.evaluate(()=>atlasDemo.state().part),part);
    await page.click('#leave');await page.waitForSelector('#catalog');
    assert.equal(await page.inputValue('#search'),q);
  }
  await page.goto(entry+'#quiz/1');
  await page.waitForSelector('#quiz-options:not([hidden])');
  if(!(await page.locator('#quiz-options').evaluate(el=>el.open)))await page.click('#quiz-options summary');
  await page.getByRole('button',{name:'肾脏',exact:true}).click();await page.click('#quiz-next');
  await page.waitForSelector('#quiz-options:not([hidden])');
  if(!(await page.locator('#quiz-options').evaluate(el=>el.open)))await page.click('#quiz-options summary');
  assert.deepEqual((await page.locator('.quiz-options button').allTextContents()).sort(),['瘤胃','网胃','瓣胃','皱胃'].sort());
  await page.click('.quiz-options button:text-is("网胃")');
  assert.match(await page.innerText('#quiz-feedback'),/瘤胃[\s\S]+网胃/);
  assert.equal(await page.evaluate(()=>AtlasLearning.table().slice(1).every(row=>row[4]===0&&row[5]>0&&row[7]===0)),true);
  await page.goto(entry+'#quiz/cow-pre');
  const answer=async(name,blind=false)=>{
    await page.waitForSelector('#quiz-options:not([hidden])');
    await page.getByRole('button',{name,exact:true}).click();
    if(blind)assert.doesNotMatch(await page.innerText('#quiz-feedback'),/正确答案|答对了/);
    await page.click('#quiz-next');
  };
  await answer('瘤胃',true);
  await page.reload();
  await page.waitForSelector('#quiz-options:not([hidden])');
  assert.match(await page.innerText('#quiz-count'),/前测.*2 \/ 3/);
  await answer('瓣胃',true);await answer('皱胃',true);
  assert.match(await page.innerText('.quiz-summary h2'),/前测.*2 \/ 3/);
  await page.click('.quiz-summary a');
  await page.waitForSelector('.trail-go');
  for(const key of ['rumen','reticulum','omasum','abomasum'])await page.click('[data-target="'+key+'"]');
  await page.click('.trail-test');await page.waitForSelector('#quiz-options:not([hidden])');
  assert.match(await page.innerText('.learn-plan'),/前测 2 \/ 3.*辅助 4/);
  await answer('网胃');await answer('瓣胃');await answer('皱胃');
  assert.match(await page.innerText('.learn-recap'),/变化 \+1 分/);
  await page.click('#quiz-log');
  assert.match(await page.innerText('.learn-metrics'),/完整配对\s*1 轮/);
  assert.equal(await page.evaluate(()=>document.querySelector('.learning-dialog').scrollWidth<=document.querySelector('.learning-dialog').clientWidth),true);
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('.learning-dialog .trail-start')]);
  assert.match(fs.readFileSync(await download.path(),'utf8'),/"前后测完成","0","4","0","0",.*"2","3","1"/);
  await page.click('.learning-dialog .explore-close');
  await page.setViewportSize({width:1350,height:820});
  await page.selectOption('#quiz-topic','horse');
  await page.waitForSelector('#quiz-options:not([hidden])');
  await answer('前臼齿与臼齿');await answer('十二指肠、空肠与回肠');await answer('盲肠基部、体与尖');
  assert.match(await page.innerText('.quiz-summary h2'),/家马.*3 \/ 3/);
  assert.equal(await page.evaluate(()=>AtlasLearning.table().at(-1)[12]),3);
  assert.deepEqual(errors,[]);
  console.log('PASS',report.tested,'queries,',report.prompts,'quizzes,',report.routes,'trails,',report.steps,'steps');
}
(async()=>{
  const downloadsPath=path.join(__dirname,'../.qa/explore-downloads');
  fs.mkdirSync(downloadsPath,{recursive:true});
  const browser=await pw.chromium.launch({downloadsPath,...(fs.existsSync(chrome)?{executablePath:chrome}:{})});
  try{await test(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
