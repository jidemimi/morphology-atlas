// Catalogue queries match specimen and structure fields independently. Never put
// free search text into markup. Specimen names and aliases are indexed once.
const AtlasSearch=(()=>{
  const names={
    dog:['犬','小狗'],cat:['猫','小猫'],human:['人','人类'],mouse:['小鼠','白鼠','小白鼠'],
    rabbit:['兔'],cow:['乳牛'],horse:['骏马'],trout:['虹鳟鱼','鱼'],perch:['鱼'],lily:['百合'],jelly:['水母'],starfish:['海星'],
    seaturtle:['龟'],monarch:['斑蝶'],flytrap:['捕虫植物'],earthworm:['地龙'],
    spider:['园蛛'],bee:['蜜蜂'],sunflower:['向阳花'],bluetit:['蓝山雀'],snail:['蜗牛']
  };
  const equivalents=[
    ['眼睛','眼球','眼'],['耳朵','耳廓','外耳'],['鼻子','鼻孔','鼻镜','鼻唇镜'],
    ['嘴巴','口唇','口裂','口器','吻部','吻垫','口缘','喙','嘴','唇'],
    ['牙齿','牙','齿'],['门牙','门齿','切齿','下前齿'],['磨牙','臼齿'],['虎牙','犬齿'],
    ['舌头','舌'],['肾脏','肾','腰子'],['心脏','心','心室','体心'],
    ['肝脏','肝'],['脾脏','脾'],['肺部','肺'],['肺脏','肺'],['脑子','脑'],
    ['食道','食管'],['鳃','鱼鳃'],['鱼鳔','鳔'],['翅膀','翅','翼'],['爪子','趾爪','爪'],
    ['腿','四肢','步足','后肢','前肢'],['豆荚','荚果'],['尾巴','尾'],['触须','触角'],
    ['花蕊','雄蕊','雌蕊','花药','柱头'],['膈肌','横膈膜','膈'],['大肠','结肠']
  ];
  const norm=x=>x.normalize('NFKC').toLowerCase().replace(/[\s·,、.()\-，。？！?！!]+/g,'');
  // An action opens relevant structures; no answer or result is generated.
  // IDs are filtered against each specimen before use (e.g. a mushroom also has "gills").
  const topics=[
    [/反刍|消化草|吃草|分解草|发酵|消化纤维|几个胃|几个胃室|四个胃/,{cow:'stomach rumen reticulum omasum abomasum',horse:'cecum largeColon cheekTeeth',rabbit:'caecum cheekteeth'}],
    [/磨碎|磨草|嚼|磨食物/,{cow:'cheekTeeth premolars',horse:'cheekTeeth',rabbit:'cheekteeth',earthworm:'gizzard',crayfish:'mill'}],
    [/呼吸|换气|吸氧|吸气|呼气|气体交换/,{human:'lung diaphragm trachea bronchi',axolotl:'gills lungs',perch:'gills operculum',trout:'gills operculum',crayfish:'gills',octopus:'gills',starfish:'papulae feet',snail:'lung pore',spider:'lungs trachea',bee:'tracheae',ladybird:'tracheae',monarch:'air','*':'lungs lung airway trachea diaphragm air'}],
    [/飞行|飞起来|怎么飞|如何飞|会飞/,{bat:'wingMembrane digits pectorals',bee:'forewings hindwings muscles',ladybird:'hindwings elytra flightMuscles',bluetit:'wing',pigeon:'wings keel',monarch:'fore hind muscle'}],
    [/消化|进食|吃东西|吃饭|食物|捕食/,{cow:'stomach rumen reticulum omasum abomasum',flytrap:'traps triggers glands',earthworm:'pharynx crop gizzard intestine',octopus:'suckers beak tract',starfish:'stomachs caeca','*':'stomach crop esophagus oesophagus intestine gut midgut'}],
    [/游泳|游动|划水|推进/,{penguin:'wings feet keel',seaturtle:'foreflippers hindflippers',jelly:'bell',octopus:'funnel arms',perch:'medianFins pairedFins',trout:'fins',axolotl:'fins',crayfish:'swimmerets tail muscles'}],
    [/吸蜜|采蜜|采集?花蜜|吸食?花蜜/,{bee:'mouth crop',monarch:'proboscis crop'}],
    [/吐丝|结网|织网/,{spider:'spinner silk'}],
    [/抓虫|捕虫|吃虫|捉虫|合拢|闭合叶/,{flytrap:'triggers traps cilia glands'}],
    [/传粉|授粉|开花/,{lily:'anthers stigma style ovary ovules',sunflower:'ray disk anther style',pea:'stamens pistil'}],
    [/发芽|萌发/,{pea:'embryo cotyledons seeds'}],
    [/排尿|储尿|形成尿|尿液/,{human:'kidney ureters bladder urethra','*':'kidneys kidney renal urine urinary bladder'}],
    [/泵血|输送血液|血液循环|心跳/,{octopus:'hearts','*':'heart aorta'}],
  ];
  function related(scoped){
    const results=[];
    for(const {id,parts,token,species} of scoped){
      const match=topics.find(([re,byId])=>re.test(token)&&(byId[id]||byId['*']));
      const keys=match?(match[1][id]||match[1]['*']).split(' '):[];
      // Only consider short organ names in a recognised context. An unfamiliar
      // species followed by an organ should never silently open another animal.
      const signals=token.replace(/^(?:(?:为啥|为什么|怎么|如何|怎样|哪[里儿]|身上|体内|体外|身体里|到底|是|会|有|长着|需要|用|靠|通过|左右|两侧|左边|右边)|[一二两三四五六七八九十几\d]+[个只颗枚对片条根])+/,'')
        .replace(/的?(?:位置|位于哪里|在什么地方|起什么作用|有什么意义|到底在哪|有多大|干嘛|是干嘛的|是怎样的|长啥样|长在哪里|有几个|是怎么工作的|有哪些功能|有什么特点|是做什么的|为什么会跳)$/,'');
      const candidates=parts.map(({p,name,extra})=>{
        const i=keys.indexOf(p.id);
        let score=i<0?0:50-i;
        if(signals&&(!match||signals.length>1)&&(species||signals!==token)){
          const words=[name,...extra];
          if(words.includes(signals))score=100;
          else if(name.includes(signals)||equivalents.some(g=>g.includes(signals)&&g.some(v=>name.includes(v))))score=80;
          else if(words.some(n=>n.length>=2&&signals.includes(n)))score=Math.max(score,30);
        }
        return {p,score};
      }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
      if(candidates.length)results.push({id,related:true,hits:candidates.map(x=>x.p),rank:candidates[0].score});
    }
    return results.sort((a,b)=>b.rank-a.rank);
  }
  function index(order,models,common,plates){
    const records=order.map(id=>{
      const m=models[id];
      const tags=[m.name,m.latin,plates[id][0],m.category,...common[id]||[],...names[id]||[]]
        .map(norm).filter(Boolean).sort((a,b)=>b.length-a.length);
      const parts=[...m.partGroups||[],...m.parts].map(p=>{
        const name=norm(p.name),extra=[];
        if(id==='cow'&&p.id==='stomach')extra.push('胃','牛胃','四个胃室','胃室','四个胃','反刍胃');
        if(['kidney','kidneys','urine','renal','urinary'].includes(p.id)&&name.includes('肾'))extra.push('肾脏');
        if(p.id==='gills'&&name.includes('鳃'))extra.push('鳃');
        if(['teeth','incisors','cheekteeth','cheekTeeth','premolars','canines','upperTeeth','lowerTeeth','pegteeth'].includes(p.id))extra.push('牙','牙齿');
        if(p.id==='eyes'||p.id==='eye')extra.push('眼睛');
        if(p.id==='canines')extra.push('犬齿','虎牙');
        if(p.id==='incisors')extra.push('门牙','门齿');
        if(p.id==='muzzle'&&id==='cat')extra.push('胡须','胡子','猫须','须垫');
        if(id==='horse'&&p.id==='smallGut')extra.push('小肠');
        if(p.id==='adrenal'||p.id==='adrenals')extra.push('肾上腺');
        return {p,name,extra,system:norm(p.system)};
      });
      return {id,tags,parts};
    });
    return (query,category='全部')=>{
      const input=norm(query);
      const value=input.replace(/^(?:请问|请告诉我|我想知道|能不能|能否|能|请介绍一下)/,'')
        .replace(/^(?:我想|请帮我|帮我|请)?(?:看一看|看看|找一找|查找|搜索|观察|看|找)(?:一下)?/,'')
        .replace(/[啊呀吗嘛呢吧]$/,'')
        .replace(/(?:在什么位置|在什么地方|在哪里|在哪儿|在哪|的位置(?:和作用)?|有(?:什么|哪些|啥)(?:作用|功能|用处|用途|用)|起什么作用|是干什么的|是做什么的|的(?:主要)?(?:作用|功能)(?:是什么|有哪些)?|是什么|有哪些|长什么样)$/,'');
      const matches=[],scope=[];
      if(input&&!value)return [];
      let longest=0;
      const question=value.replace(/^(?:为什么|为啥|你知道|想知道|想看|介绍一下|怎样观察)/,'');
      const namedPart=equivalents.some(g=>g.includes(value));
      for(const {id,tags,parts} of records){
        if(category!=='全部'&&plates[id][0]!==category)continue;
        if(!value){matches.push({id,hits:[]});continue;}
        const prefix=tags.find(t=>value.length>t.length&&value.startsWith(t));
        const subject=tags.find(t=>question.length>t.length&&question.startsWith(t));
        if(subject&&!(subject.length===1&&/^[人马犬狗牛猫鱼兔龟]/.test(question.slice(1)))){
          if(subject.length>longest){scope.length=0;longest=subject.length;}
          if(subject.length===longest)scope.push({id,parts,species:true,token:question.slice(subject.length).replace(/^的/,'')});
        }
        const suffix=!prefix&&tags.find(t=>value.length>t.length&&value.endsWith(t));
        const token=namedPart?value:
          (prefix?value.slice(prefix.length).replace(/^的/,''):suffix?value.slice(0,-suffix.length):value)||value;
        const synonyms=equivalents.filter(g=>g.includes(token)).flat();
        const hits=[];
        for(const {p,name,extra,system} of parts){
          let score=0;
          if(name===value||name===token)score=6;
          else if(extra.includes(token)||extra.includes(value))score=5;
          else if(name.includes(token))score=4;
          else if(synonyms.some(s=>name.includes(s)))score=3;
          else if(token.length>1&&(system.includes(token)||system===token.replace(/系统$/,'')))score=2;
          if((token==='肾脏'||token==='肾'||token==='腰子')&&/肾上腺|肾形|后肾管/.test(name))score=0;
          if((token==='牙齿'||token==='牙')&&/萼齿|鳍齿/.test(name))score=0;
          if(score)hits.push({p,score});
        }
        hits.sort((a,b)=>b.score-a.score);
        const exact=tags.includes(value);
        if(hits.length||exact||value.length>1&&tags.some(s=>s.includes(value)))matches.push({id,hits:hits.map(h=>h.p),rank:exact?8:(token!==value?7:hits[0]?.score||1)});
      }
      if(matches.length||!value)return matches.sort((a,b)=>b.rank-a.rank);
      if(scope.length){
        const results=related(scope);
        return results.length?results:scope.map(({id})=>({id,related:true,hits:[]}));
      }
      // Without a known subject, accept standalone action questions only.
      if(!/^(?:为什么|为啥|如何|怎么|怎样|哪些|什么|哪里|哪儿|吸气|呼吸|发酵|磨碎|换气|采蜜|泵血|飞行|授粉|捕虫|消化|发芽|血液循环)/.test(value))return [];
      return related(records.filter(r=>category==='全部'||plates[r.id][0]===category).map(r=>({...r,token:value})));
    };
  }
  function scans(query){
    const term=norm(query).replace(/^(?:查找|看看|搜索|观察)/,'').replace(/的/g,'');
    if(term.length<2&&term!=='鳄')return [];
    const generic=/^(?:实物|骨骼|博物馆)?扫描$/.test(term);
    return (window.ATLAS_SCANS||[]).filter(s=>generic||
      ['鳄','鳄鱼','鳄类'].includes(term)&&s.name.includes('鳄')||
      /^(?:短吻鳄|密西西比鳄|美洲短吻鳄)$/.test(term)&&s.id==='alligator'||
      ['海豚','海豚前肢','灰海豚前肢'].includes(term)&&s.id==='dolphin'||
      /^(?:大象|象下颌|大象下巴)$/.test(term)&&s.id==='elephant'||
      [s.name,s.latin,s.source].some(name=>norm(name).includes(term)));
  }
  return {index,scans};
})();

// Each labelled edge connects the adjacent parts in one guided observation.
// The ordering is an exploration route, not necessarily material flow.
const AtlasExploration=(()=>{
  const routes={
    cow:['草料在四个胃室里的变化','rumen reticulum omasum abomasum','瘤胃和网胃相通，共同参与发酵与分选。','分选后的内容物可通过网瓣口进入瓣胃。','经过瓣胃的内容物进入皱胃，接受胃酸和酶的作用。'],
    penguin:['在水中推进与转向','keel wings feet','胸肌驱动鳍状翼划水。','比较身体两侧的翼和后方辅助转向的蹼足。'],
    cornsnake:['细长身体里的消化道','esophagus stomach intestine','沿细长的食管找到后方扩大的胃。','胃内初步消化的食物进入肠道。'],
    flytrap:['一片叶怎样捕虫','triggers traps cilia glands','触发毛位于两瓣内侧，受刺激能引起叶瓣闭合。','两瓣合拢时，边缘刺毛交错。','从叶缘向内看，叶瓣表面的腺体分泌消化液。'],
    crayfish:['从大螯找到鳃','chelipeds legs gills','大螯是第一对步足的特化，后方还有四对步足。','沿胸部附肢基部向上，在头胸甲下寻找鳃。'],
    axolotl:['水下和水面怎样换气','gills lungs heart','比较头部外露的鳃和躯干内的肺囊。','肺参与换气，心脏推动血液循环。'],
    ladybird:['展开保护层看飞行器官','elytra hindwings flightMuscles','坚硬的前翅保护折在下方的后翅。','胸部的飞行肌为振翅提供动力。'],
    perch:['从口缘到鳃盖','jaw gills operculum','从口部进入的水流过鳃丝。','水经过鳃后从鳃盖后缘流出。'],
    pea:['打开一粒豌豆','pod seeds cotyledons embryo','荚果内着生多粒种子。','种皮内是两片肥厚的子叶。','子叶和胚轴相连，为萌发提供储备物质。'],
    seaturtle:['有壳的身体怎样呼吸','airway lungs carapace','气管经支气管将空气送入肺。','一对长肺紧贴背甲下方。'],
    bat:['用手指撑起翅膀','thumb digits wingMembrane','比较游离的拇指和其余伸长的指骨。','翼指支撑着指间的薄膜。'],
    fern:['从叶背看到孢子','pinnules sori sporangia spores','在能育叶的小羽片背面寻找孢子囊群。','一个囊群由许多孢子囊组成。','孢子在囊内形成，成熟后散出。'],
    mushroom:['菌盖下方的产孢面','cap gills hymenium','从菌盖表面转到底侧的放射状菌褶。','菌褶表面的子实层是形成孢子的部位。'],
    cat:['家猫怎样处理食物','canines tongue stomach','观察犬齿和口腔内带乳头的舌。','舌协助吞咽，食物经食管到达胃。'],
    horse:['从磨牙到后肠发酵','cheekTeeth stomach smallGut cecum','臼齿磨碎草料，吞咽后经食管进入胃。','胃内容物进入十二指肠。','小肠末端与发酵纤维的盲肠相接。'],
    dog:['犬的呼吸运动','airway lungs diaphragm','支气管将空气带入肺内。','肺的尾侧贴近膈，膈收缩使胸腔容积增大。'],
    monarch:['蝴蝶怎样吸食花蜜','proboscis crop gut','口器吸入的液体可经食管暂存于嗉囊。','蜜液随后进入中肠进行消化吸收。'],
    hedgehog:['从软毛到背刺','coat quills muscle','对照腹部软毛与背部硬刺的分布。','刺被边缘的肌肉参与蜷缩，使背刺朝外。'],
    toad:['眼后两种不同的结构','eyes tympana parotoids','从眼后方寻找接收声振动的鼓膜。','比较鼓膜和附近隆起的防御性腺体。'],
    octopus:['用腕捕食后的去向','suckers arms beak tract','吸盘排列在腕内侧，可抓住食物。','沿腕向中心找到口和喙。','食物经喙处理，随后进入消化道。'],
    bluetit:['飞行中的换气','wing lungs air','翼拍动需要能量，肺负责气体交换。','气囊和肺相通，协助空气通过肺。'],
    human:['气体怎样从外界进入肺','trachea bronchi lung diaphragm','气管分为左右主支气管。','支气管在肺内继续分支。','膈位于肺下方，其运动协助通气。'],
    mouse:['从胸腔找到泌尿器官','heart lungs kidneys bladder','心脏位于两肺之间。','由胸部向腹部寻找脊柱两侧的肾。','肾形成的尿液经输尿管到达膀胱。'],
    spider:['怎样产生和牵引蛛丝','abdomen silk spinner','腹部内有分泌丝蛋白的腺体。','丝腺导管通向腹部后端的纺器。'],
    gecko:['两处能量储备','tail fat intestine','比较粗尾和腹腔内的脂肪体。','在腹腔中找出肠道，辨别它与脂肪体的相对位置。'],
    sunflower:['花盘里的两种小花','ray disk anther pollen','从外围舌状花移向中央管状花。','观察管状花内合围成筒的花药。','花粉在花药内形成。'],
    starfish:['追踪海星的水管系统','madreporite vascular feet','筛板经石管连接环水管。','辐水管的分支通向管足装置。'],
    pigeon:['嗉囊怎样暂存食物','bill crop stomach gut','喙摄入的食物可暂存在食管膨大的嗉囊中。','食物继续进入腺胃和肌胃。','经胃处理后进入肠道。'],
    earthworm:['没有牙齿怎样磨碎食物','pharynx crop gizzard intestine','食物由咽和食管进入嗉囊暂存。','嗉囊后方的砂囊以肌肉收缩研磨食物。','砂囊后的肠道继续消化和吸收。'],
    jelly:['水母怎样分配营养','arms mouth stomach radial ring','口腕帮助把食物送向口。','口与胃腔相通。','辐管从中央向伞缘延伸。','辐管在伞缘连通环管。'],
    rabbit:['从门齿到盲肠','incisors cheekteeth stomach caecum','前方切齿切断食物，后方颊齿研磨。','磨碎的食物经食管进入胃。','经胃和小肠处理后，部分内容物在盲肠发酵。'],
    trout:['从鳃盖看水中呼吸','operculum gills heart','鳃盖遮护下方的鳃弓和鳃丝。','心脏向鳃输送需要换气的血液。'],
    bee:['蜜蜂怎样采集花蜜','mouth crop midgut','口器吸入的花蜜可以暂存在蜜囊中。','供自身消化的部分进入中肠。'],
    snail:['蜗牛怎样呼吸','shell pore lung','在壳口附近寻找身体右侧的呼吸孔。','呼吸孔通向能进行气体交换的外套腔。'],
    lily:['从花粉到胚珠','anthers stigma style ovary ovules','授粉时，花药释放的花粉到达柱头。','花粉萌发后，花粉管沿花柱向下生长。','花柱下方膨大的部分是子房。','子房内的胚珠着生在胎座上。']
  };
  const get=id=>document.getElementById(id);
  function el(tag,cls,txt){
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(txt!=null)e.textContent=txt;
    return e;
  }
  function button(cls,label,click){
    const b=el('button',cls,label);b.type='button';b.onclick=click;return b;
  }
  const index={};
  for(const [id,[title,sequence,...links]] of Object.entries(routes)){
    const parts=sequence.split(' ').map(k=>BIO_MODELS[id].parts.find(p=>p.id===k));
    index[id]={title,parts,links};
  }
  function mount(order,onEnter,onPick){
    let active,selected,running=false;
    const steps=id=>AtlasLearning.marks(id).length;
    const graph=el('dialog','atlas-explore');
    graph.id='explore-map';graph.setAttribute('aria-labelledby','explore-title');
    const close=()=>graph.close();
    graph.addEventListener('click',e=>{
      if(e.target!==graph)return;
      const r=graph.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
    });
    function open(label){
      const header=el('div','dialog-head');
      const title=el('h2',null,label);title.id='explore-title';
      const cross=button('explore-close','×',close);cross.setAttribute('aria-label','关闭');
      header.append(title,cross);graph.replaceChildren(header);
      const content=el('div','explore-content');
      graph.append(content);
      (document.fullscreenElement||document.body).append(graph);
      graph.showModal();return content;
    }
    const icon='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="6" cy="5" r="3"/><circle cx="18" cy="7" r="3"/><circle cx="10" cy="19" r="3"/><path d="m9 5 6 1m-8 2 2 8m3 0 5-6"/></svg>';
    const listButton=button('explore-index','探索任务',()=>{
      const content=open('探索任务');
      const lead=el('p','explore-intro','点标本开始探索，或先做 3 题前测，探索后再做后测。直接点中模型记为独立，用定位或目录记为辅助。');
      const bar=el('div','trail-head');
      bar.append(el('h3',null,'选择一条路线'),button('trail-start','学习记录',AtlasLearning.historyDialog));
      const list=el('div','explore-list');
      for(const id of order){
        const r=index[id],model=BIO_MODELS[id],n=steps(id);
        const b=button('explore-entry','',()=>{close();onEnter(id,listButton);});
        b.dataset.trail=id;
        const image=new Image();image.src='assets/'+id+'.webp';image.alt='';image.loading='lazy';
        const names=el('span');names.append(el('strong',null,r.title),el('small',null,model.name+' · '+r.parts.length+' 步'));
        const note=el('span','explore-status',n===r.parts.length?'已完成':n?n+'/'+r.parts.length:'↗');
        b.append(image,names,note);
        const row=el('div','learn-entry');
        const [stage,label]=AtlasLearning.action(id);
        const test=button('learn-test',stage==='trail'?'探索中':label,()=>{close();location.hash=AtlasLearning.link(id,stage);});
        test.dataset.exam=id;test.setAttribute('aria-label',model.name+' · '+label);
        row.append(b,test);list.append(row);
      }
      content.append(bar,lead,list);
    });
    listButton.id='explore-index';listButton.insertAdjacentHTML('afterbegin',icon);
    const side=el('div','explore-side'),count=get('count');
    count.before(side);side.append(count,listButton);
    const graphButton=button('explore-graph','结构图谱',showGraph);
    graphButton.id='explore-open';graphButton.insertAdjacentHTML('afterbegin',icon);
    document.querySelector('.dock-top').append(graphButton);
    const tracker=el('section','explore-tracker');
    tracker.hidden=true;tracker.id='explore-tracker';tracker.setAttribute('aria-live','polite');
    get('summary').after(tracker);
    function showTracker(){
      get('summary').hidden=running;
      tracker.hidden=!running;
      tracker.replaceChildren();
      if(!running)return;
      const {title,parts,links}=index[active],n=steps(active);
      const head=el('div','trail-head'),done=n===parts.length;
      head.append(button('trail-map',(done?'已完成':'探索')+' · '+n+' / '+parts.length+'　图谱 ↗',showGraph),
        button('trail-exit',done?'收起':'暂停',()=>{running=false;showTracker();}));
      const progress=el('progress');progress.max=parts.length;progress.value=n;progress.setAttribute('aria-label','已观察结构');
      const row=el('div','trail-target');
      if(done){
        const paired=AtlasLearning.action(active)[0]==='post';
        row.append(el('strong',null,AtlasLearning.steps(AtlasLearning.progress(active))),
          button('trail-go trail-test',paired?'做后测':'练 3 题',()=>location.hash=AtlasLearning.link(active,paired?'post':'')),
          button('trail-go','保存',()=>{
          const m=BIO_MODELS[active];
          const details=parts.map((p,i)=>[p.name,p.location,p.role,links[i]].filter(Boolean).join('\n')).join('\n\n');
          AtlasNotebook.compose({kind:'观察',title:m.name+' · '+title,link:'#observe/'+active,
            origin:'形态志 · 探索任务',summary:AtlasLearning.steps(AtlasLearning.progress(active))+'\n\n'+details});
        }));
      }else{
        const target=parts[n];
        const move=button('trail-go','定位',()=>onPick(target.id));
        move.dataset.target=target.id;
        move.setAttribute('aria-label','定位'+target.name);
        row.append(el('strong',null,'找一找 · '+target.name),move);
      }
      tracker.append(head,progress,row);
      if(!n&&AtlasLearning.action(active)[0]==='pre'){
        tracker.append(button('trail-map','先做前测 · 3 题 ↗',()=>location.hash=AtlasLearning.link(active,'pre')));
      }else if(!done){
        tracker.append(el('small',null,(AtlasLearning.pending(active)?'前测完成 · ':'')+
          (n?AtlasLearning.steps(AtlasLearning.progress(active)):'完成后可做后测')));
      }
      if(n>0&&n<parts.length)tracker.append(el('p',null,links[n-1]));
    }
    function start(){
      AtlasLearning.begin(active);
      running=true;showTracker();
    }
    function goto(key){close();onPick(key);}
    function showGraph(){
      if(!active)return;
      const m=BIO_MODELS[active],r=index[active],n=steps(active),done=n===r.parts.length;
      const body=open(m.name+' · 结构图谱');
      const top=el('div','trail-head');
      const [stage,label]=AtlasLearning.action(active);
      top.append(el('h3',null,r.title),button('trail-start',done&&stage!=='post'?'重新探索':running||done?'回到任务':n?'继续探索':'开始探索',()=>{close();start();}));
      const study=el('div','learn-bar');
      if(stage!=='trail')study.append(button('learn-test',label+' · 3 题',()=>{close();location.hash=AtlasLearning.link(active,stage);}));
      study.append(button('learn-test','学习记录',AtlasLearning.historyDialog));
      const chain=el('ol','explore-chain');
      for(const [i,p] of r.parts.entries()){
        const item=el('li'),b=button('explore-step','',()=>goto(p.id));
        b.dataset.node=p.id;
        if(selected?.id===p.id)b.setAttribute('aria-current','true');
        if(i<n)b.classList.add('completed');
        b.append(el('span',null,i<n?'✓':i+1),el('strong',null,p.name),el('small',null,i<n?AtlasLearning.names[AtlasLearning.marks(active)[i]]+' ↗':'定位 ↗'));
        item.append(b);
        if(r.links[i])item.append(el('p',null,r.links[i]));
        chain.append(item);
      }
      body.append(top,study,el('p','explore-intro','直接在模型上点中记为独立，按定位或使用目录记为辅助。连接线表示观察顺序。'),chain);
      const groups=new Map();
      for(const p of m.parts){
        if(!groups.has(p.system))groups.set(p.system,[]);
        groups.get(p.system).push(p);
      }
      const groupHead=el('div','trail-head system-title');
      const select=el('select');select.setAttribute('aria-label','选择关联结构的系统');
      for(const [system,entries] of groups)select.append(new Option(system+' · '+entries.length,system));
      const preferred=[selected,r.parts[n]||r.parts[0]].find(item=>item&&groups.has(item.system));
      select.value=preferred.system;
      groupHead.append(el('h3',null,'按系统看结构'),select);
      const branch=el('div','explore-tree');
      select.onchange=()=>{
        const entries=groups.get(select.value);
        const children=entries.map(p=>{
          const b=button('explore-branch','',()=>goto(p.id));
          if(selected?.id===p.id)b.setAttribute('aria-current','true');
          b.dataset.node=p.id;
          b.append(el('strong',null,p.name+' ↗'),el('small',null,p.location),el('span',null,p.role));
          return b;
        });
        branch.replaceChildren(...children);
      };
      select.onchange();
      body.append(groupHead,branch);
    }
    return {
      open(id){
        active=id;running=false;selected=null;
        graphButton.disabled=false;showTracker();
      },
      start,
      select(item,direct=false){
        selected=item;
        if(!running||!item)return;
        const n=steps(active);
        if(index[active].parts[n]?.id===item.id){AtlasLearning.mark(active,direct);showTracker();}
      },
      close(){
        if(graph.open)close();
        active=selected=null;running=false;showTracker();
      }
    };
  }
  return {mount,routes:index};
})();
