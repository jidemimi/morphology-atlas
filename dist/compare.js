/* Side-by-side study uses the same meshes, materials and picking as the observation room. */
class ComparisonViewer extends MorphologyViewer{
  positionViewport(){
    const pane=this.canvas.parentElement,w=pane.clientWidth,h=pane.clientHeight;
    if(!w||!h)return;
    this.camera.clearViewOffset();this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    return {width:.88,height:.85};
  }
  fullFrame(){
    const item=this.current,key=this.camera.aspect;
    if(!item.frame||item.frameKey!==key){
      item.frame=this.frameFor(item,this.camera,.88,.82);item.frameKey=key;
    }
    return item.frame;
  }
  turn(dx,dy){
    super.turn(dx,dy);if(this.peer?.current&&this.linked())MorphologyViewer.prototype.turn.call(this.peer,dx,dy);
  }
  zoom(factor){
    super.zoom(factor);if(this.peer?.current&&this.linked())MorphologyViewer.prototype.zoom.call(this.peer,factor);
  }
}

// Match the biological function first. Identifiers are local to each specimen:
// "gills" also denotes the lamellae of a mushroom and a fish's "bladder" is its swim bladder.
function comparisonIndex(order){
  const systems=[];
  const structures=id=>{
    const model=window.BIO_MODELS[id];
    return [...(model.partGroups||[]),...model.parts];
  };
  const catalog=new Map(order.map(id=>[id,structures(id)]));
  const named=pattern=>parts=>parts.find(part=>pattern.test(part.name));
  const byId=(...keys)=>parts=>{
    for(const key of keys){
      const part=parts.find(p=>p.id===key);
      if(part)return part;
    }
  };
  const assigned=assignments=>(parts,id)=>parts.find(p=>p.id===assignments[id]);
  function system(id,label){
    const topics=[];
    systems.push({id,label,topics});
    return (key,title,defaults,question,match)=>{
      const choices=new Map();
      for(const [species,parts] of catalog){
        const part=match(parts,species);
        if(part)choices.set(species,part);
      }
      if(choices.size>=2)topics.push({id:key,title,defaults,question,choices});
    };
  }
  const digestion=system('digestion','消化系统');
  const ferment={cow:'rumen',horse:'cecum',rabbit:'caecum'};
  const strategy=assigned({...ferment,cat:'caecum',dog:'caecum',earthworm:'gizzard',
    octopus:'tract',snail:'hindgut',spider:'gut',bee:'crop',monarch:'crop',ladybird:'midgut',starfish:'stomachs'});
  digestion('main','消化方式',['cow','horse'],'观察食物在消化道的哪个部位被暂存、研磨或发酵。',
    (parts,id)=>strategy(parts,id)||byId('stomach')(parts));
  digestion('stomach','胃与消化腔',['cow','cat'],'比较胃的分区、各段形状和食物在其中的处理方式。',
    parts=>byId('stomach','stomachs')(parts)||named(/胃/)(parts.filter(p=>p.system==='消化')));
  digestion('fermentation','纤维发酵',['cow','rabbit'],'沿消化道辨认发酵部位，它在小肠之前还是之后？',assigned(ferment));
  digestion('cecum','盲肠',['horse','cat'],'比较盲肠的弯曲和分段，再看它们各自的作用。',named(/盲肠/));
  digestion('liver','肝与胆道',['cow','horse'],'胆汁从哪里产生？观察肝旁是否绘出了胆囊，并结合手记判断。',byId('liver'));
  digestion('storage','食物暂存',['pigeon','bee'],'比较食物进入消化道后暂时停留的囊状结构。',named(/嗉囊|蜜囊/));
  const feeding=system('feeding','摄食与口腔');
  feeding('main','捕捉与取食',['cat','rabbit'],'比较接触食物的前缘，哪些形状适于夹持、切削或吸取？',
    byId('canines','incisors','bill','beak','jaw','jaws','proboscis','mouth','muzzle'));
  feeding('teeth','牙齿',['cow','cat'],'把牙尖与磨面转向自己，比较夹持、剪切或研磨食物的结构。',byId('cheekTeeth','cheekteeth','canines'));
  feeding('tongue','舌',['cat','cow'],'观察舌的表面起伏，比较它们怎样移动食物。',
    parts=>named(/舌/)(parts.filter(p=>/消化|摄食|口腔/.test(p.system))));
  const breathing=system('respiration','呼吸系统');
  const respiratory=parts=>parts.filter(p=>/呼吸|气体交换/.test(p.system));
  breathing('main','气体交换',['axolotl','trout'],'从结构的分支和形状观察它怎样接触周围的水或空气。',
    parts=>byId('gills','lungs','lung','tracheae','air','wall','papulae')(respiratory(parts)));
  breathing('lungs','肺',['seaturtle','human'],'比较肺在体内的位置和外形。点“显示整体”可查看周围结构。',named(/肺/));
  breathing('gills','鳃',['perch','axolotl'],'比较鳃与体表的关系，再找出细小的分支。',parts=>byId('gills','papulae')(respiratory(parts)));
  breathing('airway','输气通道',['bee','human'],'追踪气体经过的管道，比较分支将空气带到哪里。',named(/气管/));
  const circulation=system('circulation','循环系统');
  circulation('main','泵血结构',['octopus','human'],'比较推动血液或血淋巴流动的结构，观察数量和位置。',byId('heart','hearts','arches','vessel','dorsalVessel'));
  circulation('vessels','背侧血管',['earthworm','bee'],'比较纵行血管在躯干中的位置及其功能。',named(/背血管|背、腹血管/));
  const excretion=system('excretion','排泄与泌尿');
  excretion('main','排泄器官',['mouse','bee'],'观察分支和成对结构的分布，结合手记比较废物排出的路径。',
    parts=>named(/肾|马氏管|皮鳃/)(parts.filter(p=>/排泄|泌尿/.test(p.system))));
  excretion('bladder','膀胱',['mouse','toad'],'辨认储尿的囊状部分，比较它与排出通道的位置。',named(/膀胱/));
  const locomotion=system('motion','运动与支撑');
  locomotion('main','运动结构',['seaturtle','bat'],'比较肢、翼、鳍或其他运动结构的支撑面及运动方式。',
    parts=>byId('foreflippers','wingMembrane','wing','wings','forewings','hindwings','fore','pairedFins','fins',
      'feet','foot','legs','limbs','arms','bell','setae','skeleton')(parts.filter(p=>/运动|飞行/.test(p.system))));
  locomotion('flight','飞行结构',['bat','monarch'],'观察翼的边缘和支撑结构，找出翼膜、羽毛或翅脉。',parts=>parts.find(p=>p.system==='飞行'));
  locomotion('swimming','水中推进',['penguin','seaturtle'],'观察帝企鹅的翼和绿海龟的前肢怎样形成宽扁的划水面，再换成螯虾的尾扇比较。',assigned({penguin:'wings',seaturtle:'foreflippers',crayfish:'tail'}));
  locomotion('skeleton','骨性支撑',['mouse','horse'],'比较脊柱、肋骨或肢骨怎样支撑身体。',named(/骨骼|肋骨|脊柱|肋弓/));
  const perception=system('senses','感觉与神经');
  perception('main','视觉结构',['bee','spider'],'比较眼的数量、位置和表面形态。',named(/眼/));
  perception('sampling','化学感知',['cornsnake','bee'],'一端分叉的舌和分节的触角，怎样帮助动物感知周围的化学信息？',assigned({cornsnake:'tongue',bee:'antennae',crayfish:'antennules'}));
  perception('hearing','听觉结构',['bat','toad'],'从体表观察耳廓、外耳孔或鼓膜的位置。',named(/耳廓|外耳孔|鼓膜/));
  perception('nerve','神经中枢',['mouse','earthworm'],'沿神经组织的走向比较集中与分散的部分。',byId('brain','nerves','nerve','cerebellum','cerebrum'));
  const reproduction=system('reproduction','生殖与繁殖');
  reproduction('main','繁殖结构',['fern','pea'],'比较产生、保护或传播后代的结构和位置。',
    parts=>byId('sori','seeds','ovules','ovule','ovaries','gonads','gonad','testes','testis','male','reproductive','uterus')(parts)
      ||parts.find(p=>p.system==='产孢结构'));
  reproduction('spores','产孢结构',['mushroom','fern'],'分别转到菌盖下方和叶背，比较孢子形成的位置。',assigned({mushroom:'gills',fern:'sori'}));
  reproduction('flowers','花药',['lily','sunflower'],'比较花药在花中的排列，注意单个花药与合成药筒的区别。',byId('anthers','anther','stamens'));
  reproduction('ovary','子房',['pea','lily'],'沿花柱向下寻找子房，比较子房与其余花部的相对位置。',named(/子房/));
  const plant=system('nutrition','植物与真菌的营养');
  plant('main','吸收与营养',['fern','mushroom'],'比较吸收养分或进行光合作用的结构。',assigned({fern:'roots',pea:'roots',mushroom:'mycelium',lily:'leaves',sunflower:'leaf',flytrap:'glands'}));
  plant('modified','叶的特化',['pea','flytrap'],'卷须和捕虫叶都由叶的一部分特化而来。看看末端的结构怎样帮助攀援或捕食。',assigned({pea:'tendrils',flytrap:'traps'}));
  plant('leaves','叶与叶片',['fern','pea'],'从叶片边缘向内看，比较叶片分裂和叶脉的走向。',byId('pinnae','leaflets','leaves','leaf'));
  plant('transport','输导组织',['fern','lily'],'比较输导组织在茎或叶柄内的排列。',named(/木质部|维管束/));
  return systems.filter(s=>s.topics.length);
}

