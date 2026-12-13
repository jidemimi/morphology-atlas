/* Asterias rubens. Original five-sector body wall and ambulacral anatomy. */
(() => {
  'use strict';
  const parts=[
    ['rectum','短肠与直肠盲囊','Intestine and rectal caeca','消化','中央盘内，短肠自幽门胃向背口面上行，末端在盘背近中央开口。','短肠和直肠盲囊处在消化道末段，肛门与口分别开在身体的两面。','侧向剖视中央盘，沿短肠追向盘背的小肛门；两旁是成对、分叶的直肠盲囊。'],
    ['nerves','围口神经环与辐神经索','Circumoral nerve ring and radial nerve cords','神经','神经环环绕中央口；每条腕口面的步带沟内有一条辐神经索。','神经环和辐神经索协调管足及各腕运动。','从口面找浅金色环与五条长索；邻近的青绿色管道属于水管系统。'],
    ['papulae','皮鳃','Dermal branchiae','气体交换与排泄','薄壁小突起成簇伸出背口侧骨片间的体壁。','皮鳃内腔与体腔相通。气体和氨等小分子可经薄壁与海水交换，管足也有交换作用。','放大腕背，寻找硬棘旁成簇的短软突。仅画出代表性簇，尺寸适当放大。'],
    ['body','中央盘与腕','Disc and rays','体壁与支持','中央盘较小，多数个体有五条粗壮、向末端收细的腕。背口面隆起，口面朝向基底。','体壁内的钙质骨片与可变硬度结缔组织共同支撑身体。','先找小中央盘，从背口面沿五条腕的脊部向腕端移动，再翻转整只海星。'],
    ['spines','体表棘','Aboral spines','支持与防护','粗糙背口面及腕侧可见许多短棘，部分沿腕的中线排列。','棘由骨片支持，构成体表防护结构。','留意隆起的浅色棘尖，比较其与簇生皮鳃的质感。微小叉棘省略。'],
    ['madreporite','筛板','Madreporite','水管系统','位于中央盘背口面，偏离正中，处在相邻两腕之间。','筛板的微孔与石管相通，是水管系统与外界联系的一处入口。','在盘背寻找一枚浅米色的有沟小板，数一数它与相邻两腕的位置关系。'],
    ['feet','步带沟与管足','Ambulacral grooves and tube feet','运动与摄食','每条腕的口面中央有一条纵沟，管足在沟内按四列、两侧各两列交错排列。','管足在水管系统驱动下伸缩、附着和牵拉，参与运动和处理食物。','翻到口面，沿中央口向外追踪五条纵沟。较近腕基部的管足容易区分行列。'],
    ['stomachs','贲门胃与幽门胃','Cardiac and pyloric stomachs','消化','较大的贲门胃在中央盘口侧，较小的幽门胃位于其背口侧。','贲门胃可通过口外翻，在猎物体外开始消化。幽门胃经导管连到各腕内的幽门盲囊。','从侧面辨认上下两个相接的部分，再找到进入腕内的成对消化腺。'],
    ['caeca','幽门盲囊','Pyloric caeca','消化','每条腕内有一对分叶的幽门盲囊，贴近背口侧体壁。','参与分泌消化物质、吸收和储存营养。','切换到内部，数出五对呈羽状分支的腺体，留意一条腕内两支平行的走向。'],
    ['vascular','环水管、辐水管与管足囊','Water-vascular canals and ampullae','水管系统','环水管绕口一周，每条腕内的辐水管沿口侧中线延伸。管足囊埋在体内。','管足囊收缩将液体压入管足而使其伸出，肌肉与管内液体配合完成伸缩。','沿青绿色环路进入一条腕，比较内侧管足囊与外侧管足的位置。'],
    ['gonads','生殖腺','Gonads','生殖','每条腕的基部附近有一对生殖腺，位于幽门盲囊的口侧。','产生配子，生殖腺的体积随成熟阶段变化。','在五条腕的近端，寻找位于羽状消化腺下方的浅紫色分叶组织。']
  ].map(([id,name,english,system,location,role,observe])=>({id,name,english,system,location,role,observe}));
  function build(T) {
    const outer=new T.Group(),inner=new T.Group(),tau=2*Math.PI;
    const V=(x,y,z)=>new T.Vector3(x,y,z);
    const color=x=>new T.Color(x),mix=(a,b,t)=>a+(b-a)*t;
    function soft(t) {t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
    function hash(x,y,z) { const n=Math.sin(x*47.31+y*73.37+z*31.73)*43258.79;return n-Math.floor(n); }
    function noise(x,y,z) {
      const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
      const a=soft(x-i),b=soft(y-j),c=soft(z-k);
      const plane=l=>mix(mix(hash(i,j,l),hash(i+1,j,l),a),mix(hash(i,j+1,l),hash(i+1,j+1,l),a),b);
      return mix(plane(k),plane(k+1),c);
    }
    const curve=points=>new T.CatmullRomCurve3(points.map(p=>Array.isArray(p)?V(...p):p));
    function batch() {
      const xyz=[],indices=[],colors=[],uv=[];
      function surface(rows,cols,fn,tint) {
        const start=xyz.length/3;
        for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
          const u=i/rows,v=j/cols,p=fn(u,v);xyz.push(p.x,p.y,p.z);uv.push(u,v);
          if(tint){const c=tint(u,v,p);colors.push(c.r,c.g,c.b);}
        }
        for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
          const a=start+i*(cols+1)+j,b=a+cols+1;indices.push(a,a+1,b,b,a+1,b+1);
        }
      }
      function tube(path,width,steps=24,sides=9){
        const frames=[];let n;
        for(let i=0;i<=steps;i++){
          const t=i/steps,d=path(Math.min(1,t+.0002)).sub(path(Math.max(0,t-.0002))).normalize();
          const ref=n||(Math.abs(d.y)<.87?V(0,1,0):V(1,0,0));
          n=ref.clone().addScaledVector(d,-ref.dot(d)).normalize();
          frames.push([path(t),n,d.clone().cross(n)]);
        }
        surface(steps,sides,(t,v)=>{const [p,a,b]=frames[Math.round(t*steps)],w=width(t);
          return p.clone().addScaledVector(a,w*Math.cos(tau*v)).addScaledVector(b,w*Math.sin(tau*v));});
      }
      function draw(parent,part,hex,opts={}){
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
        const material=new T.MeshStandardMaterial({color:hex,roughness:.57,side:T.DoubleSide,vertexColors:!!colors.length,...opts});
        const mesh=new T.Mesh(g,material);mesh.name=part;mesh.userData.part=part;parent.add(mesh);return mesh;
      }
      return {surface,tube,draw};
    }
    function ellipsoid(target,p,a,b,c,rows=18,cols=26,tint){
      target.surface(rows,cols,(u,v)=>{const phi=.0001+u*(Math.PI-.0002),s=Math.sin(phi);
        return p.clone().addScaledVector(a,s*Math.cos(v*tau)).addScaledVector(b,Math.cos(phi)).addScaledVector(c,s*Math.sin(v*tau));},tint);
    }

    const rays=5,offset=.17,cleft=.2,rootRadius=.434;
    const lengths=[2.13,1.94,2.18,2.04,2.07], bends=[.28,-.21,.12,-.27,.19], lift=[.15,.06,.32,.095,.19];
    const theta=i=>offset+i*tau/rays;
    function frame(i,t){
      // A longer turn with a bounded change in heading prevents the concave edge
      // and adjacent tube feet from turning back through a flexed arm.
      const h=Math.max(0,(t-cleft)/(1-cleft)),q=Math.max(0,(h-.45)/.55),turn=soft(q);
      const curl=[.19,-.05,.03,-.20,.09][i];
      const r=t<cleft?rootRadius*t/cleft:mix(rootRadius,lengths[i],h)-Math.abs(curl)*turn*turn;
      const a=theta(i)+bends[i]*h*h+.091*Math.sin(Math.PI*1.75*h+i)*h+curl*turn;
      const w=t<cleft?r*Math.tan(Math.PI/5):rootRadius*Math.tan(Math.PI/5)*(1-h)**.50*
        (1+(.19+.045*Math.sin(i))*Math.sin(Math.PI*h));
      const y=.005+.030*Math.sin(Math.PI*h*1.6+i)*h+lift[i]*h**3.4+.13*Math.abs(curl)*turn;
      const dTurn=6*q*(1-q)/.55, wave=Math.PI*1.75*h+i;
      const radialSpeed=lengths[i]-rootRadius-2*Math.abs(curl)*turn*dTurn;
      const turnSpeed=2*bends[i]*h+.091*(Math.sin(wave)+h*Math.PI*1.75*Math.cos(wave))+curl*dTurn;
      const heading=a+soft(h/.28)*Math.atan2(r*turnSpeed,radialSpeed);
      return {r,a,w,y,h,heading};
    }
    function rayPoint(i,t,s,top){
      const f=frame(i,t),round=Math.sqrt(Math.max(0,1-s*s));
      const centerBlend=soft((t-.12)/(cleft-.12)),h=f.h, amp=(1-h)**.63;
      const ridges=.018*Math.exp(-10*s*s)+.009*Math.cos(48*t+.6*i)*Math.exp(-18*(Math.abs(s)-.57)**2);
      const rayTop=(.244-.050*h+ridges)*amp*round**.83;
      const rayBottom=-(.138-.035*h)*amp*round+.087*amp*Math.exp(-12*s*s)*round;
      const centralTop=.246-.050*(Math.hypot(f.r,f.w*s)/.5)**2;
      const y=f.y+mix(top?centralTop:-.125,top?rayTop:rayBottom,centerBlend);
      const longitudinal=f.r,lat=f.w*s;
      return V(longitudinal*Math.sin(f.a)+lat*Math.cos(f.heading),y,
        longitudinal*Math.cos(f.a)-lat*Math.sin(f.heading));
    }
    const walls=batch(),spines=batch(),plate=batch(),podium=batch(),groove=batch(),mouth=batch();
    const red=color('#913f31'),orange=color('#c9673c'),pale=color('#d89a63');
    function skin(t,v,p){
      const big=noise(3.8*p.x,3.6*p.z,2.2),fine=noise(24*p.x,23*p.z,10*p.y+4.2);
      return red.clone().lerp(orange,.25+.61*big).lerp(pale,.28*soft((fine-.32)/.58))
        .lerp(color('#874b43'),.34*soft((big-.39)/.44));
    }
    for(let i=0;i<rays;i++){
      walls.surface(80,32,(t,v)=>rayPoint(i,t,v*2-1,true),skin);
      walls.surface(80,32,(t,v)=>rayPoint(i,t,1-v*2,false),(u,v,p)=>color('#d88d57').lerp(color('#eccc92'),.30+.38*noise(13*p.x,9*p.z,5*p.y)));
    }
    const grain=new Uint8Array(256*128*4);
    for(let y=0;y<128;y++)for(let x=0;x<256;x++){
      const irregular=noise(x*.12,y*.16,3);
      const pores=soft((hash(x,y,11)-.62)/.30);
      const net=Math.min(1,Math.abs(Math.sin(y*.49+4*irregular)*Math.sin(x*.23+2*irregular))*3.6);
      const value=.96-.095*net-.11*pores-.055*irregular,k=4*(y*256+x);
      grain.set([Math.round(value*255),Math.round(value*254),Math.round(value*250),255],k);
    }
    const texture=new T.DataTexture(grain,256,128,T.RGBAFormat);
    texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true;
    walls.draw(outer,'body',0xffffff,{map:texture,bumpMap:texture,bumpScale:.007,roughness:.83});
    function raisedSpine(p,r,height,lean,normal=V(0,1,0)){
      const side=V(0,0,1).cross(normal).normalize(),across=normal.clone().cross(side);
      spines.surface(5,7,(u,v)=>{
        const w=[1.23,1,.71,.66,.43,.012][Math.round(u*5)]*r;
        return p.clone().addScaledVector(side,w*Math.cos(v*tau)+lean*u)
          .addScaledVector(across,w*.87*Math.sin(v*tau)).addScaledVector(normal,height*u-.005);
      },u=>color('#b98159').lerp(color('#ecd29e'),.18+.71*u));
    }
    for(let i=0;i<rays;i++){
      for(const row of [-2,-1,0,1,2]){
        const n=row===0?25:22;
        for(let j=0;j<n;j++){
          const seed=hash(i+4,j+7,row+4),t=.18+.78*(j+.5+.40*(seed-.5))/n;
          const s=.31*row+(seed-.5)*.16;
          const p=rayPoint(i,t,s,true),w=(1-frame(i,t).h)**.45;
          const longitudinal=rayPoint(i,t+.0003,s,true).sub(p);
          const lateral=rayPoint(i,t,s+.0003,true).sub(p);
          const normal=longitudinal.cross(lateral).normalize();if(normal.y<0)normal.negate();
          raisedSpine(p,(.015+.010*seed)*w,(.029+.025*seed)*w,(seed-.5)*.018,normal);
        }
      }
      for(let j=0;j<17;j++){
        const t=.052+.14*hash(i+2,j,32),s=1.8*(hash(j,5,i)-.5),p=rayPoint(i,t,s,true);
        raisedSpine(p,.011+.005*hash(i,j,22),.022+.010*hash(j,11,i),.002);
      }
      for(const q of [-1,1]){
        const side=.51*q;
        groove.tube(t=>rayPoint(i,.19+.78*t,side,false),t=>(.015-.012*t),32,7);
        for(let j=0;j<19;j++){
          const t=.23+.71*(j+.4)/19,p=rayPoint(i,t,q*.60,false),w=(1-frame(i,t).h)**.50;
          groove.tube(v=>p.clone().add(V(.015*q*w*v,-.034*w*v,.008*v)),v=>.013*w*(1-.82*v),4,5);
        }
      }
      for(let row=0;row<4;row++){
        const s=[-.35,-.14,.14,.35][row],n=21;
        for(let j=0;j<n;j++){
          const t=.222+.737*(j+(row===0||row===3?.65:.20))/n;
          const base=rayPoint(i,t,s,false),f=frame(i,t),w=(1-f.h)**.45,seed=hash(i,j,row);
          const height=(.10+.095*seed)*w,r=(.019+.004*seed)*w;
          podium.surface(8,8,(u,v)=>{
            const rad=[.78,.91,.74,.68,.68,.88,1.56,1.35,.016][Math.round(u*8)]*r;
            return base.clone().add(V(rad*Math.cos(tau*v)+.024*w*u*u*Math.sin(f.a+seed),
              .011*w*(1-u)**3-height*Math.min(1,u*1.13),rad*Math.sin(tau*v)+.019*w*u*u*Math.cos(f.a+seed)));
          },u=>color('#ca8555').lerp(color('#f0d5a0'),.37+.57*u));
        }
      }
    }
    groove.draw(outer,'feet',0xd7a274);podium.draw(outer,'feet',0xffffff);
    spines.draw(outer,'spines',0xffffff,{roughness:.85});
    const diskCenter=rayPoint(0,.094,.92,true);
    plate.surface(17,58,(u,v)=>{
      const phi=.001+u*(Math.PI-.002),a=tau*v,s=Math.sin(phi);
      return diskCenter.clone().add(V(.070*s*Math.cos(a),.010+.025*Math.cos(phi)+.002*Math.sin(15*a+3*s)*s,.059*s*Math.sin(a)));
    },(u,v)=>color('#ead595').lerp(color('#b09059'),.15+.35*(.5+.5*Math.sin(17*tau*v+5*Math.sin(Math.PI*u)))));
    plate.draw(outer,'madreporite',0xffffff);
    mouth.surface(7,40,(u,v)=>{
      const a=v*tau,r=.012+.079*u;
      return V(r*Math.sin(a),-.115-.03*u+.010*Math.sin(5*a)*u,r*Math.cos(a));
    },u=>color('#89543d').lerp(color('#e2ae72'),u));
    mouth.draw(outer,'feet',0xffffff);

    const stomach=batch(),caeca=batch(),gonads=batch(),canals=batch(),ampullae=batch();
    for(const upper of [false,true]){
      stomach.surface(30,55,(u,v)=>{
        const a=tau*v,phi=.0001+u*(Math.PI-.0002),s=Math.sin(phi);
        const r=(upper?.205:.348)*s**.79*(1+(upper?.08:.15)*Math.cos(5*(a-offset)))
          *(1+.035*Math.sin(11*a+3*Math.sin(2*phi)));
        return V(r*Math.sin(a),(upper?.112:.012)+Math.cos(phi)*(upper?.060:.088),r*Math.cos(a));
      },(u,v)=>color(upper?'#ca9063':'#bb7061').lerp(color('#e6b58c'),.18+.31*(.5+.5*Math.sin(tau*v*10+4*Math.sin(Math.PI*u)))));
    }
    function inRay(i,t,s,fraction){
      const p=rayPoint(i,t,s,false);const q=rayPoint(i,t,s,true);
      return p.lerp(q,fraction);
    }
    for(let i=0;i<rays;i++){
      for(const sign of [-1,1]){
        caeca.tube(u=>inRay(i,.085+.76*u,sign*(.18+.19*soft(u/.22)),.71),
          u=>.024*(1-.78*u),35,8);
        for(let j=0;j<21;j++)for(const side of [-1,1]){
          const t=.20+.63*(j+.5)/21,root=.34*sign;
          const base=inRay(i,t,root,.72),leaf=inRay(i,t+.019,root+side*(.21+.07*Math.sin(Math.PI*j/21)),.69);
          const d=leaf.clone().sub(base),thick=.018*(1-frame(i,t).h)**.4,lat=V(Math.sin(theta(i)),0,Math.cos(theta(i)));
          caeca.surface(7,7,(u,v)=>{const w=thick*Math.sin(Math.PI*u)**.55*(1+.12*Math.cos(4*Math.PI*u));
            return base.clone().addScaledVector(d,u).addScaledVector(lat,w*Math.cos(v*tau)).add(V(0,.82*w*Math.sin(v*tau),0));});
        }
        for(let j=0;j<5;j++){
          const t=.20+.035*j,bas=inRay(i,t,.53*sign,.44),tip=inRay(i,t+.085,.61*sign,.38);
          const d=tip.clone().sub(bas),side=V(Math.cos(theta(i)),0,-Math.sin(theta(i)));
          gonads.surface(12,11,(u,v)=>{
            const w=.026*Math.sin(Math.PI*u)**.63*(1+.13*Math.sin(6*Math.PI*u));
            return bas.clone().addScaledVector(d,u).addScaledVector(side,w*Math.cos(tau*v)).add(V(0,w*Math.sin(tau*v),0));
          });
        }
      }
      canals.tube(t=>inRay(i,.075+.876*t,0,.14),t=>.014*(1-.70*t),42,8);
      for(let j=0;j<19;j++)for(const sign of [-1,1]){
        const t=.245+.66*(j+.5)/19,p=inRay(i,t,.20*sign,.23),f=frame(i,t);
        const r=.022*(1-f.h)**.42;
        ellipsoid(ampullae,p,V(r,0,0),V(0,r*1.5,0),V(0,0,r),7,9);
      }
    }
    canals.tube(t=>V(.165*Math.sin(tau*t),-.056,.165*Math.cos(tau*t)),()=>.016,60,8);
    const stone=curve([diskCenter.clone().add(V(0,-.012,0)),diskCenter.clone().add(V(-.018,-.09,.019)),
      V(.07,.014,.13),V(.082,-.056,.144)]);
    canals.tube(t=>stone.getPointAt(t),t=>.017-.005*t,18,8);
    stomach.draw(inner,'stomachs',0xffffff);caeca.draw(inner,'caeca',0xc59a4d);
    gonads.draw(inner,'gonads',0xb48491);canals.draw(inner,'vascular',0x63a5a0);
    ampullae.draw(inner,'vascular',0x9bbfb3);
    const tailgut=batch(),nerve=batch(),papulae=batch();
    const bowel=curve([[0,.147,0],[.014,.179,-.014],[.029,.209,-.023],[.047,.248,-.026]]);
    tailgut.tube(t=>bowel.getPointAt(t),t=>.021-.010*t,24,12);
    for(const side of [-1,1])for(let j=0;j<5;j++){
      const axis=curve([[.014,.184,-.015],[.02+side*.038,.198,-.016],[.02+side*(.061+.012*j),.198+.004*Math.sin(j),-.045+.020*j]]);
      tailgut.tube(t=>axis.getPointAt(t),t=>.003+.016*Math.sin(Math.PI*t)**.65,17,8);
    }
    tailgut.draw(inner,'rectum',0xb97b83);
    nerve.tube(t=>V(.122*Math.sin(t*tau),-.119,.122*Math.cos(t*tau)),()=>.010,60,7);
    for(let i=0;i<rays;i++){
      nerve.tube(t=>inRay(i,.056+.918*t,0,.026),t=>.010*(1-.74*t),48,7);
      for(let k=0;k<14;k++)for(const sign of [-1,1])for(let n=0;n<4;n++){
        const t=.18+.70*(k+.36*hash(i,k,n))/14,s=sign*(.45+.10*hash(k,i,n)),p=rayPoint(i,t,s,true);
        const size=.018+.015*hash(i,n,k);
        papulae.surface(7,7,(u,v)=>{const r=size*.29*(1-.16*u)*Math.min(1,3*Math.sqrt(1-u));
          return p.clone().add(V(r*Math.cos(tau*v)+.22*size*u,.84*size*u,r*Math.sin(tau*v)));});
      }
    }
    nerve.draw(inner,'nerves',0xdcc181);papulae.draw(outer,'papulae',0xdfaa76,{roughness:.48});
    return {outer,inner,center:[0,.04,0],radius:2.43};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.starfish={name:'普通海星',english:'Common starfish',latin:'Asterias rubens',category:'棘皮动物 · 海星纲',
    habitat:'生活在东北大西洋等温带海域的海底，可见于岩石、砾石及软底生境。',
    summary:'五条腕从小中央盘伸出。背口面密布短棘，筛板偏在腕间；翻到口面，每条步带沟中排列着四列可伸缩的管足。',
    note:'以常见五腕成体为示意。棘、管足和腺体分支的数量经过缩减，橙褐色代表常见体色之一。',
    sources:[{title:"squireM / 阿伯丁大学博士项目 · 普通海星馆藏摄影测量",url:"https://sketchfab.com/3d-models/common-starfish-asterias-rubens-3012a411f18d46f59cd2646ea41e99d7"},
      {title:'英国海洋生物协会 MarLIN · 普通海星',url:'https://www.marlin.ac.uk/species/detail/1194'},
      {title:'澳大利亚博物馆 · 普通海星消化道结构与功能',url:'https://journals.australian.museum/media/Uploads/Journals/17583/356.pdf'},
      {title:'Journal of Anatomy · 普通海星体壁与腕横切面',url:'https://doi.org/10.1111/joa.12646'},
      {title:'普通海星解剖图 · 腕内生殖腺与成对幽门盲囊',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10952978/'},
      {title:'挪威海洋研究所 · 海星与水管系统',url:'https://www.hi.no/en/hi/temasider/species/sea-stars-asteroidea'}],
    view:{azimuth:.13,elevation:.91},parts,build};
})();
