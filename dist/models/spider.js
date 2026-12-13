(() => {
  "use strict";
  const parts=[
    ["carapace","头胸部与背甲","体表","身体前部，四对步足着生在两侧","较硬的背甲保护头胸部；口、眼、主要神经中枢和步足集中于此。","从前向后观察较窄的头区和扩展的胸区。两侧的放射纹朝背甲中央凹处汇聚。"],
    ["abdomen","腹部与十字斑","体表","经狭短腹柄连于头胸部后方","柔软腹部容纳多数内脏，背面的浅色斑可组成十字形。","典型雌蛛腹部饱满。白斑大小、底色和十字清晰度都有个体差异。"],
    ["eyes","八枚单眼","感觉","背甲前端，中央及左右两侧","从不同方向感受光线，配合体表感觉毛感知周围环境。","找中央四眼，再看左右各一对聚在一起的侧眼，合计八枚。"],
    ["jaws","螯肢与螯牙","摄食","头胸部最前端，触肢内侧","可折叠的螯牙与螯肢基部配合，刺入并固定猎物。","转至前下方，追踪深色基节与向内弯曲的尖牙。"],
    ["palps","触肢","感觉与摄食","螯肢外侧，第一对步足之前","感觉及协助处理食物。","成体雌蛛的两条触肢比步足短，端部可与外侧较长的第一对步足比较。"],
    ["legs","四对步足","运动与感知","头胸部两侧","分节的足支撑身体与移动，感觉毛参与感受外界扰动。","沿每条足辨认屈曲的关节、深浅相间的环纹和向外伸出的细毛。"],
    ["spinner","纺器","纺丝","腹部末端的腹面","纺器上的出丝管与腹内丝腺相通。","翻转腹面，在末端寻找三对短纺器。末端小点代表部分出丝口。"],
    ["epigyne","外雌器","生殖","腹面前部、两侧书肺之间附近","交配时参与引导精子进入雌体的贮精结构。","辨认腹面前部的骨化片及中央向后伸的垂片。"],
    ["gut","吸胃、肠与肛囊","消化","头胸部中央至腹部后端","吸胃协助摄入液体食物，肠道吸收养分并将残余物输送至肛门。","沿细食管找到头胸部的吸胃，再穿过狭窄腹柄，跟随中肠走向肛囊。"],
    ["caeca","中肠盲囊","消化","头胸部侧方及腹部两侧","多支盲囊和消化组织提供进一步消化与吸收的空间。","由中肠分支向外追踪。腹部盲囊呈叶状，头胸部盲囊朝足基延伸。"],
    ["heart","心脏与主动脉","循环","腹部背面正中，主动脉经腹柄向前","管状心脏推动血淋巴进入动脉并在开放式循环中流动。","从背面看心脏的纵向轮廓及左右心孔，再沿细动脉向前追踪。"],
    ["lungs","书肺","呼吸","腹部前端腹面，左右各一","空气从肺裂进入，叠排的薄片为气体交换提供表面。","隔离后斜看成对浅色囊内的多层薄片。薄片按教学需要放大并减少。"],
    ["trachea","气管","呼吸","腹部内，从靠近纺器的腹面气门向前延伸","分支气管在书肺以外参与气体交换。","找后端共同的短入口，再沿细管向腹部前方追踪。"],
    ["nerves","中枢神经节与足神经","神经","头胸部中央，围绕食管","眼、触肢和四对步足的神经与集中的神经节相连。","隔离后看中央神经块、通向前方眼区的神经，以及左右伸向四对足的分支。"],
    ["tubules","马氏管","排泄","腹部，靠近中后肠交界","收集部分代谢废物并通入消化道。","沿腹部成对迂曲的小管，从盲端追向后肠前方的共同连接处。"],
    ["ovaries","卵巢与输卵管","生殖","腹部腹侧偏内，左右成对","卵在卵巢发育，输卵管将其运至腹部前方的生殖开口。","选择单独显示，可辨卵巢上的卵母细胞以及两侧汇合的输卵管。"],
    ["silk","丝腺及其导管","纺丝","腹部后半，导管连向纺器","不同类型的丝腺分泌丝蛋白。含丝蛋白的分泌物沿导管向纺器移动，在纺丝过程中形成用途不同的蛛丝。","比较较大的囊形丝腺、细长卷曲的分泌段和汇向纺器的导管。仅选绘代表腺体。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  const exterior=new Set(["carapace","abdomen","eyes","jaws","palps","legs","spinner","epigyne"]);
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),groups={},batches={};
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=value=>new T.Color(value),tau=2*Math.PI;
    const mix=(a,b,t)=>C(a).lerp(C(b),Math.min(1,Math.max(0,t)));
    for(const p of parts){const g=new T.Group();g.name=p.name;g.userData.part=p.id;(exterior.has(p.id)?outer:inner).add(g);groups[p.id]=g;}
    function grid(id,rows,cols,at,wrap=true){
      const batch=batches[id]||(batches[id]={p:[],c:[],indices:[]});
      const off=batch.p.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
        const [q,color]=at(i/rows,j/(wrap?cols:cols-1)),c=color.isColor?color:C(color);
        batch.p.push(q.x,q.y,q.z);batch.c.push(c.r,c.g,c.b);
      }
      for(let i=0;i<rows;i++)for(let j=0;j<(wrap?cols:cols-1);j++){
        const a=off+i*cols+j,b=off+i*cols+(j+1)%cols;
        batch.indices.push(a,b,b+cols,a,b+cols,a+cols);
      }
    }
    function bend(id,points,radius,color,steps=16,sides=8){
      const path=new T.CatmullRomCurve3(points),frames=path.computeFrenetFrames(steps,false);
      const rings=Array.from({length:steps+1},(_,i)=>path.getPointAt(i/steps));
      grid(id,steps,sides,(u,v)=>{const i=Math.round(u*steps),angle=tau*v,r=typeof radius==="number"?radius:radius(u);
        const p=rings[i].clone().addScaledVector(frames.normals[i],Math.cos(angle)*r).addScaledVector(frames.binormals[i],Math.sin(angle)*r);
        return [p,typeof color==="function"?color(u,v):color];});
    }
    function oval(id,c,s,color,axes){
      grid(id,11,21,(u,v)=>{const lat=Math.PI*u,lon=tau*v,dx=s[0]*Math.sin(lat)*Math.cos(lon),dy=s[1]*Math.cos(lat),dz=s[2]*Math.sin(lat)*Math.sin(lon);
        const p=axes?c.clone().addScaledVector(axes[0],dx).addScaledVector(axes[1],dy).addScaledVector(axes[2],dz):V(c.x+dx,c.y+dy,c.z+dz);
        return [p,typeof color==="function"?color(u,v):color];});
    }
    function finish(roughness={}){
      for(const [id,b] of Object.entries(batches)){
        const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(b.p,3));geo.setAttribute("color",new T.Float32BufferAttribute(b.c,3));geo.setIndex(b.indices);geo.computeVertexNormals();
        const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:roughness[id]??.69,side:T.DoubleSide}));
        mesh.userData.part=id;groups[id].add(mesh);
      }
      return {outer,inner,center:[0,0,0],radius:2.45};
    }

    // Markings are projected on the actual dorsal surface; no remote texture.
    const marks=[[.00,-.18,.059,.101],[-.008,-.36,.052,.087],[.01,-.50,.049,.062],[0,-.61,.039,.053],[.006,-.72,.028,.046]];
    for(const s of [-1,1])for(const [x,y,w,h] of [[.15,-.34,.078,.047],[.30,-.31,.053,.037],[.43,-.28,.033,.030],[.36,-.74,.032,.039],[.24,-.91,.024,.030],[.44,-.52,.025,.028],[.15,-1.08,.020,.031]])marks.push([x*s,y+.012*s,w,h]);
    function bump(u,v){
      const a=tau*v,s=Math.sin(Math.PI*u)**.61,side=Math.cos(a),back=Math.sin(a);
      const shoulder=Math.exp(-(((u-.31)/.16)**2));
      const wx=(.74+.10*shoulder-.22*u)*s;
      const sigilla=[.31,.46,.61].reduce((sum,t)=>sum+Math.exp(-(((u-t)/.038)**2)),0)
        *Math.exp(-(((Math.abs(side)-.41)/.09)**2))*Math.max(0,back);
      return V(wx*side,.18-1.59*u,.062+.56*s*back-.083*u-.028*sigilla);
    }
    function pigment(x,y,d,t){
      const flicker=Math.sin(x*123+y*102)*Math.sin(x*167-y*109)*.035+.024*Math.sin(x*67-y*84);
      const line=.40+.068*Math.sin(24*t)+.042*Math.cos(t*56)-.25*t,fol=Math.abs(x)-line;
      const freckle=Math.sin(63*x+13*t)*Math.sin(47*t-14*x);
      let col=mix(0x58372a,0xad8059,.41+.20*Math.cos(t*12)+.12*freckle+flicker);
      if(d<.04)return mix(0x53382c,0x855f47,.29+.15*Math.cos(x*17)+flicker);
      col.lerp(C(0x533329),Math.max(0,.78-Math.abs(fol+.023)*10));
      col.lerp(C(0xceb284),Math.max(0,.70-Math.abs(fol-.021)*15));
      col.lerp(C(0x79503c),Math.max(0,.21+.14*Math.sin(27*t-8*Math.abs(x))));
      for(const [cx,cy,rx,ry] of marks){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+.17*Math.sin(x*102+y*63)*Math.cos(x*66-y*108);
        if(q<1.25)col.lerp(C(0xf0dfb8),Math.min(1,Math.max(0,(1.22-q)*3.4))*(.84+.13*Math.sin(y*193+x*121)));}
      return col;
    }
    grid("abdomen",122,168,(u,v)=>{const p=bump(u,v);return [p,pigment(p.x,p.y,Math.sin(tau*v),u)];});
    const bodyAxes=[V(1,0,0),V(0,1,0),V(0,0,1)];
    grid("carapace",53,82,(u,v)=>{const a=tau*v,y=.07+u*1.01,s=Math.sin(Math.PI*u)**.50,wx=s*(.475-.15*u),
      z=.057+.228*Math.sin(a)*s+.038*u-.039*Math.exp(-((u-.36)**2)/.006)*Math.max(0,Math.sin(a)),
      x=wx*Math.cos(a),ridge=Math.cos((Math.atan2(x,y-.39)+Math.PI)*13)*.5+.5;
      const upper=Math.max(0,Math.sin(a)),cephalic=Math.exp(-(((u-.72)/.21)**2));
      return [V(x*(1+.08*cephalic),y,z+upper*(.036*cephalic-.017*(1-ridge)**4)),
        mix(0x51392d,0xb4926e,.13+.24*ridge**3+.15*Math.sin(Math.PI*u)+.13*(1-Math.sin(a)))];});
    oval("abdomen",V(0,.12,.05),[.127,.210,.115],0x725343);
    for(const s of [-1,1]){
      // Register each of the four pairs to the local slope of the carapace.
      // The lateral pairs lie close together but must not merge into one lens.
      for(const [x,y,sz] of [[.058,.986,.045],[.069,.884,.042],[.206,.897,.032],[.246,.844,.029]]){
        const u=(y-.07)/1.01,r=Math.sqrt(Math.sin(Math.PI*u));
        const crown=Math.exp(-(((u-.72)/.21)**2));
        const width=r*(.475-.15*u)*(1+.08*crown);
        const top=Math.sqrt(Math.max(0,1-(x/width)**2));
        const z=.057+.038*u+top*(.228*r+.036*crown);
        const center=V(s*x,y,z+.035*sz);
        oval("eyes",center,[sz,sz*.83,sz*.92],0x1c1815);
        oval("eyes",center.clone().add(V(-.29*sz,.25*sz,.814*sz)),[sz*.16,sz*.13,sz*.11],0xe1d9c3);
      }
      oval("jaws",V(s*.110,1.002,.030),[.093,.137,.104],(u,v)=>mix(0x402d24,0x70482e,.19+.12*Math.cos(tau*v)));
      bend("jaws",[V(s*.152,1.071,-.008),V(s*.147,1.15,-.047),V(s*.086,1.178,-.10),V(s*.039,1.142,-.125)],t=>.028*(1-.91*t),0x443229,17);
      const palp=[V(s*.165,.911,.040),V(s*.271,1.028,.015),V(s*.36,1.17,.094),V(s*.36,1.27,.040),V(s*.32,1.33,-.044)];
      bend("palps",palp,t=>.042*(1-.59*t),(u,v)=>mix(0x513a2d,0xa28261,.49+.20*Math.cos(u*30)),25);
      for(let j=0;j<4;j++){
        const baseY=[.79,.68,.50,.31][j],kneeX=[.92,1.20,1.06,.96][j],kneeY=[1.32,.92,.28,-.49][j],
          distalX=[1.24,1.71,1.44,1.42][j],distalY=[1.74,1.16,.040,-1.04][j],
          endX=[1.53,1.99,1.59,1.63][j],endY=[2.10,1.24,-.29,-1.67][j];
        const kneeHeight=[.58,.53,.40,.48][j];
        const q=[V(s*.22,baseY,0),V(s*.34,baseY+.013,.018),V(s*.43,baseY+.045,.074),V(s*kneeX,kneeY,kneeHeight),
          V(s*(kneeX+.095),kneeY+.065*(j<2?1:-1),kneeHeight-.057),V(s*distalX,distalY,.066),V(s*(distalX*.31+endX*.69),distalY*.31+endY*.69,-.143),V(s*endX,endY,-.24)];
        // Legs in adjacent pairs reach ahead or draw inward independently.
        const reach=(s>0?[.16,-.22,.10,-.06]:[-.19,.14,-.15,.20])[j];
        for(let k=3;k<q.length;k++){
          const t=(k-2)/5;q[k].x-=s*(.10+.14*Math.sin(j*1.7))*t*t;
          q[k].y+=reach*t+.12*Math.sin(Math.PI*t)*Math.cos(j);
          q[k].z+=.09*Math.sin(Math.PI*t)*(s>0?1:-.48);
        }
        const toe=q[7],axis=toe.clone().sub(q[6]).normalize(),across=V(-axis.y,axis.x,0).normalize();
        for(const sign of [-1,1]){
          const hook=toe.clone().addScaledVector(axis,.030).addScaledVector(across,.014*sign);
          bend('legs',[toe,hook,hook.clone().addScaledVector(axis,.010).add(V(0,0,.020))],t=>.008*(1-.86*t),0x44362a,6,5);
        }
        for(let n=0;n<7;n++){
          const p=q[n],e=q[n+1],rad=[.080,.078,.074,.069,.054,.039,.025][n],a=p.clone().lerp(e,.48);a.z+=n===2?.035:.009;
          bend("legs",[p,a,e],t=>rad*(1-.19*t), (t,v)=>{
            const bands=n<2?.32:(.5+.5*Math.cos((t*(n===2?1.9:n===4?2.25:1.30)+.09*j)*tau));
            return mix(0x513829,0xc19e73,Math.max(.06,Math.min(.93,.13+.83*bands**1.6+.05*Math.cos(v*tau))));},n<2?4:17,11);
          if(n<6)oval("legs",e,[rad*.92,rad*.92,rad*.91],n===2?0x704c35:0x825a40);
          if(n>=2)for(let k=1;k<7;k++){const frac=(k+.18)/7,pt=p.clone().lerp(e,frac);pt.z+=(n===2?.035:.009)*Math.sin(Math.PI*frac);const dir=e.clone().sub(p).normalize(),perp=V(-dir.y,dir.x,0).normalize().multiplyScalar(k%2?1:-1);
            const root=pt.addScaledVector(perp,rad*.68),tip=root.clone().addScaledVector(perp,.043+.016*(k%3)).addScaledVector(dir,.045);
            bend("legs",[root,root.clone().lerp(tip,.55),tip],t=>.0034*(1-.93*t),0x50392e,3,4);}
        }
      }
    }
    // Sparse fine setae originate on the body and follow its local surface.
    for(let j=0;j<310;j++){const u=.05+.90*((j*.6180339)%1),v=(j*.374227)%1,p=bump(u,v),a=tau*v,
      normal=V(Math.cos(a)*.66,-.12,Math.sin(a)*.80).normalize(),tip=p.clone().addScaledVector(normal,.019+(j%5)*.002).add(V(0,-.014,0));
      bend("abdomen",[p,p.clone().lerp(tip,.6),tip],t=>.0025*(1-.91*t),j%4===1?0xc7a677:0x74543c,3,4);}
    for(const s of [-1,1])for(const [x,y,z,r] of [[.136,-1.12,-.207,.063],[.075,-1.18,-.225,.049],[.038,-1.09,-.242,.038]]){
      const tip=V(s*(x+.012),y-.073,z-.070);
      bend("spinner",[V(s*x,y,z),V(s*(x+.01),y-.052,z-.042),tip],t=>r*(1-.46*t),0x946f55,10,10);
      oval("spinner",tip,[r*.50,r*.40,r*.35],0x6d5346);}
    oval("epigyne",V(0,-.29,-.381),[.099,.079,.025],0x684632);
    bend("epigyne",[V(0,-.270,-.392),V(0,-.335,-.426),V(0,-.388,-.416)],t=>.023*(1-.53*t),0x5d4030,12);
    const gut=0xba916a;
    bend("gut",[V(0,1.025,.024),V(0,.88,.072),V(0,.67,.067),V(0,.52,.08)],.023,gut);
    oval("gut",V(0,.47,.085),[.089,.125,.070],0xb49370);
    bend("gut",[V(0,.48,.092),V(.018,.25,.057),V(0,.10,.05),V(0,-.19,.10),V(.046,-.49,.124),V(.022,-.80,.080),V(0,-1.0,.03)],t=>.026+.019*Math.sin(Math.PI*t),gut,37);
    oval("gut",V(0,-1.04,.005),[.090,.114,.073],0xb8966e);
    bend("gut",[V(0,-1.045,.00),V(0,-1.19,-.028),V(0,-1.27,-.079)],.024,0xb18b65);
    for(const s of [-1,1]){
      for(let j=0;j<4;j++){let y=.38+j*.13;
        bend("caeca",[V(0,.46,.085),V(s*.12,y,.076),V(s*.22,y+.031,.037),V(s*.29,y+.011,0)],t=>.034*(1-.68*t),0xbd966b,13);}
      for(let j=0;j<8;j++){const y=-.14-j*.128,x=.28+.055*Math.sin(j*.6);
        bend("caeca",[V(0,y+.03,.078),V(s*x*.45,y+.03,.099),V(s*x,y,.112)],.028,0xa88760,10);
        for(let k=0;k<3;k++)oval("caeca",V(s*(x+.055*k),y-.038*k,.093+.021*(k%2)),[.084,.077,.060],0xad895f);}
      oval("lungs",V(s*.276,-.34,-.23),[.136,.194,.088],0xb69b82);
      for(let j=0;j<12;j++){const y=-.476+j*.024;const mid=.25+.05*Math.sin(j/11*Math.PI);
        bend("lungs",[V(s*(mid-.086),y,-.259),V(s*mid,y+.005,-.313),V(s*(mid+.082),y+.009,-.265)],.0063,0xf2cd93,10,5);}
      const airway=[V(0,-1.10,-.235),V(s*.061,-1.04,-.229),V(s*.170,-.82,-.178),V(s*.198,-.59,-.127),V(s*.173,-.32,-.093)];
      bend("trachea",airway,t=>.014*(1-.53*t),0x84b3a8,23);
      bend("trachea",[airway[2],V(s*.24,-.68,-.13),V(s*.29,-.46,-.10)],.007,0xa5c4ae,11);
      const ovary=[];for(let j=0;j<9;j++){const f=j/8,x=s*(.17+.082*Math.sin(Math.PI*f));ovary.push(V(x,-.27-.62*f,-.133+.024*Math.sin(f*3)));
        oval("ovaries",V(x+s*.026,-.27-.62*f,-.147),[.051+.014*Math.cos(j),.047,.043],j%3===1?0xdfb479:0xc8965d);}
      bend("ovaries",ovary,.032,0xb4885e,20);bend("ovaries",[ovary[0],V(s*.125,-.228,-.21),V(s*.051,-.237,-.275),V(0,-.277,-.342)],.022,0xba8a62,14);
      for(let j=0;j<3;j++){const x=s*(.17+j*.092),y=-.83-.054*j;
        const gland=[V(x+s*.06,y+.26,-.02),V(x+s*.087,y+.12,-.012),V(x,y,-.038),V(x-s*.05,y-.098,-.073),V(s*.1,-1.12,-.205)];
        bend("silk",gland,t=>.008+.034*Math.sin(Math.PI*t)**2, j%2?0xb9af85:0xd6bc87,26,10);
        oval("silk",V(x,y,-.041),[.041,.095,.038],0xdbbf8b);}
      let drain=[];for(let j=0;j<30;j++){let f=j/29;drain.push(V(s*(.36*(1-f)+.08+.024*Math.sin(f*23)),-.45-.53*f+.029*Math.cos(f*26),.018+.023*Math.sin(f*19)));}
      drain.push(V(0,-1.00,.02));bend("tubules",drain,t=>.008+.002*t,0x94ab80,43,6);
    }
    bend("heart",[V(0,-.98,.236),V(0,-.76,.344),V(0,-.54,.384),V(0,-.24,.342),V(0,-.06,.226),V(0,.08,.074),V(0,.33,.096),V(0,.68,.129)],t=>.012+.041*Math.sin(Math.min(1,t/.68)*Math.PI)**.85,0xb55c53,42,12);
    for(const s of [-1,1])for(const [y,z] of [[-.72,.35],[-.56,.38],[-.40,.37]])oval("heart",V(s*.041,y,z),[.013,.022,.011],0x90483e);
    oval("nerves",V(0,.63,-.013),[.139,.126,.057],0xcaa657);
    oval("nerves",V(0,.76,.126),[.090,.061,.049],0xdeba6b);
    for(const s of [-1,1]){
      bend("nerves",[V(0,.76,.126),V(s*.069,.74,.074),V(s*.085,.691,.010),V(s*.050,.64,-.015)],.017,0xd1ac62,12);
      bend("nerves",[V(s*.046,.77,.132),V(s*.106,.834,.152),V(s*.166,.90,.155)],.014,0xd5b067,11);
      for(const y of [.79,.68,.50,.31])bend("nerves",[V(s*.052,.63,-.012),V(s*.15,.59+y*.06,-.031),V(s*.24,y,-.026),V(s*.32,y,.007)],.012,0xd4af61,12);}
    return finish({eyes:.22,abdomen:.86,jaws:.45});
  }
  const summary="花园圆蛛的成年雌蛛腹背有典型浅色十字。翻至腹面辨认纺器，切入腹部可观察两侧书肺、丝腺与靠近背面的管状心脏。";
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.spider={name:"十字园蛛",latin:"Araneus diadematus",category:"蛛形纲 · 园蛛科",habitat:"林缘、花园、灌木或建筑物附近，在枝条或支撑物之间结圆网。",summary,description:summary,
    note:"典型成年雌蛛教学重建，背斑和体色随个体而变。以本种和园蛛类解剖资料确定器官分区，内部细管按功能选画，丝腺类型、书肺薄片、出丝口及感觉毛均减数绘制。",view:{azimuth:.06,elevation:.15},parts,build,
    sources:[{title:"柏林自然博物馆 · 十字园蛛实物三维表面",url:"https://busymuseums.mfn.dsm.museum/?p=191"},
      {title:"密歇根大学动物多样性网 · 十字园蛛及雌性解剖",url:"https://animaldiversity.org/accounts/Araneus_diadematus/"},{title:"澳大利亚博物馆 · 蜘蛛的身体、肺、循环和纺器",url:"https://australian.museum/learn/animals/spiders/spider-structure/"},{title:"维多利亚大学 · 蜘蛛解剖图",url:"https://continuingstudies.uvic.ca/media/gvub00zo/interpreting-nature-volume-2-master.pdf"},{title:"Kovoor 与 Zylberberg · 十字园蛛梨状丝腺超微结构",url:"https://pubmed.ncbi.nlm.nih.gov/7434338/"}]};
})();
