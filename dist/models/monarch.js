(() => {
  "use strict";
  const parts = [
    ["fore","前翅","飞行","中胸两侧，覆盖同侧后翅的前缘","翅脉支撑翅膜，表面鳞片形成橙黑斑纹。","循三角形翅的前缘向外看，顶角的大块黑区和两列白斑在背面特别清楚。"],
    ["hind","后翅","飞行","后胸两侧，位于前翅之后","与前翅协同拍动，参与飞行和转向。","后翅外缘近圆形且呈轻微波状。转到腹面再比较底色和黑色翅脉。"],
    ["brand","雄性性标","翅面特征","左右后翅背面各一处，贴近一条纵脉","这块特化鳞片区域是区别雌雄成虫的一项形态特征。","放大后翅中后部，找出嵌在黑脉上的小椭圆黑斑。"],
    ["eyes","复眼","感觉","头部左右两侧","密集的小眼共同感受方向各异的光线。","转向头部侧面，可见两个向外突起的深褐色眼面。网状纹理为放大示意。"],
    ["antenna","棒状触角","感觉","头部前方，两复眼之间","触角上的感器参与嗅觉等感觉活动。","顺着细长鞭部向外看，末端逐渐变粗，形成一对棒状端部。"],
    ["proboscis","虹吸式口器","摄食","头部腹面","左右外颚叶相合形成可展开的喙，摄取花蜜等液体。","从头部下方观察盘卷的喙，静止状态的喙尖收在圈内。"],
    ["legs","三对足","运动","胸部腹侧，每个胸节各有一对","中、后足承担主要支撑；前足退化、缩短。","从腹面分辨四条较长的足，再找靠近头部、折叠回收的短前足。"],
    ["body","胸腹及体被","体表","头后方，翅和足着生于胸部","胸部容纳飞行肌。分节腹部包围主要消化及其他内脏。","留意胸部的成对浅斑、两侧浅纹和腹部逐节收尖的外形。"],
    ["muscle","胸部飞行肌","运动","胸腔内，翅基之间","不同方向的肌群收缩，使胸部变形并驱动翅拍动。","在内部视图比较两侧肌束的方向。此处仅选绘主要肌束。"],
    ["crop","食管与嗉囊","消化","从头后部穿过胸腔，嗉囊在腹部前段","食管运送液体食物，嗉囊可暂存摄入的食物。","沿头后的小管向腹部追踪，找到通向膨大囊体的分支。"],
    ["gut","中肠与后肠","消化","腹腔内，连向腹部末端","中肠参与消化吸收，后肠参与水分回收并输送残余物。","在腹部前半辨认较粗的中肠，再沿细而折曲的后肠向后追踪。"],
    ["air","气管","呼吸","胸腹两侧及通向组织的分支","体侧气门接通气管，向内部组织输送空气。","隔离浅蓝绿色的纵向干管，可看见朝胸部肌群与腹部延伸的分支。"]
  ].map(([id,name,system,location,role,observe]) => ({id,name,system,location,role,observe}));
  parts.push(...[
    ["heart","背血管","循环","腹部背侧向前延续至胸、头部","腹部的管状心脏将血淋巴沿前方主动脉输送。","从腹背一列轻微膨大处向头部追踪，比较它与较腹侧的神经索。"],
    ["nerves","脑与腹神经索","神经","头内及胸腹部的腹侧","脑接收感觉信息，胸腹部的神经节协调附肢和腹部活动。","从头内成对的脑部膨大向下绕过食管，再沿腹侧追到胸部神经节。"],
    ["tubules","马氏管","排泄","腹部内部，与中后肠交界处相连","将代谢废物和离子转入消化道。","沿绿色迂曲细管，可追到它们与中肠、后肠交界的接入点。"],
    ["male","精巢与雄性生殖管","生殖","雄成虫腹腔，与腹端生殖口相通","精巢产生精子，成对输精管将精子输送至末端生殖管。","隔离后比较中央精巢和两侧较细的输精管。内部形态按照成蝶比较解剖概括。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})));

  // Paired landmarks trace the same features on the museum's dorsal and ventral plates.
  // Coordinates are in source photograph pixels after uniform scaling to 800 pixels wide.
  const foreRim = [
    [417,288,426,300],[425,250,438,251],[451,216,468,217],[486,179,506,178],
    [526,140,541,140],[578,100,596,100],[634,68,658,68],[674,55,687,60],[704,54,716,58],
    [717,61,731,64],[724,76,740,77],[724,99,742,102],[717,119,738,120],
    [704,141,731,140],[691,161,713,160],[680,183,699,188],[674,201,696,207],
    [668,219,683,223],[663,241,676,242],[658,259,682,258],[652,278,673,280],
    [646,289,670,298],[632,296,656,310],[609,301,633,315],[579,302,597,317],
    [540,301,555,311],[498,298,513,302],[457,293,470,295]
  ];
  const hindRim = [
    [416,300,427,311],[453,300,467,303],[500,302,513,309],[548,309,560,314],
    [583,316,603,325],[615,329,628,337],[636,349,648,354],[648,369,662,374],
    [649,389,669,392],[644,408,672,408],[641,427,668,430],[631,443,663,448],
    [617,466,650,470],[607,478,642,483],[589,487,628,501],[570,501,607,512],
    [549,507,584,525],[530,513,556,534],[504,516,526,540],[482,511,495,537],
    [459,498,479,527],[449,481,466,508],[439,458,454,482],[432,430,440,449],
    [424,397,430,417],[418,365,425,383],[413,335,419,350]
  ];
  function decodePlate(T, plate) {
    const colors=Uint8Array.from(atob(plate.palette),s=>s.charCodeAt(0));
    const packed=Uint8Array.from(atob(plate.pixels),s=>s.charCodeAt(0));
    const rgba=new Uint8Array(plate.width*plate.height*4);let read=0,write=0;
    function emit(index){
      if(index!==255){
        const k=index*3;rgba[write]=colors[k];rgba[write+1]=colors[k+1];rgba[write+2]=colors[k+2];rgba[write+3]=255;
      }
      write+=4;
    }
    while(read<packed.length){
      const header=packed[read++];
      if(header<128){for(let i=0;i<=header;i++)emit(packed[read++]);}
      else{const index=packed[read++];for(let i=0;i<header-127;i++)emit(index);}
    }
    if(write!==rgba.length)throw new Error('翅面图版损坏');
    const map=new T.DataTexture(rgba,plate.width,plate.height,T.RGBAFormat);
    map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4;map.needsUpdate=true;
    return map;
  }
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),G={},internal=new Set(["muscle","crop","gut","air","heart","nerves","tubules","male"]);
    for(const p of parts){const g=new T.Group();g.userData.part=p.id;g.name=p.name;(internal.has(p.id)?inner:outer).add(g);G[p.id]=g;}
    const V=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
    const mat=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.78,...props});
    const soot=mat(0x242329),ivory=mat(0xeee1c7),eye=mat(0x393030,{roughness:.40}),legMat=mat(0x403634);
    const sphere=new T.SphereGeometry(1,22,15);
    function add(id,geo,m){const obj=new T.Mesh(geo,m);obj.userData.part=id;G[id].add(obj);return obj;}
    function ball(id,m,x,y,z,rx,ry,rz){let o=add(id,sphere,m);o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o;}
    function tube(id,m,points,rad,segs=18,n=7){const curve=new T.CatmullRomCurve3(points.map(q=>Array.isArray(q)?V(...q):q));return add(id,new T.TubeGeometry(curve,segs,rad,n,false),m);}
    // Batch small ornaments so repeated dots and setae share a draw call.
    function ellipses(id,m,items,geometry=sphere){const obj=new T.InstancedMesh(geometry,m,items.length),t=new T.Object3D();
      items.forEach(([x,y,z,sx,sy,sz,a=0],i)=>{t.position.set(x,y,z);t.scale.set(sx,sy,sz);t.rotation.set(0,0,a);t.updateMatrix();obj.setMatrixAt(i,t.matrix);});
      obj.userData.part=id;G[id].add(obj);return obj;}
    const plates=window.MONARCH_PLATES;
    const tex=[decodePlate(T,plates.dorsal),decodePlate(T,plates.ventral)];
    const relief=tex.map(texture=>{
      const {width,height,data}=texture.image,raw=new Uint8Array(data.length);
      const orange=(x,y)=>{
        const k=4*(y*width+x);
        return data[k+3]===255&&data[k]>data[k+2]+45&&data[k]>92;
      };
      for(let y=0;y<height;y++)for(let x=0;x<width;x++){
        const k=4*(y*width+x);
        let rib=0;
        if(data[k+3]&&data[k]<125&&x>=4&&y>=4&&x<width-4&&y<height-4){
          // Only lift narrow dark veins bounded by orange wing cells on both sides.
          for(const [dx,dy] of [[4,0],[0,4],[3,3],[3,-3]]){
            if(orange(x-dx,y-dy)&&orange(x+dx,y+dy)){rib=Math.min(1,(125-data[k])/88);break;}
          }
        }
        const h=Math.round(130+96*rib);raw[k]=raw[k+1]=raw[k+2]=h;raw[k+3]=255;
      }
      const bump=new T.DataTexture(raw,width,height);
      bump.generateMipmaps=true;bump.minFilter=T.LinearMipmapLinearFilter;bump.magFilter=T.LinearFilter;bump.needsUpdate=true;
      return bump;
    });
    const boxes=[plates.dorsal.box,plates.ventral.box];
    const wingX=x=>(x-402)/151,wingY=y=>.17+(295-y)/151;
    // The spread wings are held at a shallow dihedral. The trailing sector of
    // the hindwing droops while the much stiffer leading edge rises with span.
    function wingPoint(front,side,px,py) {
      const x=wingX(px),y=wingY(py),span=Math.max(0,x-.074);
      // The anterior margin of each hindwing tucks below the forewing.
      // Use shared camber in the overlap instead of pulling the two rims apart.
      const lift=.272+.031*side;
      const overlap=front?0:T.MathUtils.smoothstep(y,-.48,.12);
      const rise=overlap*(.115+.088*span);
      const trailing=Math.max(0,-y);
      const z=(front?.088:.052)+lift*span+.048*Math.sin(Math.PI*span/2)
        -.085*trailing*span+.025*Math.sin(2.2*span+2.8*(y+rise))*span;
      return [side*(.074+span*Math.cos(lift)),y+rise+.032*span*side,z];
    }
    // The curved membranes have separate front and back geometry. Corresponding points
    // on the two registered photographs receive different UV coordinates on each face.
    function addWing(id,landmarks,centre,front){
      const curves=[0,2].map(k=>new T.CatmullRomCurve3(landmarks.map(p=>V(p[k],p[k+1],0)),true,'centripetal'));
      const radial=20,segments=landmarks.length*5;
      const edge=Array.from({length:segments},(_,i)=>curves.map(c=>c.getPoint(i/segments)));
      for(const side of [-1,1])for(const face of [0,1]){
        const positions=[],uv=[],indices=[],box=boxes[face];
        for(let ring=0;ring<=radial;ring++){
          const t=ring/radial;
          const count=ring===0?1:segments;
          for(let j=0;j<count;j++){
            const [d,v]=edge[j];
            const px=centre[0]+(d.x-centre[0])*t,py=centre[1]+(d.y-centre[1])*t;
            const qx=face?centre[2]+(v.x-centre[2])*t:px,qy=face?centre[3]+(v.y-centre[3])*t:py;
            const [x,y,z]=wingPoint(front,side,px,py);
            positions.push(x,y,z-(face?.003:0));
            uv.push((qx-box[0])/(box[2]-box[0]),(qy-box[1])/(box[3]-box[1]));
          }
          function tri(i,j,k){if(side>0)indices.push(i,k,j);else indices.push(i,j,k);}
          if(ring)for(let j=0;j<segments;j++){
            const idx=1+(ring-1)*segments+j,next=1+(ring-1)*segments+(j+1)%segments;
            if(ring===1)tri(0,idx,next);else{tri(idx-segments,idx,next);tri(idx-segments,next,next-segments);}
          }
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();
        add(id,geometry,mat(0xf1e9df,{map:tex[face],bumpMap:relief[face],bumpScale:.004,
          alphaTest:.45,roughness:.85,side:face?T.BackSide:T.FrontSide}));
      }
    }
    addWing('fore',foreRim,[564,213,585,218],true);
    addWing('hind',hindRim,[528,390,543,412],false);
    // A selectable patch uses the same registered pigment as the surrounding hindwing.
    // Its margin follows the oval scent-scale patch on the dorsal photograph.
    for(const side of [-1,1]){
      const p=[],uv=[],ind=[],box=boxes[0];
      for(let j=-1;j<48;j++){
        const a=tau*j/48,dx=j<0?0:4.5*Math.cos(a),dy=j<0?0:14*Math.sin(a);
        const px=505+dx+.53*dy,py=417+dy,[x,y,z]=wingPoint(false,side,px,py);
        p.push(x,y,z+.003);uv.push((px-box[0])/(box[2]-box[0]),(py-box[1])/(box[3]-box[1]));
        if(j>=0)ind.push(0,j+1,(j+1)%48+1);
      }
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();
      add('brand',geo,mat(0xf1e9df,{map:tex[0],side:T.DoubleSide,roughness:.85}));
    }
    const fine=new T.SphereGeometry(1,9,6),whiteSpots=[],hair=[];
    ball("body",soot,0,.48,.045,.145,.142,.13);
    ball("body",soot,0,.155,.047,.169,.284,.155);
    // A single tapered abdomen with fine segment folds and paired lateral markings.
    const abdominalPos=[],abdominalCol=[],abdominalIx=[],segments=100,sides=60;
    const chocolate=new T.Color(0x302923),charcoal=new T.Color(0x171b1a),cream=new T.Color(0xc8bd99);
    for(let i=0;i<=segments;i++){
      const t=i/segments,cycle=(t*8)%1,band=Math.exp(-((cycle-.89)**2)/.008);
      const radius=.126*(1-.19*t)*(1-.80*t**3.8)*(1-.082*band)*Math.min(1,.13+20*t,.08+20*(1-t));
      for(let j=0;j<=sides;j++){
        const a=j/sides*tau,z=Math.cos(a),x=Math.sin(a),y=-.019-.90*t;
        abdominalPos.push(radius*x,y,.01+.84*radius*z);
        const segmentTip=.32+.68*Math.exp(-((cycle-.61)**2)/.048);
        const sideMark=Math.exp(-((Math.abs(x)-.86)**2)/.011)*(z>0?1:.16)*(1-band)*segmentTip*(.84-.26*t);
        const col=chocolate.clone().lerp(charcoal,.36+.42*band).lerp(cream,sideMark);
        abdominalCol.push(col.r,col.g,col.b);
        if(i<segments&&j<sides){const k=i*(sides+1)+j,n=k+sides+1;abdominalIx.push(k,n,k+1,k+1,n,n+1);}
      }
    }
    const abdomen=new T.BufferGeometry();abdomen.setAttribute('position',new T.Float32BufferAttribute(abdominalPos,3));
    abdomen.setAttribute('color',new T.Float32BufferAttribute(abdominalCol,3));abdomen.setIndex(abdominalIx);abdomen.computeVertexNormals();
    add('body',abdomen,mat(0xffffff,{vertexColors:true,roughness:.76,side:T.DoubleSide}));
    for(const side of [-1,1]){
      // Overlapping tegulae arch over the forewing insertions, leaving the midline visible.
      const pad=ball('body',soot,side*.118,.245,.144,.061,.120,.047);
      pad.rotation.z=-side*.20;
      for(const [dx,dy,rx,ry] of [[.004,.057,.015,.026],[.026,.012,.017,.031],[-.020,-.020,.009,.016],[.012,-.065,.011,.021]])
        whiteSpots.push([side*(.118+dx),.245+dy,.184,rx,ry,.008,side*.17]);
      for(const [x,y,z,rx,ry,rz,a] of [[.082,.55,.13,.025,.040,.014,-.25],[.047,.46,.154,.016,.024,.008,0],[.100,.315,.161,.031,.064,.015,-.35],[.115,.16,.158,.024,.051,.014,.12],[.083,.045,.164,.022,.041,.012,.28],[.038,-.034,.164,.014,.025,.010,0]])
        whiteSpots.push([side*x,y,z,rx,ry,rz,side*a]);
      ball("eyes",eye,side*.117,.501,.067,.074,.092,.079);
      // The scaled labial palps flank the proboscis and project ahead of the eyes.
      const palp=ball("body",soot,side*.060,.549,.019,.033,.081,.038);
      palp.rotation.z=-side*.21;
      whiteSpots.push([side*.068,.583,.041,.017,.031,.011,-side*.19]);
      let facets=[];for(let j=1;j<8;j++)for(let i=0;i<12;i++){const a=(i+(j%2)*.5)*tau/12,b=j*Math.PI/8;
        const dx=Math.sin(b)*Math.cos(a),dy=Math.cos(b),dz=Math.sin(b)*Math.sin(a);
        if(side*dx>-.32)facets.push([side*.117+.073*dx,.501+.092*dy,.067+.078*dz,.006,.006,.005]);}
      ellipses("eyes",mat(0x504039),facets,fine);
      tube("antenna",soot,[[side*.06,.575,.103],[side*.12,.73,.134],[side*.24,.90,.173],[side*.36,1.075,.173],[side*.425,1.19,.147]],.012);
      const club=ball("antenna",soot,side*.423,1.183,.146,.025,.084,.026);club.rotation.z=-side*.48;
      for(let i=0;i<3;i++){const y=.31-i*.13,short=i===0,tipY=short?.22:i===1?-.21:-.69;
        const joints=[[side*.10,y,.005],[side*(short?.21:.28),y-.04,-.12],[side*(short?.26:i===1?.50:.57),short?y+.07:y-.20,-.24],[side*(short?.21:i===1?.62:.68),tipY,-.32],[side*(short?.23:i===1?.69:.76),tipY-.026,-.35]];
        tube("legs",legMat,joints,short?.015:.020,20);
        for(let j=1;j<4;j++){let [x,y1,z]=joints[j];ball("legs",j===2?ivory:soot,x,y1,z,.022,.021,.024);}
      }
      let seed=side<0?31:43;for(let i=0;i<330;i++){seed=(seed*16807)%2147483647;const a=tau*(seed%2003)/2003;seed=(seed*16807)%2147483647;const q=Math.acos((seed%2003)/1001.5-1);
        const x=.16*Math.sin(q)*Math.cos(a),y=.155+.265*Math.cos(q),z=.047+.152*Math.sin(q)*Math.sin(a);
        hair.push([side*x,y,z,.0027,.014+.009*Math.sin(q),.0028,side*x*3]);}
    }
    ellipses("body",ivory,whiteSpots,fine);ellipses("body",mat(0x6c6056),hair,fine);
    let coil=[[0,.515,-.015],[0,.544,-.10]];for(let i=0;i<=67;i++){let a=i/67*tau*1.62,r=.099*(1-.76*i/67);coil.push([.003,.445+r*Math.cos(a),-.115-r*Math.sin(a)]);}tube("proboscis",mat(0x75583e),coil,.013,75);
    const muscle=mat(0xba6c58),strand=mat(0xe7966c),crop=mat(0xd6a442),gut=mat(0xc67e54),air=mat(0x83bdb4);
    for(const s of [-1,1]){
      let b=ball("muscle",muscle,s*.067,.18,.055,.077,.199,.080);b.rotation.z=s*.13;
      for(let j=0;j<5;j++)tube("muscle",strand,[[s*(.040+j*.011),.025,.063],[s*(.064+j*.010),.16,.113],[s*(.034+j*.010),.33,.076]],.0037,11,5);
      tube("air",air,[[s*.097,.33,.025],[s*.12,.07,.015],[s*.10,-.27,.018],[s*.078,-.56,.012],[s*.043,-.78,.005]],.010,22);
      for(let i=0;i<7;i++){let y=.22-i*.142,x=.107-Math.max(0,i-3)*.011;tube("air",air,[[s*x,y,0],[s*x*.80,y-.025,.036],[s*x*.48,y-.072,.048]],.005,8,5);}
    }
    tube("crop",crop,[[0,.515,-.015],[0,.465,-.026],[-.021,.18,-.034],[-.018,-.121,-.010],[.026,-.18,-.015]],.016);
    ball("crop",crop,.030,-.230,-.018,.057,.107,.049);
    tube("gut",gut,[[-.018,-.121,-.01],[-.048,-.254,.015],[-.026,-.38,.020],[.031,-.45,.016],[.047,-.50,.005]],.037);
    tube("gut",mat(0xe7ad74),[[.047,-.5,.005],[-.028,-.56,.015],[.032,-.60,.020],[-.027,-.70,0],[0,-.84,-.02],[0,-.895,-.002]],.018,31);
    const neural=mat(0xdcb96b),renal=mat(0x90b192),gonad=mat(0xce8c79),blood=mat(0xb96762);
    const dors=[[0,-.83,.037],[0,-.65,.076],[0,-.43,.090],[0,-.20,.104],[0,.02,.098],[0,.22,.13],[0,.43,.108]];
    tube("heart",blood,dors,.008,33);
    for(let j=1;j<6;j++){const y=-.80+.116*j;ball("heart",blood,0,y,.063+.041*(y+.8)/.70,.012,.057,.011);}
    const vent=[[0,.46,-.024],[0,.30,-.05],[0,.14,-.079],[0,-.033,-.053],[0,-.22,-.064],[0,-.42,-.058],[0,-.61,-.056],[0,-.80,-.037]];
    tube("nerves",neural,vent,.006,27);
    for(const i of [1,2,3,4,5,6]){let [x,y,z]=vent[i];ball("nerves",neural,x,y,z,.014,.020,.011);}
    for(const s of [-1,1]){
      ball("nerves",neural,s*.030,.496,.066,.047,.037,.037);
      tube("nerves",neural,[[s*.038,.5,.065],[s*.061,.485,.044],[s*.051,.454,.006],[0,.46,-.024]],.0078,11);
      tube("nerves",neural,[[s*.047,.50,.062],[s*.074,.50,.070],[s*.1,.49,.065]],.009,9);
      for(let j=1;j<7;j++){let [x,y,z]=vent[j];tube("nerves",neural,[[x,y,z],[s*.030,y+.006,z],[s*.059,y-.013,z+.010]],.0035,7,4);}
      for(let j=0;j<3;j++){const path=[[.047,-.50,.005]];
        for(let k=0;k<20;k++){const t=k/19,w=t*12+j*1.7;path.push([s*(.046+.017*Math.cos(w)),-.48+.31*t+.021*Math.sin(w),-.009+.025*Math.sin(w*.72+j)]);}
        tube("tubules",renal,path,.004,30,5);}
      tube("male",gonad,[[s*.014,-.343,.040],[s*.048,-.41,.035],[s*.060,-.52,.024],[s*.046,-.62,.006],[s*.027,-.68,-.010],[0,-.75,-.006]],.0055,21);
      ball("male",gonad,s*.042,-.611,.010,.012,.038,.012);}
    ball("male",gonad,0,-.33,.044,.042,.049,.026);
    tube("male",gonad,[[0,-.75,-.006],[.017,-.79,.006],[.010,-.84,.004],[0,-.882,-.008]],.008,14);
    return {outer,inner,center:[0,.10,0],radius:2.45};
  }
  const description="张翅的雄性成虫。沿前后翅的黑脉和双列浅斑观察轮廓，翻转标本可见较淡的后翅腹面、短前足与盘卷的喙。";
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.monarch={name:"帝王斑蝶",latin:"Danaus plexippus",category:"昆虫 · 鳞翅目",habitat:"成虫在草地、林缘和花园等多花环境活动，幼虫主要以乳草类寄主为食。",description,summary:description,
    note:"雄性成虫的翅面取自法国图卢兹博物馆同一标本的背、腹面照片，按翅缘标志点配准到独立的弯曲翅膜，并镜像复用一侧的斑纹。摄影 Didier Descouens，纹理改编按 CC BY-SA 4.0 分发。翅的弯曲、身体和内脏为教学重建。内部颜色用于辨识，体内结构的比例和走向为鳞翅目成虫示意。",view:{azimuth:.05,elevation:.08},parts,build,
    sources:[{title:"弗吉尼亚理工大学 / Maureen Saverot · 帝王斑蝶馆藏三维标本",url:"https://sketchfab.com/3d-models/monarch-butterfly-3a5fc9a496cb402297ffdb6700d2ab60"},
      {title:"北卡罗来纳州立大学 · 昆虫背血管",url:"https://genent.cals.ncsu.edu/bug-bytes/circulatory-system/"},{title:"蛱蝶科成虫精巢比较解剖与显微观察",url:"https://www.sciencedirect.com/science/article/abs/pii/S0968432817304018"},{title:"Didier Descouens / Muséum de Toulouse · 雄性标本背面，CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_dos.jpg"},{title:"Didier Descouens / Muséum de Toulouse · 同一标本腹面，CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_ventre.jpg"},{title:"美国鱼类与野生动物管理局 · 帝王斑蝶",url:"https://www.fws.gov/species/monarch-danaus-plexippus"},{title:"美国鱼类与野生动物管理局 · 物种状况评估与成虫图版",url:"https://www.fws.gov/sites/default/files/documents/2025-01/ssa_monarch-butterfly_2024.pdf"},{title:"加拿大环境与气候变化部 · 成虫辨识与雌雄特征",url:"https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/management-plans/monarch-2016.html"},{title:"北卡罗来纳州立大学 · 昆虫消化系统",url:"https://genent.cals.ncsu.edu/bug-bytes/digestive-system/"}]};
})();
