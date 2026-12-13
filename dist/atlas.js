(() => {
  'use strict';
  const get=id=>document.getElementById(id);
  const all=selector=>[...document.querySelectorAll(selector)];
  const models=window.BIO_MODELS;
  // Close-up camera targets in each exterior's own coordinates; yaw follows the posed head.
  const muzzleViews={
    cat:{center:[-1.2644,.614,.1734],width:1.04,height:.65,yaw:-.36,pitch:.025,
      hint:'从鼻尖向下看，两侧长胡须的隆起叫须垫。中间的浅沟一直通到上唇。'},
    dog:{center:[-1.5181,.606,.212],width:1.26,height:.79,yaw:-.65,pitch:.028,
      hint:'沿长吻向后看，上唇边缘轻轻盖住下唇。两唇相接的细线一直延伸到口角。'},
    rabbit:{center:[-1.60,.505,0],width:.89,height:.71,yaw:-.90,pitch:.035,
      hint:'把鼻尖转向自己。鼻下的沟将上唇分成左右两半，在下方与口缝相接。'},
    hedgehog:{center:[-1.72,.138,0],width:.94,height:.74,yaw:-.90,pitch:.035,
      hint:'沿尖长的吻部向前找鼻镜，再从下方往后追踪口缝。侧面能看清口角的位置。'},
    mouse:{center:[-1.49,.16,0],width:.76,height:.51,yaw:-.91,pitch:.023,
      hint:'自然姿态示意。触须从鼻尖两侧的须垫伸出，转到侧面可看清下方较窄的下颌。'}
  };
  const closedMuzzle=id=>models[id]?.muzzleView||muzzleViews[id];
  // Keep the surroundings for landmarks whose function depends on neighboring parts.
  const detailViews={
    flytrap:{label:'近看捕虫夹',center:[1.71,.43,.015],width:1.75,height:1.19,yaw:.2,pitch:.53,
      hint:'先沿叶缘找到一排刺毛，再看两瓣内侧各自的三根触发毛。两者都可以点选。'},
    cornsnake:{label:'近看头盾与舌尖',center:[-1.36,.41,1.13],width:1.23,height:.71,yaw:-.24,pitch:.55,
      hint:'从头顶的盾片转到吻部，看伸出的舌头在哪里分成两支。'},
    penguin:{label:'近看喙与眼',center:[-.49,1.49,.065],width:1.39,height:.93,yaw:-.34,pitch:.05,
      hint:'沿下喙侧面的橙粉色条纹向上找狭长的鼻孔。向后看，黄色耳斑位于眼的后下方。'},
    crayfish:{label:'近看复眼与触角',center:[-1.11,.20,0],width:1.68,height:1.05,yaw:-1.07,pitch:.47,
      hint:'先找眼柄末端的复眼，再转向头部正前方，比较两对触角的长度和着生处。'}
  };
  const closeupParts={
    flytrap:'triggers',crayfish:'chelipeds',penguin:'wings',cornsnake:'eyes',
    axolotl:'mouth',bat:'muzzle',bee:'mouth',bluetit:'bill',earthworm:'mouth',fern:'sori',
    gecko:'eyes',human:'heart',jelly:'mouth',ladybird:'mouth',lily:'anthers',monarch:'proboscis',
    mushroom:'gills',octopus:'beak',pea:'seeds',perch:'jaw',pigeon:'bill',seaturtle:'head',
    snail:'tentacles',spider:'jaws',starfish:'madreporite',sunflower:'disk',toad:'mouth',trout:'gills'
  };
  // The first color pair is for the specimen plate; the last is a subdued stage light.
  const plates={
    cow:['陆生动物','#dce1d3','#cbd4bf','#3b4d43','从黑白花纹和偶蹄辨认奶牛，再点开牛胃，比较四个胃室。'],
    penguin:['水生动物','#dce5e5','#c3d5d9','#344c56','比较鳍状翼和带蹼的脚，再观察体内适应潜水生活的结构。'],
    cornsnake:['陆生动物','#eadac4','#dac3a7','#523f31','沿背部的鞍形斑纹追踪身体的弯曲，切换到内部看细长的器官。'],
    flytrap:['植物','#e4e8c9','#ccd9ae','#364c35','比较张开与合拢的捕虫叶，分清叶缘长刺和叶面上的触发毛。'],
    crayfish:['水生动物','#e6d6c9','#dcc3ad','#4a4038','从一对大螯数到后面的步足，再透过头胸甲寻找两侧的鳃。'],
    axolotl:['水生动物','#e8dbd2','#d3c2b8','#504345','沿头部两侧的羽状外鳃找到鳃枝，再观察四肢和尾鳍。'],
    ladybird:['陆生动物','#e3ddc9','#cfc6aa','#463f34','数一数两片鞘翅上的七个黑斑，再看看下面折叠的膜翅。'],
    perch:['水生动物','#d2decf','#b9ccbc','#394d44','沿体侧斑纹找到前后两枚背鳍，再进入体内定位鳃和鳔。'],
    pea:['植物','#e1e5c6','#cbd4ab','#414d36','从卷须和蝶形花移到豆荚，剖开荚果观察里面的种子。'],
    seaturtle:['水生动物','#cbded1','#adc9c2','#36554a','沿背甲数四对肋盾，再从甲下寻找左右长肺。'],
    bat:['陆生动物','#e5d6c3','#cdbba7','#534638','沿独立的拇指和延长的指骨，看翼膜怎样张开。'],
    fern:['植物','#e0e5c7','#c5d0ad','#394e39','转到能育叶的背面，寻找被肾形囊群盖覆盖的孢子囊群。'],
    mushroom:['真菌','#e4dbcc','#cdbda5','#53483d','从菌环转向菌盖下方，比较长短菌褶和菌柄间的空隙。'],
    cat:['陆生动物','#e4dbca','#cebea6','#514839','从直立耳、胡须和斑纹辨认家猫，再进入体内观察。'],
    horse:['陆生动物','#dcd8c7','#c6c0a9','#484b3c','从长鬃和单蹄辨认马，再沿着肠道寻找发酵纤维的盲肠。'],
    dog:['陆生动物','#dce0d9','#c2cfc7','#3c4943','看看比格犬的垂耳和三色被毛，再对照胸腹腔中器官的位置。'],
    monarch:['陆生动物','#dbe2c9','#cbd4b7','#4e5034','观察橙黑相间的前后翅，再沿翅脉找到一只成虫的身体。'],
    hedgehog:['陆生动物','#e3d9c6','#cfc1a8','#514538','沿背刺看向腹侧软毛，再对照皮下帮助蜷缩的肌肉。'],
    toad:['陆生动物','#d8ddbd','#bdc7a5','#414a36','从眼后的耳后腺转到体内，寻找双肺与心脏。'],
    octopus:['水生动物','#d1dfdb','#b6cfca','#384d51','从腕上的吸盘开始，沿腕基部看向包裹内脏的外套膜。'],
    bluetit:['陆生动物','#dbe3e5','#c4d2d5','#374c4c','比较翅上的飞羽与尾羽，再观察胸腔里的器官。'],
    human:['人体','#e3d9ca','#d5c7b7','#443e39','沿脑回寻找小脑，或放大心脏，观察冠状动脉与房室瓣。'],
    mouse:['陆生动物','#e6d5cc','#d5beb6','#4b413d','外形示意展示蹲姿、耳廓与长尾，也可切换查看这只裸鼠的扫描轮廓。'],
    spider:['陆生动物','#dedac5','#cdc3a8','#4c4636','从背面的十字斑纹转向腹面，定位书肺与丝腺。'],
    gecko:['陆生动物','#ddd1b9','#cabb9f','#514735','放大躯干的斑纹、尾部的褶皱和足趾上的爪。'],
    sunflower:['植物','#dce2c9','#c3cfad','#45513a','从花盘边缘移到中央，分辨两种形态不同的小花。'],
    starfish:['水生动物','#dddcd1','#cfcab6','#3a4e48','把海星转过来，在每条腕的下面寻找成列的管足。'],
    pigeon:['陆生动物','#d8dfe3','#bbcacf','#394b50','从翼羽转向胸腹部，比较嗉囊、腺胃和肌胃的位置。'],
    earthworm:['陆生动物','#e3d4c4','#cdb9a6','#514334','从环带辨认前后，沿身体长轴追踪消化道与血管。'],
    jelly:['水生动物','#476765','#244b49','#294d51','透过伞体观察四枚弯曲的生殖腺，转到底面寻找口腕。'],
    rabbit:['陆生动物','#dad7c6','#c7c5ab','#444d3d','比较长耳与折叠的后腿，再在腹腔中找到盘曲的盲肠。'],
    trout:['水生动物','#d5e1d8','#b8cfc3','#334c45','沿体侧的色带观察鳞片，转入内部寻找鳃与鳔。'],
    bee:['陆生动物','#e5d8ba','#d4c39f','#504b34','从后足的花粉篮开始，再观察腹部内的蜜囊。'],
    snail:['陆生动物','#e2d7c6','#cfbfaa','#4b493d','沿螺壳旋到壳口，在身体右侧寻找呼吸孔。'],
    lily:['植物','#c8d4be','#aebfa3','#3c503c','从六枚雄蕊看向中央的花柱，剖开子房寻找胚珠。']
  };
  const order=Object.keys(plates).filter(id=>models[id]);
  const commonNames={
    penguin:['企鹅','帝企鹅','皇帝企鹅'],cornsnake:['玉米蛇','玉米锦蛇','红鼠蛇','蛇'],
    crayfish:['小龙虾','克氏原螯虾','淡水龙虾','螯虾'],flytrap:['捕蝇草','食虫植物','捕虫夹','捕虫草'],
    axolotl:['美西螈','墨西哥钝口螈','六角恐龙','蝾螈'],ladybird:['七星瓢虫','瓢虫','甲虫'],perch:['欧洲河鲈','河鲈','鲈鱼'],pea:['豌豆','豆荚','豆科'],
    seaturtle:['绿海龟','海龟','海洋爬行动物'],bat:['长耳蝠','棕长耳蝠','蝙蝠','普通长耳蝠'],fern:['蕨','欧洲雄蕨','雄蕨','羊齿'],mushroom:['蘑菇','双孢菇','白蘑菇','褐蘑菇'],
    cow:['奶牛','牛','黄牛','荷斯坦牛','牛胃','四个胃室','反刍'],horse:['马','家马','枣色马'],cat:['家猫','猫咪','狸花猫'],dog:['家犬','狗','比格犬','狗狗'],
    monarch:['蝴蝶','黑脉金斑蝶'],hedgehog:['刺猬'],toad:['蟾蜍','癞蛤蟆'],
    mouse:['老鼠','小家鼠','裸鼠'],spider:['蜘蛛','圆网蛛'],pigeon:['鸽子','岩鸽'],
    rabbit:['兔子','欧洲穴兔'],bluetit:['山雀','鸟'],gecko:['壁虎','蜥蜴'],
    earthworm:['蚯蚓'],trout:['鳟鱼'],octopus:['章鱼','八爪鱼'],jelly:['水母']
  };
  const icons={
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
    book:'<path d="M3 5.5c3-1.3 6-.9 9 1.2 3-2.1 6-2.5 9-1.2v13c-3-1.2-6-.8-9 1.2-3-2-6-2.4-9-1.2zM12 7v12"/>',
    rosette:Array.from({length:12},(_,i)=>'<ellipse cx="12" cy="7.4" rx="1.35" ry="5" transform="rotate('+i*30+' 12 12)"/>').join(''),
    aperture:'<circle cx="12" cy="12" r="9"/><path d="m8 4 5 7m7-5-4 8m5 3-8-1m1 5-4-7m-6 5 3-8m-4-3 9 1"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',sliders:'<path d="M3 7h6m5 0h7M3 17h11m5 0h2"/><circle cx="11.5" cy="7" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="m8 5 11 7-11 7z"/>',
    reset:'<path d="M3 11a9 9 0 1 1 2.4 7M3 5v6h6"/>',layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
    focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><circle cx="12" cy="12" r="3"/>',
    expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  all('[data-icon]').forEach(el=>el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[el.dataset.icon]+'</svg>');
  let active=null,part=null,view=null,webglFailed=false,routeVersion=0;
  let category='全部',lastCard=null,scrollPosition=0;
  const assets={human:['HUMAN_ATLAS','human-atlas.js'],mouse:['MOUSE_ATLAS','mouse-atlas.js'],monarch:['MONARCH_PLATES','monarch-wings.js']};
  const loading=new Map();
  function loadData(id){
    if(!assets[id]||window[assets[id][0]])return Promise.resolve();
    if(!loading.has(id))loading.set(id,new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src='assets/'+assets[id][1];
      script.onload=resolve;script.onerror=()=>{script.remove();loading.delete(id);reject(new Error('标本资源无法读取'));};
      document.head.append(script);
    }));
    return loading.get(id);
  }
  function createView(){
    if(view||webglFailed)return view;
    try{view=new MorphologyViewer(get('scene'),(key,point)=>key?pickPart(key,point):hideDetail(),positionTag);}
    catch(error){webglFailed=true;console.warn('WebGL:',error);}
    return view;
  }
  function positionTag(p,blocked=false){
    const tag=get('tag'),stage=get('viewer');
    const reveal=get('return-to-pick');
    if(reveal.hidden!==(!part||!blocked))reveal.hidden=!part||!blocked;
    if(!part||view?.isolated||!p||p.z< -1||p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>1){tag.hidden=true;return;}
    const x=(p.x+1)*stage.clientWidth/2,y=(1-p.y)*stage.clientHeight/2;
    const panels=[get('part-detail').getBoundingClientRect(),...view.dockRows()];
    const clear=(l,t,r,b)=>panels.every(area=>r+5<=area.left||l-5>=area.right||b+5<=area.top||t-5>=area.bottom);
    if(!clear(x,y,x,y)){tag.hidden=true;return;}
    tag.hidden=false;
    const w=tag.offsetWidth,h=tag.offsetHeight;
    const edge=panels[0]?.left>x?panels[0].left:stage.clientWidth;
    const above=Math.max(6,Math.min(edge-w-6,x-w/2));
    const positions=[[x+36,y-h/2,'right'],[above,y-h-42,'above'],[above,y+42,'below'],[x-w-36,y-h/2,'left']];
    if(x<w+42||w<54)positions.push(positions.shift());
    positions.push([above,y-h-11,'above'],[above,y+11,'below'],[x+11,y-h/2,'right'],[x-w-11,y-h/2,'left']);
    // Near the corner of a toolbar two straight directions can be blocked at
    // once. Keep the dot on the hit and route the label into the free quadrant.
    for(const dx of [18,-w-18])for(const dy of [14,-h-14])positions.push([x+dx,y+dy,'corner']);
    for(const [left,top,side] of positions){
      if(left<5||top<5||left+w>stage.clientWidth-5||top+h>stage.clientHeight-5||!clear(left,top,left+w,top+h))continue;
      if(!clear(Math.min(x,left),Math.min(y,top),Math.max(x,left+w),Math.max(y,top+h)))continue;
      const dx=Math.max(left+7,Math.min(x,left+w-7))-x;
      const dy=Math.max(top+7,Math.min(y,top+h-7))-y;
      const length=Math.hypot(dx,dy);
      tag.dataset.side=side;
      tag.style.setProperty('--leader',(length-6)+'px');
      tag.style.setProperty('--angle',Math.atan2(dy,dx)+'rad');
      tag.style.setProperty('--pin-x',(x-left-1)+'px');
      tag.style.setProperty('--pin-y',(y-top-1)+'px');
      tag.style.left=left+'px';tag.style.top=top+'px';return;
    }
    tag.hidden=true;
  }
  function showTools(open){
    get('tools-panel').hidden=!open;get('tools-toggle').setAttribute('aria-expanded',String(open));
  }
  function sync(){
    const live=!!active&&!get('scene').hidden&&view?.current?.id===active;
    const mode=live?view.mode:'outer',isolated=live&&view.isolated;
    const m=models[active],art=!!(live&&view.current.illustrated);
    if(part){
      const open=live&&view.current.gaping&&m.oralParts?.includes(part.id);
      get('part-lab').href='#lab/'+active+'/'+part.id+(open?'/open':'');
      get('part-lab').hidden=art&&active==='mouse';
    }
    if(active)setSpecimenOrigin(get('specimen-origin'),active,live?view.current:null);
    get('muzzle-focus').hidden=!(live&&(detailViews[active]||closedMuzzle(active))&&mode==='outer'&&(!m.buildExterior||art));
    get('muzzle-focus').firstChild.nodeValue=(detailViews[active]?.label||'口鼻近看')+' ';
    const closeup=active&&m.parts.find(p=>p.id===closeupParts[active]);
    get('structure-focus').hidden=!(live&&closeup);
    if(closeup)get('structure-focus').firstElementChild.textContent='近看'+closeup.name;
    const mouthReady=!!(live&&view.muzzleFrame&&view.current.setGape&&mode==='outer'&&!isolated);
    const gaping=mouthReady&&view.current.gaping;
    get('oral-controls').hidden=!mouthReady;get('oral-select').hidden=!gaping;
    get('gape').setAttribute('aria-pressed',String(!!gaping));get('gape').firstElementChild.textContent=gaping?'合嘴':'张嘴';
    get('oral-select').value=gaping&&m.oralParts.includes(part?.id)?part.id:'';
    get('exterior-choice').hidden=!(live&&mode==='outer'&&!isolated&&!mouthReady);
    const colored=m?.buildExterior?art:!view?.surfaceView;
    all('[data-exterior]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.exterior==='art')===colored)));
    get('group-tour').hidden=!m?.partGroups?.length||mouthReady;
    get('mouse-measure-open').hidden=!active||!!(part&&(active!=='mouse'||part.id!=='surface'));
    get('mouse-measure-open').disabled=get('viewer').getAttribute('aria-busy')==='true';
    mouseMeasure.updateClip();
    modelMeasure.syncPose();
    if(live){
      let summary=plates[active][4];
      if(m.buildExterior&&!art)summary=mode==='outer'
        ?'扫描体表来自 Digimouse 的组织边界。可以对照外形示意，观察采集姿势和尾部范围。'
        :'Digimouse 扫描标本。骨骼与各器官保留同一只成年雄性裸鼠的相对位置。';
      get('summary').textContent=view.muzzleFrame?.hint||summary;
    }
    all('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===mode)));
    get('slice-panel').hidden=mode!=='section';
    if(live){
      get('slice-panel').querySelector('label').textContent=isolated?'器官剖切':'剖切深度';
      get('slice').value=String(view.depth);get('slice-value').textContent=view.depth+'%';
    }
    get('isolate').setAttribute('aria-pressed',String(!!isolated));
    get('isolate').querySelector('span').textContent=isolated?'显示整体':'单独显示';
    const localCut=isolated&&mode==='section';
    get('section-part').setAttribute('aria-pressed',String(!!localCut));
    get('section-part').textContent=localCut?'合拢切面':art?'查看扫描剖面':'单独剖开';
    get('rotate').setAttribute('aria-pressed',String(!!(live&&view.spinning)));
    get('part-select').value=part?.id||'';
    if(live)view.layoutDetail();
  }
  function hideDetail(updateView=true){
    get('return-to-pick').hidden=true;
    const previouslySelected=!!part;
    exploration.select(null);
    mouseMeasure.close();
    modelMeasure.close();
    part=null;get('part-detail').hidden=true;get('tag').hidden=true;get('observe-note').open=false;
    if(updateView&&previouslySelected&&view?.current?.id===active)view.clearSelection();
    sync();
  }
  function renderGroupGuide(group,key){
    const panel=get('group-guide');panel.replaceChildren();panel.hidden=!group;
    if(!group)return;
    function button(id,name,caption,back=false){
      const b=document.createElement('button');b.textContent=name;
      b.setAttribute('aria-pressed',String(id===key));
      if(back)b.className='back-group';
      if(caption){const small=document.createElement('small');small.textContent=caption;b.append(small);}
      b.onclick=()=>pickPart(id,null,true);panel.append(b);
    }
    if(key!==group.id)button(group.id,'← 查看整个牛胃','',true);
    group.members.forEach((id,i)=>button(id,models[active].parts.find(p=>p.id===id).name,group.captions?.[i]));
  }
  function pickPart(key,point,zoomGroup=false){
    if(!active)return;
    const directPick=Boolean(point);
    const m=models[active],group=m.partGroups?.find(g=>g.id===key||g.members.includes(key));
    if(point&&group&&!view.isolated&&view.mode==='inner'){
      key=group.id;point=null;zoomGroup=true;
    }else if(point&&group&&view.isolated&&part?.id===group.id){
      zoomGroup=true;
    }
    const item=group?.id===key?group:m.parts.find(p=>p.id===key);if(!item)return;
    part=item;showTools(false);get('observe-note').open=false;
    get('part-detail').hidden=false;
    if(view?.current?.id===active&&!get('scene').hidden){
      if(active==='mouse'&&key!=='surface'&&view.current.illustrated){
        view.setMode('inner');point=null;
      }
      const oral=m.oralParts?.includes(key);
      if(oral&&!point&&view.current.setGape&&!view.isolated&&view.mode==='outer'){
        if(!view.current.gaping)openMouth();
        const angle=m.oralViews?.[key];
        if(angle)view.frameMuzzle({...view.muzzleFrame,...angle});
      }else if(!oral&&!point&&view.current.gaping){
        view.reset();
      }
      view.choose(key,point);
      if(zoomGroup&&!view.isolated)view.isolate(true);
      if(zoomGroup&&item.members){
        view.mode='inner';
        if(item.view){view.azimuth=item.view.azimuth;view.elevation=item.view.elevation;}
        view.appearance();
      }else if(zoomGroup&&group){
        view.depth=48;view.setMode('section');
      }
      if(view.isolated)view.focus();
    }
    for(const [target,value] of [['part-name',part.name],['system',part.system],['location',part.location],['role',part.role],['observe',part.observe],['tag',part.name]])get(target).textContent=value;
    if(active==='mouse')mouseMeasure.select(item,point);
    else modelMeasure.select(active,item,point);
    renderGroupGuide(group,key);get('part-detail').scrollTop=0;sync();
    exploration.select(item,directPick);
  }
  // Direct navigation preserves the surrounding model, except for the four
  // stomach chambers which have their own prepared cutaway.
  function locatePart(key){
    if(!active||get('viewer').getAttribute('aria-busy')==='true')return;
    const m=models[active];
    if(view?.current?.id===active&&!get('scene').hidden){
      if(view.isolated)view.isolate(false);
      if(view.mode==='section'||m.oralParts?.includes(key))view.setMode('outer');
    }
    pickPart(key,null,m.partGroups?.some(g=>g.id===key||g.members.includes(key)));
    get('dismiss-detail').focus({preventScroll:true});
  }
  function setAvailability(live){
    get('scene').hidden=!live;get('no-gl').hidden=live;
    for(const button of all('[data-mode],#plus,#minus,#rotate,#reset,#isolate,#focus,#section-part'))button.disabled=!live;
  }
  function openMouth(keepOrbit=false){
    const m=models[active],frame=m.mouthView||closedMuzzle(active);
    view.setGape(true);
    view.frameMuzzle({...frame,hint:frame.hint||'点击牙齿或舌头可查位置和作用，也可以从下拉菜单定位。'},keepOrbit);
  }
  async function observe(id,requestedPart){
    const version=++routeVersion,m=models[id];
    mouseMeasure.close();modelMeasure.close();get('mouse-measure-open').hidden=true;
    get('leave-label').textContent=history.state?.fromLab?'返回实验室':history.state?.fromNotebook?'返回记录':history.state?.fromCompare?'返回对照':'返回馆藏';
    if(!active)scrollPosition=window.scrollY;
    active=id;part=null;document.body.classList.add('observing');get('viewer').hidden=false;get('catalog').hidden=true;
    get('viewer').dataset.species=id;get('viewer').style.setProperty('--stage-center',plates[id][3]);
    get('spec-name').textContent=m.name;get('latin').textContent=m.latin;get('realm').textContent=m.category;
    get('exterior-choice').querySelector('[data-exterior=art]').textContent=m.buildExterior?'外形示意':'彩色外观';
    get('exterior-choice').querySelector('[data-exterior=scan]').textContent=m.buildExterior?'扫描体表':'几何表面';
    const measureButton=get('mouse-measure-open');
    measureButton.firstElementChild.textContent=id==='mouse'?'测量器官体积':'切片与结构测量';
    measureButton.lastElementChild.textContent=id==='mouse'?'切片与网格 ↗':'选择部位 ↗';
    measureButton.setAttribute('aria-controls',id==='mouse'?'mouse-measure':'model-measure');
    setSpecimenOrigin(get('specimen-origin'),id,null);
    get('summary').textContent=plates[id][4];
    get('compare-from-specimen').href=compare.linkFor(id);
    const groups=new Map();
    for(const item of m.parts){
      if(!groups.has(item.system)){
        const group=document.createElement('optgroup');group.label=item.system;groups.set(item.system,group);
      }
      groups.get(item.system).append(new Option(item.name,item.id));
    }
    const select=get('part-select');
    select.replaceChildren(new Option('选择器官或结构',''));
    if(m.partGroups?.length){
      const tours=document.createElement('optgroup');tours.label='组合观察';
      for(const group of m.partGroups){const option=new Option(group.name,group.id);option.dataset.assembly='';tours.append(option);}
      select.append(tours);
    }
    select.append(...groups.values());
    const oralOptions=(m.oralParts||[]).map(key=>{
      const item=m.parts.find(p=>p.id===key);return new Option(item.name,item.id);
    });
    get('oral-select').replaceChildren(new Option('定位牙齿和舌头',''),...oralOptions);
    get('slice').value='48';get('slice-value').textContent='48%';get('part-detail').hidden=true;get('tag').hidden=true;showTools(false);
    get('fallback-image').src='assets/'+id+'.webp';get('fallback-image').alt=m.name+'外观';
    exploration.open(id);
    get('viewer').setAttribute('aria-busy','true');
    const fallbackText='当前使用标本预览。展开「工具」后可从结构目录查阅器官。';
    const renderer=createView();get('fallback-message').textContent=renderer?'正在载入三维标本…':fallbackText;setAvailability(false);
    if(renderer){
      try{
        await loadData(id);
        if(version!==routeVersion)return;
        renderer.select(id);setAvailability(true);renderer.syncSize();renderer.reset();renderer.draw();
      }catch(error){if(version!==routeVersion)return;setAvailability(false);get('fallback-message').textContent=fallbackText;console.warn('Specimen:',error);}
    }
    get('viewer').setAttribute('aria-busy','false');sync();get('leave').focus({preventScroll:true});
    if(requestedPart==='trail')exploration.start();
    else if(requestedPart)pickPart(requestedPart,null,true);
  }
  function restoreCatalog(){
    ++routeVersion;if(!active)return;
    exploration.close();
    mouseMeasure.close();
    modelMeasure.close();
    if(view){view.spinning=false;view.setGape(false);view.clearSection();view.cancelGestures();}
    active=null;part=null;get('viewer').hidden=true;document.body.classList.remove('observing');get('catalog').hidden=false;showTools(false);
    if(document.fullscreenElement===get('viewer'))document.exitFullscreen().catch(()=>{});
    window.scrollTo(0,scrollPosition);lastCard?.focus({preventScroll:true});
  }
  function route(){
    if(/^#(lab|quiz|notebook)(?:\/|$)/.test(location.hash)){
      if(active)restoreCatalog();
      compare.close();
      workbench.open(location.hash);
      return;
    }
    workbench.close();
    if(/^#compare(?:\/|$)/.test(location.hash)){
      if(active)restoreCatalog();
      compare.show(location.hash.split('/').slice(1));return;
    }
    compare.close();
    const [id,requested]=location.hash.startsWith('#observe/')?location.hash.slice(9).split('/'):[];
    if(id&&order.includes(id)){
      if(id!==active)observe(id,requested);
      else if(requested==='trail')exploration.start();
      else if(requested&&requested!==part?.id)pickPart(requested,null,true);
    }
    else restoreCatalog();
  }
  function enter(id,origin,requested){
    if(!order.includes(id))return;lastCard=origin||null;
    const fromLab=location.hash.startsWith('#lab');
    history.pushState({atlasObservation:true,fromLab,fromNotebook:location.hash==='#notebook',fromCompare:location.hash.startsWith('#compare')},'','#observe/'+id+(requested?'/'+requested:''));
    return observe(id,requested);
  }
  function leave(){
    if(history.state?.atlasObservation){history.back();return;}
    history.replaceState(null,'',location.href.split('#')[0]);restoreCatalog();
  }
  function card({id,hits,related}){
    const m=models[id],button=document.createElement('button');button.className='spec-card';button.dataset.species=id;
    button.setAttribute('aria-label','观察'+m.name);button.style.setProperty('--plate-center',plates[id][1]);button.style.setProperty('--plate',plates[id][2]);
    const image=document.createElement('span');image.className='spec-image';
    const img=new Image();img.alt='';img.loading='lazy';img.decoding='async';img.src='assets/'+id+'.webp';image.append(img);
    const caption=document.createElement('span'),words=document.createElement('span'),name=document.createElement('strong'),latin=document.createElement('em'),type=document.createElement('span');
    caption.className='spec-caption';type.className='caption-type';type.textContent=plates[id][0];
    const meta=document.createElement('span'),origin=document.createElement('span');
    meta.className='caption-meta';origin.className='model-origin';setSpecimenOrigin(origin,id);
    button.setAttribute('aria-description',origin.title);
    name.textContent=m.name;latin.textContent=m.latin;words.append(name,latin);meta.append(type,origin);caption.append(words,meta);button.append(image,caption);
    async function openResult(item,origin){
      await enter(id,origin);
      if(active===id&&item)locatePart(item.id);
    }
    button.onclick=()=>openResult(hits[0],button);
    if(!hits.length)return button;
    const result=document.createElement('div');
    result.className='spec-result';
    const hint=document.createElement('span');
    hint.className='spec-match';hint.textContent='定位 · '+hits[0].name+' ↗';
    button.setAttribute('aria-label','在'+m.name+'中定位'+hits[0].name);
    button.append(hint);result.append(button);
    if(hits.length>1){
      const more=document.createElement('details'),label=document.createElement('summary');
      label.textContent='另有 '+(hits.length-1)+(related?' 项相关结构':' 项匹配');more.append(label);
      for(const item of hits.slice(1)){
        const link=document.createElement('button');link.textContent=item.name+' ↗';
        link.onclick=()=>openResult(item,link);more.append(link);
      }
      result.append(more);
    }
    return result;
  }
  const searchIndex=AtlasSearch.index(order,models,commonNames,plates);
  function catalog(){
    const term=get('search').value.trim().toLowerCase();
    const matches=searchIndex(term,category);
    const relatedScans=category==='全部'?AtlasSearch.scans(term):[];
    const scans=get('search-scans');
    scans.replaceChildren();scans.hidden=!relatedScans.length;
    if(relatedScans.length){
      const label=document.createElement('strong');
      label.textContent='实物扫描 · 定量实验室';scans.append(label);
      function labLink(text,hash){
        const link=document.createElement('a');link.textContent=text+' ↗';link.href='#lab/'+hash;scans.append(link);
      }
      for(const scan of relatedScans)labLink(scan.name,'scans/'+scan.id);
      if(relatedScans.some(s=>s.name.includes('鳄')))labLink('三件鳄类吻形对照','profile');
    }
    get('catalog-cards').replaceChildren(...matches.map(card));get('empty').hidden=!!(matches.length||relatedScans.length);
    const note=get('search-note');
    note.hidden=!matches[0]?.related;
    note.textContent=note.hidden?'':matches[0].hits.length?
      '相关结构 · 根据问题中的关键词推荐。选择结构，可查看位置与功能。':
      '仅匹配到标本。可以打开标本查看结构图谱，或换一个器官名称。';
    if(!matches.length&&!relatedScans.length){
      const elsewhere=category!=='全部'&&(searchIndex(term,'全部').length||AtlasSearch.scans(term).length);
      get('empty').querySelector('p').textContent=elsewhere?'这个类别中没有匹配项，可以扩大搜索范围。':'没有找到匹配项。试试下面的问法，搜索全部馆藏。';
      get('search-examples').hidden=!!elsewhere;
      get('clear-search').textContent=elsewhere?'在全部馆藏中搜索':'查看全部标本';
    }
    get('count').textContent=term||category!=='全部'?'找到 '+matches.length+' 件标本':order.length+' 件标本 · '+order.reduce((n,id)=>n+models[id].parts.length,0)+' 项结构';
    if(relatedScans.length)get('count').textContent=(matches.length?matches.length+' 件标本 · ':'')+relatedScans.length+' 份扫描';
    all('#taxa button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));
  }
  function dialog(title,items,links=[]){
    get('dialog-title').textContent=title;const body=get('dialog-content');body.replaceChildren();
    for(const [heading,text] of items){const h=document.createElement('h3'),p=document.createElement('p');h.textContent=heading;p.textContent=text;body.append(h,p);}
    if(links.length){const list=document.createElement('ul');for(const item of links){const li=document.createElement('li'),a=document.createElement('a');a.href=item.url;a.textContent=item.title;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);}body.append(list);}
    // The modal must live inside the fullscreen element for native fullscreen browsers.
    (document.fullscreenElement||document.body).append(get('modal'));get('modal').showModal();
  }
  get('guide').onclick=()=>dialog('观察指南',[
    ['找器官与探索任务','可搜“牛的胃”“小鼠 肾脏”，也可输入“鱼怎么呼吸”查找相关结构。馆藏标题旁可开启探索任务，在观察室按提示点选结构，或从“结构图谱”查看关联和位置。任务进度保存在当前浏览器。'],
    ['心搏与呼吸','在人体、实验小鼠等九件哺乳动物标本中选中心脏或肺。点手记里的“观察心搏”或“观察呼吸”，可暂停、拖动时间条或比较两个阶段。动态只用于演示，测量仍使用原网格。'],
    ['定量实验室','从馆藏、实物扫描和本地文件选择模型。设置体积或表面积变化限值，检查双向热图及缺片提示。展开“批量比较”可比较统一选档与逐项选档的面数。在“吻形对照”拖动金线，查看三份鳄类扫描的截面宽长比。'],
    ['结构测验与记录','从探索任务开始前测，完成路线后做后测。直接点中模型记为独立，目录或定位记为辅助。学习记录可导出 CSV。解剖手记、实验和测验可另存到观察记录并导出报告。'],
    ['切片与测量','在观察室直接点击结构或使用“切片与结构测量”。拖动切层，比较原网格与简化网格。实验小鼠还提供配准 CT 和组织标注；其他标本按模型几何生成切片。'],
    ['对照两件标本','馆藏首页点“对照观察”，使用“按系统匹配”定位两侧结构。例如选择消化系统，比较牛与马的纤维发酵部位。勾选联动可同步旋转和缩放，各模型独立适配窗口。'],
    ['进入标本','选择馆藏中的一件标本，即可进入铺满窗口的观察室。拖动旋转，滚轮或双指开合缩放。键盘可聚焦画布后用方向键旋转。'],
    ['辨认器官','外观呈现体表，内部让体表变为半透明，剖面可按深度切入。点选结构后，观察手记会显示位置和功能。'],
    ['观察牙齿和舌头','在家猫、比格犬、穴兔、奶牛或家马的外观中打开“工具”，点“口鼻近看”再点“张嘴”。可直接点击牙冠或舌面，也可以从下拉菜单找到靠后的牙齿。'],
    ['找到较小的结构','打开观察方式旁的工具，可按系统选取器官。点手记里的“单独剖开”，滑块就会从这个器官的前缘切到后缘。'],
    ['返回馆藏','点“返回馆藏”回到原来的筛选结果。Esc 可依次关闭弹窗、工具、手记和观察室。']]);
  get('references').onclick=()=>{
    if(!active)return;
    const model=models[active],study=window.ATLAS_REFERENCE_STUDIES?.[active];
    const items=[['生境',model.habitat],['标本特征',model.summary],['形态依据与简化',model.note]];
    if(study)items.push(['三维参照',study.creator+' · '+study.title+'。'+study.scope],
      ['参照中可见',study.observation],['在图鉴中观察',study.change]);
    else items.push(['在图鉴中观察',model.parts[0].observe]);
    if(active==='human')items.push(['网格署名','BodyParts3D, © The Database Center for Life Science. 3.0 STL 镜像的派生网格按 CC BY-SA 2.1 Japan 分发。']);
    const links=study?[{title:study.title+' · 三维参照',url:study.url},...model.sources.filter(s=>s.url!==study.url)]:model.sources;
    dialog(model.name+' · 标本资料',items,links);
  };
  get('close').onclick=()=>get('modal').close();
  get('modal').onclick=e=>{if(e.target===get('modal')){const b=get('modal').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)get('modal').close();}};
  get('leave').onclick=leave;get('dismiss-detail').onclick=()=>{hideDetail();(get('scene').hidden?get('tools-toggle'):get('scene')).focus();};
  get('tools-toggle').onclick=()=>showTools(get('tools-panel').hidden);
  get('muzzle-focus').onclick=()=>{
    hideDetail();view.clearSelection();showTools(false);
    view.setGape(false);view.frameMuzzle(detailViews[active]||closedMuzzle(active));sync();get('scene').focus({preventScroll:true});
  };
  get('structure-focus').onclick=()=>{
    pickPart(closeupParts[active],null,true);
    get('scene').focus({preventScroll:true});
  };
  get('gape').onclick=()=>{
    const closing=view.current.gaping;hideDetail();showTools(false);
    if(closing){view.setGape(false);view.frameMuzzle(closedMuzzle(active),true);}else openMouth(true);
    sync();
  };
  get('oral-select').onchange=e=>{if(e.target.value)pickPart(e.target.value,null);else hideDetail();};
  get('group-tour').onclick=()=>{const group=models[active]?.partGroups?.[0];if(group)pickPart(group.id,null,true);};
  get('mouse-measure-open').onclick=async()=>{
    const id=active,previousPart=part,version=routeVersion;
    if(!id)return;
    let key=id==='mouse'?'kidneys':null;
    if(!key){
      try{key=(await AtlasModelMeasurements.load(id)).defaultPart;}
      catch{key=models[id].parts[0].id;}
    }
    if(active!==id||part!==previousPart||routeVersion!==version)return;
    pickPart(key,null,true);
    get(id==='mouse'?'mouse-measure-parts':'model-measure-parts').focus({preventScroll:true});
  };
  all('[data-exterior]').forEach(button=>button.onclick=()=>{
    if(!view?.current||button.getAttribute('aria-pressed')==='true')return;
    hideDetail(false);view.setExterior(button.dataset.exterior==='art');sync();
  });
  get('part-select').onchange=e=>{if(e.target.value){pickPart(e.target.value,null,e.target.selectedOptions[0].hasAttribute('data-assembly'));get('dismiss-detail').focus({preventScroll:true});}};
  all('[data-mode]').forEach(b=>b.onclick=()=>{
    const next=b.dataset.mode;
    if(!view||view.mode===next&&!view.isolated)return;
    if(view.isolated&&next==='section'&&view.mode===next)return;
    showTools(false);
    if(!(view.isolated&&next==='section'))hideDetail(false);
    view.setMode(next);sync();
  });
  get('slice').oninput=e=>{view.depth=Number(e.target.value);get('slice-value').textContent=view.depth+'%';
    if(!view.slicePending)view.slicePending=requestAnimationFrame(()=>{view.slicePending=null;if(active&&view.mode==='section')view.appearance();});};
  get('return-to-pick').onclick=()=>{
    if(!part||!view?.pickedOrbit)return;
    showTools(false);view.returnToPick();sync();get('scene').focus({preventScroll:true});
  };
  get('focus').onclick=()=>{if(!part)return;view.focus();sync();};
  get('isolate').onclick=()=>{view.isolate(!view.isolated);sync();};
  get('section-part').onclick=()=>{
    if(!part)return;
    if(view.isolated&&view.mode==='section'){
      const outer=view.current.entries.some(e=>e.part===part.id&&e.outer);
      view.mode=outer?'outer':'inner';view.appearance();
    }else{
      if(!view.isolated)view.isolate(true);
      view.setMode('section');
    }
    sync();
  };
  function makeRoomForGesture(){
    if(part&&get('viewer').clientWidth<=1000)showTools(false);
  }
  get('plus').onclick=()=>{makeRoomForGesture();view.zoom(.81);};
  get('minus').onclick=()=>{makeRoomForGesture();view.zoom(1.23);};
  get('rotate').onclick=()=>{makeRoomForGesture();view.spinning=!view.spinning;sync();};
  get('reset').onclick=()=>{hideDetail();view.spinning=false;view.reset();showTools(false);sync();};
  const nativeFull=get('fullscreen');nativeFull.hidden=!document.fullscreenEnabled;
  nativeFull.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await get('viewer').requestFullscreen();showTools(false);}catch{nativeFull.hidden=true;}};
  document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;nativeFull.title=on?'退出浏览器全屏':'浏览器全屏';nativeFull.setAttribute('aria-label',nativeFull.title);view?.syncSize();});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!active||document.querySelector('dialog[open]')||e.defaultPrevented)return;
    e.preventDefault();if(!get('tools-panel').hidden){showTools(false);get('tools-toggle').focus();}else if(part){hideDetail();get('scene').focus();}else leave();});
  get('search').oninput=catalog;
  for(const type of ['全部','陆生动物','水生动物','人体','植物','真菌']){const b=document.createElement('button');b.textContent=type;b.onclick=()=>{category=type;catalog();};get('taxa').append(b);}
  function searchAll(query){
    get('search').value=query;category='全部';catalog();get('search').focus({preventScroll:true});
  }
  get('clear-search').onclick=()=>searchAll(get('search-examples').hidden?get('search').value:'');
  for(const b of all('#search-examples button'))b.onclick=()=>searchAll(b.textContent);
  const feature=order[0];get('feature-name').textContent=models[feature].name;get('feature-latin').textContent=models[feature].latin;
  setSpecimenOrigin(get('feature-origin'),feature);
  get('feature-intro').textContent=plates[feature][4];get('feature-image').src='assets/'+feature+'.webp';get('open-feature').onclick=()=>enter(feature,get('open-feature'));
  const mouseMeasure=new MouseMeasurement(key=>pickPart(key,null),
    ()=>active==='mouse'&&view?.current?.id==='mouse'&&!get('scene').hidden?view:null);
  const modelMeasure=new ModelMeasurement(key=>pickPart(key,null),
    ()=>active&&view?.current?.id===active&&!get('scene').hidden?view:null);
  const compare=new AtlasComparison(order,plates,loadData,id=>{compare.close();enter(id);});
  const workbench=new AtlasWorkbench(order,loadData,(id,key)=>{workbench.close();enter(id,null,key);});
  // A shared observation URL can be opened without ever visiting the notebook.
  get('work-body').addEventListener('click',event=>{
    if(location.hash!=='#notebook'||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href^="#observe/"]');
    if(!link)return;
    const [,id,key]=link.hash.split('/');
    if(!order.includes(id))return;
    event.preventDefault();workbench.close();enter(id,null,key);
  });
  const exploration=AtlasExploration.mount(order,async(id,origin)=>{
    await enter(id,origin);
    if(active===id)exploration.start();
  },locatePart);
  get('note-open').onclick=()=>{
    if(!active||!part)return;
    const m=models[active],live=!get('scene').hidden&&view?.current?.id===active;
    const mode=live?{inner:'内部',outer:'外观',section:'剖面'}[view.mode]:'预览';
    const layer=live&&view.mode==='section'?' · 剖切 '+view.depth+'%':'';
    const pose=live&&view.current.gaping?' · 张嘴':'';
    AtlasNotebook.compose({kind:'观察',title:m.name+' · '+part.name,
      origin:get('specimen-origin').textContent,link:'#observe/'+active+'/'+part.id,
      summary:mode+pose+layer+'\n'+part.location+'\n'+part.role});
  };
  window.addEventListener('popstate',route);window.addEventListener('hashchange',route);
  catalog();route();document.body.dataset.ready='true';
  window.atlasDemo={select:id=>enter(id),thumbnail:async id=>{await loadData(id);return createView().thumbnail(id);},
    state:()=>({species:active,mode:view?.mode||'outer',part:part?.id||null,isolated:!!view?.isolated,illustrated:!!view?.current?.illustrated,
      gaping:!!(active&&view?.current?.id===active&&view.current.gaping&&!get('scene').hidden),meshCount:view?.current?.id===active&&!get('scene').hidden?view.current.entries.length:0})};
})();