class AtlasComparison{
  constructor(order,plates,loadData,observe){
    this.order=order;this.plates=plates;this.loadData=loadData;this.observe=observe;
    this.room=document.getElementById('compare-room');
    this.linked=document.getElementById('compare-link-views');
    this.themes=[
      {id:'flight',label:'飞行的翅',question:'同样能飞，蝙蝠和鸽子的翅各靠什么支撑？',ids:['bat','pigeon'],parts:['wingMembrane','wings']},
      {id:'breathing',label:'水中的呼吸',question:'绿海龟为什么需要浮出水面，而虹鳟可以在水下换气？',ids:['seaturtle','trout'],parts:['lungs','gills'],layers:['inner','inner']},
      {id:'plants',label:'孢子与种子',question:'在蕨叶背面和向日葵小花里，分别能找到什么繁殖结构？',ids:['fern','sunflower'],parts:['sori','ovule'],layers:['outer','inner']},
      {id:'spores',label:'两种产孢结构',question:'蘑菇把菌褶藏在盖下，蕨把孢子囊群长在哪一面？',ids:['mushroom','fern'],parts:['gills','sori']}
    ];
    const chips=document.getElementById('compare-themes');
    for(const theme of this.themes){
      const b=document.createElement('button');b.type='button';b.dataset.theme=theme.id;b.textContent=theme.label;
      b.onclick=()=>this.navigate([theme.id]);chips.append(b);
    }
    this.panes=[0,1].map(i=>this.makePane(i));
    this.setupSystems(chips);
    this.save=document.createElement('button');
    this.save.type='button';this.save.id='compare-save';this.save.textContent='记一笔';
    this.save.onclick=()=>this.record();
    document.getElementById('compare-reset').after(this.save);
    document.getElementById('compare-reset').onclick=()=>{
      if(this.topic){
        this.navigate(this.presetRoute);
        return;
      }
      for(const p of this.panes)if(p.viewer?.current){p.viewer.reset();this.partView(p);}
    };
  }
  record(){
    // A free pair can be looking at two structures not implied by its species names.
    // Keep the bookmark and the actual notebook link on the same selection.
    const selection=this.panes.map(p=>p.key||'all');
    const route=[...this.presetRoute];
    if(selection.some((key,i)=>key!==this.presetParts[i]))route.push('parts',...selection);
    this.routeKey=route.join('/');
    history.replaceState(history.state,'',['#compare',...route].join('/'));
    const names=this.panes.map(p=>window.BIO_MODELS[p.id].name);
    const summaries=this.panes.map((p,i)=>{
      const heading=p.find('.compare-note h2').textContent;
      const topic=this.topic?.choices.get(p.id);
      const prompt=topic?.id===p.key&&p.match.textContent!==heading?p.match.textContent:'';
      return [names[i],p.key&&heading,prompt].filter(Boolean).join(' · ')+'\n'+p.find('.compare-role').textContent;
    });
    const question=document.getElementById('compare-question').textContent;
    const origins=this.panes.map((p,i)=>names[i]+' · '+p.find('.compare-origin').textContent);
    AtlasNotebook.compose({
      kind:'对照',title:names.join(' · '),origin:origins.join(' / '),link:location.hash,
      summary:[question,...summaries].join('\n\n')
    });
  }
  setupSystems(chips){
    this.systems=comparisonIndex(this.order);
    const bar=document.createElement('div');
    bar.className='compare-options';
    bar.innerHTML=`<div class="compare-match">
      <label>按系统匹配<select id="compare-system"><option value="">选择系统</option></select></label>
      <label hidden>观察重点<select id="compare-topic"></select></label>
    </div>`;
    chips.before(bar);bar.prepend(chips);
    this.systemPicker=bar.querySelector('#compare-system');
    this.topicPicker=bar.querySelector('#compare-topic');
    for(const system of this.systems)this.systemPicker.add(new Option(system.label,system.id));
    this.free=document.createElement('button');
    this.free.type='button';this.free.textContent='自由对照';
    this.free.onclick=()=>this.navigate(this.panes.map(p=>p.id));
    chips.prepend(this.free);
    this.systemPicker.onchange=()=>{
      const system=this.systems.find(s=>s.id===this.systemPicker.value);
      if(!system){this.free.click();return;}
      // The first visit starts with the illustrative pair. Preserve a freely chosen pair where possible.
      this.selectTopic(system,system.topics[0],this.free.getAttribute('aria-pressed')==='true');
    };
    this.topicPicker.onchange=()=>{
      const topic=this.system.topics.find(t=>t.id===this.topicPicker.value);
      this.selectTopic(this.system,topic,true);
    };
  }
  selectTopic(system,topic,keepPair){
    const ids=this.matchedPair(topic,keepPair?this.panes.map(p=>p.id):[]);
    this.navigate(['system',system.id,topic.id,...ids]);
  }
  matchedPair(topic,requested){
    const ids=[0,1].map(i=>topic.choices.has(requested[i])?requested[i]:null);
    if(ids[0]===ids[1])ids[1]=null;
    const options=[...topic.defaults,...topic.choices.keys()];
    for(let i=0;i<2;i++){
      if(!ids[i])ids[i]=options.find(id=>topic.choices.has(id)&&id!==ids[1-i]);
    }
    return ids;
  }
  updateSystems(theme){
    this.systemPicker.value=this.system?.id||'';
    this.topicPicker.parentElement.hidden=!this.topic;
    this.free.setAttribute('aria-pressed',String(!this.topic&&!theme));
    if(this.topic){
      this.topicPicker.replaceChildren(...this.system.topics.map(t=>new Option(t.title+' · '+t.choices.size+' 种',t.id)));
      this.topicPicker.value=this.topic.id;
    }
    document.getElementById('compare-reset').textContent=this.topic?'重新匹配':'还原视角';
  }
  makePane(index){
    const root=document.getElementById('compare-pane-template').content.firstElementChild.cloneNode(true);
    document.getElementById('compare-grid').append(root);
    const find=selector=>root.querySelector(selector),name=index===0?'左侧标本':'右侧标本';
    const p={root,index,find,canvas:find('canvas'),species:find('.compare-species'),parts:find('.compare-part'),note:find('.compare-note'),
      isolate:find('.compare-isolate'),preview:find('.compare-preview'),token:0};
    find('.slot-name').textContent=name;p.species.setAttribute('aria-label',name);p.canvas.setAttribute('aria-label',name+'三维模型，可拖动旋转、滚轮缩放或点击结构');
    p.match=document.createElement('div');p.match.className='compare-pair-label';p.match.hidden=true;
    find('header').append(p.match);
    p.tip=document.createElement('p');p.tip.className='compare-tip';p.tip.hidden=true;
    p.note.append(p.tip);
    p.species.onchange=()=>{
      const ids=this.panes.map(pane=>pane.species.value);
      this.navigate(this.topic?['system',this.system.id,this.topic.id,...ids]:ids);
    };
    p.parts.onchange=()=>{
      const key=p.parts.value;
      if(this.system&&key&&key!==this.topic.choices.get(p.id)?.id){
        const other=this.panes[1-index].id;
        const topic=this.system.topics.find(t=>t.choices.get(p.id)?.id===key&&t.choices.has(other));
        if(topic){
          this.selectTopic(this.system,topic,true);
          return;
        }
      }
      this.pick(p,key||null,null);
    };
    p.isolate.onclick=()=>{const v=p.viewer;if(!v?.part)return;v.isolate(!v.isolated);this.refresh(p);};
    for(const b of root.querySelectorAll('[data-layer]')){
      b.onclick=()=>{
        if(!p.viewer?.current)return;
        p.viewer.clearSelection();p.viewer.setMode(b.dataset.layer);p.key=null;this.refresh(p);
      };
    }
    find('.compare-detail').onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      this.bookmark={route:this.routeKey,panes:this.panes.map(side=>{
        const v=side.viewer;
        return {id:side.id,key:side.key,mode:v?.mode,isolated:v?.isolated,
          camera:v?.current&&{center:v.center.toArray(),distance:v.distance,azimuth:v.azimuth,elevation:v.elevation}};
      })};
      this.observe(p.id);
    };
    return p;
  }
  navigate(tokens){
    const route='#compare/'+tokens.join('/');
    if(route!==location.hash)history.pushState(history.state,'',route);
    this.show(tokens,true);
  }
  linkFor(id){
    const examples={
      penguin:'motion/swimming/penguin/seaturtle',crayfish:'respiration/gills/crayfish/axolotl',
      cornsnake:'senses/sampling/cornsnake/bee',flytrap:'nutrition/modified/flytrap/pea'
    };
    if(examples[id])return '#compare/system/'+examples[id];
    const theme=this.themes.find(t=>t.ids.includes(id));
    if(theme)return '#compare/'+theme.id;
    const partner=this.order.find(other=>other!==id&&this.plates[other][0]===this.plates[id][0])||'mouse';
    return '#compare/'+id+'/'+partner;
  }
  show(tokens,reset=false){
    const first=this.room.hidden,key=tokens.join('/');
    if(!first&&!reset&&this.routeKey===key)return;
    const restoreParts=tokens.at(-3)==='parts'?tokens.slice(-2):null;
    const hadParts=this.routeKey?.split('/').at(-3)==='parts';
    if(restoreParts)tokens=tokens.slice(0,-3);
    this.routeKey=key;
    const saved=first&&this.bookmark?.route===key?this.bookmark.panes:null;
    this.bookmark=null;
    const theme=this.themes.find(t=>t.id===tokens[0])||(!tokens.length?this.themes[0]:null);
    const hadTopic=!!this.topic;
    this.system=tokens[0]==='system'?this.systems.find(s=>s.id===tokens[1]):null;
    this.topic=this.system?.topics.find(t=>t.id===tokens[2])||this.system?.topics[0];
    let ids=this.topic?this.matchedPair(this.topic,tokens.slice(3)):theme?.ids||tokens;
    if(ids.length!==2||ids[0]===ids[1]||ids.some(id=>!this.order.includes(id)))ids=this.order.slice(0,2);
    this.presetRoute=this.topic?['system',this.system.id,this.topic.id,...ids]:theme?[theme.id]:ids;
    this.presetParts=ids.map((id,i)=>this.topic?.choices.get(id).id||theme?.parts[i]||'all');
    document.getElementById('catalog').hidden=true;this.room.hidden=false;
    if(first){window.scrollTo(0,0);document.getElementById('compare-title').focus({preventScroll:true});}
    this.updateSystems(theme);
    document.querySelectorAll('#compare-themes [data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===theme?.id)));
    document.getElementById('compare-question').textContent=this.topic?.question||theme?.question||'自由对照 · 可分别选择标本和结构';
    const candidates=this.topic?[...this.topic.choices.keys()]:this.order;
    this.panes.forEach((p,i)=>{
      p.species.replaceChildren(...candidates.map(id=>{
        const option=new Option(window.BIO_MODELS[id].name,id);
        option.disabled=id===ids[1-i];return option;
      }));
      p.species.value=ids[i];
      const previous=saved?.[i]?.id===ids[i]?saved[i]:null;
      if(first||theme||hadTopic||this.topic||hadParts||restoreParts||p.id!==ids[i]){
        const part=previous?previous.key:restoreParts?.[i]||this.presetParts[i];
        this.loadPane(p,ids[i],part,previous?previous.mode:theme?.layers?.[i],previous,!!restoreParts);
      }
    });
  }
  async loadPane(p,id,part,layer,previous,restoreParts){
    const token=++p.token,m=window.BIO_MODELS[id];
    p.id=id;p.key=null;p.species.value=id;p.root.setAttribute('aria-busy','true');
    p.root.style.setProperty('--compare-stage',this.plates[id][3]);p.find('.compare-latin').textContent=m.latin;
    p.find('.compare-detail').href='#observe/'+id;p.preview.src='assets/'+id+'.webp';p.preview.alt=m.name+'外观预览';
    const parts=[...(m.partGroups||[]),...m.parts];
    p.parts.replaceChildren(new Option('标本全貌',''),...parts.map(part=>new Option(part.name,part.id)));
    if(p.viewer?.current?.id!==id)p.viewer?.unload();
    p.canvas.hidden=true;p.preview.hidden=false;
    this.refresh(p);
    try{
      await this.loadData(id);await new Promise(r=>requestAnimationFrame(r));
      if(p.token!==token||this.room.hidden)return;
      if(!p.viewer&&!p.noGL){
        try{p.viewer=new ComparisonViewer(p.canvas,(key,point)=>this.pick(p,key,point));}
        catch{p.noGL=true;}
      }
      if(p.viewer){
        p.canvas.hidden=false;p.viewer.select(id);p.viewer.syncSize();p.viewer.reset();
        if(layer)p.viewer.setMode(layer);
        for(const side of this.panes)if(side.viewer){
          side.viewer.peer=this.panes[1-side.index].viewer;side.viewer.linked=()=>this.linked.checked;
        }
        p.preview.hidden=true;
      }
    }catch(error){p.viewer?.unload();console.warn('对照标本',id,error);}
    if(p.token!==token||this.room.hidden)return;
    p.root.setAttribute('aria-busy','false');
    this.pick(p,part&&parts.some(x=>x.id===part)?part:null,null);
    const v=p.viewer;
    if(v?.current&&previous?.camera){
      if(previous.isolated&&v.part)v.isolate(true);
      const c=previous.camera;v.center.fromArray(c.center);v.distance=c.distance;
      v.azimuth=c.azimuth;v.elevation=c.elevation;v.dirty=true;this.refresh(p);
    }else{
      if((this.topic||restoreParts)&&v?.current&&v.part){
        v.isolate(true);this.refresh(p);
      }
      this.partView(p);
    }
  }
  partView(p){
    const v=p.viewer,model=window.BIO_MODELS[p.id];
    const view=model?.comparisonViews?.[p.key]||model?.partGroups?.find(g=>g.id===p.key)?.view;
    if(!v?.current)return;
    if(view){v.azimuth=view.azimuth;v.elevation=view.elevation;v.dirty=true;}
    else if(this.topic&&v.isolated&&p.id==='cow'&&p.key==='rumen'){
      v.azimuth=-.72;v.elevation=.28;v.dirty=true;
    }
    if(v.part&&(view?.focus||v.isolated))v.focus();
    else if(view){
      const frame=v.frameFor(v.current,v.camera,.88,.82,view);
      v.center.copy(frame.center);v.distance=frame.distance;
    }
  }
  pick(p,key,point){
    const v=p.viewer,model=window.BIO_MODELS[p.id];
    if(v?.current){
      if(v.isolated&&v.part!==key)v.isolate(false);
      if(key){
        if(!point&&model.oralParts?.includes(key))v.setMode('inner');
        v.choose(key,point);
        if(v.mode==='outer'&&model.oralParts?.includes(key)&&v.current.entries.filter(e=>e.part===key).every(e=>e.gapeOnly)){
          v.mode='inner';v.appearance();
        }
      }else v.clearSelection();
    }
    p.key=key;this.refresh(p);
  }
  showMatch(p,part){
    const target=this.topic?.choices.get(p.id);
    p.match.hidden=!target;p.tip.hidden=!target||!part?.observe;
    if(!target)return;
    const prompts={
      cow:'草食 · 瘤胃发酵（前胃）',horse:'草食 · 盲肠发酵（后肠）',rabbit:'草食 · 盲肠发酵（后肠）',
      cat:'肉食 · 盲肠短小',dog:'盲肠弯曲',pigeon:'腺胃分泌，肌胃研磨',bluetit:'腺胃分泌，肌胃研磨'
    };
    p.match.textContent=target.name;
    if(this.system.id==='digestion'&&this.topic.id==='main'&&prompts[p.id]){
      p.match.textContent=prompts[p.id];
    }
    if(part?.id!==target.id)p.match.textContent='匹配目标 · '+target.name;
    p.tip.textContent=part?.observe||'';
  }
  refresh(p){
    const v=p.viewer,m=window.BIO_MODELS[p.id],ready=!!v?.current;
    const part=m.parts.find(x=>x.id===p.key)||m.partGroups?.find(x=>x.id===p.key);
    this.showMatch(p,part);
    p.parts.disabled=p.root.getAttribute('aria-busy')==='true';
    setSpecimenOrigin(p.find('.compare-origin'),p.id,ready?v.current:null);
    p.parts.value=part?.id||'';p.isolate.disabled=!ready||!part;
    p.isolate.setAttribute('aria-pressed',String(!!v?.isolated));p.isolate.textContent=v?.isolated?'显示整体':'单独看';
    p.root.querySelectorAll('[data-layer]').forEach(b=>{b.disabled=!ready;b.setAttribute('aria-pressed',String(b.dataset.layer===(v?.mode||'outer')));});
    p.find('.compare-note h2').textContent=part?.name||m.name;
    p.find('.compare-location').textContent=part?.location||m.habitat;
    p.find('.compare-role').textContent=part?.role||m.summary;
    if(!ready){p.canvas.hidden=true;p.preview.hidden=false;}
    p.find('.compare-fallback').hidden=ready||p.root.getAttribute('aria-busy')==='true';
    this.save.disabled=this.panes.some(side=>!side.id||side.root.getAttribute('aria-busy')==='true');
    this.linked.disabled=!this.panes?.every(side=>side.viewer?.current);
    document.getElementById('compare-reset').disabled=!this.topic&&!this.panes?.some(side=>side.viewer?.current);
  }
  close(){
    if(this.room.hidden)return;
    this.room.hidden=true;this.routeKey=null;
    for(const p of this.panes){p.token++;p.viewer?.unload();p.id=null;p.key=null;}
    document.getElementById('catalog').hidden=false;
  }
}
