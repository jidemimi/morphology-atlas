/* Original adult seven-spot ladybird, resting with the elytra closed. */
(()=>{
  'use strict';
  const records=[
    ['head','头壳','体表','头位于前胸之前，后部从背面看被前胸背板部分遮住。','保护脑部并承载眼、触角和口器。','斜向前看，在黑色头壳和两侧复眼之间辨认浅色小斑。'],
    ['eyes','复眼','感觉','黑色头壳的左右两侧，邻近触角根部。','多个小眼共同接收视觉信息。','放大头部观察弧形眼面，细微的点阵用于示意小眼表面。'],
    ['antennae','触角','感觉','从两侧复眼内前方伸出，末端逐渐呈棒状。','感知气味、接触等环境线索。','从细的基节向前追踪，注意末端若干节形成略宽的棒部。'],
    ['mouth','上颚与颚须','摄食','位于头的前下方，成对上颚周围可见颚须。','上颚咬合猎物，颚须协助感知食物。','从腹面观看弯曲上颚和末节较宽的短须。成虫可捕食蚜虫。'],
    ['pronotum','前胸背板','胸部','位于头后、红色鞘翅之前。','覆盖保护前胸，前胸腹侧着生前足。','黑色背板两个前外角各有浅色斑，与鞘翅基部靠近中缝的浅色小斑分开。'],
    ['elytra','七斑鞘翅','翅与保护','左右两枚硬化前翅从中胸伸出，静止时沿背侧中缝合拢。','保护折叠的后翅和腹部。','从背面数：近基部的一斑横跨中缝，左右各另有三斑，共七斑；斑纹大小在个体间可变。'],
    ['legs','三对步足','运动','前、中、后足各着生于相应胸节，均有左右一对。','行走和攀附时以跗节和爪接触基质。','翻至腹面，顺着腿节、胫节找到末端扩宽的跗节和一对小爪。'],
    ['abdomen','胸腹面与腹板','体表','胸腹板位于足基之间，腹部腹板在它们之后。','体壁保护内脏并提供肌肉附着位置。','翻到腹面，比较胸部三个足基位置和后方一列黑褐色腹板。'],
    ['hindwings','折叠的膜质后翅','飞行','后翅连到后胸，静止时折叠收藏在鞘翅下。','展开后产生飞行动力，柔性翼脉允许长翅折入短鞘翅下方。','内部模式可见左右琥珀色薄片。图中将折回的层略微错开，便于辨认折痕。'],
    ['flightMuscles','胸部飞行肌','运动','后胸内部、后翅基部的内侧。','胸内肌群改变胸部形态并传递力量，使后翅振动。','观察两侧成束肌肉，比较它们与背面的后翅基部及腹侧足基的位置。'],
    ['brain','脑与腹神经索','神经','脑位于头壳内；神经联系绕过食道向下，腹神经索沿身体腹侧延伸。','整合感觉信号并协调运动。','自复眼内侧的脑叶向下观察绕食道的连接，再寻腹侧的神经节。'],
    ['foregut','食道与前肠','消化','由口部穿过头胸，向后与中肠相连。','输送食物，前肠部分参与暂存和处理食物。','由上颚内侧开始，寻找通过胸部中央的浅褐色细管。'],
    ['midgut','中肠','消化','接续前肠，在腹腔中向后弯曲。','承担主要的消化与营养吸收。','沿橙褐色肠段观察弯曲和折返，并找出和细后肠连接的位置。'],
    ['hindgut','后肠与直肠','消化','连接中肠和腹部末端的肛门。','参与水和盐的回收，并将残余物排出。','从中肠后端沿较细的管道追至末端较宽的直肠。'],
    ['tubules','马氏管','排泄','细管由中、后肠交界附近伸出，在腹腔内盘曲。','参与排泄和调节体液离子及水分。','旋转浅黄色细管和肠道，区分多个细长分支与较粗的消化管。'],
    ['dorsalVessel','背血管','循环','位于腹部背侧正中线附近，向前延至胸部。','推动血淋巴在开放式循环系统内流动。','从背面找出肠道上方沿前后方向走行的细管。'],
    ['tracheae','气管干与分支','呼吸','气管干在身体两侧延伸，并从局部向内分支。','将氧输送至组织并排出二氧化碳。','只选绘部分主干和分支；从侧面区分它们与腹侧的神经索。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),groups={};
    for(const [i,[id]] of records.entries()){const node=new T.Group();node.userData.part=id;(i<8?outer:inner).add(node);groups[id]=node;}
    const P=(x,y,z)=>new T.Vector3(x,y,z),tau=2*Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
    const materials=new Map(),sphere=new T.SphereGeometry(1,28,18);
    const material=(color,roughness=.54)=>{
      const key=color+':'+roughness;
      if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide}));
      return materials.get(key);
    };
    function mesh(id,g,m){const o=new T.Mesh(g,m);groups[id].add(o);return o;}
    function ell(id,c,x,y,z,rx,ry,rz,rough=.52){
      const o=mesh(id,sphere,material(c,rough));o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o;
    }
    function geometry(pos,indices,uv,col){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices);
      if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));
      g.computeVertexNormals();return g;
    }
    function cord(id,c,points,radii,segments=24,sides=10,rough=.56){
      const path=new T.CatmullRomCurve3(points.map(p=>P(...p)),false,'centripetal'),frame=path.computeFrenetFrames(segments,false),pos=[],ix=[];
      for(let i=0;i<=segments;i++){
        const t=i/segments,p=path.getPointAt(t),f=t*(radii.length-1),k=Math.min(radii.length-2,Math.floor(f)),r=mix(radii[k],radii[k+1],f-k);
        for(let j=0;j<sides;j++){
          const a=tau*j/sides;pos.push(...p.clone().addScaledVector(frame.normals[i],r*Math.cos(a)).addScaledVector(frame.binormals[i],r*Math.sin(a)).toArray());
          if(i<segments){const q=i*sides+j,l=i*sides+(j+1)%sides;ix.push(q,l,q+sides,l,l+sides,q+sides);}
        }
      }
      for(let j=1;j<sides-1;j++){ix.push(0,j+1,j);const s=segments*sides;ix.push(s,s+j,s+j+1);}
      return mesh(id,geometry(pos,ix),material(c,rough));
    }
    function closedPanel(id,n,m,at,mat,flip=false){
      const pos=[],ix=[],uv=[],col=[],stride=m+1,h=(n+1)*stride;
      for(let layer=0;layer<=1;layer++)for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
        const u=i/n,v=j/m,point=at(u,v,layer);
        pos.push(...point);uv.push(u,v);const k=layer?.56:1;col.push(k,k,k);
      }
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const a=i*stride+j,b=a+stride;
        ix.push(a,a+1,b,b,a+1,b+1,h+a,h+b,h+a+1,h+b,h+b+1,h+a+1);
      }
      const rim=(a,b)=>ix.push(a,b,a+h,a+h,b,b+h);
      for(let i=0;i<n;i++){rim(i*stride,(i+1)*stride);rim((i+1)*stride+m,i*stride+m);}
      for(let j=0;j<m;j++){rim(j+1,j);rim(n*stride+j,n*stride+j+1);}
      if(flip)for(let i=0;i<ix.length;i+=3)[ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]];
      return mesh(id,geometry(pos,ix,uv,col),mat);
    }
    const profile=[[-.79,.62,.38],[-.66,.76,.54],[-.40,.90,.72],[.00,.995,.82],[.36,.995,.80],
      [.74,.90,.69],[1.04,.74,.53],[1.28,.52,.34],[1.44,.284,.16],[1.50,.14,.071],[1.525,.018,.013]];
    function shape(x){
      let i=0;while(i<profile.length-2&&x>profile[i+1][0])i++;
      const a=profile[i],b=profile[i+1],lo=profile[Math.max(0,i-1)],hi=profile[Math.min(profile.length-1,i+2)];
      const dx=b[0]-a[0],t=clamp((x-a[0])/dx);
      return [1,2].map(k=>(2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*dx*(b[k]-lo[k])/(b[0]-lo[0])
        +(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*dx*(hi[k]-a[k])/(hi[0]-a[0]));
    }
    function shellAt(u,v,s,layer){
      const a=(Math.PI*.52)*v,sa=Math.sin(a),x=mix(-.79+.095*sa,1.525,u),[w,h]=shape(x);
      const t=layer?.034:0,base=-.04+.025*Math.sin(Math.PI*u);
      const shoulder=.057*Math.exp(-(((u-.17)/.14)**2+((v-.49)/.23)**2));
      const seam=.018*Math.exp(-v*48)*Math.sin(Math.PI*u)**.5;
      const flange=.044*Math.exp(-(((v-.92)/.064)**2))*Math.sin(Math.PI*u)**.55;
      return [x,base+(h+shoulder-t)*Math.cos(a)-seam,
        s*(.002+(Math.max(.009,w-t)+shoulder+flange)*sa)];
    }
    function pigment(){
      const w=680,h=288,raw=new Uint8Array(w*h*4),relief=new Uint8Array(w*h*4);
      const spots=[[-.54,0,.192],[-.29,.723,.162],[.321,.385,.208],[.91,.565,.155]];
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const u=i/(w-1),v=j/(h-1),[x,,z]=shellAt(u,v,1,0);
        let ink=0;
        for(const [cx,cz,r] of spots){
          const dx=(x-cx)/(r*1.02),dz=(z-cz)/(r*.92),angle=Math.atan2(dz,dx);
          const rad=Math.hypot(dx,dz)*(1+.036*Math.cos(3*angle+cx)+.018*Math.sin(4*angle-cz));
          ink=Math.max(ink,clamp((1-rad)/.055));
        }
        const cream=clamp((1-Math.hypot((x+.675)/.113,(z-.205)/.128))/.09);
        const margin=clamp((v-.942)/.055)*.50,grain=(Math.sin(17*i+53*j)*1500)%1;
        const col=Math.floor(u*89),row=Math.floor(v*39),jitter=.12*Math.sin(col*68.37+row*19.12);
        const puncture=clamp(1-Math.hypot((u*89)%1-.5-jitter,(v*39)%1-.5+.83*jitter)/.22);
        const flush=8*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+3*Math.sin(x*13+v*9);
        const base=[169+19*Math.cos(2.2*x)+13*(1-v)+flush,43+17*(1-v)+.8*flush,19+8*Math.sin(4*x)];
        const idx=(j*w+i)*4;
        for(let k=0;k<3;k++)raw[idx+k]=clamp(mix(mix(mix(base[k],[16,16,17][k],ink),[226,216,184][k],cream),[67,34,25][k],margin)+grain*3-puncture**4*8,0,255);
        raw[idx+3]=255;
        const cuticle=Math.round(237-117*puncture**1.3+6*grain);
        relief.set([cuticle,cuticle,cuticle,255],idx);
      }
      const color=new T.DataTexture(raw,w,h),height=new T.DataTexture(relief,w,h);
      color.colorSpace=T.SRGBColorSpace;
      for(const t of [color,height]){t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;}
      return {color,height};
    }
    const plates=pigment();
    const enamel=new T.MeshPhysicalMaterial({map:plates.color,bumpMap:plates.height,bumpScale:.0032,
      vertexColors:true,roughness:.38,clearcoat:.24,clearcoatRoughness:.37,side:T.DoubleSide});
    for(const s of [-1,1]){
      closedPanel('elytra',58,38,(u,v,l)=>shellAt(u,v,s,l),enamel,s<0);
    }
    // Pronotum is a separate transversely wide shield with paired pale anterolateral patches.
    const shieldTexture=()=>{
      const w=384,h=240,raw=new Uint8Array(w*h*4);
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const u=i/(w-1),v=j/(h-1)*2-1;
        const q=Math.abs(v),d=Math.hypot((u-.25-.14*q+.10*q*q)/.41,(q-.85-.05*Math.cos(5*u))/.34);
        const pale=clamp((1-d)/.075),grain=(Math.sin(i*53+j*23)*1437)%1;
        const n=(j*w+i)*4;for(let k=0;k<3;k++)raw[n+k]=mix([22,25,24][k],[227,222,199][k],pale)+grain*5;raw[n+3]=255;
      }
      const t=new T.DataTexture(raw,w,h);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;
    };
    closedPanel('pronotum',27,46,(u,v,l)=>{
      const a=(v*2-1)*1.57,sa=Math.sin(a),flank=Math.abs(sa);
      // The front margin is concave above the head; its pale corners project to either side.
      const z=sa*(.584+.191*u),fore=-1.282-.125*Math.sin(Math.PI*.77*flank)**3+.064*flank**8;
      const x=mix(fore,-.76+.100*sa*sa,u);
      return [x,-.043+(.29+.135*u+.07*Math.sin(Math.PI*u))*(1-.72*sa*sa)-(l?.095:0),z*(l?.966:1)];
    },new T.MeshStandardMaterial({map:shieldTexture(),vertexColors:true,roughness:.35,side:T.DoubleSide}));
    // A small scutellum fills the triangular notch between the elytral bases.
    closedPanel('pronotum',12,12,(u,v,l)=>{
      const side=2*v-1;
      const p=shellAt(.004+.045*u,.065*(1-u)*Math.abs(side),side<0?-1:1,0);
      return [p[0],p[1]+.005+.003*Math.sin(Math.PI*u)-(l?.012:0),p[2]];
    },material(0x282820,.39));
    const headGeo=new T.SphereGeometry(1,84,48),headBase=new T.Color(0x202423),paleHead=new T.Color(0xd5cfb8);
    const verts=headGeo.attributes.position,col=[];
    for(let i=0;i<verts.count;i++){
      const x=verts.getX(i),y=verts.getY(i),z=Math.abs(verts.getZ(i));
      const d=Math.hypot((x+.54+.09*z)/.24,(z-.51)/.21);
      const color=headBase.clone().lerp(paleHead,y>0?clamp((1.09-d)/.19):0);
      col.push(color.r,color.g,color.b);
    }
    headGeo.setAttribute('color',new T.Float32BufferAttribute(col,3));
    const headMesh=mesh('head',headGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.41}));
    headMesh.position.set(-1.253,.005,0);headMesh.scale.set(.335,.176,.411);
    closedPanel('head',15,22,(u,v,l)=>{
      const side=2*v-1,z=.221*side*(.84+.16*u);
      return [mix(-1.594+.060*side*side,-1.449+.018*side*side,u),
        -.017+.090*u+.028*(1-side*side)-(l?.038:0),z];
    },material(0x252724,.44));
    ell('abdomen',0x282622,-.62,-.094,0,.687,.173,.68,.51);
    // The ventral plates follow the changing shell width and turn up at its rim.
    // The lateral wall behind the last pair of legs closes the otherwise empty skirt.
    for(const s of [-1,1]){
      closedPanel('abdomen',56,18,(u,v,l)=>{
        const [x,y,z]=shellAt(.009+.986*u,1,s,0),h=shape(x)[1],a=v*Math.PI*.50;
        const depth=(.033+.119*h)*Math.sin(a)**.82+.022*Math.sin(Math.PI*u);
        return [x,y+(.010+.014*l)-depth,z*(.969-.020*l)*Math.cos(a)];
      },material(0x362920,.54),s<0);
    }
    for(let i=0;i<6;i++){
      const x=-.03+i*.235,[width]=shape(x);
      ell('abdomen',i%2?0x332c24:0x292926,x,-.096+.044*(i/5)**2,0,.274-i*.016,.174-i*.015,width*.86,.48);
    }
    for(const s of [-1,1]){
      const center=P(-1.351,.065,s*.343);
      ell('eyes',0x222524,center.x,center.y,center.z,.144,.099,.078,.27);
      for(let row=0;row<5;row++)for(let j=0;j<9;j++){
        const x=(j-4+.5*(row%2))*.020,y=(row-2)*.023,k=1-(x/.143)**2-(y/.105)**2;
        if(k>.07)ell('eyes',0x363634,center.x+x,center.y+y,center.z+s*.076*Math.sqrt(k),.008,.008,.004,.3);
      }
      const ax=[[-1.473,-.005,s*.27],[-1.583,.019,s*.35],[-1.617,.073,s*.48],[-1.711,.081,s*.557],[-1.797,.089,s*.614]];
      cord('antennae',0x483b2a,ax,[.027,.028,.018,.018,.010],20,8);
      const ac=new T.CatmullRomCurve3(ax.map(p=>P(...p)),false,'centripetal');
      for(let j=1;j<10;j++){const t=.25+j*.073,p=ac.getPointAt(t),r=j>=7?.031+(j-7)*.003:.022;
        const o=ell('antennae',j>=7?0x403226:0x674d35,p.x,p.y,p.z,r*1.10,r*.74,r*.89,.5);o.rotation.y=s*.42;}
      const mand=[[-1.47,-.075,s*.153],[-1.555,-.107,s*.155],[-1.609,-.122,s*.106],[-1.628,-.115,s*.059]];
      cord('mouth',0x5f432d,mand,[.052,.049,.029,.005],14,9);
      cord('mouth',0x4a3827,[[-1.416,-.095,s*.225],[-1.522,-.154,s*.275],[-1.601,-.143,s*.305],[-1.694,-.133,s*.313]],[.024,.027,.021,.049],15,9);
      // Coxa, femur, tibia and adhesive tarsal lobes remain visible from the underside.
      for(let leg=0;leg<3;leg++){
        const chest=[-.99,-.57,-.22][leg],knee=[-1.27,-.49,.33][leg],ankle=[-1.38,-.47,.55][leg];
        const toe=[-1.60,-.55,.81][leg],lateral=[.74,.95,.97][leg];
        ell('legs',0x443b2e,chest,-.16,s*.35,.157,.079,.12);
        cord('legs',0x312c26,[[chest,-.14,s*.37],[mix(chest,knee,.39),-.131,s*lateral*.67],[knee,-.109,s*lateral]],[.075,.104,.050],20,12);
        ell('legs',0x342d22,knee,-.109,s*lateral,.052,.048,.049);
        ell('legs',0x443628,ankle,-.26,s*(lateral+.132),.032,.030,.031);
        cord('legs',0x40362a,[[knee,-.109,s*lateral],[mix(knee,ankle,.55),-.203,s*(lateral+.022)],[ankle,-.26,s*(lateral+.132)]],[.041,.047,.028],16,9);
        cord('legs',0x514232,[[ankle,-.26,s*(lateral+.132)],[mix(ankle,toe,.65),-.281,s*(lateral+.199)],[toe,-.269,s*(lateral+.228)]],[.026,.033,.019],12,8);
        for(let j=0;j<2;j++){const v=.31+j*.32;ell('legs',0x4a3b2b,mix(ankle,toe,v),-.28,s*(lateral+.135+.12*v),.045,.019,.045);}
        for(const sign of [-1,1])cord('legs',0x70533a,[[toe,-.277,s*(lateral+.220)],[toe+sign*.024,-.281,s*(lateral+.254)],[toe+sign*.037,-.255,s*(lateral+.278)]],[.011,.009,.002],6,6);
      }
      const wing=(u,v,layer)=>{
        const x=-.62+1.83*u+.028*Math.sin(Math.PI*v),w=(.055+.25*Math.sin(Math.PI*u)**.70),z=s*(.35+.115*Math.sin(Math.PI*u)+w*(v-.5)*2);
        const y=.226+.135*Math.sin(Math.PI*u)-.101*Math.abs(v-.5)-.071*u+.022*Math.sin(3*Math.PI*u+.4)*(1-v);
        return [x,y-(layer?.015:0),z];
      };
      closedPanel('hindwings',29,8,wing,new T.MeshStandardMaterial({color:0x947e54,vertexColors:true,roughness:.43,side:T.DoubleSide}),s<0);
      for(let row=0;row<3;row++){
        const points=[];
        for(let j=0;j<=7;j++){const u=.04+j*.125,v=clamp(.16+row*.30+.07*Math.sin(Math.PI*u*2+row));const p=wing(u,v,0);p[1]+=.011;points.push(p);}
        cord('hindwings',0x6f6147,points,[.012,.009,.006,.0025],25,7);
      }
      for(const f of [.44,.68]){const a=wing(f,.09,0),b=wing(f+.05,.49,0),c=wing(f-.015,.89,0);for(const p of [a,b,c])p[1]+=.010;cord('hindwings',0xb79d6d,[a,b,c],[.008,.010,.005],9,6);}
      for(let j=0;j<3;j++){
        const f=j/2;const o=ell('flightMuscles',j%2?0xac7352:0xc48b65,-.49+.028*j,.083+.013*j,s*(.22+.102*j),.34-.045*j,.11,.076,.76);o.rotation.z=.22-.17*f;
      }
      ell('brain',0xceba88,-1.275,.046,s*.089,.093,.076,.097);
      cord('brain',0xbda47a,[[-1.27,.045,s*.168],[-1.307,.035,s*.246],[-1.335,.050,s*.302]],[.029,.024,.014],10,8);
      cord('brain',0xc6b185,[[-1.26,.014,s*.094],[-1.263,-.065,s*.086],[-1.203,-.095,s*.043],[-1.103,-.102,0]],[.022,.025,.021,.014],16,8);
      const trunk=[];for(let j=0;j<=10;j++){const x=-.86+j*.192;trunk.push([x,.077+.032*Math.cos(j*.91),s*(.48+.125*Math.sin(j*.35))]);}
      cord('tracheae',0xcebd9a,trunk,[.020,.023,.022,.019,.010],38,8);
      for(let j=1;j<9;j++){const [x,y,z]=trunk[j];
        cord('tracheae',0xd6c7a8,[[x,y,z],[x+.036,y+.109,z-s*.019],[x+.14,y+.137,z-s*.13]],[.013,.013,.0035],11,6);}
      for(let j=0;j<3;j++){
        const loop=[];
        for(let k=0;k<=24;k++){
          const t=k/24,a=t*1.77*Math.PI+j*.42;
          loop.push([.48+.47*Math.sin(Math.PI*t)+.10*Math.sin(a*2),.054+.067*Math.cos(a*2)+j*.041,s*(.035+.40*Math.sin(Math.PI*t)+.056*j*Math.sin(t*Math.PI*.6))]);
        }
        cord('tubules',j%2?0xb99861:0xd6bb76,loop,[.015,.019,.017,.010],42,7);
      }
    }
    cord('brain',0xbdaa7e,[[-1.109,-.100,0],[-.911,-.108,0],[-.64,-.136,0],[-.29,-.127,.006],[.17,-.167,0],[.61,-.137,0],[1.07,-.092,0]],[.024,.033,.028,.021,.017,.015,.006],43,8);
    for(const x of [-.94,-.60,-.30,.06,.39,.69])ell('brain',0xcfb98a,x,-.132,0,.061,.035,.044);
    cord('foregut',0xbb9f76,[[-1.53,-.043,0],[-1.31,-.025,0],[-1.10,-.034,0],[-.80,-.007,0],[-.52,.024,0],[-.24,.041,.055]],[.025,.039,.045,.047,.074,.093],38,12);
    cord('midgut',0xbc8460,[[-.24,.041,.055],[-.02,.085,.113],[.27,.155,.191],[.57,.142,.153],[.63,.098,-.012],[.44,.07,-.207],[.17,.095,-.205],[.078,.113,-.123],[.16,.095,-.014],[.33,.07,.017],[.48,.056,.035]],[.092,.112,.097,.092,.087,.088,.086,.09,.079,.067,.052],76,14);
    cord('hindgut',0xbfa17d,[[.48,.056,.035],[.61,.048,.105],[.77,.097,.183],[.90,.09,.092],[.91,.035,-.043],[.80,.010,-.136],[.77,-.031,-.060],[.88,-.041,.034],[1.025,-.034,.060],[1.19,-.030,.012],[1.35,-.019,0]],[.053,.045,.046,.046,.044,.053,.052,.057,.070,.053,.018],64,12);
    cord('dorsalVessel',0xab7463,[[1.16,.233,0],[.89,.372,0],[.67,.464,0],[.41,.508,0],[.12,.520,0],[-.17,.494,0],[-.47,.393,0],[-.72,.269,0],[-.93,.161,0],[-1.09,.105,0]],[.018,.035,.046,.044,.040,.032,.025,.019,.015,.008],46,10);
    return {outer,inner,center:[0,.13,0],radius:1.99};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.ladybird={name:'七星瓢虫',latin:'Coccinella septempunctata',category:'昆虫纲 · 瓢虫科',habitat:'生活于草地、田间、花园等环境，常在有蚜虫的植物上活动。',
    summary:'静止成虫的两枚红色鞘翅合在背部，跨过中缝的基斑和两侧各三斑构成典型七斑。内部的膜质后翅折叠于鞘翅之下。',
    note:'依据成年七星瓢虫典型斑型绘制。将折叠后翅、气管和马氏管适度加粗，部分肌束、管道分支和体表刻点按观察尺度减数，内部颜色用于辨识。教学网格未按真实昆虫尺寸标定。',
    view:{azimuth:-.54,elevation:.95},parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),
    sources:[{title:"Brian Trepanier · 七星瓢虫成虫三维模型",url:"https://sketchfab.com/3d-models/ladybug-insect-42aab203e4a449e189b9b9960b3689b8"},
      {title:'密歇根大学动物博物馆 · 七星瓢虫的斑型与形态',url:'https://animaldiversity.org/accounts/Coccinella_septempunctata/'},
      {title:'加州大学综合害虫管理项目 · 七星瓢虫的识别特征及食性',url:'https://ipm.ucanr.edu/natural-enemies/sevenspotted-lady-beetle/'},
      {title:'Saito 等 · 七星瓢虫后翅折叠机制',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5465895/'},
      {title:'Bell 等 · 七星瓢虫马氏管的显微 CT 与解剖观察',url:'https://onlinelibrary.wiley.com/doi/10.1155/2012/348348'}],build};
})();
