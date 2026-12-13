(() => {
  "use strict";
  const parts=[
    ["ray","舌状花","边缘小花","花盘边缘，向外伸展的一圈","明亮的舌片组成醒目的外缘，吸引访花动物。普通向日葵的舌状花一般不育。","沿一片黄色舌片追到基部，它属于一朵边缘小花。放大观察舌片的纵褶与顶端浅齿。"],
    ["disk","管状花冠","中央小花","花盘正面，沿相交螺旋线排列","每朵管状花有自己的花冠及生殖器官。花冠基部合生成管，先端有五裂片。","从中心向外比较闭合的花蕾、初开的五裂花冠和伸出柱头的较老小花。"],
    ["anther","聚药雄蕊","雄性器官","开放管状花的花冠筒内","五枚花药沿边缘连成筒，花柱穿过药筒时将花粉推出。","在开放小花中找出环绕花柱的金褐色药筒。放大可辨药筒纵向的接合线。"],
    ["style","花柱与柱头","雌性器官","管状花中心，自子房延伸并穿过药筒","花柱生长使柱头伸出药筒；柱头的两枚分枝展开，能接受花粉。","比较外围分叉、向两侧卷展的柱头与较内一圈尚未展开的花柱。"],
    ["ovary","下位子房","雌性器官","每朵管状花的花冠之下，花托表面之上","子房包围胚珠，发育后形成一颗只有一粒种子的菊果。","移动剖面观察花冠下方纵长的浅色子房。常说的整颗带壳“葵花籽”是一个果实。"],
    ["ovule","胚珠","雌性器官","各枚下位子房的单室之中","每个能育子房通常含一枚胚珠，受精后可发育为种子。","隔离胚珠或调节剖面，找出各枚子房内的单个淡黄色椭圆体。此处展示开花阶段。"],
    ["palea","托片","花序","管状花之间，各贴近一朵小花基部","薄片状托片承托和包围单朵小花的一侧。","从侧面找小花之间的窄尖薄片，再翻到花盘背面比较宽大的总苞片。"],
    ["bracts","总苞片","花序","整个头状花序的背侧及边缘，绿色、多层覆叠","环绕并保护发育中的整个花序。","翻到背面观察三层绿色尖片。基部较宽，并有突起的中脉；尖端向外弯曲。"],
    ["receptacle","花托","花序","花盘主体，连于花梗末端","扩大的花序轴承载众多小花和托片。","转到侧面观察由花梗向上展开的宽盘。剖面显示花托内部及其上方的子房层。"],
    ["leaf","叶片与叶柄","营养器官","花盘下方的茎上","叶片进行光合作用，叶柄将叶片与茎连接。","俯看卵形叶，寻找锯齿状边缘、自叶基向外伸展的主脉和叶柄。"],
    ["stem","茎与花梗","营养器官","花盘背面向下延伸的绿色轴","支撑花序与叶片，通过维管组织运送水分和有机物。","从下向上追踪表面有纵棱的茎，观察顶部花梗怎样弯向花盘背面。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  parts.push(...[
    ["pollen","带刺花粉粒（局部样本）","繁殖","一朵正在散粉的小花药筒顶端","花粉携带雄配子体，经传粉到达柱头。","用单独显示放大三粒样本，旋转观看近球形外壁与表面刺状突起。"],
    ["nectary","盘状蜜腺","分泌","可育小花子房顶端，围绕花柱基部","分泌供访花动物取食的花蜜。","隔离后可见每朵管状花各有自己的小环；中央的孔容花柱穿过。"],
    ["pappus","冠毛鳞片","花萼衍生结构","管状花子房顶端两侧","由花萼演化的细小鳞片在花、幼果阶段可见，成熟时容易脱落。","剖面中找出子房顶部一对细长芒状鳞片，再与小花外侧较宽的托片对照。"],
    ["vascular","花梗维管束","运输","绿色花梗内，沿纵轴排列","木质部向花序供水，韧皮部输送有机物。","横向观察花梗，辨认近环状分布的维管束；内外两色区分束内的木质部与韧皮部。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})));

  function build(T){
    const outer=new T.Group(),inner=new T.Group(),G={};
    for(const p of parts){const g=new T.Group();g.userData.part=p.id;g.name=p.name;
      const projecting=["anther","style","pollen","pappus"].includes(p.id);
      if(projecting)g.userData.surfaceVisible=true;
      (["ovule","nectary","vascular"].includes(p.id)||projecting?inner:outer).add(g);G[p.id]=g;}
    const V=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
    const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.8,side:T.DoubleSide,...extra});
    const C=h=>new T.Color(h),mix=(a,b,f)=>C(a).lerp(C(b),Math.min(1,Math.max(0,f)));
    const tilt=.27,st=Math.sin(tilt),ct=Math.cos(tilt),hy=.32,hz=.05;
    function P(x,y,z){return V(x,hy+y*ct+z*st,hz+z*ct-y*st);}
    const polar=(a,r,z)=>P(Math.cos(a)*r,Math.sin(a)*r,z);
    const face=r=>.253-.17*r*r;
    // Combine tiny flowers into one mesh per anatomical structure. Every ring
    // remains real geometry, including the lumen at the top of each corolla.
    const batches={};
    function batch(id){return batches[id]||(batches[id]={p:[],c:[],ix:[]});}
    function addVertex(b,v,c){b.p.push(v.x,v.y,v.z);b.c.push(c.r,c.g,c.b);return b.p.length/3-1;}
    function quad(b,a,d,e,f){b.ix.push(a,d,e,a,e,f);}
    function grid(id,rows,cols,point,wrap=false){
      const b=batch(id),offset=b.p.length/3;
      for(let j=0;j<=rows;j++)for(let k=0;k<cols;k++){const [v,c]=point(j/rows,k/(wrap?cols:cols-1),j,k);addVertex(b,v,c);}
      for(let j=0;j<rows;j++)for(let k=0;k<(wrap?cols:cols-1);k++){
        const a=offset+j*cols+k,d=offset+j*cols+(k+1)%cols;quad(b,a,d,d+cols,a+cols);}
    }
    // Closed tapered spindle, used for individual ovaries, ovules and styles.
    function pod(id,x,y,z,h,r,base,tip,slender=1,n=7){
      grid(id,6,n,(u,w)=>{const a=tau*w,sw=Math.max(.035,Math.sin(Math.PI*u)**.62);
        return [P(x+r*sw*Math.cos(a),y+r*sw*slender*Math.sin(a),z+u*h),mix(base,tip,.18+.66*u+.12*Math.cos(a*2))];},true);
    }
    function shaft(id,p0,p1,r0,r1,col,n=6){
      const v=p1.clone().sub(p0).normalize(),test=Math.abs(v.y)>.8?V(1,0,0):V(0,1,0),a=v.clone().cross(test).normalize(),b=v.clone().cross(a);
      grid(id,1,n,(u,w)=>[p0.clone().lerp(p1,u).addScaledVector(a,(r0+(r1-r0)*u)*Math.cos(tau*w)).addScaledVector(b,(r0+(r1-r0)*u)*Math.sin(tau*w)),C(col)],true);
    }
    function stemTube(id,points,radius,col){
      const curve=new T.CatmullRomCurve3(points);const o=new T.Mesh(new T.TubeGeometry(curve,Math.max(8,points.length*4),radius,8,false),mat(col));
      o.userData.part=id;G[id].add(o);return o;
    }
    // Longitudinal ridges of a bent peduncle end on the rear of the receptacle.
    const stalk=new T.CatmullRomCurve3([V(-.12,-2.05,-.26),V(-.11,-1.52,-.27),V(-.04,-1.05,-.30),V(.045,-.60,-.35),V(.056,-.16,-.39),P(0,0,-.42)]);
    const frames=stalk.computeFrenetFrames(40,false);
    for(let j=0;j<15;j++){const a=j*tau/15;
      for(const [r,c] of [[.056,0xc3a376],[.066,0xabb877]]){
        const points=Array.from({length:21},(_,k)=>{const t=k/20,i=k*2;
          return stalk.getPointAt(t).addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r);});
        stemTube("vascular",points,.0047,c);}
    }
    grid("stem",40,36,(t,w,j)=>{const a=tau*w,r=(.085+.028*t)*(1+.035*Math.cos(11*a));
      return [stalk.getPointAt(t).addScaledVector(frames.normals[j],Math.cos(a)*r).addScaledVector(frames.binormals[j],Math.sin(a)*r),mix(0x416a35,0x92a656,.44+.28*Math.cos(11*a)+.13*Math.cos(a))];},true);
    for(let i=0;i<105;i++){const t=(i+.5)/105,a=i*2.39996,j=Math.round(t*40),r=.085+.028*t;
      const radial=frames.normals[j].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[j],Math.sin(a));
      const root=stalk.getPointAt(t).addScaledVector(radial,r*(.991+.035*Math.cos(11*a))),tip=root.clone().addScaledVector(radial,.018).addScaledVector(stalk.getTangentAt(t),.023);
      shaft("stem",root,tip,.0018,.0004,0xa6ae80,4);}
    // An ovate, serrate leaf with pair of conspicuous basal lateral ribs.
    function leaf(start,tip,width,twist){
      const direction=tip.clone().sub(start),axis=direction.clone().normalize(),lateral=V(-axis.y,axis.x,0).normalize();
      function pos(t,w){
        const shape=Math.sin(Math.PI*Math.max(.0001,t)**.64)**.79;
        const teeth=1-.069*(.5+.5*Math.cos(t*tau*13+w*.38))**2*Math.abs(w)**4;
        const basalLobes=.20*Math.exp(-((t-.14)**2)/.019)*Math.abs(w)**1.7*shape;
        return start.clone().addScaledVector(direction,t-basalLobes).addScaledVector(lateral,width*w*shape*teeth)
          .add(V(0,-.106*t*t,.11*Math.sin(Math.PI*t)-.087*w*w*shape+twist*w*shape+.036*Math.sin(8*t+twist*6)*w*shape));}
      grid("leaf",68,23,(t,w)=>[pos(t,2*w-1),mix(0x346135,0x779442,.21+.25*Math.sin(t*7+.8)+.20*(1-Math.abs(2*w-1))+.08*Math.cos(2*Math.PI*t*13+.4*(w-.5)))]);
      // Keep small veins attached even at the curled, serrated blade margin.
      const along=(f,g,r)=>stemTube("leaf",Array.from({length:12},(_,i)=>{const t=i/11,v=pos(f(t),g(t));v.z+=r*.32;return v;}),r,0x91ac58);
      along(t=>t,t=>0,.013);
      for(const s of [-1,1]){along(t=>.075+.39*t,t=>s*t*.94,.007);
        for(const t0 of [.23,.37,.51,.65,.76])along(t=>t0+t*(1-t0)*.45,t=>s*t*.95,.004);}
    }
    const a=V(-.42,-1.54,-.18),b=V(.29,-1.11,-.23);
    stemTube("leaf",[V(-.10,-1.68,-.28),V(-.23,-1.61,-.23),a],.030,0x698844);
    stemTube("leaf",[V(-.05,-1.29,-.30),V(.09,-1.23,-.28),b],.030,0x698844);
    leaf(a,V(-1.24,-1.61,.015),.32,-.10);leaf(b,V(1.15,-1.35,-.06),.32,.11);
    // Solid flower head with a pale pith under the insertion of the ovaries.
    const profile=[[0,-.50],[.18,-.46],[.39,-.37],[.65,-.26],[.83,-.20],[.94,-.16],[1.01,-.056],[.985,.028],[.82,.058],[.56,.111],[.26,.148],[0,.158]];
    grid("receptacle",profile.length-1,96,(t,w,j)=>{let [r,z]=profile[j],a=w*tau;
      return [polar(a,r,z),j<=6?mix(0x58763b,0x8b9950,.35+.14*Math.cos(a*21)):mix(0x704e2d,0x927344,.42+.12*Math.cos(a*19))];},true);
    // Imbricated green phyllaries with a raised keel and minute variations in curl.
    for(let ring=0;ring<3;ring++){
      const n=15+ring*4;
      for(let i=0;i<n;i++){const a=tau*(i+.42*ring)/n+.045*Math.sin(i*7+ring),r0=.14+.20*ring,r1=1.10+.115*ring+.065*Math.sin(i*3.45),
        half=.166-.017*ring,z0=-.462+.112*ring,z1=-.128+.026*ring+.066*Math.sin(i*2.91);
        grid("bracts",12,9,(t,u)=>{const w=2*u-1,r=r0+(r1-r0)*t,shape=Math.pow(Math.sin(Math.PI*(.10+.90*t)),.82),angle=a+w*half*shape/Math.max(r,.15);
          const z=z0+(z1-z0)*t-.043*Math.sin(t*Math.PI)+.061*w*w*shape-.022*(1-Math.abs(w))*shape+.043*t*t;
          return [polar(angle,r,z),mix(0x325b36,0x88a74c,.24+.33*(1-Math.abs(w))+.14*Math.sin(Math.PI*t)+.12*Math.cos(i*1.53)+.12*Math.abs(w))];});
      }
    }
    // Ray ligules: five longitudinal pigment/fold tracks, shallow apical teeth
    // and individually curved blades. There is a single peripheral whorl.
    const rays=31;
    for(let i=0;i<rays;i++){const a=tau*i/rays+.052*Math.sin(i*5.71),len=.71+.33*(.5+.5*Math.sin(i*3.73+.4)),half=.184+.038*Math.cos(i*1.88),bow=.166*Math.sin(i*2.74),curl=.226*Math.sin(i*2.4+.7);
      grid("ray",26,25,(t,u)=>{const w=2*u-1,shape=Math.max(.025,Math.sin(Math.PI*(.077+.923*t))**.65),h=half*shape*(.90+.12*t);
        const r=.855+(len+.070)*t+(1-w*w)*.042*t*t-.02*t**5*(.5+.5*Math.cos(w*Math.PI*4)),
          a2=a+(w*h+bow*t*t+.035*Math.sin(t*Math.PI)*Math.cos(i))/r;
        const vein=Math.cos(w*Math.PI*5+.15*Math.sin(t*4)),rolled=.082*w*shape*t*Math.sin(i*2.07+2.4*t);
        const z=.020+.116*Math.sin(t*Math.PI)+curl*t*t+.068*w*w*shape+.008*vein*shape+rolled-.09*t**5;
        const col=mix(0xcd8516,0xffdc3c,.24+.51*t+.08*Math.cos(w*Math.PI*5)**2+.08*(.5+.5*Math.sin(i*4.7)));
        return [polar(a2,r,z),col];});
    }
    // The intermediate annulus presents pollen; older peripheral florets
    // expose bifid stigmas, and the youngest central flowers are still buds.
    const count=456,phi=Math.PI*(3-Math.sqrt(5));
    for(let i=0;i<count;i++){
      const r=.966*Math.sqrt((i+.60)/count),a=i*phi+.12,x=r*Math.cos(a),y=r*Math.sin(a),z=face(r),varn=.5+.5*Math.sin(i*37.31);
      const q=.040+.004*varn,open=Math.min(1,Math.max(0,(r-.39)/.25)),old=r>.80,
        h=.076+.037*open+.012*varn,az=a+varn;
      const base=mix(0x5e6230,0x8c5b24,r).getHex(),top=old?0xb48338:r>.60?0xe9a62e:r>.44?0xb89635:0x88813c;
      const sz=[.29,.49,.72,.95,1,.73,.49],uz=[0,.28,.64,.86,1,.88,.58];
      grid("disk",6,15,(t,w,j)=>{
        const ang=tau*w+az,lobe=(.5+.5*Math.cos(5*(ang-az))),nr=q*sz[j]*(.67+.33*open)*(j>=3?.62+.38*open:1);
        const rad=nr*(j===4?.82+.18*lobe:1),dz=h*uz[j]+(j===4?.035*lobe*(.35+.65*open):0);
        return [P(x+Math.cos(ang)*rad,y+Math.sin(ang)*rad,z+dz),mix(base,top,.12+.73*uz[j]+.12*lobe)];},true);
      if(r<.49){
        pod("disk",x,y,z+.44*h,.078+.018*varn,q*.64,0x59612c,0x929047,1,8);
      }else{
        const za=z+.43*h,ha=.57*h+.024+.014*open;
        grid("anther",3,15,(t,w)=>{const ang=tau*w+az,flute=.5+.5*Math.cos(5*(ang-az)),rad=q*(.39+.072*flute)*(.6+.4*Math.sin(Math.PI*t*.7));
          return [P(x+Math.cos(ang)*rad,y+Math.sin(ang)*rad,za+t*ha),mix(0x853e18,0xeab441,.28+.48*t+.15*flute)];},true);
        const styTop=z+h+(old?.064:.036);
        if(i===233){for(let g=0;g<3;g++){
          const angle=az+g*tau/3,cx=x+.012*Math.cos(angle),cy=y+.012*Math.sin(angle),cz=styTop+.010+(g%2)*.010,gr=.0102;
          const point=(u,v,rad)=>P(cx+rad*Math.sin(Math.PI*u)*Math.cos(tau*v),cy+rad*Math.sin(Math.PI*u)*Math.sin(tau*v),cz+rad*Math.cos(Math.PI*u));
          grid("pollen",15,24,(u,v)=>[point(u,v,gr),mix(0xc88933,0xf0bb53,.50+.21*Math.cos(tau*v*3))],true);
          for(let k=0;k<45;k++){const u=Math.acos(1-2*(k+.5)/45)/Math.PI,v=(k*.618034)%1;
            if(Math.abs(Math.sin(tau*v*1.5))<.19&&u>.26&&u<.74)continue;
            shaft("pollen",point(u,v,gr*.91),point(u,v,gr*1.33),gr*.129,gr*.018,0xe8ab44,5);}
        }}
        pod("style",x,y,z-.040,styTop-z+.040,.0082,0xc19554,0xf6bf51,.95,6);
        for(const sign of [-1,1]){
          const mid=old?.019:.003,far=old?.031:.005;
          const q0=P(x,y,styTop-.006),q1=P(x+sign*mid*Math.cos(az),y+sign*mid*Math.sin(az),styTop+.020),
            q2=P(x+sign*far*Math.cos(az),y+sign*far*Math.sin(az),styTop+(old?.011:.030));
          shaft("style",q0,q1,.0058,.0054,old?0xe9ad4c:0xf0c554);
          shaft("style",q1,q2,.0054,.0029,old?0xffcb62:0xeebd41);
        }
      }
      const ovBase=z-.207;
      pod("ovary",x,y,ovBase,.216,q*.73,0xc2a477,0x755c3c,.75,8);
      pod("ovule",x,y,ovBase+.034,.144,q*.38,0xe8bd72,0xffdd96,.75,8);
      grid("nectary",5,12,(t,v)=>{const theta=t*tau,a=v*tau,rad=q*(.29+.105*Math.cos(theta));
        return [P(x+rad*Math.cos(a),y+rad*Math.sin(a),z+.014+.006*Math.sin(theta)),mix(0xb68c3f,0xe2be5d,.5+.34*Math.sin(theta))];},true);
      for(const side of [-1,1])grid("pappus",3,3,(t,w)=>{const a=az+(side===1?0:Math.PI),dr=q*(.45+.28*t),width=(w-.5)*.010*(1-t);
        return [P(x+dr*Math.cos(a)-width*Math.sin(a),y+dr*Math.sin(a)+width*Math.cos(a),z+.004+t*(.050+.014*varn)),mix(0xb8a277,0xe1cc9a,t)];});
      const px=x+Math.cos(a)*.032,py=y+Math.sin(a)*.032;
      grid("palea",6,5,(t,w)=>{
        const amt=(w*2-1)*.020*Math.max(.04,1-t**2),rad=.024*t+.012*(2*w-1)**2;
        return [P(px+rad*Math.cos(a)-amt*Math.sin(a),py+rad*Math.sin(a)+amt*Math.cos(a),z-.075+t*(.154+.019*varn)),mix(0x806338,0xb78e4e,.15+.66*t)];});
    }
    for(const [id,b] of Object.entries(batches)){const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(b.p,3));geo.setAttribute("color",new T.Float32BufferAttribute(b.c,3));geo.setIndex(b.ix);geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,mat(0xffffff,{vertexColors:true}));mesh.userData.part=id;G[id].add(mesh);}
    return {outer,inner,center:[0,.02,0],radius:2.45};
  }
  const description="一枚向日葵花盘由许多朵小花组成。侧看金色舌状花与管状花，翻到背面辨认总苞片，再调节剖面寻找每朵能育小花自己的子房与胚珠。";
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.sunflower={name:"向日葵",latin:"Helianthus annuus",category:"植物 · 菊科",habitat:"原产北美，常见于开阔、日照充足的草地、道路旁和栽培地。",summary:description,description,
    note:"原创花序教学重建，采用普通单瓣花型。小花数量已减少，相邻花冠之间留出观察间隙；开花带、子房及胚珠的大小和颜色作了简化。花盘处于开花期，未同时绘入成熟果实。",view:{azimuth:.14,elevation:.10},parts,build,
    sources:[
      {"title": "ffish.asia / floraZia.com · CC0 Sunflower, Helianthus annuus", "url": "https://sketchfab.com/3d-models/cc0-sunflower-helianthus-annuus-2ee915257e4042debfc7992d39af1417"},
      {"title": "KU Leuven · X-Plant 向日葵 X 射线三维体数据及纵切面", "url": "https://www.biw.kuleuven.be/biosyst/mebios/downloads/3d-x-ray-images-of-plant-organs/flowers/Sunflower/Sunflower"},
      {title:"PalDat 维也纳花粉数据库 · 向日葵花粉",url:"https://www.paldat.org/pub/Helianthus_annuus/304619"},{title:"向日葵盘状蜜腺的显微结构",url:"https://doi.org/10.1080/00218839.1985.11100665"},{title:"得克萨斯大学植物标本馆 · 普通向日葵的花与果实",url:"https://w3.biosci.utexas.edu/prc/K12/pages/Helianthus%20annuus.html"},{title:"Flora of North America · Helianthus annuus",url:"https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=200024005"},{title:"美国农业部农业研究局 · 向日葵小花解剖",url:"https://www.ars.usda.gov/ARSUserFiles/31186/anatomicalsunflower.pdf"},{title:"Marshall 等 · 花盘各轮小花的开花节律",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9977281/"},{title:"英国皇家植物园邱园 · Helianthus annuus",url:"https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:119003-2/general-information"}]};
})();
