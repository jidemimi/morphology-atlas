// Each prompt names one selectable structure in the same model used by the gallery.
class AtlasQuiz {
  constructor(loadData){
    this.loadData=loadData;
    this.token=0;
    // Only plausible alternatives drawn from the specimen actually on screen.
    // These choices also exist as selectable parts in the 3D exercise.
    this.alternatives={
      axolotl:{gills:['fins','forelimbs','hindlimbs']},
      ladybird:{elytra:['hindwings','pronotum','abdomen']},
      bat:{wingMembrane:['tailMembrane','digits','forearm']},
      gecko:{tail:['skin','feet','fat']},
      seaturtle:{foreflippers:['hindflippers','skin','plastron']},
      mouse:{kidneys:['adrenal','bladder','testis']},
      cow:{rumen:['reticulum','omasum','abomasum']},
      trout:{bladder:['urinary','stomach','caeca']},
      human:{heart:['lung','aorta','pulmonaryArtery']},
      pigeon:{crop:['stomach','gut','pancreas']},
      pea:{pod:['seeds','pistil','calyx'],roots:['nodules','tendrils','stem']},
      lily:{anthers:['stigma','style','filaments']},
      mushroom:{ring:['stipe','shortGills','mycelium']},
      fern:{crozier:['pinnules','rachis','pinnae']},
      cat:{ears:['eyes','muzzle','feet']},
      bee:{antennae:['eyes','mouth','head']},
      spider:{legs:['jaws','palps','spinner']},
      snail:{tentacles:['foot','pore','shell']},
      octopus:{suckers:['arms','beak','funnel']},
      penguin:{wings:['feet','tail','plumage']},
      cornsnake:{tongue:['head','eyes','brain'],kidney:['ovaries','cloaca','intestine']},
      crayfish:{gills:['carapace','maxillipeds','greenGlands']},
      flytrap:{cilia:['triggers','nectar','midrib']}
    };
    this.topics=[
      ['外形辨认',[
        ['axolotl','gills','头后哪一组羽毛状结构参与水中气体交换？'],
        ['ladybird','elytra','找出背面带有七个斑点、能保护后翅的结构。'],
        ['bat','wingMembrane','找出由伸长的翼指支撑、在飞行中形成翼面的薄膜。'],
        ['gecko','tail','寻找身体末端有环状纹理、能储存能量的部位。'],
        ['seaturtle','foreflippers','哪一对扁平的附肢主要用来产生向前游动的推力？']
      ]],
      ['体内器官',[
        ['mouse','kidneys','找出脊柱两侧过滤血液、形成尿液的一对器官。','inner'],
        ['cow','rumen','哪个胃室占据腹腔左侧的大部分空间，容纳大量微生物发酵饲料？','inner'],
        ['trout','bladder','找出消化道背侧帮助调节浮力的含气结构。','inner'],
        ['human','heart','哪一个器官位于两肺之间，收缩时将血液泵往全身和肺？','inner'],
        ['pigeon','crop','寻找食管在颈部下方膨大、可暂时贮存食物的部分。','inner']
      ]],
      ['植物与真菌',[
        ['pea','pod','寻找包裹种子的果实壁，左侧完整，右侧已经展开。'],
        ['lily','anthers','找出花丝顶端、能产生花粉的金黄色长条。'],
        ['mushroom','ring','寻找菌柄上部一圈下垂的薄膜，它是菌幕留下的痕迹。'],
        ['fern','crozier','找出顶端像拳头一样向内卷曲的幼叶。'],
        ['pea','roots','找出从茎基向下生长、吸收水和无机盐的分枝结构。']
      ]],
      ['感觉与运动',[
        ['cat','ears','找出头顶向前张开、能收集声音的结构。'],
        ['bee','antennae','找出复眼之间向前伸出、可感受气味的一对附肢。'],
        ['spider','legs','找出头胸部两侧用于行走的四对附肢。'],
        ['snail','tentacles','找出头端伸出的、长的一对顶端有眼的结构。'],
        ['octopus','suckers','找出腕内侧成排排列、用于吸附物体的杯状结构。']
      ]],
      ['结构与环境',[
        ['penguin','wings','哪一对扁平的前肢在潜水时像桨一样推动身体？'],
        ['cornsnake','tongue','找出从吻端伸出、能收集环境中化学物质的分叉结构。'],
        ['crayfish','gills','在头胸部两侧找出藏在甲壳下、能从水中获取氧气的结构。','inner'],
        ['flytrap','cilia','找出捕虫叶合拢时会交错成栅栏的两排长刺。'],
        ['cornsnake','kidney','在躯干后部找出位置前后错开、参与排泄的一对细长器官。','inner']
      ]]
    ];
  }
  mount(root,topicId,replaceHash){
    this.root=root;
    this.replaceHash=replaceHash;
    root.innerHTML=`<header class="work-heading"><h1>结构测验</h1>
      <div class="work-actions"><button id="quiz-log">学习记录</button><label>练习主题 <select id="quiz-topic"></select></label></div></header>
      <div class="learn-plan" hidden><span></span><a></a></div>
      <div class="quiz-grid">
        <div class="quiz-stage"><canvas id="quiz-canvas" tabindex="0" aria-label="旋转模型，点击结构作答"></canvas><img hidden alt=""></div>
        <section class="quiz-text">
          <div class="quiz-controls"><strong id="quiz-count"></strong><span id="quiz-score"></span></div>
          <progress class="quiz-progress" value="0"></progress>
          <p id="quiz-name" class="quiz-label"></p><h2 id="quiz-prompt"></h2>
          <p id="quiz-help" class="work-help" role="status"></p>
          <details id="quiz-options"><summary>用文字选项作答</summary><div class="quiz-options"></div></details>
          <p id="quiz-feedback" role="status"></p>
          <div class="quiz-controls">
            <button id="quiz-reset" hidden>还原视角</button>
            <button id="quiz-isolate" aria-controls="quiz-canvas" aria-pressed="false" hidden>单独看答案</button>
            <button id="quiz-next" class="work-primary" hidden>下一题</button>
          </div>
        </section>
      </div>
      <section class="quiz-summary quiz-text" hidden></section>`;
    this.get=id=>document.getElementById(id);
    const menu=this.get('quiz-topic');
    this.get('quiz-log').onclick=AtlasLearning.historyDialog;
    const presets=document.createElement('optgroup'),specimens=document.createElement('optgroup');
    presets.label='跨标本专题 · 每组 5 题';specimens.label='按标本练习 · 每组 3 题';
    presets.append(...this.topics.map(([topic],i)=>new Option(topic,i)));
    const routes=AtlasExploration.routes;
    for(const id of Object.keys(routes))specimens.append(new Option(BIO_MODELS[id].name,id));
    menu.replaceChildren(presets,specimens);
    const [value,stage]=String(topicId||'0').split('-');
    if([...menu.options].some(o=>o.value===value))menu.value=value;
    this.get('quiz-reset').onclick=()=>{
      if(!this.ready||this.canvas.hidden)return;
      if(this.viewer.isolated)this.isolate(false);
      else this.resetView();
      this.canvas.scrollIntoView({block:'nearest'});
    };
    this.get('quiz-isolate').onclick=()=>{
      if(!this.answered||this.canvas.hidden)return;
      this.isolate(!this.viewer.isolated);
      this.canvas.scrollIntoView({block:'nearest'});
    };
    this.get('quiz-next').onclick=()=>{
      if(!this.answered)return;
      if(this.responses.length===this.questions.length)this.finish();
      else this.show();
    };
    this.canvas=this.get('quiz-canvas');
    try{this.viewer=new ComparisonViewer(this.canvas,key=>{if(key)this.answer(key);});}
    catch{this.viewer=null;}
    const open=stage=>{
      const id=menu.value,plan=this.root.querySelector('.learn-plan');
      this.specimen=Object.hasOwn(routes,id)?id:null;
      this.stage=null;this.record=null;
      plan.hidden=!this.specimen;
      if(this.specimen){
        const [next,label]=AtlasLearning.action(id);
        const a=plan.querySelector('a'),line=plan.querySelector('span');
        if(stage===next&&stage!=='trail'){
          this.stage=stage;this.record=AtlasLearning.pending(id);
          line.textContent=stage==='pre'?'① 前测　→　② 探索　→　③ 后测　前测先不提示答案。':
            '③ 后测　·　前测 '+AtlasLearning.score(this.record,'pre')+' / 3　·　'+AtlasLearning.steps(this.record);
          a.hidden=true;
        }else{
          line.textContent=routes[id].title+' · 单独练习不计入前后测';
          a.hidden=false;a.href=AtlasLearning.link(id,next);a.textContent=label+' ↗';
        }
        this.topic=[BIO_MODELS[id].name,AtlasLearning.questions(id,this.stage)];
      }else this.topic=this.topics[Number(id)];
      replaceHash(this.topicLink());
      this.start(this.topic[1]);
    };
    menu.onchange=()=>open();
    open(stage);
  }
  topicLink(){
    if(this.specimen)return AtlasLearning.link(this.specimen,this.stage);
    const index=this.get('quiz-topic').value;
    return index==='0'?'#quiz':'#quiz/'+index;
  }
  resetView(){
    this.viewer.reset();
    if(this.mode==='mouth'){
      const m=BIO_MODELS[this.specimen];
      this.viewer.setGape(true);
      // Retract the cheek as in the observation room, without highlighting the answer.
      this.viewer.current.setOralPart?.(this.target);
      this.viewer.current.root.updateMatrixWorld(true);
      this.viewer.current.partBounds?.clear();
      if(m.mouthView)this.viewer.frameMuzzle({...m.mouthView,...m.oralViews?.[this.target]});
    }
  }
  isolate(value){
    this.viewer.isolate(value);
    const toggle=this.get('quiz-isolate');
    toggle.setAttribute('aria-pressed',String(value));
    toggle.textContent=value?'还原整体':'单独看答案';
    this.get('quiz-help').textContent=value?'正在单独显示正确结构，可拖动旋转。':'模型中已标出正确位置。';
  }
  start(questions,retry=false){
    this.root.querySelector('.quiz-grid').hidden=false;
    this.root.querySelector('.quiz-summary').hidden=true;
    this.questions=questions;this.responses=[];this.retry=retry;
    if(this.record&&!retry){
      for(const [i,key] of this.record[this.stage].entries())this.responses.push(this.response(questions[i],key));
    }
    this.show();
  }
  async show(){
    const token=++this.token,get=this.get,i=this.responses.length;
    const [id,key,prompt,mode='outer',alternatives,skill]=this.questions[i],model=BIO_MODELS[id];
    this.mode=mode;this.target=key;
    this.answered=false;this.ready=false;
    window.scrollTo(0,0);
    get('quiz-reset').hidden=true;get('quiz-isolate').hidden=true;
    get('quiz-next').hidden=true;get('quiz-feedback').textContent='';
    get('quiz-name').textContent=[model.name,{inner:'内部',mouth:'张嘴',outer:'外观'}[mode],skill].filter(Boolean).join(' · ');
    get('quiz-count').textContent=(this.retry?'错题练习 · ':this.stage==='pre'?'前测 · ':this.stage==='post'?'后测 · ':'')+'第 '+(i+1)+' / '+this.questions.length+' 题';
    get('quiz-score').textContent=this.stage==='pre'?'已答 '+i+' 题':'答对 '+this.score()+' 题';
    const progress=this.root.querySelector('progress');
    progress.max=this.questions.length;progress.value=i;
    get('quiz-prompt').textContent=prompt;
    get('quiz-options').open=false;get('quiz-options').hidden=true;
    get('quiz-help').textContent='正在载入标本…';
    this.viewer?.unload();
    const image=this.root.querySelector('.quiz-stage img');image.hidden=true;
    this.canvas.hidden=true;
    if(this.viewer){
      try{
        await this.loadData(id);
        if(token!==this.token)return;
        this.canvas.hidden=false;
        this.viewer.select(id);this.viewer.syncSize();
        this.viewer.setMode(mode==='mouth'?'outer':mode);this.resetView();this.viewer.draw();
      }catch{
        if(token!==this.token)return;
        this.canvas.hidden=true;
      }
    }
    if(this.canvas.hidden){
      image.src='assets/'+id+'.webp';image.alt=model.name+'外形预览';image.hidden=false;
      get('quiz-options').open=true;
    }
    const options=[key,...(alternatives||this.alternatives[id][key])].map(id=>model.parts.find(p=>p.id===id));
    for(let k=options.length-1;k>0;k--){
      const j=Math.floor(Math.random()*(k+1));
      [options[j],options[k]]=[options[k],options[j]];
    }
    get('quiz-options').hidden=false;
    this.root.querySelector('.quiz-options').replaceChildren(...options.map(p=>{
      const b=document.createElement('button');b.textContent=p.name;b.onclick=()=>this.answer(p.id);return b;
    }));
    get('quiz-reset').hidden=this.canvas.hidden;
    get('quiz-help').textContent=this.canvas.hidden?'当前为外形预览，请用文字选项作答。':'拖动旋转，点击模型上的结构作答。每题计第一次选择。';
    this.ready=true;
  }
  score(){return this.responses.filter(r=>r.correct).length;}
  response(q,key){
    const model=BIO_MODELS[q[0]],chosen=model.parts.find(p=>p.id===key),right=model.parts.find(p=>p.id===q[1]);
    return {q,key,correct:chosen===right,chosen:chosen.name,right:right.name,explanation:right.location+' '+right.role};
  }
  answer(key){
    if(this.answered||!this.ready)return;
    const q=this.questions[this.responses.length],model=BIO_MODELS[q[0]];
    const chosen=model.parts.find(p=>p.id===key),right=model.parts.find(p=>p.id===q[1]);
    if(!chosen)return;
    this.answered=true;
    const correct=chosen===right;
    this.responses.push(this.response(q,key));
    if(this.stage)this.record=AtlasLearning.recordAnswer(this.specimen,this.stage,key);
    else if(this.specimen&&!this.retry&&this.responses.length===3)AtlasLearning.practice(this.specimen,this.responses.map(r=>r.key));
    const get=this.get,feedback=get('quiz-feedback');
    const blind=this.stage==='pre';
    feedback.classList.toggle('correct',!blind&&correct);
    feedback.textContent=blind?'已记录你的选择 · '+chosen.name+'。完成后测可查看两次作答与解析。':
      (correct?'答对了 · '+right.name:'你选了'+chosen.name+'，正确答案是'+right.name)+'。\n'+right.location+' '+right.role+
      (correct?'':'\n对照 · '+chosen.name+'，'+chosen.role);
    if(!blind&&!this.canvas.hidden){
      this.viewer.choose(right.id);
      this.viewer.focus();
      this.isolate(false);
      get('quiz-isolate').hidden=false;
    }else get('quiz-help').textContent='';
    this.root.querySelectorAll('.quiz-options button').forEach(b=>b.disabled=true);
    this.root.querySelector('progress').value=this.responses.length;
    get('quiz-score').textContent=blind?'已答 '+this.responses.length+' 题':'答对 '+this.score()+' 题';
    get('quiz-next').hidden=false;
    get('quiz-next').textContent=this.responses.length===this.questions.length?'查看成绩':'下一题';
    get('quiz-next').focus({preventScroll:true});
    get('quiz-next').scrollIntoView({block:'nearest'});
  }
  finish(){
    this.answered=false;
    this.root.querySelector('.quiz-grid').hidden=true;
    const box=this.root.querySelector('.quiz-summary');
    box.hidden=false;this.viewer?.unload();
    box.innerHTML='<h2></h2><div class="work-actions"><button class="work-primary">保存成绩</button><button>再练错题</button><button>重做本组</button></div><ol></ol>';
    const topic=this.topic;
    const title=topic[0]+(this.stage==='pre'?' · 前测':this.stage==='post'?' · 后测':this.retry?' · 错题练习':'')+' · 答对 '+this.score()+' / '+this.responses.length+' 题';
    box.querySelector('h2').textContent=title;
    if(this.stage==='pre'){
      const a=document.createElement('a');a.href=AtlasLearning.link(this.specimen,'trail');a.textContent='进入探索 ↗';
      const text=document.createElement('p');
      text.textContent=AtlasExploration.routes[this.specimen].title+'。按顺序找到各个结构后，做 3 题后测，查看两次答案与分差。';
      box.querySelector('.work-actions').replaceChildren(a);box.querySelector('h2').after(text);window.scrollTo(0,0);return;
    }
    const missed=this.responses.filter(r=>!r.correct).map(r=>r.q);
    const [save,retry,restart]=box.querySelectorAll('button');
    let summary='';
    if(this.stage==='post'){
      const pre=AtlasLearning.questions(this.specimen,'pre');
      summary='前测 '+AtlasLearning.score(this.record,'pre')+' / 3　后测 '+this.score()+' / 3　变化 '+AtlasLearning.delta(this.record)+' 分\n'+
        AtlasLearning.steps(this.record)+'。两次测验考点相同，分差仅供自查。';
      const recap=document.createElement('p');recap.className='learn-recap';recap.textContent=summary;
      box.querySelector('h2').after(recap);
      const review=document.createElement('ol'),details=document.createElement('details');
      details.innerHTML='<summary>对照前测作答</summary>';details.append(review);
      for(const [i,key] of this.record.pre.entries()){
        const r=this.response(pre[i],key),li=document.createElement('li');
        li.textContent=(r.correct?'✓ ':'× ')+r.q[2]+' 选择了'+r.chosen+'。答案为'+r.right+'。'+r.explanation;
        review.append(li);
      }
      box.append(details);
    }
    retry.hidden=!missed.length;
    const practice=(items,retry=false)=>{
      if(this.stage){
        this.stage=null;this.record=null;
        this.root.querySelector('.learn-plan').hidden=true;
        this.replaceHash(this.topicLink());
      }
      this.start(items,retry);
    };
    retry.onclick=()=>practice(missed,true);
    restart.onclick=()=>practice(topic[1]);
    const answers=this.responses.map(r=>{
      const line=(r.correct?'✓ ':'× ')+BIO_MODELS[r.q[0]].name+' · '+r.q[2]+'\n选择了'+r.chosen+'。答案为'+r.right+'。'+r.explanation;
      const li=document.createElement('li');li.textContent=line;box.querySelector('ol').append(li);
      return line;
    });
    save.onclick=()=>AtlasNotebook.compose({kind:'测验',title,origin:'形态志 · 结构测验',link:this.specimen?AtlasLearning.link(this.specimen):this.topicLink(),summary:[summary,...answers].filter(Boolean).join('\n\n')});
    window.scrollTo(0,0);
  }
  close(){
    this.token++;this.ready=false;
    if(!this.viewer)return;
    this.viewer.unload();
    this.viewer.resize.disconnect();this.viewer.panelResize?.disconnect();
    this.viewer.renderer.dispose();this.viewer=null;
  }
}
