// BodyParts3D mesh attribution and transformation details are in ATTRIBUTION.md.
(() => {
  const descriptions = [
    ['skin','皮肤','体表','覆盖全身，连续包裹头、躯干和四肢。','构成身体与外界之间的屏障，参与感觉和体温调节。','正面观察时，标本自己的左侧在画面的右边。'],
    ['ears','耳廓','感觉','左右耳廓位于头部两侧。耳轮沿耳廓边缘弯曲，耳垂位于下端。','耳廓收集声音并将声波引向外耳道。','转到侧面观察耳轮、耳甲和耳垂。此图谱部件没有分别标出中耳和内耳。'],
    ['lung','肺','呼吸系统','位于胸腔两侧，膈的上方，心脏位于两肺之间。','空气进入肺泡后，氧和二氧化碳在肺泡与周围的毛细血管之间交换。','右肺分三叶，左肺分两叶。模型用细微的色差区分肺叶。'],
    ['heart','心脏','循环系统','位于胸腔纵隔内，两肺之间，大部分偏人体左侧。','心肌有节律地收缩，使血液流经肺和全身。','心尖偏向人体左下方。单独显示时可转到背面观察外形。'],
    ['aorta','主动脉','循环系统','由心脏向上发出，在胸部弯成弓，再沿脊柱前方下降。','将左心室泵出的含氧血输送到体循环的分支。','沿升主动脉追踪至主动脉弓，再转到后方观察降部。此处只展示主干。'],
    ['trachea','气管','呼吸系统','颈部向下进入胸腔，在食管前方，下端分向两侧支气管。','为进出肺的空气提供通道，软骨支撑管壁。','放大查看管壁轮廓，比较它与肺部的位置。'],
    ['liver','肝','消化与代谢','主要在右上腹，贴近膈下，部分向左越过身体中线。','处理血液中的营养物质，储存糖原并分泌胆汁。','正面看，它较大的一侧出现在画面左侧，即人体的右边。'],
    ['stomach','胃','消化系统','位于上腹，主要偏左，上接食管，下通十二指肠。','容纳和搅拌食物，分泌胃液，开始部分蛋白质的消化。','转动标本，观察胃与前方肝脏及左侧脾脏的关系。'],
    ['kidney','肾','泌尿系统','成对位于腹后壁、脊柱两侧，右肾通常略低。','过滤血液形成尿液，并调节体液中的水分和电解质。','从背后看两枚肾更清楚。内侧凹陷是血管和输尿管经过的肾门区域。'],
    ['spleen','脾','淋巴系统','位于左上腹、胃的外侧，接近左侧下部肋骨。','过滤血液，参与免疫应答，并清除老化的红细胞。','从人体左侧观察胃和脾之间的相邻关系。'],
    ['intestine','小肠','消化系统','上接胃，下通大肠，空肠与回肠的大量肠袢盘曲在腹腔中。','继续消化食物，吸收大部分营养物质。','放大后可观察紧密排列的肠袢，本标本保留十二指肠、空肠与回肠。'],
    ['bladder','膀胱','泌尿系统','位于盆腔内、耻骨后方。','暂时储存两侧肾脏产生的尿液，排尿时其肌壁收缩。','向下移动视线，寻找小肠下方的囊状结构。'],
    ['bronchi','支气管','呼吸系统','气管下端分为左右主支气管，两侧经肺门入肺，继续分支。','把空气输送到肺内不同区域。','单独显示后从前向后旋转，可以看到原先被肺叶包裹的树枝状分支。'],
    ['diaphragm','膈','呼吸肌','位于肺和心脏下方，形成分隔胸腔和腹腔的穹隆。','吸气时收缩下降，使胸腔容积增大。','从侧面看穹隆与肝上表面的贴合关系。'],
    ['gallbladder','胆囊','消化系统','位于肝的脏面，靠近肝右叶下方。','储存并浓缩肝产生的胆汁，在消化过程中将胆汁排入胆道。','从下向上观察肝。绿色的小囊与肝紧贴，可用结构目录定位。'],
    ['esophagus','食管','消化系统','从咽向下延伸，经过气管后方和胸腔，穿过膈后与胃相接。','管壁肌肉协调收缩，将食团送往胃。','从侧方或背面寻找气管后面的细长管道。'],
    ['frontal','额上回与额中回','神经系统','左右大脑半球前部，位于中央前回的前方。','额叶不同区域参与安排动作、维持注意和作出决策。','转向头顶，观察左右两侧各自隆起的脑回及其间的沟。'],
    ['centralGyri','中央前回与中央后回','神经系统','在大脑半球顶部形成两条相邻的带状隆起，分别在中央沟前后。','中央前回发出随意运动指令，中央后回接收来自身体的触觉等信息。','从侧上方观察，比较中央沟前后的两道隆起。'],
    ['parietal','缘上回与角回','神经系统','在顶叶下部，位于中央后回之后，颞叶上方。','周围网络整合感觉信息，也参与使用工具和语言加工。','沿头侧从前向后，寻找围着沟端弯曲的脑回。'],
    ['temporal','颞叶主要脑回','神经系统','位于左右半球外侧的下方，向下延伸到颞叶底面。','颞叶的不同区域参与声音处理、识别物体和记忆。','主要脑回大致沿前后方向展开，可转到底面观察梭状回。'],
    ['occipital','枕叶','神经系统','位于两侧大脑半球最后方，小脑上方。','处理来自视网膜的信息，参与辨认形状和运动。','从头后方看，辨认大脑枕叶与下方小脑的分界。'],
    ['cingulate','扣带回','神经系统','在大脑半球内侧，沿胼胝体的上方弯曲。','参与注意、情绪与行为调节的脑网络。','转到内侧，将它的弧线与下方的胼胝体对照。'],
    ['callosum','胼胝体','神经系统','位于大脑纵裂深部，跨过正中线。','大量神经纤维经这里连接左右大脑半球。','从侧面单独观察，辨认前后两端的弯曲与中间相连的部分。'],
    ['hippocampus','海马本部','神经系统','左右各一，位于颞叶内侧深处。','参与形成情景记忆和空间表征。','单独观察成对的弯曲结构，比较它与脑表面各脑回的深浅。'],
    ['cerebellum','小脑','神经系统','位于颅腔后下部，在脑干后方、大脑枕叶下方。','协调动作的精度，参与平衡与运动学习。','从头后下方观察两侧小脑半球表面的密集细褶。'],
    ['brainstem','脑干','神经系统','位于大脑下方、小脑前方，从上到下包括中脑、脑桥和延髓。','是许多神经通路经过的区域，参与调节呼吸和循环。','转到侧面，找出脑桥向前鼓起的轮廓，再沿延髓向下。'],
    ['pancreas','胰腺','消化系统','横在上腹胃的后方，头部靠近十二指肠，尾部伸向脾。','分泌消化液，也产生胰岛素等调节血糖的激素。','单独旋转，比较较宽的头部与变细的尾部。'],
    ['pancreaticDuct','胰管','消化系统','沿胰腺长轴延伸，朝胰头和十二指肠方向汇集。','输送胰液，使消化酶能够进入小肠。','在目录里点选后拉近，可与胰腺的整体走向对照。'],
    ['colon','结肠','消化系统','从右下腹向上，横过上腹，再沿左侧向下转入盆腔。','吸收水和电解质，推动并逐渐形成粪便。','从正面追踪包围小肠的弯曲外框，再观察表面的结肠袋。'],
    ['rectum','直肠','消化系统','在盆腔靠后的位置，上接乙状结肠，沿骶骨前方下降。','暂时容纳粪便，管壁扩张能引起排便反射。','从侧面观察它在膀胱的后方。'],
    ['appendix','阑尾','消化系统','在右下腹，根部连接盲肠。','管壁含有淋巴组织，参与肠道的免疫活动。','在结肠起始端附近寻找一条细长的盲端小管。'],
    ['ureters','输尿管','泌尿系统','左右各一，从肾门区域沿腹后壁下降，进入膀胱。','管壁的蠕动将尿液从肾盂送向膀胱。','从身体背面追踪两条细管，比较其上端和下端的间距。'],
    ['urethra','尿道','泌尿系统','起于膀胱出口，本成年男性标本中走行穿过前列腺并向外延伸。','在排尿时把膀胱内的尿液引出体外。','与成对的输尿管对照，尿道从膀胱下方延伸。'],
    ['adrenals','肾上腺','内分泌系统','左右各一，贴近两侧肾脏的上内方。','皮质和髓质分泌不同激素，参与应激反应和盐水平衡。','从后方查看，与体积大得多的肾脏对照。'],
    ['prostate','前列腺','生殖系统','在膀胱下方、直肠前方，围绕尿道起始段。','分泌构成精液的一部分液体。','从侧面寻找紧贴膀胱出口的腺体。'],
    ['testes','睾丸','生殖系统','成对位于阴囊内。','形成精子，也产生睾酮。','单独观察成对的卵圆形外形。'],
    ['coronaries','冠状动脉主要分支','循环系统','从主动脉根部发出，沿心表面的沟行走，部分小支进入心肌。','将含氧血输送给心肌。','从前面沿前室间支向心尖追踪，再旋转寻找绕向心后方的回旋支。'],
    ['papillary','心室乳头肌','循环系统','从心室内壁向心室腔伸出。模型选取右室三组和左室后乳头肌。','心室收缩时牵紧腱索，辅助房室瓣保持闭合。','从心壁中单独取出观察，可看到肌柱从较宽的基底向尖端变细。'],
    ['mitral','二尖瓣','循环系统','左心房与左心室之间的房室口。','让血液从左心房流入左心室，心室收缩时闭合以限制倒流。','单独显示后从上方和侧方观察瓣叶的边缘。'],
    ['tricuspid','三尖瓣','循环系统','右心房与右心室之间的房室口。','在右心室收缩时限制血液返回右心房。','在整体视图中比较两侧房室瓣的相对位置。'],
    ['pulmonaryValve','肺动脉瓣','循环系统','位于右心室流出道与肺动脉干的交界。','在心室舒张时闭合，限制血液从肺动脉倒流。','放大后旋转，沿血流方向观察瓣口。'],
    ['pulmonaryArtery','肺动脉','循环系统','从右心室流出后分向左右肺。','将来自身体、含氧较少的血液送向肺。','比较肺动脉在纵隔中的位置与主动脉弓的走行。'],
    ['pulmonaryVein','肺静脉','循环系统','从左右肺门汇入左心房。','将经过肺部气体交换的血液送回心脏。','从心脏后方观察，区分肺静脉与邻近的支气管。']
  ];
  const palette={skin:0xc39876,lung:0xb97670,heart:0xaa4747,aorta:0xcd5b48,liver:0x944939,stomach:0xdc9f80,kidney:0x935553,spleen:0x9b687e,intestine:0xd5ae84,bladder:0xc4a976,trachea:0x94b2ad,bronchi:0x93b2a8,diaphragm:0xb57e75,gallbladder:0x83984e,esophagus:0xc58b7c};
  function bytes(text) {
    return Uint8Array.from(atob(text), c=>c.charCodeAt(0)).buffer;
  }
  Object.assign(palette,{
    ears:0xc2937a,frontal:0xcbab95,centralGyri:0xcb9c87,parietal:0xe1bd98,temporal:0xc19991,
    occipital:0xcba695,cingulate:0xdbb6a0,callosum:0xe4ccad,hippocampus:0xcda77c,
    cerebellum:0xc69a86,brainstem:0xd6ba9e,pancreas:0xc7925c,pancreaticDuct:0xebc88b,
    colon:0xb9876c,rectum:0xc28777,appendix:0xae7c64,ureters:0xd5b280,urethra:0xcaa077,
    adrenals:0xcfa251,prostate:0xb2887a,testes:0xd0a481,coronaries:0xc3463c,
    mitral:0xdbbf9b,tricuspid:0xe6cda7,pulmonaryValve:0xc8baa1,papillary:0xb86a5b,
    pulmonaryArtery:0x738db0,pulmonaryVein:0xc16e64
  });
  // Frontal pigment landmarks are expressed in the native millimetres of this
  // particular reference head. The measured skin surface and eyelids supply the relief.
  function headAlbedo(T){
    const canvas=document.createElement('canvas');canvas.width=960;canvas.height=1044;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#c69d85';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(6,0,0,-6,480,1574*6);
    function tint(x,z,rx,rz,color){
      ctx.save();ctx.translate(x,z);ctx.scale(rx,rz);
      const g=ctx.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,color);g.addColorStop(1,'rgba(178,94,84,0)');
      ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    tint(0,1494,17,13,'rgba(172,95,87,.21)');
    for(const side of [-1,1]){
      tint(side*42,1504,29,18,'rgba(180,98,89,.23)');
      tint(side*30,1529,20,9,'rgba(117,75,68,.27)');
    }
    // The margins taper into the surrounding tissue at the two commissures.
    const lip=ctx.createLinearGradient(0,1459,0,1476);
    for(const [p,c] of [[0,'rgba(171,110,98,0)'],[.24,'rgba(175,113,101,.59)'],[.50,'rgba(174,104,94,.64)'],[.72,'rgba(160,95,83,.66)'],[1,'rgba(174,102,92,.08)']])lip.addColorStop(p,c);
    ctx.fillStyle=lip;ctx.beginPath();ctx.moveTo(-30,1469.3);
    ctx.bezierCurveTo(-18,1471,-12,1476,-7,1475.6);ctx.quadraticCurveTo(0,1471.6,6,1475.4);
    ctx.bezierCurveTo(13,1476,23,1470.4,29.5,1468.8);
    ctx.bezierCurveTo(19,1464,12,1460,0,1459.8);ctx.bezierCurveTo(-12,1459,-21,1463,-30,1469.3);ctx.fill();
    let seed=9287;const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      const eyeZ=side<0?1528.4:1528.8;
      ctx.save();ctx.translate(0,eyeZ);
      ctx.beginPath();ctx.moveTo(19,-.8);ctx.bezierCurveTo(23.5,1.7,30,3.1,36,2.0);
      ctx.quadraticCurveTo(39.7,1.8,42.4,.4);ctx.bezierCurveTo(34,-3.2,26,-3.0,19,-.8);
      ctx.clip();ctx.fillStyle='#baa89b';ctx.fillRect(16,-6,30,12);
      const iris=ctx.createRadialGradient(30,-.3,.9,30,-.3,5.65);
      iris.addColorStop(0,'#29201e');iris.addColorStop(.52,'#513c30');iris.addColorStop(.82,'#604a36');iris.addColorStop(1,'#40352f');
      ctx.fillStyle=iris;ctx.beginPath();ctx.arc(30,-.3,5.65,0,2*Math.PI);ctx.fill();
      ctx.fillStyle='#2b2322';ctx.beginPath();ctx.arc(30,-.3,2.1,0,2*Math.PI);ctx.fill();ctx.restore();
      for(let j=0;j<270;j++){
        const u=noise(),mass=Math.sin(Math.PI*u)**.54,x=13+35*u;
        const z=1541.7+4.4*Math.sin(Math.PI*u)-.60*u+(noise()-.5)*4.9*mass;
        ctx.strokeStyle='rgba(66,48,41,'+(.13+.32*mass*noise())+')';ctx.lineWidth=.10+.17*noise();
        ctx.beginPath();ctx.moveTo(x,z);ctx.quadraticCurveTo(x+1.3,z+1.2, x+.9+3.2*u,z+2.3*(1-u)+.3);ctx.stroke();
      }
      ctx.restore();
    }
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
  }
  function softenSkinNormals(geometry,indices){
    const normals=geometry.getAttribute('normal').array,accum=normals.slice();
    for(let i=0;i<indices.length;i+=3){
      for(let j=0;j<3;j++){
        const a=indices[i+j]*3,b=indices[i+(j+1)%3]*3;
        const dot=normals[a]*normals[b]+normals[a+1]*normals[b+1]+normals[a+2]*normals[b+2];
        const w=.42*Math.max(0,(dot-.65)/.35)**2;
        for(let k=0;k<3;k++){accum[a+k]+=w*normals[b+k];accum[b+k]+=w*normals[a+k];}
      }
    }
    for(let i=0;i<normals.length;i+=3){
      const length=Math.hypot(accum[i],accum[i+1],accum[i+2])||1;
      for(let k=0;k<3;k++)normals[i+k]=accum[i+k]/length;
    }
  }
  // Tint only the external cardiac surface near the atlas's registered
  // coronary courses. The colour band represents epicardial fat schematically.
  function tintHeart(T,geometry){
    const pos=geometry.getAttribute('position'),normal=geometry.getAttribute('normal');
    const cell=.009,grid=new Map(),key=(x,y,z)=>x+512*y+262144*z;
    for(const chunk of window.HUMAN_ATLAS.coronaries){
      const input=new Int16Array(bytes(chunk.p));
      for(let k=0;k<input.length;k+=9){
        const x=input[k]*.00027,y=(input[k+2]-8135)*.00027,z=(-input[k+1]-950)*.00027;
        const at=key(Math.floor(x/cell),Math.floor(y/cell),Math.floor(z/cell));
        if(!grid.has(at))grid.set(at,[]);
        grid.get(at).push(x,y,z);
      }
    }
    const dist=new Float32Array(pos.count).fill(Infinity),seedRadius=.0030;
    let low=Infinity,high=-Infinity;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      const bx=Math.floor(x/cell),by=Math.floor(y/cell),bz=Math.floor(z/cell);
      let nearest=seedRadius;low=Math.min(low,y);high=Math.max(high,y);
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
        const pts=grid.get(key(bx+a,by+b,bz+c));if(!pts)continue;
        for(let k=0;k<pts.length;k+=3){
          const dx=pts[k]-x,dy=pts[k+1]-y,dz=pts[k+2]-z,dd=dx*dx+dy*dy+dz*dz;
          if(dd>=nearest*nearest)continue;
          if(dx*normal.getX(i)+dy*normal.getY(i)+dz*normal.getZ(i)<-.0008)continue;
          nearest=Math.sqrt(dd);
        }
      }
      if(nearest<seedRadius)dist[i]=nearest;
    }
    // Only a near-contact vertex seeds the tint. Subsequent distances follow
    // mesh edges, so a coronary on a neighbouring wall cannot paint across a gap.
    const faces=geometry.index.array;
    for(let pass=0;pass<4;pass++)for(let f=0;f<faces.length;f+=3){
      const t=pass%2?faces.length-3-f:f;
      for(let j=0;j<3;j++){
        const a=faces[t+j],b=faces[t+(j+1)%3];
        if(Math.min(dist[a],dist[b])>.011)continue;
        const length=Math.hypot(pos.getX(a)-pos.getX(b),pos.getY(a)-pos.getY(b),pos.getZ(a)-pos.getZ(b));
        if(dist[a]<dist[b])dist[b]=Math.min(dist[b],dist[a]+length);
        else dist[a]=Math.min(dist[a],dist[b]+length);
      }
    }
    const colors=new Float32Array(pos.count*3),muscle=new T.Color(0x9e4c49),fat=new T.Color(0xc39a6f),color=new T.Color();
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
      const height=(y-low)/(high-low),apicalFade=Math.min(1,Math.max(0,(height-.12)/.49));
      const lobule=.5+.5*Math.sin(514*x+319*y)*Math.cos(473*z-218*y);
      const radius=.0035+apicalFade*(.0015+.0034*lobule);
      const band=Math.max(0,1-dist[i]/radius);
      color.copy(muscle).lerp(fat,band*(.24+.42*apicalFade)*(.61+.39*lobule));
      color.multiplyScalar(.97+.035*Math.sin(210*y+56*x)*Math.cos(190*z));
      colors.set([color.r,color.g,color.b],i*3);
    }
    geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  }
  function build(T) {
    const outer=new T.Group(),inner=new T.Group();
    for(const [part,chunks] of Object.entries(window.HUMAN_ATLAS)){
      const group=new T.Group(); group.userData.part=part;
      for(const [j,chunk] of chunks.entries()){
        const input=new Int16Array(bytes(chunk.p)), pos=new Float32Array(input.length);
        for(let i=0;i<input.length;i+=3){
          pos[i]=input[i]*.00027;
          pos[i+1]=(input[i+2]-8135)*.00027;
          pos[i+2]=(-input[i+1]-950)*.00027;
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.BufferAttribute(pos,3));
        const array=chunk.wide?new Uint32Array(bytes(chunk.i)):new Uint16Array(bytes(chunk.i));
        geometry.setIndex(new T.BufferAttribute(array,1)); geometry.computeVertexNormals();
        const color=new T.Color(palette[part]);
        if(part==='lung')color.offsetHSL(0,0,(j%3-1)*.015);
        const roughness={skin:.83,lung:.64,heart:.42,liver:.38,gallbladder:.39,stomach:.49}[part]??.55;
        const material=new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
        if(part==='heart'){
          tintHeart(T,geometry);material.vertexColors=true;material.color.setHex(0xffffff);material.roughness=.57;
        }
        let surfaces=material;
        if(part==='skin'){
          softenSkinNormals(geometry,array);
          const uv=new Float32Array(input.length/3*2);
          for(let k=0;k<input.length;k+=3){
            uv[2*k/3]=(input[k]*.1+80)/160;
            uv[2*k/3+1]=(input[k+2]*.1-1400)/174;
          }
          geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
          // A separate draw group prevents the frontal projection repeating
          // on the back of the head. Both groups share all original vertices.
          const order=new array.constructor(array.length);
          let headEnd=0,bodyStart=array.length;
          for(let k=0;k<array.length;k+=3){
            const a=3*array[k],b=3*array[k+1],c=3*array[k+2];
            const facial=input[a+1]+input[b+1]+input[c+1]<-3480&&
              input[a+2]+input[b+2]+input[c+2]>42000;
            const offset=facial?headEnd:(bodyStart-=3);
            order[offset]=array[k];order[offset+1]=array[k+1];order[offset+2]=array[k+2];
            if(facial)headEnd+=3;
          }
          geometry.setIndex(new T.BufferAttribute(order,1));
          geometry.addGroup(0,headEnd,1);geometry.addGroup(headEnd,order.length-headEnd,0);
          material.color.setHex(0xc69d85);material.roughness=.72;
          const face=material.clone();face.color.setHex(0xffffff);face.map=headAlbedo(T);
          surfaces=[material,face];
        }
        group.add(new T.Mesh(geometry,surfaces));
      }
      (part==='skin'||part==='ears'?outer:inner).add(group);
    }
    return {outer,inner,center:[0,0,0],radius:2.45};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.human={
    name:'人体',latin:'Homo sapiens',category:'脊索动物 · 哺乳纲',habitat:'陆生哺乳动物。本标本采用一具成年男性参考图谱的共同坐标系。',
    summary:'胸腔里的心脏夹在两肺之间，肝和胃位于膈下。切换到内部，沿着人体的头脚方向逐一寻找胸部、腹部和盆腔的器官。',
    note:'人体皮肤与所列内脏来自 BodyParts3D 成年男性参考图谱。原图谱以磁共振成像（MRI）为基础，经解剖分割，并由医学插画师参照解剖资料补充细节。展厅选取部分结构，保留相对位置，进行网格简化和量化。眉、虹膜与唇色依据面部地标作教学着色。心表浅黄色表示冠脉旁常见的心外膜脂肪，范围为示意。左右均指人体自身的左右。',
    sources:[{"title":"圣乔治大学生物医学可视化中心 · 人体塑化心脏摄影测量","url":"https://sketchfab.com/3d-models/human-plastinated-heart-photogrammetry-0786d2afbe5d472f87deaff599e2591f"},{title:'BodyParts3D · 日本生命科学数据库中心（DBCLS）',url:'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html'},{title:'Mitsuhashi 等 · BodyParts3D 图谱构建方法',url:'https://doi.org/10.1093/nar/gkn613'},{title:'所用 3.0 网格及署名许可 · BodyParts3D STL 镜像',url:'https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/tree/2c83c698788cff57f6317bddcf712e7acfbea7d8'},{title:'OpenStax · Anatomy and Physiology 2e',url:'https://openstax.org/details/books/anatomy-and-physiology-2e'}],
    parts:descriptions.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})), build};
})();
