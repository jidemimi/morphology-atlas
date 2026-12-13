/* Adult female Procambarus clarkii. Rostrum points to -X, dorsal side to +Y.
   All surface colours, joint profiles and organs are generated locally. */
(()=>{
  "use strict";
  const parts=[
    ["carapace","头胸甲与额剑","体表","头胸甲从眼的后方延伸到腹部前缘，左右向下包住鳃室。","坚硬的外骨骼保护内脏。前端突出的额剑伸在两眼之间。","俯视时沿额剑向后找一道横弧形的颈沟。再往后，两条鳃心沟在背部中线靠得很近。"],
    ["eyes","带柄复眼","感觉","位于额剑两侧，各有一段可活动的眼柄。","复眼由许多小眼组成，帮助察觉移动物体。眼柄使复眼能改变朝向。","从正面看深色眼球下的棕色眼柄，再转到侧面看眼柄和额剑的位置关系。"],
    ["antennules","第一触角","感觉","一对较短的触角，位于两根长触角之间。","感觉刚毛可感受水中化学信号。基部的平衡囊参与感受身体姿态。","从头部上方向前追踪，每根第一触角末端分为两支短鞭。"],
    ["antennae","第二触角与触角鳞片","感觉","头部前外侧，基部有扁平的触角鳞片。","细长的触角鞭探查周围的物体和水流。","比较长鞭与第一触角的长度。沿长鞭向眼下回溯，在基部外侧找小片状结构。"],
    ["mandibles","大颚与两对小颚","摄食与呼吸","位于头胸部腹面口的周围，被颚足遮挡。","大颚切碎食物，小颚协助送入口中。第二小颚的颚舟片还能驱动鳃室中的水流。","单独显示后，比较中央厚实的大颚与后方较薄的小颚，向外伸出的小桨代表颚舟片。"],
    ["maxillipeds","三对颚足","摄食","围在口外，紧靠大螯基部前方。","颚足由胸部附肢特化而来，用于分拣、抓持和传递食物。","翻到腹面，最外层一对较长，向前伸出。单独显示后看内侧两对较短的颚足。"],
    ["chelipeds","第一对步足与大螯","运动与摄食","头胸部两侧最靠前的一对步足。","末端的可动指与不动指相向闭合，可以夹持食物，也用于防御。","观察一只螯的掌部、指关节及内缘的小齿。成体螯面上鲜红的突起是本种常见特征。"],
    ["legs","第二至第五对步足","运动与摄食","大螯后方，头胸部左右各四条。","支撑身体在水底行走，前两对末端的小螯还可以拾取食物。","从大螯开始数，第二、三对步足的尖端分叉成钳，最后两对只有单尖。"],
    ["abdomen","六节腹部","体表与运动","头胸甲后方至尾扇前方。","相邻的硬片在关节处搭接，让腹部可以弯曲，也保护内部肌肉。","从背面数六块背板，转向侧面看背板向下伸出的侧甲。"],
    ["swimmerets","腹肢与游泳足","运动与繁殖","位于腹部前五节的腹面，雌体最前一对较小。","游泳足摆动协助水流通过腹面，雌虾还用第二至第五对腹肢携带受精卵。","翻到腹面，逐节观察左右成对的腹肢，留意较长腹肢上的两支带毛小叶。"],
    ["tail","尾节与尾肢","运动","腹部后端，中间为尾节，两侧为第六腹节上的一对尾肢。","尾肢和尾节张成尾扇，配合腹部快速弯曲，推动身体向后退。","从上方看，中央一片是尾节，左右尾肢各分内、外两片。外片末段有一道横缝。"],
    ["gills","鳃","呼吸","头胸甲两侧覆盖的鳃室内，靠近胸部附肢的基部。","水流经过细长的鳃丝，血淋巴在这里与水交换气体。","单独显示后转到端面，放大看一簇鳃，许多鳃丝环绕鳃轴伸出。图中只选绘部分鳃和鳃丝。"],
    ["heart","心脏与主要动脉","循环","心脏位于头胸部后半段背侧、肠的上方。","心脏把血淋巴送入动脉，血淋巴再进入组织间的血腔，属于开放式循环。","从背部找到短而宽的心脏，比较伸向头部和沿腹背向后走行的动脉。"],
    ["nerves","脑与腹神经索","神经","脑在食管前上方，腹神经索沿腹侧中线向后延伸。","脑接收复眼与触角的信息，沿腹侧排列的神经节参与协调附肢与腹部的动作。","从下方追踪腹部连续的神经节。回到前端，观察神经如何从两旁绕过食管。"],
    ["stomach","食管与胃","消化","口的上方有短食管，接入头胸甲前部的胃。","前部贲门胃容纳、研磨食物，后部幽门胃参与过滤，再将食物送往后方。","从侧面观察食管上行接入较大的贲门胃，再看后方变窄的幽门胃。切换到胃磨观察胃内硬齿。"],
    ["mill","胃磨","消化","位于贲门胃内部偏后方。","钙化的齿和支撑结构在肌肉带动下研磨食物。","单独显示后转到前下方，辨认一枚中齿和两枚向内突出的侧齿。"],
    ["intestine","肠","消化","从胃后向后延伸，沿腹部背侧通向尾节腹面的肛门。","参与吸收、输送和排出消化后的残余物。","从侧面比较肠、背侧动脉和腹神经索的位置，观察肠在尾端转向腹面。"],
    ["digestiveGland","肝胰腺","消化","头胸甲内，胃与中肠两旁，鳃的内侧。","分泌消化酶，吸收并储存营养。","单独显示后观察两侧成簇的腺小管，沿靠近中线的导管找到通向消化道的位置。"],
    ["greenGlands","触角腺（绿腺）","排泄与调节","位于头部前端，靠近第二触角基部。","参与形成尿液和调节水盐平衡，开口在第二触角基部附近。","从腹面比较左右两个囊状结构和短排出管，颜色用于区分器官。"],
    ["muscles","腹部屈肌与伸肌","运动","腹部各节内，较厚的屈肌在腹侧，较薄的伸肌在背侧。","屈肌迅速收缩使腹部卷起，伸肌帮助腹部恢复伸展。","从侧面看上下两层肌束，再沿中线找肠和腹神经索通过的位置。"],
    ["ovary","卵巢与输卵管","繁殖","卵巢位于头胸部靠近心脏处，输卵管通向第三对步足基部。","形成卵细胞并将发育的卵输送到生殖孔。","从背面看卵巢的两个前叶和一个后叶组成的 Y 形。其大小和颜色随发育阶段而变化。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),batches={};
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),pi=Math.PI,tau=2*pi;
    const {sin,cos,abs,exp,pow,max,min}=Math,lerp=(x,y,u)=>x+(y-x)*u,sat=x=>max(0,min(1,x)),gauss=x=>exp(-x*x);
    const mix=(a,b,t)=>C(a).lerp(C(b),sat(t)),blend=(a,b,t)=>a.clone().lerp(b,t);
    let seed=3918;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    // Parametric rings are welded at the angular seam. Batch each part into one pickable mesh.
    function grid(id,rows,cols,point,pigment){
      const b=batches[id]??={p:[],c:[],f:[]},base=b.p.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
        const u=i/rows,v=j/cols,P=point(u,v),color=typeof pigment==='function'?pigment(u,v,P):pigment,c=color.isColor?color:C(color);
        b.p.push(P.x,P.y,P.z);b.c.push(c.r,c.g,c.b);
        if(i<rows){const l=base+i*cols+j,r=base+i*cols+(j+1)%cols;
          b.f.push(l,r,r+cols,l,r+cols,l+cols);}
      }
    }
    function oval(id,p,scale,color,n=8){
      grid(id,n,n*2,(u,v)=>V(p.x+scale[0]*sin(pi*u)*cos(tau*v),p.y+scale[1]*cos(pi*u),p.z+scale[2]*sin(pi*u)*sin(tau*v)),color);
    }
    function tube(id,path,rad,color,n=12,m=9,flat=1){
      const curve=new T.CatmullRomCurve3(path),ring=curve.getSpacedPoints(n),frame=curve.computeFrenetFrames(n,false);
      grid(id,n,m,(u,v)=>{
        const i=Math.round(n*u),r=typeof rad==='function'?rad(u):rad;
        return ring[i].clone().addScaledVector(frame.normals[i],r*cos(tau*v)).addScaledVector(frame.binormals[i],r*flat*sin(tau*v));
      },color);
    }
    const arc=(id,p,q,r,c,bend=0,n=8,m=8)=>tube(id,[p,blend(p,q,.5).add(V(0,bend,0)),q],r,c,n,m);
    const spot=(id,p,r,color)=>oval(id,p,[r,r*.84,r],color,3);
    const speck=(p)=>.48+.16*sin(p.x*58+sin(p.y*66))*cos(72*p.z)+.16*sin(23*p.y+43*p.z+13*p.x)+.35*(rand()-.5);
    const red=p=>mix(0x341c26,0xaa3420,sat(speck(p))**1.5);
    const rind=(u,v,p)=>red(p).multiplyScalar(.75+.47*sin(pi*u)**.5);
    const amber=0xd65223,dusk=0x4d1d1b,bone=0xffc279,hinge=0x752b23;
    // Corrugated branchiostegites, a shallow V-shaped cervical groove and paired
    // branchiocardiac grooves converging to a very narrow dorsal areola.
    function shell(u,v){
      const a=tau*v,y=cos(a),z=sin(a),seam=.405+.072*y-.08*z*z;
      const groove=.024*gauss((u-seam)/.016)+.015*gauss((abs(z)-(.042+.52*((u-.70)/.42)**4))/.045)*sat((u-.47)*18)*max(y,0);
      const taper=(.48+.52*sin(.52*pi*min(1,u/.56))**.68)*(.96+.053*sin(pi*u))*(1-.12*u**8);
      const r=taper-groove*2.9+.009*sin(a*6+4*u)+.003*cos(36*a+3*u);
      return V(-.982+1.185*u+.104*(1-u)**6*abs(z)+.017*sin(3*a)*u**8,
        .135-.062*u+.381*y*r,.351*z*r*(1-.15*y));
    }
    grid('carapace',136,112,shell,(u,v,p)=>{
      const h=cos(tau*v),line=gauss((u-.405-.072*h+.08*(1-h*h))/.017);
      return red(p).lerp(C(0xdf6a37),sat(-h-.43)**2).multiplyScalar((1-.62*line)*(.76+.24*sin(pi*u)**.45));
    });
    for(let k=0;k<2;k++){
      const p=Array.from({length:55},(_,i)=>shell(k,i/54));
      tube('carapace',p,.009,0xc54a22,65,7);
    }
    oval('carapace',V(-.9,.132,0),[.137,.193,.203],rind,18);
    // Recessed centre and raised margins of the triangular rostrum.
    const rostrum=(u,v)=>{
      const a=tau*v,w=.131*(1-u**1.45);
      return V(-.796-.475*u,.363-.043*sin(pi*u)+.042*u+.035*cos(a)*(1-u)+.028*sin(a)**2*(1-u),w*sin(a));
    };
    grid('carapace',35,24,rostrum,rind);
    for(const s of [-1,1]){
      const pts=Array.from({length:13},(_,i)=>rostrum(i/12,s/4).add(V(0,.011,0)));
      tube('carapace',pts,t=>.014*(1-t**4),0xcb5129,22,7);
      const spur=pts[9];arc('carapace',spur,spur.clone().add(V(-.066,.012,.026*s)),u=>.014*(1-u),amber);
      for(let k=0;k<125;k++){
        const a=.037+.304*rand(),q=shell(.072+.888*rand(),s*a),r=.003+.008*rand()**2;
        spot('carapace',q,r,rand()>.21?0xc9421b:0x321a1a);
      }
      for(let k=0;k<3;k++){
        const q=shell(.035+.093*k,.203*s);
        arc('carapace',q,q.clone().add(V(-.08,.025,.028*s)),u=>.021*(1-u),amber,0);
      }
      // Stalks, hemispherical compound eyes and paired whip-like antennae.
      tube('eyes',[V(-.882,.238,s*.121),V(-.935,.251,s*.191),V(-.992,.265,s*.242)],u=>.047+.012*sin(pi*u),rind,11,16);
      oval('eyes',V(-1.002,.271,s*.248),[.071,.069,.066],(u,v)=>mix(0x100f12,0x714023,.11+.25*rand()**4+.4*gauss((u-.88)/.115)),21);
      const p=V(-1.14,.114,s*.204);
      tube('antennae',[V(-.871,.118,s*.138),V(-1.006,.12,s*.188),p],u=>.063-.029*u+.006*cos(4*pi*u),rind);
      tube('antennae',[V(-.924,.12,s*.177),V(-1.021,.162,s*.222),V(-1.137,.168,s*.256)],u=>.051*sin(pi*u)**.6,rind,15,12,.32);
      const turn=s===1?1:.88;
      tube('antennae',[p,V(-1.39,.18,s*.26),V(-1.85,.334,s*.4),V(-2.38,.425,s*.687),V(-2.66,.31*turn,s*.982),V(-2.8+.12*s,.1*turn,s*(1.26+.23*s))],u=>.0022+.0113*(1-u)**1.28,
        u=>mix(0x7f2216,0xe35928,.38+.26*cos(u*162*pi)),205,8);
      const q=V(-1.228,.219,s*.083);
      arc('antennules',V(-.925,.201,s*.058),q,u=>.032*(1-.49*u)+.004*cos(6*pi*u),rind,.009,20);
      for(const j of [0,1])tube('antennules',[q,V(-1.39,.235+.042*j,s*(.13-.055*j)),V(-1.66,.24+.1*j,s*(.18-.13*j)),V(-1.89+j*.155,.26+.16*j,s*(.28-.24*j))],
        u=>(.008+.002*j)*(1-u*.79),u=>mix(dusk,amber,.49+.34*sin(80*pi*u)),85,7);
      oval('mandibles',V(-.89,-.008,s*.05),[.08,.062,.046],mix(hinge,bone,.4));
      for(let k=0;k<2;k++){
        const x=-.839+.033*k;
        tube('mandibles',[V(x,.006,s*.128),V(x-.039,-.047,s*.089),V(x-.092,-.067-k*.018,s*.012)],t=>.044*sin(t*pi)**.5,0xca7546,12,9,.39);
      }
      tube('mandibles',[V(-.87,.026,s*.119),V(-.795,.035,s*.228),V(-.72,-.01,s*.255)],t=>.067*sin(pi*t)**.63,0xe08657,14,12,.36);
      for(let k=0;k<3;k++){
        const x=-.79+.061*k;
        const ps=[V(x,-.027,s*(.117+.018*k)),V(x-.064,-.11-.041*k,s*(.098+.021*k)),V(-.959,-.097-.042*k,s*(.031+.021*k)),V(-1.006-.074*k,-.051-.027*k,s*.041)];
        tube('maxillipeds',ps,t=>(.018+.008*k)*(.72+.28*sin(pi*t))*(1-t**6),rind,24,10);
        tube('maxillipeds',[ps[0],ps[1].clone().add(V(0,0,s*.048)),V(-1.032,-.152,s*.193)],t=>.015*(1-t*.92),amber);
        for(let j=0;j<9;j++){
          const root=blend(ps[2],ps[3],j/10);
          arc('maxillipeds',root,root.clone().add(V(-.045,-.032,s*.023)),t=>.003*(1-t),bone,0,3,4);
        }
      }
    }

    function limb(id,a,b,r,c,bow=0){
      arc(id,a,b,u=>lerp(r,c,u)*(.85+.14*sin(pi*u)+.12*gauss((u-.92)/.045)),(u,v,p)=>rind(u,v,p).lerp(C(amber),.31*gauss((u-.93)/.064)),bow,16,12);
      oval(id,b,[c*.87,c*.87,c*.87],hinge,6);
    }
    for(const s of [-1,1]){
      const arm='chelipeds',base=V(-.547,-.128,s*.152),elbow=V(-.653,-.138,s*.478),wrist=V(-.961,.048,s*.759),palm=V(-1.196,.10,s*.841);
      limb(arm,base,elbow,.106,.08);limb(arm,elbow,wrist,.074,.114,.014);limb(arm,wrist,palm,.098,.122,.018);
      for(let j=0;j<5;j++){
        const p=blend(wrist,palm,.26+.14*j);p.z-=s*.079;
        arc(arm,p,p.clone().add(V(-.044,.047,-s*(j===3?.12:.054))),u=>.026*(1-u),amber);
      }
      const axis=V(-1,.15+.055*s,-s*.2).normalize(),out=V(-.196,0,s).normalize(),up=V(.15,1,0).normalize();
      const pt=(u,y,z)=>palm.clone().addScaledVector(axis,u).addScaledVector(up,y).addScaledVector(out,z);
      function claw(u,v){
        const a=tau*v,f=.69+.31*sin(pi*u),shape=(.12+.048*sin(pi*u))*(1-.38*u**6);
        return pt(.436*u,.119*f*cos(a),shape*sin(a)-.012*sin(u*pi));
      }
      grid(arm,46,46,claw,rind);
      oval(arm,pt(.414,0,.016),[.098,.082,.11],rind);
      for(let side of [-1,1]){
        const root=pt(.351,0,.083*side),q=pt(.553,.006,.109*side),end=pt(.849+side*.023,.056,.082*side);
        tube(arm,[root,q,pt(.76,.034,side*.124),end],u=>.074*(1-u)**.55+.008*(1-u), (u,v,p)=>red(p).lerp(C(amber),.72*u**4),39,20,.86);
        for(let j=0;j<8;j++){
          const u=j/8,c=pt(.499+.277*u,.011+.026*u,(.058+.044*u)*side);
          arc(arm,c,c.clone().add(V(-.013,-.004,-s*side*(.04-.018*u))),t=>(.015-.005*u)*(1-t),j%3?0xd25729:bone,0,5,6);
        }
      }
      for(let r=0;r<8;r++)for(let j=0;j<10;j++){
        const p=claw(.064+j*.095+.015*rand(),r/8+.024*rand());
        spot(arm,p,.009+.014*rand(),rand()>.45?0xe74317:0xb33017);
      }
      for(let k=0;k<4;k++){
        const x=-.398+.162*k,z=.535+.071*sin(k),reach=-.52+.3*k;
        const p=V(x,-.167,s*.153),a=V(x+.03,-.244,s*.35),b=V(x+reach*.35,.025-.047*k,s*z),
          c=V(x+reach*.72,-.143-.038*k,s*(z+.14)),d=V(x+reach,-.423,s*(z+.218)),e=V(x+reach-.105+.035*k,-.588,s*(z+.314));
        limb('legs',p,a,.058,.042);limb('legs',a,b,.045,.039,.007);limb('legs',b,c,.035,.028);limb('legs',c,d,.028,.022,-.009);
        arc('legs',d,e,u=>.022*(1-u**1.5),u=>mix(hinge,amber,u),.024);
        if(k<2)arc('legs',d,e.clone().add(V(.042,.012,-.032*s)),u=>.014*(1-u),amber,-.015);
      }
    }
    // Six overlapping, pleura-bearing plates, each with a dark dorsal wedge.
    const ay=x=>.06-.175*(x-.22)**1.63,az=x=>.083*(x-.22)**2;
    const nodes=[.22,.373,.556,.738,.919,1.094,1.276];
    for(let i=0;i<6;i++){
      const x=nodes[i],w=nodes[i+1]-x,h=.301-.021*i;
      const segment=(u,v)=>{
        const a=tau*v,f=cos(a),z=sin(a),dx=x+(w+.041)*u-.044+.025*(1-f*f)*sin(pi*u);
        const l=1+.043*sin(pi*u)-.071*u**6-.038*(1-u)**6;
        return V(dx,ay(Math.max(dx,.22))+h*(l*f-.35*gauss((f+.61)/.24)*sin(pi*u)),az(dx)+h*z*l*(1.02-.21*f));
      };
      grid('abdomen',26,66,segment,(u,v,p)=>{
        const a=tau*v,dark=sat((.41-.28*u-abs(sin(a)))*19)*max(0,cos(a));
        return red(p).lerp(C(0x211820),.86*dark).lerp(C(amber),.55*gauss((u-.914)/.04)).multiplyScalar(.53+.47*sin(pi*u)**.48);
      });
      for(const s of [-1,1]){
        for(let j=0;j<12;j++)spot('abdomen',segment(rand()*.72+.16,s*(.08+.22*rand())),.004+.004*rand(),amber);
        if(i===5)continue;
        const p=V(x+.036,ay(x)-h*.69,az(x)+s*.093),q=p.clone().add(V(.038,-.091,s*.024)),f=i===0?.35:1;
        limb('swimmerets',p,q,.021,.015);
        for(const b of [-1,1]){
          const end=q.clone().add(V(.12*f,-.128*f,b*.048*f));
          arc('swimmerets',q,end,t=>.019*(1-t**3),0xc3532a,-.01);
          for(let j=1;j<11;j++){
            const z=blend(q,end,j/11);
            arc('swimmerets',z,z.clone().add(V(.041*f,-.024*f,b*.029*f)),t=>.0031*(1-t),0xe59a58,0,4,4);
          }
        }
      }
    }
    oval('tail',V(1.24,-.118,.085),[.12,.159,.187],rind);
    for(const i of [-2,-1,0,1,2]){
      const k=abs(i),angle=i*.367;
      const fan=(u,v)=>{
        const t=sin(tau*v),r=(.135-.014*k)*t*((1-u)**.38+.28*u)*(.38+.8*sin(pi*u*.78))*(1-u**14);
        const d=(.485-.039*k)*u;
        return V(1.255+d*cos(angle)-r*sin(angle),-.128-.025*k-.146*u+.035*(1-u*.6)*cos(tau*v)+.008*sin(t*16),.088+.05*i+d*sin(angle)+r*cos(angle));
      };
      grid('tail',39,44,fan,(u,v,p)=>red(p).lerp(C(amber),.12+.47*gauss((u-.94)/.06)).multiplyScalar(.82+.18*cos(16*sin(tau*v))-(k===2?.45*gauss((u-.69)/.023):0)));
      for(const a of [-.172,0,.172])tube('tail',Array.from({length:9},(_,i)=>fan(i*.112,a)),u=>.007*(1-u),0xab4724,13,5);
      for(let j=0;j<34;j++){
        const t=j/33,p=fan(.65+.31*sin(t*pi),.225-.45*t);
        arc('tail',p,p.clone().add(V(.045*cos(angle),-.014,.045*sin(angle)+.016*cos(t*pi))),u=>.0023*(1-u),0xd98141,0,3,4);
      }
    }
    // Internal anatomy in the same body frame as the shell.
    const pair=[-1,1];
    oval('stomach',V(-.574,.236,0),[.201,.151,.142],0xd8a570,19);
    oval('stomach',V(-.386,.183,0),[.101,.084,.076],0xc58a58,13);
    arc('stomach',V(-.881,.006,0),V(-.682,.179,0),.044,0xcc865c,.009);
    oval('mill',V(-.495,.31,0),[.049,.034,.039],0xf0d7a3,10);
    arc('mill',V(-.493,.309,0),V(-.518,.238,0),t=>.028*(1-t*.72),0xce894c);
    oval('heart',V(-.078,.34,0),[.134,.071,.112],0xb7393d,16);
    tube('heart',[V(-.153,.36,0),V(-.54,.424,0),V(-.791,.33,0),V(-.868,.253,0)],u=>.016-.009*u,0xca4e45,24);
    tube('heart',[V(.005,.348,0),V(.325,.296,0),V(.829,.209,.031),V(1.28,.007,.087)],u=>.015-.009*u,0xcf5244,31);
    tube('intestine',[V(-.386,.178,0),V(.042,.131,0),V(.394,.145,0),V(.851,.076,.037),V(1.22,-.055,.084),V(1.43,-.206,.086)],t=>.032+.007*sin(pi*t),0xb77968,46,12);
    oval('nerves',V(-.867,.202,0),[.067,.046,.072],0xdca442);
    const nerve=[V(-.712,-.053,0),V(-.296,-.166,0),V(.172,-.173,0)];
    for(let i=0;i<6;i++){
      const x=nodes[i]+.059;
      nerve.push(V(x,ay(x)-(.219-.014*i),az(x)));
    }
    tube('nerves',nerve,.011,0xf3c85c,46);
    for(const p of nerve)oval('nerves',p,[.039,.023,.029],0xe5b34d);
    tube('ovary',[V(-.11,.215,0),V(.089,.219,0),V(.332,.202,.009)],u=>.049*(1-u**3),0x866240);
    for(const s of pair){
      arc('mill',V(-.48,.307,0),V(-.513,.262,.086*s),.012,0xe0b674);
      for(let j=0;j<5;j++)arc('mill',V(-.554+.018*j,.262,.078*s),V(-.543+.018*j,.242,.037*s),t=>.013*(1-.85*t),0xf4e3b7);
      arc('nerves',V(-.867,.202,0),V(-.95,.264,s*.221),.012,0xf4c64b);
      tube('nerves',[V(-.861,.196,0),V(-.815,.116,s*.086),V(-.755,-.024,s*.073),nerve[0]],.011,0xe8bd50);
      for(const p of nerve)arc('nerves',p,p.clone().add(V(.037,.032,s*.12)),u=>.009*(1-u*.6),0xecc365);
      oval('greenGlands',V(-.863,.093,s*.128),[.08,.048,.047],0x72aa78);
      arc('greenGlands',V(-.86,.11,s*.132),V(-.958,.096,s*.179),.014,0x8ac59b);
      arc('ovary',V(-.113,.211,0),V(-.392,.264,s*.12),u=>.047*(1-u**4),0x876345,.022);
      tube('ovary',[V(-.117,.206,0),V(-.176,.132,s*.137),V(-.19,-.043,s*.148),V(-.236,-.218,s*.174)],.013,0xb39569);
      tube('digestiveGland',[V(-.299,.179,0),V(-.302,.131,.138*s),V(-.102,.105,s*.166)],.032,0xc08438);
      for(let j=0;j<16;j++){
        const x=-.636+.047*j;
        for(let k=0;k<3;k++){
          const z=s*(.178-.048*k),y=.128-.079*k+.008*rand();
          oval('digestiveGland',V(x,y,z),[.069,.069+.025*rand(),.044],mix(0xae622b,0xedb558,rand()),6);
        }
      }
      // Representative trichobranchiate gills. Filament count reduced for legibility.
      for(let j=0;j<9;j++){
        const x=-.594+j*.081,p=V(x,-.086,s*.208),q=V(x+.028,.264-.025*cos(j*.64),s*.244);
        arc('gills',p,q,u=>.013*(1-u**5),0xbba18c);
        for(let k=0;k<39;k++){
          const u=k/40,t=k*2.4,f=.039+.021*sin(pi*u),a=blend(p,q,u);
          tube('gills',[a,a.clone().add(V(.46*f*cos(t),.044,.49*s*f*sin(t))),a.clone().add(V(f*cos(t),.072,s*f*sin(t)))],v=>.0055*(1-v**3),mix(0xab736e,0xe7cbb3,rand()),5,5);
        }
      }
      for(let i=0;i<6;i++){
        const x=nodes[i]+.065,h=.296-.021*i,Y=ay(x),Z=az(x);
        oval('muscles',V(x,Y-.035,Z+s*h*.391),[.131,h*.48,h*.347],mix(0xca7d69,0xf8c8a0,i/6),11);
        oval('muscles',V(x,Y+h*.491,Z+s*h*.382),[.119,h*.206,h*.247],0xe09c79,9);
        for(let j=0;j<6;j++){
          const path=Array.from({length:7},(_,k)=>{
            const a=.49*(j/5-.5)*pi+.28*(k/6-.5),t=k/6-.5;
            const f=Math.sqrt(1-(.18*t/.131)**2);
            return V(x+.18*t,Y-.035+h*.479*f*sin(a),Z+s*h*(.391+.346*f*cos(a)));
          });
          tube('muscles',path,t=>.0034*sin(pi*t),0xf0b88a,8,5);
        }
      }
    }
    for(const [i,part] of parts.entries()){
      const {p,c,f}=batches[part.id],g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('color',new T.Float32BufferAttribute(c,3));
      g.setIndex(f);g.computeVertexNormals();
      const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:part.id==='eyes'?.23:i<11?.48:.66,side:T.DoubleSide}));
      mesh.userData.part=part.id;mesh.name=part.name;(i<11?outer:inner).add(mesh);
    }
    return {outer,inner,center:[-.51,0,0],radius:2.83};
  }
  const summary="常说的“小龙虾”。沿头胸甲两侧数五对步足，看看哪几对带钳。翻到腹面看游泳足，再切到内部比较背侧的心脏与腹侧的神经索。";
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.crayfish={name:'克氏原螯虾',english:'Red swamp crayfish',latin:'Procambarus clarkii',category:'软甲纲 · 十足目',habitat:'池塘、沟渠、稻田等浅水环境，常在岸边掘洞。',summary,description:summary,
    note:'成年雌虾教学建模。体色、姿态及卵巢发育情况为示意，鳃、刚毛、腺小管和神经分支减数绘制。参照同种雄虾三维标本的甲壳和螯形，不沿用其生殖附肢。',view:{azimuth:-.24,elevation:.85},parts,build,
    sources:[
      {title:'ffish.asia · 克氏原螯虾雄性标本三维外形',url:'https://sketchfab.com/3d-models/cc0-red-swamp-crayfish-p-clarkii-2c8fd6e8f66742c48644fe725241c1a8'},
      {title:'美国地质调查局 · 克氏原螯虾物种识别和分布',url:'https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=217'},
      {title:'美国地质调查局 · 头胸甲和大螯鉴别照片',url:'https://pubs.usgs.gov/fs/2011/3132/pdf/fs20113132.pdf'},
      {title:'兰德大学 Richard Fox · 原螯虾属外部与内部解剖',url:'https://lanwebs.lander.edu/faculty/rsfox/invertebrates/procambarus.html'},
      {title:'Journal of Crustacean Biology · 雌性腹肢与生殖结构',url:'https://academic.oup.com/jcb/article/43/4/ruad057/7325239'},
      {title:'Biology · 克氏原螯虾的卵巢形态与发育',url:'https://www.mdpi.com/2079-7737/14/9/1138'}
    ]};
})();
