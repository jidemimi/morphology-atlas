/* Adult female Holstein; head is toward -X, the cow's left is +Z, dorsal is +Y. */
(() => {
  "use strict";
  const records=[
    ["coat","黑白被毛与躯干","体表","短毛覆盖躯干和颈部。","保护皮肤并减少热量散失。荷斯坦牛可有黑白或红白花色。","观察背线、髋部骨点和腹部轮廓。斑块为这件黑白个体的示意花纹。"],
    ["face","头部、双角与鼻唇镜","头部与体表","双角从耳前上方的额骨两侧长出。鼻端及上唇前部是宽阔无毛的鼻唇镜。","牛角的角质鞘覆盖来自额骨的骨性角突。鼻孔通向呼吸道，鼻唇镜上的细沟与小区构成表面纹理，腺体分泌物使它保持湿润。牛取草时主要用舌卷握。","从耳根向上辨认较粗的角基，再沿着向外、向上弯曲的角鞘找到角尖。转到正面观察鼻孔和口裂，转到侧面寻找唇角。"],
    ["eyes","眼与眼睑","感觉","头部两侧，位于耳与鼻梁之间。","侧位的眼睛提供宽阔视野。","拉近眼部观察横向瞳孔、深色睑缘和上睫毛。"],
    ["ears","耳廓","听觉","头部两侧，位于双眼后上方。","外耳廓收集声音，可转向声源。","对照耳廓有短毛的外缘与内面凹陷的耳甲。"],
    ["legs","四肢","运动","前肢在胸廓两旁，后肢在骨盆两侧。","承重并驱动行走。","前肢腕部下方与后肢跗部下方都较细。比较后肢膝关节和向后突出的跗关节。"],
    ["hooves","偶蹄与悬蹄","运动","各肢最远端。","每足的第三、四趾为主要负重趾。","从前下方寻找两瓣蹄之间的裂隙；稍高的足后侧还有两枚小悬蹄。"],
    ["tail","尾与尾刷","体表与运动","尾根接在荐部后方。","长尾末端的毛束可驱赶体表昆虫。","从尾根追到细长尾干，再观察末端逐束变尖的尾刷毛。"],
    ["udder","乳房与四枚乳头","泌乳","腹后部下方、两后肢之间。","乳房的四个独立乳区各经一个乳头排出乳汁。","转到腹面，按前后、左右分辨四枚乳头。正侧面可能出现遮挡。"],
    ["mouth","舌与舌隆凸","摄食","舌尖朝向下前齿，舌体位于下牙弓内，舌背后部具有隆凸。","伸出的舌能卷握草料，还能移动与混合正在咀嚼的食物。","张口后沿宽舌从舌尖向后看；隔离观察舌体变宽以及舌背后部的隆起。"],
    ["incisors","上齿垫与下前齿","摄食","上颌前端为坚韧的无齿齿垫，下颌前端有八枚门齿样牙，最外侧一对是犬齿。","下前齿把草料压在上齿垫，配合舌和头部动作取食。","从前方看上方整块弧形齿垫与下方八枚独立齿冠，转到侧面观察后面的无齿间隙。"],
    ["premolars","前臼齿","消化与反刍","齿隙之后、臼齿之前，每侧上、下颌各有三枚恒前臼齿。","前臼齿与臼齿一起参与咀嚼，恒前臼齿会替换乳前臼齿。","提颊后由前向后数三枚较短的牙冠，再比较最后一枚前臼齿与第一枚臼齿咬合面的大小。"],
    ["cheekTeeth","臼齿（磨牙）","消化与反刍","位于前臼齿之后，每侧上、下颌各三枚，最末的下臼齿后部另有较小的一叶。","左右磨动时，月牙形的釉质嵴和较软的牙本质共同研磨纤维。恒臼齿来自新增的后方牙位，不替换乳牙。","点选后颊壁进一步提起。沿一侧数三枚臼齿，比较第一、二枚较大的双叶磨面和末枚下臼齿后端的小叶。"],
    ["brain","脑与脊髓","神经","颅内大脑经脑干接入沿背部延伸的脊髓。","整合感觉并协调运动和其他生理活动。","从头部向后辨认大脑、小脑及通向颈部的脊髓。"],
    ["lungs","气管与肺","呼吸","气管沿颈部进入胸腔，肺在心脏左右两侧。","气道输送空气，肺组织进行气体交换。","沿气管追至左右主支气管，再找主分叉前通往右前肺叶的气管支气管。"],
    ["heart","心脏与大血管","循环","胸腔前半段偏腹侧，位于两肺之间、膈之前。","通过肺循环和体循环输送血液。","观察心尖朝腹侧，主动脉由心基部向背侧延伸。"],
    ["diaphragm","膈","呼吸","胸腔与腹腔的交界处。","收缩改变胸腔容积，并将心肺与腹内消化器官隔开。","转至侧面，从网胃向前可见膈，再向前是心脏。"],
    ["esophagus","食管","消化","从咽经颈胸部，穿过膈至瘤胃与网胃交界附近。","将饲料送入前胃；反刍时食团可经此返回口腔。","先在颈部比较食管与气管，再追踪它进入腹腔的走向。"],
    ["rumen","瘤胃","反刍消化","主要占据腹腔左侧，向后延伸，腹囊可越过中线。","容纳微生物发酵，肌肉运动混合内容物；黏膜乳头扩大吸收面积。","剖开后比较背、腹囊，可见肌性瘤胃柱与局部成片的指状乳头。"],
    ["reticulum","网胃","反刍消化","瘤胃前方，紧邻膈的后面，靠近腹侧正中。","与瘤胃协同混合、分选内容物，颗粒可重新反刍或继续进入瓣胃。","放大剖面，沿网格状黏膜嵴看相邻多角形小室共用的边。"],
    ["omasum","瓣胃","反刍消化","位于前腹部右侧，接网胃，腹侧邻皱胃。","大小不等的瓣叶分隔内容物，参与进一步吸收水分与发酵产物。","从侧方剖入，可见由壁向腔内伸展的多层瓣叶，长短瓣叶交错排列。"],
    ["abomasum","皱胃","反刍消化","沿前腹部腹底铺开，幽门部偏右，接十二指肠。","腺黏膜分泌盐酸和消化酶，是四室中的腺胃。","沿弯曲胃体辨认大皱襞，并追到较窄的幽门部。切面有时把弯向另一侧的胃段截成两个轮廓，移动滑块可看清它们如何相连。"],
    ["bowel","小肠与大肠","消化","腹腔中后部，主要在瘤胃右侧。","参与消化、吸收和残渣输送；牛的升结肠具有旋袢。","从皱胃幽门追踪十二指肠，再比较细肠袢、盲肠与盘曲的结肠。"],
    ["liver","肝与胆囊","消化与代谢","紧贴膈腹侧面，主要居腹腔右前方。","肝进行代谢并生成胆汁，胆囊储存胆汁。","由右侧观察宽扁的肝叶，寻找内脏面上的绿色胆囊。"],
    ["spleen","脾","淋巴与循环","位于瘤胃前部左侧面和体壁之间。","过滤血液，并参与免疫反应。","转到牛体左侧，观察贴在瘤胃背前方的扁平长器官。"],
    ["urinary","肾、输尿管与膀胱","泌尿","肾在腰部腹壁下，右肾较靠前，左肾被瘤胃推向中线右侧。","肾滤过血液、形成尿液；输尿管将其送往膀胱。","比较分叶的肾表面，追踪两条输尿管到骨盆入口附近的膀胱。"],
    ["uterus","卵巢与双角子宫","生殖","未妊娠成年母牛的骨盆入口附近。","卵巢产生卵母细胞和激素，子宫为胚胎发育提供环境。","隔离后辨认两侧卵巢、弯曲子宫角、较短的子宫体及后方子宫颈。"],
    ["mammary","乳腺组织与乳池","泌乳","四个乳区内部，上通腺组织，下接各自乳头。","乳汁由腺组织产生，经乳导管、乳池和乳头管排出。","单独显示后从腹面数出四路腺体、腺池与乳头管，追踪每个乳区各自的出口。"]
  ];
  const parts=records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  const exterior=new Set(["coat","face","eyes","ears","legs","hooves","tail","udder"]);

  function build(T){
    const outer=new T.Group(),inner=new T.Group(),G={};
    for(const p of parts){const g=new T.Group();g.name=p.name;g.userData.part=p.id;(exterior.has(p.id)?outer:inner).add(g);G[p.id]=g;}
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),tau=Math.PI*2,PI=Math.PI;
    const lerp=(a,b,t)=>a+(b-a)*t, sat=x=>Math.max(0,Math.min(1,x)),ease=t=>t*t*(3-2*t);
    const mat=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.68,side:T.DoubleSide,...props});
    const unit=new T.SphereGeometry(1,22,15);
    const mesh=(id,geometry,material)=>{const o=new T.Mesh(geometry,material);o.userData.part=id;G[id].add(o);return o;};
    function oval(id,p,s,m,rotation){const o=mesh(id,unit,m);o.position.copy(p);o.scale.set(...s);if(rotation)o.rotation.set(...rotation);return o;}
    function grid(rows,cols,point,flip=false){
      const pos=[],uv=[],ix=[];
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const u=i/rows,v=j/cols,p=point(u,v);pos.push(p.x,p.y,p.z);uv.push(u,v);
        if(i<rows&&j<cols){const k=i*(cols+1)+j,n=k+cols+1;
          if(flip)ix.push(k,k+1,n,n,k+1,n+1);else ix.push(k,n,k+1,k+1,n,n+1);}}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
    }
    // Cross-sections follow a curve with radii transverse to, and within, the sagittal plane.
    function loftFn(knots){
      const path=new T.CatmullRomCurve3(knots.map(k=>V(k[0],k[1],k[2])),false,"centripetal"),frames=new Map();
      return (t,v)=>{
        if(!frames.has(t)){
          const q=t*(knots.length-1),i=Math.min(knots.length-2,Math.floor(q)),f=ease(q-i),a=knots[i],b=knots[i+1],d=path.getTangent(t),lat=V(0,0,1).addScaledVector(d,-d.z).normalize(),up=lat.clone().cross(d).normalize();
          frames.set(t,[path.getPoint(t),lat,up,lerp(a[3],b[3],f),lerp(a[4]??a[3],b[4]??b[3],f)]);}
        const [p,l,h,r1,r2]=frames.get(t),a=v*tau;return p.clone().addScaledVector(l,r1*Math.cos(a)).addScaledVector(h,r2*Math.sin(a));
      };
    }
    function loft(id,knots,m,rows=36,cols=18){const fn=loftFn(knots);mesh(id,grid(rows,cols,fn),m);return fn;}
    function tube(id,points,rad,m,n=20,sides=8){const curve=new T.CatmullRomCurve3(points.map(p=>Array.isArray(p)?V(...p):p));return mesh(id,new T.TubeGeometry(curve,n,rad,sides,false),m);}
    function copies(id,geo,m,items){
      const o=new T.InstancedMesh(geo,m,items.length),tmp=new T.Object3D();
      items.forEach(([p,s,dir],i)=>{tmp.position.copy(p);tmp.scale.set(...s);tmp.quaternion.identity();if(dir)tmp.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());tmp.updateMatrix();o.setMatrixAt(i,tmp.matrix);});
      o.instanceMatrix.needsUpdate=true;o.userData.part=id;G[id].add(o);return o;
    }
    let rngState=71651;
    const rand=()=>((rngState=Math.imul(1664525,rngState)+1013904223|0)>>>0)/4294967296;
    const coef=(u,st)=>{const n=st.length-1,q=u*n,i=Math.min(n-1,Math.floor(q)),t=q-i;
      return st[i].map((k,j)=>lerp(k,st[i+1][j],j===0?t:ease(t)));};
    function tex(width,height,sample,facial=false){
      const cn=document.createElement("canvas");cn.width=width;cn.height=height;const c=cn.getContext("2d"),im=c.createImageData(width,height);
      const hair=window.AtlasCowHair;
      const bend=Array.from({length:width},(_,x)=>Math.round((facial?12:19)*Math.sin(x/width*7+.35)));
      for(let y=0;y<height;y++){
        const v=1-(y+.5)/height,drift=Math.round(11*Math.sin(v*6.283));
        for(let x=0;x<width;x++){
          const u=(x+.5)/width,col=sample(u,v),i=(y*width+x)*4;
          const strand=hair?(hair[(((y+bend[x])&255)<<8)+((x+drift)&255)]-128)*.20:0;
          const n=(rand()-.5)*2.2+strand;
          for(let j=0;j<3;j++)im.data[i+j]=col[j]+n;
          im.data[i+3]=255;
        }
      }
      c.putImageData(im,0,0);
      for(let j=0;j<2;j++){c.strokeStyle=j?"rgba(229,215,188,.034)":"rgba(42,39,35,.055)";c.lineWidth=.48;c.beginPath();
        for(let i=0;i<width*height/12;i++){const x=rand()*width,y=rand()*height,l=1.8+rand()*4.2,u=x/width,v=y/height;
          const flow=facial?.34*Math.sin(tau*v)+.52*Math.sin(4*u-.84):.55*Math.cos(5*u-.65)+.46*Math.sin(tau*v-1.2);
          const dx=facial?-l:l,dy=flow*l;
          c.moveTo(x,y);c.quadraticCurveTo(x+.55*dx,y+.31*dy,x+dx,y+dy);}c.stroke();}
      const map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
    }
    function pigment(x,h,s){
      const X=x+.066*Math.sin(5.8*h+2.5*x+s)+.030*Math.sin(14*h-5.7*x)+.013*Math.cos(43*h+16*x);
      const H=h+.125*Math.sin(3.1*x-.9*s)+.090*Math.sin(7.6*x+3*h+1.3*s)+.024*Math.sin(24*x-6*h);
      const oval=(cx,cy,rx,ry)=>((X-cx)/rx)**2+((H-cy)/ry)**2;
      const shoulder=Math.min(oval(-.98+.08*s,.26,.43,.99),oval(-.79+.09*s,-.38,.31,.56));
      const flank=Math.min(oval(.47-.083*s,.49,.625,.79),oval(.35+.045*s,-.09,.56,.66),oval(.72-.12*s,-.43,.30,.40));
      const whiteNotch=oval(.09+.08*s,-.57,.13,.40);
      const islands=Math.min(oval(1.26+.055*s,.22,.12,.17),oval(.97+.05*s,-.40,.11,.16),oval(-.36+.12*s,-.73,.13,.17));
      return sat((1.01-Math.min(shoulder,Math.max(flank,2-whiteNotch),islands))*23);
    }
    function coatRGB(black,u,v){const light=.5+.5*Math.sin(u*13+Math.cos(v*tau)*1.6)*Math.cos(v*16+u*5);
      return [lerp(235+7*light,39+14*light,black),lerp(230+7*light,37+12*light,black),lerp(216+10*light,33+10*light,black)];}
    const bodyStations=[[-1.25,.56,.18,.08],[-1.14,.55,.34,.17],[-1.04,.54,.46,.28],
      [-.90,.485,.616,.398],[-.73,.449,.696,.465],[-.49,.423,.691,.509],[-.14,.384,.722,.574],
      [.22,.365,.748,.621],[.58,.373,.749,.596],[.88,.416,.750,.548],[1.10,.423,.742,.534],
      [1.27,.425,.690,.503],[1.38,.432,.630,.454],[1.45,.448,.516,.369],[1.49,.473,.322,.242],[1.52,.505,.012,.014]];
    // Preserve the crest line while carrying the underside of the throat
    // forward under the jaw, widening gradually toward the brisket.
    const neckStations=[[-1.705,1.049,.091,.130,.099],[-1.61,.905,.247,.169,.087],
      [-1.49,.836,.274,.181,.067],[-1.34,.768,.309,.198,.043],[-1.17,.717,.355,.222,.020],
      [-1.015,.651,.448,.274,.007]];
    const trunkStations=[...neckStations,...bodyStations.slice(3).map(row=>[...row,0])];
    const trunkU=x=>(x-trunkStations[0][0])/(trunkStations.at(-1)[0]-trunkStations[0][0]);
    const xAt=t=>lerp(trunkStations[0][0],trunkStations.at(-1)[0],t);
    function conformation(x){
      let i=0;while(i<trunkStations.length-2&&x>trunkStations[i+1][0])i++;
      const a=trunkStations[i],b=trunkStations[i+1],p=trunkStations[Math.max(i-1,0)],q=trunkStations[Math.min(i+2,trunkStations.length-1)];
      const dx=b[0]-a[0],t=sat((x-a[0])/dx);
      return a.slice(1).map((value,j)=>{const k=j+1;return (2*t**3-3*t*t+1)*value+(t**3-2*t*t+t)*(b[k]-p[k])*dx/(b[0]-p[0])
        +(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*(q[k]-value)*dx/(q[0]-a[0]);});
    }
    function bodyColor(black,u,v){
      const rgb=coatRGB(black,u,v);
      return rgb.map((value,i)=>value-black*(i===2?12:16));
    }
    const bodyMap=tex(960,448,(u,v)=>{const a=tau*v,x=xAt(u),n=ease(sat((x+1.12)/.34));
      const neckDark=.96-.20*Math.exp(-(((x+1.28)/.17)**2))*Math.max(0,Math.sin(a))**4;
      return bodyColor(lerp(neckDark,pigment(x,Math.cos(a),Math.sin(a)),n),u,v);});
    function torso(u,v){const x=xAt(u),[cy,h,w,z]=conformation(x),a=tau*v,side=Math.sin(a),up=Math.cos(a);
      const bump=(c,k)=>Math.exp(-(c*c)/k),hips=.050*bump(x-.98,.033)*bump(up-.66,.09);
      const scap=.038*bump(x+.78+.15*up,.034)*bump(up-.10,.27);
      const ventral=Math.max(0,-up),dewlap=.108*bump(x+1.14,.060)*ventral**12;
      const neck=bump(x+1.21,.091),jugular=.18*Math.sin((x+1.34)*4)-.24;
      const muscle=neck*(.015*bump(up-jugular-.26,.056)-.011*bump(up-jugular,.026)+.011*bump(up-jugular+.23,.034))
        +.007*neck*ventral**3*Math.cos(51*x+6*up);
      const barrel=ease(sat((x+.94)/.42))*(1-ease(sat((x-1.38)/.14)));
      const pelvic=bump(x-1.11,.107)*(.058*bump(up+.12,.21)+.034*bump(up-.61,.039));
      const flank=.033*bump(x-.72,.035)*bump(up-.25,.20);
      const upperArm=.030*bump(x+.74-.12*up,.023)*bump(up-.10,.27);
      const rib=.007*bump(x-.12,.42)*bump(up-.14,.31)*Math.cos(20*x-5*up);
      const spread=w*(1+.052*Math.sin(2*a)**2)+hips+scap+muscle+barrel*(pelvic-flank+rib)+upperArm;
      const shapedSide=Math.sign(side)*Math.abs(side)**(1-.16*barrel);
      const topline=.030*bump(x+.69,.05)*Math.max(0,up)**3+.021*bump(x-1.03,.063)*Math.max(0,up)**3;
      const tailGroove=.042*ease(sat((x-1.27)/.18))*Math.exp(-((spread*shapedSide/.086)**2))*bump(up-.05,.72);
      return V(x-tailGroove,cy+h*up+topline-dewlap,z+spread*shapedSide);}
    const trunkRows=156,trunkCols=88;
    const torsoGeo=grid(trunkRows,trunkCols,torso);
    const torsoSkin=mesh("coat",torsoGeo,mat(0xffffff,{map:bodyMap,roughness:.87,envMapIntensity:.51}));
    const deep=mat(0x403530),pale=mat(0xe2dbbf),hideDark=mat(0x353430),gum=mat(0xb98d84),horn=mat(0x665342),hairlight=mat(0xdad3bc);
    // The forehead and muzzle are angled gently toward the observer.
    const faceKnots=[[-2.14,.449,.270,.183,.108],[-2.08,.483,.247,.180,.129],[-1.98,.590,.208,.161,.143],[-1.87,.738,.164,.167,.167],[-1.78,.888,.128,.213,.190],[-1.70,1.013,.100,.237,.167],[-1.62,1.057,.084,.188,.121],[-1.55,1.014,.065,.107,.109],[-1.54,.899,.069,.034,.047]];
    const faceMap=tex(500,280,(u,v)=>{const a=tau*v,up=Math.sin(a),across=Math.cos(a);
      const edge=.76+.10*up+.025*Math.sin(7*a)+.016*Math.cos(14*a+8*u);
      const temple=sat((u-edge)*42)*(1-sat((up-.46)*4));
      const speck=Math.exp(-(((u-.60-.018*across)/.018)**2+((up+.48+.16*across)/.105)**2));
      const black=Math.max(temple,sat((speck-.58)*3.5));
      const shade=.92+.065*(.5+.5*up)+.015*Math.sin(11*u+3*across);
      return coatRGB(black,u,v).map(value=>value*shade);},true);
    // Extend the existing facial loft around the muzzle. The lips and the wet
    // plate share one surface, with recessed nares and a crease between the lips.
    const headFn=loftFn(faceKnots),capEnd=.183,base=V(...faceKnots[0].slice(0,3));
    const rostral=V(-.943,.010,.333).normalize(),lateral=V(.333,0,.943).normalize();
    function capPoint(t,v){
      const a=PI*.5*t/capEnd,r=Math.sin(a)**.84;
      const q=headFn(0,v).sub(base).multiplyScalar(r);
      return base.clone().add(q).addScaledVector(rostral,.125*Math.cos(a)**.70);
    }
    // The coat centreline angles upward at the start of the face. Match its
    // tangent at every point of the joining ring, including the bridge and chin.
    const capJoin=capEnd*.58,coatJoin=capEnd+.186,span=coatJoin-capJoin,hinge=new Map();
    const coatPoint=(t,v)=>headFn((t-capEnd)/(1-capEnd),v);
    function rawFace(t,v){
      if(t<=capJoin)return capPoint(t,v);if(t>=coatJoin)return coatPoint(t,v);
      if(!hinge.has(v)){
        const e=.00015;
        const start=capPoint(capJoin,v),end=coatPoint(coatJoin,v);
        const ds=capPoint(capJoin+e,v).sub(capPoint(capJoin-e,v)).multiplyScalar(span/(2*e));
        const de=coatPoint(coatJoin+e,v).sub(coatPoint(coatJoin-e,v)).multiplyScalar(span/(2*e));
        hinge.set(v,[start,ds,end,de]);
      }
      const [p,a,q,b]=hinge.get(v),f=(t-capJoin)/span,ff=f*f;
      return p.clone().multiplyScalar((2*f-3)*ff+1).addScaledVector(a,((f-2)*f+1)*f)
        .addScaledVector(q,(3-2*f)*ff).addScaledVector(b,(f-1)*ff);
    }
    const smooth=(a,b,x)=>ease(sat((x-a)/(b-a)));
    // In front the moist upper lip slightly overlaps the lower one. Along
    // either cheek the contact turns inward at a short, compressed commissure.
    const oralAxis=V(.943,0,-.333).normalize(),oralCross=V(-oralAxis.z,0,oralAxis.x);
    const lipOrigin=V(-2.263,0,.3135);
    function lipContact(s,l){
      const side=smooth(.043,.154,Math.abs(l));
      const contact=.404+.190*s+.0145*smooth(.083,.251,s)
        +.0032*side*Math.exp(-(((s-.232)/.044)**2))
        -.0041*Math.exp(-((l/.065)**2))*(1-smooth(.045,.125,s));
      // The deep, unseen cheek rejoins the native dental coordinate frame.
      const f=.131-s,b=Math.max(0,-f),deep=.398+.020*(1-smooth(-.005,.117,f))+.42*b
        +.004*Math.sin(1.6*Math.atan2(Math.abs(l),f))+.25*Math.max(0,s-.24)+.38*Math.max(0,s-.36);
      return lerp(contact,deep,smooth(.282,.436,s));
    }
    function facialRelief(p){
      const rx=p.x-base.x,rz=p.z-base.z,f=rx*rostral.x+rz*rostral.z,l=rx*lateral.x+rz*lateral.z;
      const angle=Math.atan2(Math.abs(l),f),y=p.y;
      const s=(p.x-lipOrigin.x)*oralAxis.x+(p.z-lipOrigin.z)*oralAxis.z;
      const lateralOffset=(p.x-lipOrigin.x)*oralCross.x+(p.z-lipOrigin.z)*oralCross.z;
      const d=y-lipContact(s,lateralOffset);
      const side=smooth(.060,.148,Math.abs(l)),corner=smooth(.145,.283,s);
      const taper=1-smooth(.161,.300,s);
      const groove=Math.exp(-((d/((.0038+.0014*side)*(1-.28*corner)))**2))*taper*(1-.20*corner);
      const u=(angle-.84)/.402,v=(y-.486-.015*u-.006*u*u)/(.033*(1-.19*Math.max(-1,Math.min(1,u))));
      const ala=.16*Math.exp(-(((u+.03)/.41)**2))*Math.max(0,-v);
      const r=Math.hypot(u,v+ala),opening=1-smooth(.53,1.02,r);
      const wing=Math.exp(-(((r-1.02)/.24)**2))*(.14+.80*smooth(-.38,.89,v+.27*u));
      const upperRoll=.0078*Math.exp(-(((d-.013)/.022)**2));
      const lowerRoll=.0051*Math.exp(-(((d+.017)/.025)**2));
      const displacement=taper*(upperRoll+lowerRoll)-.0046*groove-.037*opening+.0074*wing;
      return {f,l,angle,d,groove,opening,displacement};
    }
    function facePoint(u,v){
      const p=rawFace(u,v);
      if(u>.43){
        const dx=(p.x+1.751)/.097,dy=(p.y-.922+.055*(p.x+1.751))/.061,r=Math.hypot(dx,dy);
        const side=Math.sign(p.z-.12),recess=.024*Math.exp(-(r*r)*1.8),brow=.018*Math.exp(-(((r-1.03)/.38)**2))*Math.max(0,dy);
        const masseter=Math.exp(-((((p.x+1.705)/.128)**2)+(((p.y-.805+.21*(p.x+1.705))/.140)**2)));
        const jawBorder=smooth(.73,.90,p.y+.22*(p.x+1.74));
        const roof=smooth(.027,.116,Math.abs(p.z-.12));
        const orbitRidge=Math.exp(-(((p.x+1.720)/.104)**2+((p.y-.994-.31*(p.x+1.720))/.043)**2));
        const bridge=Math.exp(-(((p.x+1.857)/.096)**2+((p.y-.821-.82*(p.x+1.857))/.138)**2));
        p.z+=side*(.74*brow-.76*recess+roof*(.011*orbitRidge-.009*bridge)+.029*masseter*smooth(.055,.115,Math.abs(p.z-.12)));
        p.x+=.068*masseter*(1-.42*jawBorder);p.y-=.044*masseter;
        return p;
      }
      const er=.00012,du=rawFace(Math.min(1,u+er),v).sub(rawFace(Math.max(0,u-er),v));
      const dv=rawFace(u,v+er).sub(rawFace(u,v-er));
      let normal=du.cross(dv).normalize();if(u<.00015)normal=rostral;
      const relief=facialRelief(p);
      p.addScaledVector(normal,relief.displacement);
      const chin=smooth(.010,.071,-relief.d)*(1-smooth(.100,.219,-relief.f));
      p.y-=.002*chin;
      p.addScaledVector(rostral,-.024*chin*smooth(-.08,.082,relief.f));
      p.addScaledVector(lateral,-.095*relief.l*chin);
      return p;
    }
    // Preserve the original coat texture beyond the hairless plate. The
    // polygonal islets in the nasolabial skin use deterministic local seeds.
    const seed=(x,y,k)=>{let h=Math.imul(x+173,374761393)+Math.imul(y+349,668265263)+k*69069;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;};
    function islet(x,y){
      const ix=Math.floor(x),iy=Math.floor(y);let near=9,next=9,shade=0;
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
        const i=ix+a,j=iy+b,dx=i+.19+.62*seed(i,j,1)-x,dy=j+.19+.62*seed(i,j,2)-y,dist=dx*dx+dy*dy;
        if(dist<near){next=near;near=dist;shade=seed(i,j,3);}else if(dist<next)next=dist;
      }
      return (1-smooth(0,.105,next-near))*(-6)+(shade-.5)*4;
    }
    const sourceCanvas=faceMap.image,source=sourceCanvas.getContext('2d').getImageData(0,0,sourceCanvas.width,sourceCanvas.height).data;
    const facialCanvas=document.createElement('canvas');facialCanvas.width=960;facialCanvas.height=576;
    const paint=facialCanvas.getContext('2d'),im=paint.createImageData(facialCanvas.width,facialCanvas.height);
    // The red channel describes shallow nose-print relief; green carries roughness.
    const detailCanvas=document.createElement('canvas');detailCanvas.width=facialCanvas.width;detailCanvas.height=facialCanvas.height;
    const detailCtx=detailCanvas.getContext('2d'),detail=detailCtx.createImageData(detailCanvas.width,detailCanvas.height);
    for(let i=0;i<facialCanvas.width;i++)for(let j=0;j<facialCanvas.height;j++){
      const t=(i+.5)/facialCanvas.width,v=1-(j+.5)/facialCanvas.height,old=sat((t-capEnd)/(1-capEnd));
      const src=4*(Math.min(sourceCanvas.height-1,Math.floor((1-v)*sourceCanvas.height))*sourceCanvas.width+
        Math.min(sourceCanvas.width-1,Math.floor(old*sourceCanvas.width))),dst=4*(j*facialCanvas.width+i);
      let red=source[src],green=source[src+1],blue=source[src+2];
      let relief=128,rough=224;
      if(t<.43){
        const p=rawFace(t,v),{f,l,angle,d,groove,opening}=facialRelief(p);
        const edge=.022*Math.sin(26*l+14*p.y)+.005*Math.sin(l*78-p.y*27);
        const cap=smooth(-.101,-.012,f+edge)*(1-smooth(.553,.608,p.y));
        const plate=cap*smooth(-.007,.010,d);
        const lower=cap*(1-smooth(-.005,.016,d))*(.16+.84*smooth(-.062,-.010,d));
        const dark=smooth(.40,.71,.56*Math.sin(25*l-6*p.y+.32)+.28*Math.sin(57*l+22*p.y)+.30*Math.cos(44*f+12*p.y));
        const grain=islet(Math.sign(l)*angle*24+2.5*p.y,p.y*166+.31*Math.sin(angle*7)),blush=3*Math.sin(27*l+21*p.y);
        red=lerp(red,lerp(182+blush,115,dark)+grain*1.5,plate);
        green=lerp(green,lerp(146+blush,108,dark)+grain*1.3,plate);
        blue=lerp(blue,lerp(137+blush,105,dark)+grain*1.3,plate);
        red=lerp(red,lerp(162,117,dark)+grain*.32,lower*.90);green=lerp(green,lerp(138,109,dark)+grain*.32,lower*.90);
        blue=lerp(blue,lerp(129,105,dark)+grain*.32,lower*.90);
        const contactShade=groove*(.61-.15*smooth(.08,.20,Math.abs(l)));
        red=lerp(lerp(red,91,contactShade),29,.985*opening);
        green=lerp(lerp(green,70,contactShade),23,.985*opening);
        blue=lerp(lerp(blue,66,contactShade),24,.985*opening);
        const exposedPlate=plate*(1-opening);
        relief=128+exposedPlate*grain*10;rough=lerp(232,122+2*grain,exposedPlate);
      }
      im.data[dst]=red;im.data[dst+1]=green;im.data[dst+2]=blue;im.data[dst+3]=255;
      detail.data[dst]=relief;detail.data[dst+1]=rough;detail.data[dst+2]=0;detail.data[dst+3]=255;
    }
    paint.putImageData(im,0,0);const skinMap=new T.CanvasTexture(facialCanvas);skinMap.colorSpace=T.SRGBColorSpace;
    skinMap.wrapT=T.RepeatWrapping;skinMap.anisotropy=4;faceMap.dispose();
    detailCtx.putImageData(detail,0,0);
    const faceRows=184,faceCols=192,faceGeo=grid(faceRows,faceCols,facePoint),skinNormals=faceGeo.attributes.normal;
    for(let row=0;row<=faceRows;row++){
      const i=row*(faceCols+1),j=i+faceCols,n=V(0,0,0).fromBufferAttribute(skinNormals,i).add(V(0,0,0).fromBufferAttribute(skinNormals,j)).normalize();
      skinNormals.setXYZ(i,n.x,n.y,n.z);skinNormals.setXYZ(j,n.x,n.y,n.z);
    }

    // The neck, barrel and all four limbs use the same position on the same photograph-
    // textured plate. Crossing the anatomical selection boundary changes no texel.
    const xmin=-1.73,xspan=3.60,ymin=-1.178,yspan=2.389;
    const frozenSeed=rngState;
    const shotCoat=tex(1280,1408,(u,v)=>{
      const side=v>=.5?1:-1,y=ymin+((v*2)%1)*yspan,x=xmin+u*xspan,hind=x>.18;
      const [cy,h]=conformation(Math.max(-1.705,Math.min(1.515,x))),up=Math.max(-1,Math.min(1,(y-cy)/h));
      const sn=side*Math.sqrt(Math.max(0,1-up*up)),t=Math.atan2(sn,up)/tau;
      const neck=.96-.20*Math.exp(-(((x+1.28)/.17)**2))*Math.max(0,Math.sin(t*tau))**4;
      const primary=lerp(neck,pigment(x,up,sn),ease(sat((x+1.12)/.34)));
      const wave=.027*Math.sin(33*x+side)+.029*Math.sin(12*x+2.8*y)+.013*Math.cos(92*x-11*y);
      const hock=hind?Math.abs(y+.54+wave)-(.11+(side<0?.033:0)):
        Math.min(Math.abs(y+.53+wave)-.103,Math.abs(y+.86+.064*Math.sin(12*x+side)-wave)-(.067+(side<0?.047:0)));
      const mark=lerp(primary,1-smooth(-.019,.019,hock),1-smooth(-.35,-.10,y));
      return bodyColor(mark,trunkU(x),t);
    });
    rngState=frozenSeed;

    // Reconstruct the junction as one transverse surface. Slice the constructed
    // head and neck transversely, take their smooth radial envelope, then add
    // the caudoventral angle of the mandible and the masseter over its ramus.
    // The fitted skin inherits its pigmentation from the two original UV maps.
    function joinHeadToNeck(head,body,faceTexture,bodyTexture){
      // End on a trunk ring. Each pair of rim edges shares the corresponding
      // coat edge and its normals, even though the head remains selectable.
      const seamRow=19,start=-1.930,end=xAt(seamRow/trunkRows),R=148,A=2*trunkCols;
      const rim=seamRow*(trunkCols+1),bp=body.attributes.position,bn=body.attributes.normal;
      function edgeValue(attr,j,c){
        const i=rim+Math.floor(j/2),a=attr.array[3*i+c];
        return j%2?(a+attr.array[3*i+c+3])*.5:a;
      }
      const sliceEdges=(g)=>{
        const rings=Array.from({length:R+1},()=>[]),p=g.attributes.position,uv=g.attributes.uv,ix=g.index.array;
        for(let n=0;n<ix.length;n+=3){
          const ids=[ix[n],ix[n+1],ix[n+2]],xs=ids.map(i=>p.getX(i)),lo=Math.min(...xs),hi=Math.max(...xs);
          if(hi<start||lo>end||hi-lo<1e-9)continue;
          const first=Math.max(0,Math.ceil((lo-start)*R/(end-start))),last=Math.min(R,Math.floor((hi-start)*R/(end-start)));
          for(let row=first;row<=last;row++){
            const x=start+(end-start)*row/R,cut=[];
            for(let j=0;j<3;j++){const k=(j+1)%3;if((xs[j]<=x)===(xs[k]<=x))continue;
              const t=(x-xs[j])/(xs[k]-xs[j]),a=ids[j],b=ids[k];
              cut.push([lerp(p.getY(a),p.getY(b),t),lerp(p.getZ(a),p.getZ(b),t),
                lerp(uv.getX(a),uv.getX(b),t),lerp(uv.getY(a),uv.getY(b),t)]);}
            if(cut.length===2)rings[row].push(cut);
          }
        }return rings;
      };
      const segments=[sliceEdges(head),sliceEdges(body)],images=[faceTexture,bodyTexture].map(map=>{
        const im=map.image;return {w:im.width,h:im.height,p:im.getContext('2d').getImageData(0,0,im.width,im.height).data};});
      const colorAt=(image,uv)=>{
        if(!uv)return [32,31,29];const x=Math.min(image.w-1,Math.floor(sat(uv[1])*image.w));
        const v=uv[2]-Math.floor(uv[2]),y=Math.min(image.h-1,Math.floor((1-v)*image.h)),i=4*(y*image.w+x);
        return [image.p[i],image.p[i+1],image.p[i+2]];
      };
      function boundary(segments,cy,cz,dy,dz){
        let best=null,max=-Infinity;
        for(const [p,q] of segments){
          const ay=p[0]-cy,az=p[1]-cz,ey=q[0]-p[0],ez=q[1]-p[1],det=dy*ez-dz*ey;
          if(Math.abs(det)<1e-11)continue;
          const t=(ay*ez-az*ey)/det,u=(ay*dz-az*dy)/det;
          if(t>max&&t>0&&u>=-.00001&&u<=1.00001){max=t;best=[t,lerp(p[2],q[2],u),lerp(p[3],q[3],u)];}
        }return best;
      }
      const path=[[-1.93,.64,.187],[-1.84,.743,.163],[-1.74,.855,.128],[-1.64,.925,.095],
        [-1.54,.938,.076],[-1.44,.905,.060],[-1.318,.835,.043]];
      const centres=x=>{let n=0;while(n<path.length-2&&x>path[n+1][0])n++;
        const a=path[n],b=path[n+1],t=(x-a[0])/(b[0]-a[0]);return [lerp(a[1],b[1],t),lerp(a[2],b[2],t)];};
      const softmax=(a,b,k)=>Math.max(a,b)+Math.max(0,k-Math.abs(a-b))**2/(4*k);
      const points=[],colors=[],tri=[];
      for(let i=0;i<=R;i++){
        const u=i/R,x=lerp(start,end,u),[cy,cz]=centres(x),align=smooth(-1.64,-1.46,x);
        const t=sat((x+1.952)/.490),bulge=Math.sin(PI*t)**.49;
        const ramusY=.619+.243*t-.058*Math.exp(-(((t-.68)/.19)**2)),ramusZ=.190-.112*t;
        const h=.184*bulge,w=.200*bulge,h2=h*h,w2=w*w;
        const margin=smooth(0,.09,u)*(1-smooth(.86,1,u));
        for(let j=0;j<=A;j++){
          // Steer rays toward the corresponding coat vertex before the jaw ends.
          // Blending mismatched polar angles at the seam creases the jugular groove.
          const a=tau*j/A,target=align?torso(trunkU(x),j/A):null;
          const offset=align?Math.atan2(target.z-cz,target.y-cy)-a:0;
          const angle=a+align*Math.atan2(Math.sin(offset),Math.cos(offset));
          const dy=Math.cos(angle),dz=Math.sin(angle);
          const fh=boundary(segments[0][i],cy,cz,dy,dz),bh=boundary(segments[1][i],cy,cz,dy,dz);
          const rf=fh?fh[0]:-.45,rb=bh?bh[0]:-.45;
          let r=softmax(rf,rb,.055);
          if(bulge>.005){
            const sy=cy-ramusY,sz=cz-ramusZ,k=dy*dy/h2+dz*dz/w2,b=sy*dy/h2+sz*dz/w2,c=sy*sy/h2+sz*sz/w2-1;
            const blend=.035+.145*smooth(-.2,.9,-dy)*smooth(-1.72,-1.56,x);
            const disc=b*b-k*c;if(disc>0)r=softmax(r,(-b+Math.sqrt(disc))/k,blend);
          }
          r=lerp(Math.max(rf,rb),r,margin)-.0016*(1-smooth(0,.09,u));
          if(r<0)throw Error('Non-star-shaped bovine neck section at '+i+'/'+j);
          const beneathEye=cy+r*dy-(.821+.50*(x+1.76));
          const cheek=Math.exp(-(((x+1.765)/.153)**2))*Math.abs(dz)**2*margin;
          r+=cheek*(.013*Math.exp(-((beneathEye/.040)**2))-.009*Math.exp(-(((beneathEye+.060)/.049)**2)));
          const seam=smooth(-1.46,-1.39,x);
          let y=cy+r*dy,z=cz+r*dz;
          if(seam){
            y=lerp(y,i===R?edgeValue(bp,j,1):target.y,seam);
            z=lerp(z,i===R?edgeValue(bp,j,2):target.z,seam);
          }
          points.push(x,y,z);
          const f=colorAt(images[0],fh),b=colorAt(images[1],bh),weight=fh?(bh?smooth(-.115,.115,rb-rf):0):1;
          const shade=1+.025*Math.sin(29*x+33*y+18*z)*Math.sin(47*x-15*y);
          const irregular=.031*Math.sin(24*y+4*dz)+.016*Math.cos(49*y-7*z)+.008*Math.sin(86*y+5*dz);
          const nape=smooth(-.016,.016,x+1.586+irregular+.045*(.92-y));
          const cheekSpot=1-smooth(.57,1.05,((x+1.66-.012*dz)/.025)**2+((y-.825-.010*dz)/.019)**2);
          const marking=Math.max(nape,cheekSpot)*smooth(.26,.86,Math.abs(dz))*smooth(.31,.49,u)*(1-smooth(.75,.98,u));
          const black=[43,40,36];
          colors.push(f.map((v,k)=>Math.round(lerp(lerp(v,b[k],weight),black[k],marking)*shade)));
          if(i<R&&j<A){const n=i*(A+1)+j;tri.push(n,n+1,n+A+1,n+1,n+A+2,n+A+1);}
        }
      }
      const left=images[0].w,extra=512,width=left+extra,height=images[0].h,cn=document.createElement('canvas');
      cn.width=width;cn.height=height;const ctx=cn.getContext('2d');ctx.drawImage(faceTexture.image,0,0);
      const stamp=ctx.createImageData(extra,height);
      // Match the coat's planar hair projection through the two UV charts.
      const plate=shotCoat.image,pixels=plate.getContext('2d').getImageData(0,0,plate.width,plate.height).data;
      for(let x=0;x<extra;x++)for(let y=0;y<height;y++){
        const u=x*R/(extra-1),v=(1-(y+.5)/height)*A,i=Math.min(R-1,Math.floor(u)),j=Math.min(A-1,Math.floor(v)),k=i*(A+1)+j;
        const a=colors[k],b=colors[k+A+1],c=colors[k+1],e=colors[k+A+2],dst=4*(y*extra+x);
        const hair=1.4*Math.sin(x*1.78+y*.39)*Math.cos(y*.83-x*.27);
        for(let q=0;q<3;q++)stamp.data[dst+q]=lerp(lerp(a[q],b[q],u-i),lerp(c[q],e[q],u-i),v-j)+hair;
        const px=lerp(start,end,u/R),blend=smooth(-1.571,-1.396,px);
        if(blend){
          const component=q=>{
            const t=k*3+q,s=t+3*(A+1);
            return lerp(lerp(points[t],points[s],u-i),lerp(points[t+3],points[s+3],u-i),v-j);
          };
          const sx=(px-xmin)/xspan*plate.width-.5;
          const sy=(1-((component(2)>=0?1:0)+(component(1)-ymin)/yspan)/2)*plate.height-.5;
          const ix=Math.floor(sx),iy=Math.floor(sy),stride=plate.width*4;
          for(let q=0;q<3;q++){
            const s=iy*stride+ix*4+q;
            const value=lerp(lerp(pixels[s],pixels[s+4],sx-ix),lerp(pixels[s+stride],pixels[s+stride+4],sx-ix),sy-iy);
            stamp.data[dst+q]=lerp(stamp.data[dst+q],value,blend);
          }
        }
        stamp.data[dst+3]=255;
      }
      ctx.putImageData(stamp,left,0);const map=new T.CanvasTexture(cn);map.colorSpace=T.SRGBColorSpace;map.wrapT=T.RepeatWrapping;map.anisotropy=4;
      const hp=head.attributes.position,hn=head.attributes.normal,hu=head.attributes.uv,ix=head.index.array,indices=[],pos=[],norm=[],uv=[],remap=new Map();
      const keep=n=>{if(remap.has(n))return remap.get(n);
        const k=pos.length/3;pos.push(hp.getX(n),hp.getY(n),hp.getZ(n));norm.push(hn.getX(n),hn.getY(n),hn.getZ(n));
        uv.push(hu.getX(n)*left/width,hu.getY(n));remap.set(n,k);return k;};
      for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2];
        if(Math.min(hp.getX(a),hp.getX(b),hp.getX(c))<=start+.0018)indices.push(keep(a),keep(b),keep(c));}
      const collar=new T.BufferGeometry();collar.setAttribute('position',new T.Float32BufferAttribute(points,3));collar.setIndex(tri);collar.computeVertexNormals();
      const cc=collar.attributes.normal,offset=pos.length/3;
      for(let i=0;i<=R;i++)for(let j=0;j<=A;j++){
        const k=i*(A+1)+j;pos.push(...points.slice(3*k,3*k+3));
        if(i===R)norm.push(-edgeValue(bn,j,0),-edgeValue(bn,j,1),-edgeValue(bn,j,2));
        else norm.push(cc.getX(k),cc.getY(k),cc.getZ(k));
        uv.push((left+.5+(extra-1)*i/R)/width,j/A);}
      for(const i of tri)indices.push(offset+i);
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
      const bi=body.index.array,rest=[];
      for(let i=0;i<bi.length;i+=3){const a=bi[i],b=bi[i+1],c=bi[i+2];
        if(Math.min(a,b,c)>=rim)rest.push(a,b,c);}
      body.setIndex(rest);head.dispose();collar.dispose();faceTexture.dispose();
      return {geometry:g,map};
    }

    const fitted=joinHeadToNeck(faceGeo,torsoSkin.geometry,skinMap,bodyMap);
    const fullDetail=document.createElement('canvas');fullDetail.width=fitted.map.image.width;fullDetail.height=fitted.map.image.height;
    const details=fullDetail.getContext('2d');details.fillStyle='rgb(128,224,0)';details.fillRect(0,0,fullDetail.width,fullDetail.height);
    details.drawImage(detailCanvas,0,0);const surfaceMap=new T.CanvasTexture(fullDetail);
    surfaceMap.wrapT=T.RepeatWrapping;surfaceMap.anisotropy=4;
    const faceSkin=mesh("face",fitted.geometry,mat(0xffffff,{map:fitted.map,roughness:1,roughnessMap:surfaceMap,bumpMap:surfaceMap,bumpScale:.0022,envMapIntensity:.68}));
    // Taper each curved fibre to one tip and batch the constant-colour roots.
    function hairs(part,strands){
      const points=[],colors=[],indices=[],sides=5;
      for(const [root,bend,end,radius,color] of strands){
        const start=points.length/3,curve=new T.QuadraticBezierCurve3(root,bend,end);
        const tangent=curve.getTangent(0),perp=V(0,1,0);
        if(Math.abs(perp.dot(tangent))>.88)perp.set(1,0,0);
        perp.cross(tangent).normalize();
        for(let k=0;k<4;k++){
          const t=k/4,c=curve.getPoint(t),normal=curve.getTangent(t).cross(perp).normalize();
          for(let j=0;j<sides;j++){
            const a=tau*j/sides,r=radius*(1-t)**.83,p=c.clone().addScaledVector(perp,r*Math.cos(a)).addScaledVector(normal,r*Math.sin(a));
            points.push(p.x,p.y,p.z);colors.push(color.r,color.g,color.b);
          }
        }
        const tip=points.length/3;points.push(end.x,end.y,end.z);colors.push(color.r,color.g,color.b);
        for(let j=0;j<sides;j++){
          const next=(j+1)%sides;
          for(let k=0;k<3;k++){const a=start+k*sides;indices.push(a+j,a+next,a+j+sides,a+next,a+next+sides,a+j+sides);}
          indices.push(start+3*sides+j,start+3*sides+next,tip);
          if(j>0&&j<sides-1)indices.push(start,start+j+1,start+j);
        }
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
      return mesh(part,g,mat(0xffffff,{vertexColors:true,roughness:.84}));
    }
    const whiskers=[];
    for(const side of [-1,1])for(let j=0;j<85;j++){
      const u=.115+.18*seed(j,side,7),v=(side<0?.51:.015)+.21*(side<0?-1:1)*seed(j,side,8);
      const p=facePoint(u,v),rel=facialRelief(p);
      if(Math.abs(rel.l)<.103||rel.d<.035||rel.d>.098||rel.opening>.12||rel.f>.064)continue;
      const length=.025+.025*seed(j,side,9);
      const bend=p.clone().add(V(-.005,.001,side*length*.55)),tip=p.clone().add(V(-.009,-.010+.009*seed(j,side,10),side*length));
      whiskers.push([p,bend,tip,.00075+.0004*seed(j,side,11),C(j%4?0x574d45:0xc4b7a0)]);
    }
    if(whiskers.length)hairs('face',whiskers);
    // Sample the actual coat on each side. Eyelid margins and the almond-shaped
    // corneal window follow the local orbit even where the head curves forward.
    for(const s of [-1,1]){
      const ex=-1.746,ey=.921,depth=window.ungulateOrbitDepth(T,faceSkin,ex,ey,.112,.079,s,.13);
      const aperture=(u,v)=>{const x=ex+.068*(2*u-1),bow=Math.sin(PI*u)**.76;
        const y=ey+.009*(u-.5)+(v<.5?.053*(v-.5):.073*(v-.5))*bow;
        const relief=.002+.013*bow*(.46+.54*Math.sin(PI*v));
        return V(x,y,depth(x,y)+s*relief);};
      const cornea=grid(88,54,aperture,s<0),color=[];
      for(let i=0;i<=88;i++)for(let j=0;j<=54;j++){
        const u=i/88,v=j/54,p=aperture(u,v),dx=(p.x-ex-.002)/.046,dy=(p.y-ey)/.034,r=Math.hypot(dx,dy),theta=Math.atan2(dy,dx);
        const striae=.50+.25*Math.sin(51*theta+4*r)*Math.cos(15*dx-11*dy)+.18*Math.sin(93*theta-5*r);
        const iris=C(0x39281e).lerp(C(0x745137),.17+.48*striae).lerp(C(0x221e1a),smooth(.78,1.05,r)*.86);
        const sclera=C(0x5d4b40).lerp(C(0x7e675b),.26*smooth(.76,1,Math.abs(2*u-1)));
        iris.lerp(sclera,smooth(1.00,1.25,r));
        const pupil=(Math.abs((p.x-ex+.002)/.032)**3.7+Math.abs((p.y-ey-.001)/.0087)**3.7)**(1/3.7);
        iris.lerp(C(0x10100e),1-smooth(.89,1.08,pupil));
        const granule=Math.hypot((dx+.18)/.083,(dy-.256)/.05);
        iris.lerp(C(0x252019),1-smooth(.70,1.1,granule));
        const canthus=(.13-u-.034*v)*(.85+.15*Math.cos(v*PI));
        iris.lerp(C(0x7b564e),.72*smooth(-.015,.057,canthus));
        const glint=Math.hypot((dx+.30*s)/.087,(dy-.29)/.078);
        iris.lerp(C(0x9bb0bc),.103*Math.exp(-(((dy-.36)/.14)**2+((dx+.14*s)/.52)**2)));
        iris.lerp(C(0xedf4f2),.85*(1-smooth(.15,1.18,glint)));
        color.push(iris.r,iris.g,iris.b);
      }
      cornea.setAttribute('color',new T.Float32BufferAttribute(color,3));mesh('eyes',cornea,mat(0xffffff,{vertexColors:true,roughness:.31,envMapIntensity:.27}));
      for(const sign of [-1,1]){
        const margin=(u,v)=>{const p=aperture(u,sign>0?1:0),arching=Math.sin(PI*u)**.63;
          p.x+=(2*u-1)*.013*v;p.y+=sign*(sign>0?.030:.021)*arching*v;
          const bulge=.005*Math.sin(2.5*PI*v)*arching*(1-v);
          p.z=depth(p.x,p.y)+s*((.002+.013*.46*arching)*(1-v)+bulge-.0008*v);return p;};
        const lid=grid(58,18,margin,sign*s<0),pigment=[];
        for(let i=0;i<=58;i++)for(let j=0;j<=18;j++){const v=j/18;
          const c=C(0x5c4842).lerp(C(0x746660),smooth(0,.32,v)).lerp(C(0xc7bfb2),smooth(.32,.91,v));
          pigment.push(c.r,c.g,c.b);}
        lid.setAttribute('color',new T.Float32BufferAttribute(pigment,3));mesh('eyes',lid,mat(0xffffff,{vertexColors:true,roughness:.77}));
        if(sign>0){const lashes=[];
          for(let k=0;k<23;k++){const u=.14+.72*(k+.34*seed(k,s,1))/23,p=margin(u,.18);
            const len=.010+.015*Math.sin(PI*u)*seed(k,s,2),sweep=.004+.006*u;
            lashes.push([p,p.clone().add(V(.002,len*.42,s*len*.48)),p.clone().add(V(sweep,len*.78,s*len)),.00075+.0004*seed(k,s,4),C(0x302a24)]);
          }hairs('eyes',lashes);}
      }
      const earBase=V(-1.586,1.034,.089+s*.155),earTip=s>0?.020:-.003;
      function ear(u,v,back=false){const w=2*v-1,sh=Math.sin(PI*u)**.62,centre=(1-w*w)*sh;
        const crease=(.016*Math.exp(-(((w+.46+.30*u)/.17)**2))+.011*Math.exp(-(((w-.44+.21*u)/.12)**2)))*sh;
        const rootFold=.035*Math.exp(-(((u-.29)/.18)**2))*Math.max(-w,0)**2;
        const swept=.021*Math.sin(1.27*PI*u)+.012*s*u;
        return earBase.clone().add(V(.022*u+.031*sh+.060*w*sh+.069*centre-rootFold+(back?.024*centre:-crease),
          earTip*u+.017*sh+.103*w*sh-.014*centre+.61*rootFold+swept,s*(.376*u-.019*w*w*sh)));}
      for(const back of [false,true]){
        const ea=grid(46,36,(u,v)=>ear(u,v,back),back?s>0:s<0),earColor=[];
        for(let i=0;i<=46;i++)for(let j=0;j<=36;j++){const u=i/46,v=j/36,w=2*v-1;
          const cover=Math.max(smooth(.51,.98,Math.abs(w)),1-smooth(.06,.34,u),smooth(.71,.98,u));
          const folds=.5+.5*Math.cos(PI*(2.3*w+.45*Math.sin(PI*u)));
          const c=back?C(0x272523):C(0x39332e).lerp(C(0x806d59),.16+.39*Math.sin(PI*u)*(.48+.52*folds)).lerp(C(0x292725),cover);
          earColor.push(c.r,c.g,c.b);}ea.setAttribute('color',new T.Float32BufferAttribute(earColor,3));
        mesh('ears',ea,mat(0xffffff,{vertexColors:true,roughness:.87}));
      }
      const fuzz=[];
      for(let k=0;k<235;k++){const u=.09+.85*seed(k,s,14),v=seed(k,s,15),edge=Math.abs(2*v-1);
        if(edge<.56&&u>.37&&seed(k,s,16)<.68)continue;
        const p=ear(u,v),len=.011+.019*seed(k,s,18),dir=V(-.34,(v-.35)*1.1,s*(.82+.20*u)).normalize();
        const c=C(v>.8?0x39322c:0x92816d).lerp(C(0x594f42),.64*seed(k,s,19));
        fuzz.push([p,p.clone().addScaledVector(dir,len*.55),p.clone().addScaledVector(dir,len).add(V(0,-len*.13,0)),.00085,c]);
      }hairs('ears',fuzz);
      // The horn begins inside the frontal ridge above the ear and tapers
      // along a curved centreline. Ring geometry stays continuous around the sheath.
      const hornAxis=new T.CubicBezierCurve3(V(-1.650+s*.016,1.071,.087+s*.076),V(-1.666+s*.034,1.133,.087+s*.262),
        V(-1.790+s*.063,1.176,.087+s*.406),V(-1.785+s*.064,1.339+(s<0?.009:0),.087+s*.405));
      const rings=54,sides=36,points=[],tones=[],faces=[];
      for(let i=0;i<rings;i++){
        const u=i/rings,centre=hornAxis.getPoint(u),dir=hornAxis.getTangent(u);
        const along=V(1,0,0).addScaledVector(dir,-dir.x).normalize(),cross=dir.clone().cross(along).normalize();
        const radius=.072*(1-u)**.68*(1-.08*Math.exp(-(((u-.20)/.10)**2)));
        for(let j=0;j<sides;j++){const a=tau*j/sides;
          const band=Math.sin(tau*(u*11.6+.080*Math.sin(2*a)+.043*Math.cos(5*a)))*(1-u)**2;
          const r=radius*(1+.022*band+.009*Math.sin(13*a+2*u));
          const p=centre.clone().addScaledVector(along,r*(.91+.045*u)*Math.cos(a)).addScaledVector(cross,r*Math.sin(a));
          points.push(p.x,p.y,p.z);
          const c=C(0x8b8575).lerp(C(0xb9b2a1),.22+.29*Math.sin(PI*u)+.075*band);
          c.lerp(C(0x665f52),smooth(.60,1,u)*.79);tones.push(c.r,c.g,c.b);
          if(i+1<rings){const n=i*sides+j,k=i*sides+(j+1)%sides;faces.push(n,k,n+sides,k,k+sides,n+sides);}
        }
      }
      const tip=points.length/3,end=hornAxis.getPoint(1),base=hornAxis.getPoint(0);
      points.push(...end.toArray(),...base.toArray());
      for(const h of [0x665f52,0x948c7c]){const c=C(h);tones.push(c.r,c.g,c.b);}
      for(let j=0;j<sides;j++){const next=(j+1)%sides;
        faces.push((rings-1)*sides+j,(rings-1)*sides+next,tip,tip+1,next,j);}
      const sheath=new T.BufferGeometry();sheath.setAttribute('position',new T.Float32BufferAttribute(points,3));
      sheath.setAttribute('color',new T.Float32BufferAttribute(tones,3));sheath.setIndex(faces);sheath.computeVertexNormals();
      mesh('face',sheath,mat(0xffffff,{roughness:.63,vertexColors:true,envMapIntensity:.53}));
    }
    // Remaining muscles, hollow viscera and the limbs are built below.
    const hoofDark=mat(0x443d38,{roughness:.65}),hoofLight=mat(0x63594c,{roughness:.72}),sole=mat(0x776b5b);
    const socketCells=[];
    const legMeshes=[];
    // An atlas of physical barrel radii lets the shoulder and thigh use the
    // SAME surface and normal as the neighbouring skin right across the rim.
    const bodyField=[];
    for(let i=0;i<=158;i++){
      const x=-1.18+i*.0174,u=trunkU(x),[cy,,,cz]=conformation(x),ring=[];
      for(let j=0;j<=128;j++){
        const p=torso(u,j/128),dy=p.y-cy,dz=p.z-cz;
        let angle=Math.atan2(dz,dy);if(angle<0)angle+=tau;
        ring.push([angle,Math.hypot(dy,dz)]);
      }
      ring.sort((a,b)=>a[0]-b[0]);ring.unshift([ring.at(-1)[0]-tau,ring.at(-1)[1]]);ring.push([ring[1][0]+tau,ring[1][1]]);
      const radii=[];let j=0;
      for(let n=0;n<=96;n++){const a=tau*n/96;while(j<ring.length-2&&ring[j+1][0]<a)j++;
        const l=ring[j],r=ring[j+1];radii.push(lerp(l[1],r[1],sat((a-l[0])/Math.max(1e-9,r[0]-l[0]))));}
      bodyField.push({cy,cz,radii});
    }
    const upperProfiles=[
      [[-.42,-.739,.099,.088,.303],[-.28,-.727,.132,.112,.308],[-.10,-.675,.158,.125,.319],
        [.10,-.688,.181,.131,.340],[.32,-.755,.206,.146,.359],[.55,-.749,.187,.122,.365],[.80,-.683,.126,.075,.331],[1.03,-.664,.018,.012,.286]],
      [[-.42,1.125,.111,.094,.349],[-.28,1.028,.162,.123,.353],[-.08,.986,.214,.145,.355],
        [.11,1.015,.254,.164,.370],[.34,1.091,.292,.182,.370],[.56,1.135,.277,.165,.354],
        [.78,1.136,.208,.127,.313],[1.00,1.130,.080,.060,.284]]
    ];
    function fieldAt(x,y,z){
      const q=Math.max(0,Math.min(157.999,(x+1.18)/.0174)),i=Math.floor(q),f=q-i,l=bodyField[i],r=bodyField[i+1];
      const dy=y-lerp(l.cy,r.cy,f),dz=z-lerp(l.cz,r.cz,f),phi=(Math.atan2(dz,dy)+tau)%tau*96/tau,j=Math.floor(phi),g=phi-j;
      const radius=lerp(lerp(l.radii[j],l.radii[j+1],g),lerp(r.radii[j],r.radii[j+1],g),f);
      const body=Math.hypot(dy,dz)-radius;
      const hind=x>.18,profile=upperProfiles[+hind];
      let n=0;while(n<profile.length-2&&profile[n+1][0]<y)n++;
      const a=profile[n],b=profile[n+1],t=sat((y-a[0])/(b[0]-a[0])),rx=lerp(a[2],b[2],t),rz=lerp(a[3],b[3],t);
      const nx=(x-lerp(a[1],b[1],t))/rx,nz=(Math.abs(z)-lerp(a[4],b[4],t))/rz,length=Math.hypot(nx,nz);
      const leg=(length-1)*Math.max(.01,length)/Math.max(.1,Math.hypot(nx/rx,nz/rz));
      const blend=hind?.19:.155,overlap=Math.max(0,blend-Math.abs(body-leg));
      return Math.min(body,leg)-overlap*overlap/(4*blend);
    }
    function smoothJoint(p,n,sign){
      const hind=p.x>.18;
      const weight=smooth(-.415,-.265,p.y)*(1-smooth(.77,.94,p.y))*
        (hind?smooth(.49,.66,p.x)*(1-smooth(1.41,1.505,p.x)):smooth(-1.10,-.988,p.x)*(1-smooth(-.43,-.33,p.x)));
      if(!weight)return;
      const q=p.clone(),grad=V(0,0,0),d=.0018;
      for(let i=0;i<5;i++){
        grad.set(fieldAt(q.x+d,q.y,q.z)-fieldAt(q.x-d,q.y,q.z),
          fieldAt(q.x,q.y+d,q.z)-fieldAt(q.x,q.y-d,q.z),fieldAt(q.x,q.y,q.z+d)-fieldAt(q.x,q.y,q.z-d)).multiplyScalar(.5/d);
        const sdf=fieldAt(q.x,q.y,q.z);
        if(Math.abs(sdf)<.00012)break;
        q.addScaledVector(grad,-Math.max(-.10,Math.min(.10,sdf))/Math.max(.09,grad.lengthSq()));
      }
      p.lerp(q,weight);if(n)n.lerp(grad.normalize().multiplyScalar(sign),weight).normalize();
    }
    const trP=torsoGeo.attributes.position,trN=torsoGeo.attributes.normal;
    for(let i=0;i<trP.count;i++){
      const p=V().fromBufferAttribute(trP,i),n=V().fromBufferAttribute(trN,i);
      smoothJoint(p,n,-1);trP.setXYZ(i,p.x,p.y,p.z);trN.setXYZ(i,n.x,n.y,n.z);
    }
    for(const s of [-1,1])for(const hind of [false,true]){
      const z=hind?.345:.303,stagger=hind?(s>0?.040:-.128):(s>0?-.064:.090);
      const i0=Math.round(trunkRows*trunkU(hind?.66:-1.01)),i1=Math.round(trunkRows*trunkU(hind?1.46:-.41));
      const j0=hind?20:23,j1=hind?42:41,midI=(i0+i1)/2,midJ=(j0+j1)/2;
      const vAt=j=>(s>0?j:trunkCols-j)/trunkCols;
      socketCells.push([i0,i1,Math.min(vAt(j0),vAt(j1))*trunkCols,Math.max(vAt(j0),vAt(j1))*trunkCols]);
      const rim=[];
      function anchor(i,j){
        const a=Math.atan2((midJ-j)*2/(j1-j0),(i-midI)*2/(i1-i0));
        const u=i/trunkRows,v=vAt(j),p=torso(u,v);
        const inward=torso(lerp(i,midI,.18)/trunkRows,vAt(lerp(j,midJ,.18))).sub(p);
        rim.push({p,inward,cos:Math.cos(a),sin:Math.sin(a),u,v,index:i*(trunkCols+1)+Math.round(v*trunkCols)});
      }
      for(let i=i0;i<i1;i++)anchor(i,j0);
      for(let j=j0;j<j1;j++)anchor(i1,j);
      for(let i=i1;i>i0;i--)anchor(i,j1);
      for(let j=j1;j>j0;j--)anchor(i0,j);
      const N=rim.length,rows=63,join=.45;
      // Leg stations run down to the coronary band. The stifle leads the hock,
      // while the front cannon is nearly vertical under the carpus.
      const stations=hind?[
        [-.27,1.028,.167,.123],[-.41,1.115,.113,.097],[-.52,1.203,.099,.088],
        [-.586,1.244,.085,.077],[-.646,1.213,.069,.065],[-.79,1.189,.057,.058],
        [-.90,1.177,.060,.060],[-.985,1.173,.076,.075],[-1.045,1.136,.070,.069],[-1.083,1.101,.064,.065]
      ]:[
        [-.26,-.720,.128,.104],[-.39,-.736,.099,.088],[-.49,-.768,.086,.081],
        [-.55,-.784,.091,.085],[-.623,-.781,.070,.070],[-.79,-.776,.060,.058],
        [-.90,-.775,.061,.059],[-.985,-.778,.076,.074],[-1.045,-.809,.071,.070],[-1.083,-.839,.064,.065]
      ];
      function lower(t,r){
        const q=coef(sat(t),stations),slide=stagger*smooth(.0,.85,t);
        const back=Math.max(0,r.cos),front=Math.max(0,-r.cos);
        const heel=hind?.012*Math.exp(-(((q[0]+.563)/.088)**2))*back**3:.008*Math.exp(-(((q[0]+.537)/.081)**2))*front**3;
        // The paired flexor tendons run behind the cannon, between the hock
        // (or carpus) and the fetlock. Fade the grooves into both joints.
        const shaft=smooth(.34,.55,t)*(1-smooth(.69,.81,t));
        const relief=shaft*(.008*Math.exp(-(((r.cos-.67)/.19)**2))-.004*Math.exp(-(((r.cos-.28)/.15)**2)));
        return V(q[1]+slide+q[2]*r.cos+heel+shaft*.006*back**4,q[0],
          s*(z+.012*Math.sin(t*PI)+(q[3]+relief)*r.sin));
      }
      const twoSided=mat(0xffffff,{roughness:.87,envMapIntensity:.51}),coords=[];
      for(let row=0;row<=rows;row++){
        const t=row/rows;
        for(let col=0;col<=N;col++){
          const r=rim[col%N];
          if(t>=join){coords.push(lower((t-join)/(1-join),r));continue;}
          const f=t/join,q=lower(0,r),finish=lower(.062,r).sub(q).multiplyScalar(7.5);
          const p=r.p.clone().multiplyScalar(2*f**3-3*f*f+1)
            .addScaledVector(r.inward,4.5*(f**3-2*f*f+f)).addScaledVector(q,3*f*f-2*f**3)
            .addScaledVector(finish,f**3-f*f);
          const muscle=Math.sin(PI*f)**1.6;
          p.x+=muscle*(hind?-.12:.068)+muscle*(hind?.044:.021)*r.cos;
          const plane=r.cos-(hind?.41-.64*f:-.48+.81*f);
          const furrow=Math.exp(-((plane/.17)**2)),ridge=Math.exp(-(((plane+.32)/.37)**2));
          p.z+=s*muscle*((hind?.067:.032)+.018*ridge-.012*furrow)*Math.max(0,r.sin);
          coords.push(p);
        }
      }
      const legGeo=grid(rows,N,(t,v)=>coords[Math.round(t*rows)*(N+1)+Math.round(v*N)],s<0);
      const legNormals=legGeo.attributes.normal,calcNormal=V(0,0,0);
      for(let i=0;i<=3;i++)for(let j=0;j<=N;j++){
        const r=rim[j%N],dx=torso(r.u+.0001,r.v).sub(torso(r.u-.0001,r.v));
        const outward=torso(r.u,r.v+.0001).sub(torso(r.u,r.v-.0001)).cross(dx).normalize();
        calcNormal.fromBufferAttribute(legNormals,i*(N+1)+j);
        if(i>0&&calcNormal.dot(outward)<0)calcNormal.negate();
        calcNormal.lerp(outward,1-smooth(0,3,i)).normalize();
        legNormals.setXYZ(i*(N+1)+j,calcNormal.x,calcNormal.y,calcNormal.z);
      }
      const legPos=legGeo.attributes.position;
      for(let i=0;i<coords.length;i++){
        const p=coords[i],n=V().fromBufferAttribute(legNormals,i);smoothJoint(p,n,1);
        if(i<=N){const id=rim[i%N].index;p.fromBufferAttribute(trP,id);n.fromBufferAttribute(trN,id).negate();}
        legPos.setXYZ(i,p.x,p.y,p.z);legNormals.setXYZ(i,n.x,n.y,n.z);
      }
      // Maintain the fixed random stream used by the internal teaching anatomy.
      for(let n=0;n<310*128+6*Math.ceil(310*128/12);n++)rand();
      legMeshes.push(mesh("legs",legGeo,twoSided));
      const end=lower(1,{cos:0,sin:0}),fx=end.x,fz=end.z;
      for(const cl of [-1,1]){
        const cz=fz+cl*.041;
        const fn=(u,v)=>{const a=tau*v,c=Math.cos(a),sn=Math.sin(a),toe=Math.max(0,-c),heel=Math.max(0,c);
          const ankle=smooth(.63,1,u),rx=.106-.030*u-.020*ankle,rz=.045-.006*u-.007*ankle,base=-1.159+.021*heel**2;
          return V(fx-.009-.044*(1-u)+rx*Math.sign(c)*Math.abs(c)**.89,base+u*(.111+.008*toe-.023*heel),
            cz+cl*(.005+.007*toe)*(1-u)+rz*Math.sign(sn)*Math.abs(sn)**.9);};
        mesh("hooves",grid(14,32,fn),s>0?hoofDark:hoofLight);
        for(const [u,m] of [[0,sole],[1,hoofDark]])mesh("hooves",grid(4,32,(t,v)=>{const q=fn(u,v);return V(lerp(fx-.043,q.x,t),q.y,lerp(cz,q.z,t));}),m);
        oval("hooves",V(fx+.079,-.983,fz+cl*.044),[.028,.040,.022],hoofLight,[0,0,-.24]);
      }
    }
    const cutIndex=torsoGeo.index.array,coatFaces=[];
    for(let i=0;i<cutIndex.length;i+=3){
      const ids=[cutIndex[i],cutIndex[i+1],cutIndex[i+2]];
      const col=ids.reduce((sum,j)=>sum+j%(trunkCols+1),0)/3,row=ids.reduce((sum,j)=>sum+Math.floor(j/(trunkCols+1)),0)/3;
      if(!socketCells.some(([a,b,c,d])=>row>a&&row<b&&col>c&&col<d))coatFaces.push(...ids);
    }
    torsoGeo.setIndex(coatFaces);
    function reprojectSkin(target){
      const old=target.geometry,p=old.attributes.position,n=old.attributes.normal,ix=old.index.array;
      const pos=[],normal=[],uv=[],faces=[],remap=new Map();
      const orientation=target===torsoSkin?-1:1;
      const ab=V(),ac=V(),start=V(),average=V();
      for(let i=0;i<ix.length;i+=3){
        const side=p.getZ(ix[i])+p.getZ(ix[i+1])+p.getZ(ix[i+2])>=0?1:0;
        start.fromBufferAttribute(p,ix[i]);ab.fromBufferAttribute(p,ix[i+1]).sub(start);ac.fromBufferAttribute(p,ix[i+2]).sub(start);
        average.set(0,0,0);for(let k=0;k<3;k++){const v=ix[i+k];average.x+=n.getX(v);average.y+=n.getY(v);average.z+=n.getZ(v);}
        const reversed=ab.cross(ac).dot(average)*orientation<0;
        for(let k=0;k<3;k++){
          const v=ix[i+(reversed&&k!==0?3-k:k)],key=2*v+side;
          if(!remap.has(key)){
            remap.set(key,pos.length/3);const x=p.getX(v),y=p.getY(v),z=p.getZ(v);
            pos.push(x,y,z);normal.push(orientation*n.getX(v),orientation*n.getY(v),orientation*n.getZ(v));
            const rumpShear=.54*smooth(1.19,1.48,x)*Math.abs(z);
            uv.push((x+rumpShear-xmin)/xspan,(side+sat((y-ymin)/yspan))/2);
          }
          faces.push(remap.get(key));
        }
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);target.geometry=g;
      target.material.map=shotCoat;old.dispose();
    }
    reprojectSkin(torsoSkin);for(const leg of legMeshes)reprojectSkin(leg);
    const tailKnots=[[1.29,1.015,.004,.089,.076],[1.405,.912,.010,.078,.072],[1.494,.701,.023,.058,.053],
      [1.526,.439,.025,.039,.043],[1.547,.193,.046,.029,.031],[1.544,-.055,.061,.026,.028],
      [1.513,-.285,.095,.023,.025],[1.500,-.465,.119,.021,.023]];
    loft("tail",tailKnots,mat(0xc2b69d,{roughness:.87,envMapIntensity:.48}),49,23);
    const switchKnots=[[1.513,-.285,.095,.016],[1.503,-.385,.111,.038],[1.501,-.522,.123,.057],
      [1.510,-.631,.136,.065],[1.530,-.740,.143,.045],[1.552,-.849,.152,.020],[1.567,-.900,.152,.002]];
    loft("tail",switchKnots,mat(0x382e29,{roughness:.91}),45,25);
    const tailFibres=[];
    for(let j=0;j<200;j++){
      const a=j*2.39996,t=seed(j,1,33),r=.77+.26*seed(j,1,34);
      const root=V(1.50+.035*Math.cos(a)*r,-.428+.143*t,.115+.032*Math.sin(a)*r);
      const middle=V(1.507+.071*Math.cos(a+.11)*r,-.640-.035*t,.135+.066*Math.sin(a+.1)*r);
      const tip=V(1.554+.031*Math.cos(a+.3)*r,-.807-.117*seed(j,1,35),.153+.031*Math.sin(a+.3)*r);
      tailFibres.push([root,middle,tip,.0018+.0018*t,C(0x322a25).lerp(C(0x87755d),.58*seed(j,1,36))]);
    }
    hairs('tail',tailFibres);
    // Preserve the following digestive-tissue variation when changing the tail switch.
    for(let j=0;j<58;j++)rand();
    const udderStations=[[.24,-.245,-.249,.005],[.36,-.16,-.326,.142],[.52,-.12,-.436,.239],
      [.72,-.068,-.500,.282],[.92,.029,-.507,.29],[1.076,.185,-.478,.266],[1.18,.304,-.386,.234],
      [1.268,.323,-.197,.198],[1.33,.26,.026,.130],[1.35,.207,.202,.004]];
    function sac(t,v){
      const [x,top,bottom,width]=coef(t,udderStations),a=tau*v,c=Math.cos(a),sn=Math.sin(a),vent=Math.max(0,-c);
      const central=.047*vent**3*Math.exp(-((sn/.25)**2)),fore=.012*Math.exp(-(((x-.68)/.065)**2))*vent;
      return V(x,lerp(bottom,top,(c+1)/2)+central+fore,width*Math.sign(sn)*Math.abs(sn)**.84);
    }
    const sacGeo=grid(90,80,sac),udderColors=[];
    for(let i=0;i<=90;i++)for(let j=0;j<=80;j++){
      const p=sac(i/90,j/80),vent=Math.max(0,-Math.cos(tau*j/80));
      const flush=.12+.16*vent+.06*Math.sin(16*p.x-13*p.y)*Math.sin(13*p.z+5*p.y);
      const span=smooth(.20,.32,i/90)*(1-smooth(.62,.78,i/90));
      const local=Math.min(j/80,1-j/80),vessel=.333+.018*Math.sin(20*i/90)+.012*Math.sin(44*i/90);
      const vein=span*Math.exp(-(((local-vessel)/.010)**2));
      const color=C(0xe4c2ac).lerp(C(0xc59488),flush).lerp(C(0xb99591),vein*.32);udderColors.push(color.r,color.g,color.b);
    }
    sacGeo.setAttribute('color',new T.Float32BufferAttribute(udderColors,3));
    mesh("udder",sacGeo,mat(0xffffff,{vertexColors:true,roughness:.74}));
    // The rear attachment rises between the thighs; all four ducts follow their corresponding teat.
    for(const s of [-1,1]){
      for(const [x,y,z,h] of [[.574,-.409,.137,.162],[.951,-.467,.145,.148]]){
        loft("udder",[[x,y+.040,s*z,.043,.047],[x-.006,y-.017,s*z,.043,.041],[x-.009,y-.075,s*(z+.005),.036,.033],[x-.015,y-h+.019,s*(z+.010),.031,.030],[x-.016,y-h,s*(z+.010),.010,.012]],mat(0xc9988f),20,15);
        const gland=mat(0xc89672),cistern=mat(0xe9c395),duct=mat(0xe7be95);
        oval("mammary",V(x,y+.16,s*z),[.115,.115,.080],gland);
        oval("mammary",V(x,y+.052,s*z),[.038,.070,.032],cistern);
        tube("mammary",[[x,y+.062,s*z],[x-.005,y-.023,s*z],[x-.009,y-.083,s*(z+.006)],[x-.016,y-h+.006,s*(z+.010)]],.0072,duct,16);
        for(let j=0;j<4;j++){const a=j*tau/4;const end=V(x+.072*Math.cos(a),y+.17+.018*Math.sin(a),s*z+.050*Math.sin(a));
          tube("mammary",[V(x,y+.075,s*z),V(x+.028*Math.cos(a),y+.116,s*z+.021*Math.sin(a)),end],.0068,duct,11,5);}
      }
    }
    const tooth=mat(0xe2d4ac),tongue=mat(0xc58e88),nerve=mat(0xd0ae81),lung=mat(0xae7371),cart=mat(0xc6c3a6),blood=mat(0xac6252);
    for(const s of [-1,1]){oval("brain",V(-1.66,.994,.083+s*.055),[.106,.084,.059],mat(0xb68f7f),[0,0,.17]);}
    oval("brain",V(-1.558,.956,.067),[.060,.055,.072],nerve);
    tube("brain",[[-1.58,.94,.068],[-1.47,.905,.066],[-1.26,.892,.028],[-1.01,.91,.008],[-.72,.951,0],[-.34,.938,0],[.28,.92,0],[.83,.929,0],[1.23,.876,0]],.024,nerve,42,8);
    const windpipe=[[-1.765,.676,.113],[-1.55,.643,.073],[-1.32,.570,.039],[-1.061,.492,.012],[-.861,.433,0]];
    tube("lungs",windpipe,.041,mat(0xb19280),58,20);
    // Cartilage arcs leave a soft dorsal wall next to the oesophagus.
    const airwayAxis=new T.CatmullRomCurve3(windpipe.map(p=>V(...p)));
    const cartilage=mat(0xdec5a9);
    const bands=42,strip=grid(bands*6-1,22,(u,v)=>{
      const j=Math.round(u*(bands*6-1)),ring=Math.floor(j/6),f=j%6/5;
      const t=(ring+.13+.74*f)/bands,d=airwayAxis.getTangent(t),center=airwayAxis.getPoint(t);
      const lat=V(0,0,1).addScaledVector(d,-d.z).normalize(),ventral=d.clone().cross(lat);
      const theta=-.33*PI+v*1.66*PI,r=.0404+.0049*Math.sin(PI*f);
      return center.addScaledVector(lat,r*Math.cos(theta)).addScaledVector(ventral,r*Math.sin(theta));
    });
    const bandFaces=[];
    for(let j=0;j<bands;j++)bandFaces.push(...strip.index.array.slice(j*6*22*6,(j*6+5)*22*6));
    strip.setIndex(bandFaces);strip.computeVertexNormals();mesh("lungs",strip,cartilage);
    tube("lungs",[[-1.01,.478,.009],[-.965,.485,-.068],[-.88,.507,-.124]],.023,cart,13,8);
    for(const s of [-1,1]){
      tube("lungs",[[-.87,.436,0],[-.768,.43,s*.08],[-.668,.405,s*.176]],.033,cart,14);
      // Wedge profiles taper towards the ventral edge. The right cranial
      // lobe receives the bronchus that leaves the trachea before the fork.
      const lobes=[
        [[-1.015,.465,.115,.002,.002],[-.961,.449,.145,.069,.089],[-.891,.393,.177,.084,.145],[-.828,.298,.202,.064,.105],[-.79,.206,.20,.002,.002]],
        [[-.925,.556,.124,.002,.002],[-.851,.527,.155,.068,.101],[-.772,.405,.198,.098,.167],[-.724,.288,.217,.084,.132],[-.68,.164,.201,.002,.002]],
        [[-.82,.644,.110,.002,.002],[-.73,.593,.151,.089,.116],[-.615,.535,.179,.123,.181],[-.525,.425,.19,.109,.188],[-.46,.312,.18,.070,.109],[-.44,.218,.15,.002,.002]]
      ];
      if(s<0)lobes.splice(2,0,[[-.778,.488,.152,.002,.002],[-.698,.399,.208,.075,.109],[-.622,.258,.238,.082,.125],[-.573,.138,.23,.002,.002]]);
      lobes.forEach((knots,i)=>{
        const shape=loftFn(knots.map(([x,y,z,a,b])=>[x,y,s*z,a,b])),colors=[];
        const g=grid(50,38,(u,v)=>{
          const p=shape(u,v),rim=Math.sin(PI*u);
          p.z+=s*rim*(.016*Math.cos(tau*v)+.014);
          const stria=.033*Math.sin(118*p.x+15*Math.sin(9*p.y))*.8+.014*Math.sin(186*p.z+64*p.y);
          const c=C([0xc57f7b,0xb47171,0xc48482,0xb97776][i]).multiplyScalar(.79+.21*rim+stria);
          colors.push(c.r,c.g,c.b);return p;
        });
        g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        mesh("lungs",g,mat(0xffffff,{vertexColors:true,roughness:.55}));
      });
    }
    loft("lungs",[[-.709,.489,-.044,.002],[-.64,.45,-.054,.058,.077],[-.565,.38,-.035,.043,.065],[-.53,.32,.002,.002]],lung,26,18);
    const wall=(u,v)=>{
      const a=tau*v,rad=.111*Math.max(0,Math.sin(PI*u))**.64*(.60+.79*u);
      const fold=1-.052*Math.exp(-(((u-.755)/.058)**2))-.048*Math.cos(2*a+1.4*u)**10;
      return V(-.698-.051*u+1.08*rad*Math.cos(a)*fold,.077+.313*u,.047-.032*u+rad*Math.sin(a)*fold);
    };
    const muscleColors=[];
    const myocardium=grid(84,84,(u,v)=>{
      const phase=tau*v*2+u*5,base=.18*Math.exp(-(((u-.773)/.049)**2));
      const tint=.024*Math.cos(phase*11+45*u)+.017*Math.sin(phase*31-u*19);
      const c=C(0xa44e48).lerp(C(0xc28269),base+.16*Math.sin(u*PI)).multiplyScalar(.91+.11*u+tint);
      muscleColors.push(c.r,c.g,c.b);
      return wall(u,v);
    });
    myocardium.setAttribute('color',new T.Float32BufferAttribute(muscleColors,3));
    mesh("heart",myocardium,mat(0xffffff,{vertexColors:true,roughness:.52}));
    const artery=mat(0xc5795c),vein=mat(0x718897),fat=mat(0xd3a17a);
    for(const s of [-1,1]){
      oval("heart",V(-.746,.361,.016+.052*s),[.067,.045,.057],mat(0xb6645e),[0,0,.23*s]);
      tube("heart",[[-.754,.325,.042],[-.715,.416,.042],[-.66,.45,s*.061],[-.645,.451,s*.153]],.015,vein,27,15);
      tube("heart",[[-.604,.409,s*.154],[-.656,.398,s*.103],[-.709,.367,s*.065]],.011,artery,24,14);
      // Branches share the main vessel centreline at the bifurcation.
      const coronary=u=>.175+.136*u-.053*(Math.max(0,.78-u)/.67)**1.2;
      const branch=(a,b,offset,bend,r,m)=>loft("heart",Array.from({length:17},(_,j)=>{
        const f=j/16,u=lerp(a,b,f),v=coronary(u)+offset+bend*f**1.25;
        return [...wall(u,s*v).toArray(),r*(1-.81*f**1.6)];
      }),m,32,8);
      branch(.78,.11,0,0,.0044,artery);
      branch(.77,.19,.018,0,.0027,vein);
      for(let j=0;j<5;j++){
        const u=.686-j*.091;
        branch(u,u-.135,0,j%2?.106:-.107,.0023,artery);
      }
      tube("heart",Array.from({length:19},(_,j)=>wall(.76+.016*Math.sin(j*.35),s*j/36)),.0054,fat,36,8);
    }
    tube("heart",[[-.96,.397,-.038],[-.843,.385,-.05],[-.769,.359,-.053]],.018,vein,22,12);
    loft("heart",[[-.74,.32,.018,.031],[-.80,.448,.018,.033],[-.71,.515,.020,.030],[-.55,.55,-.02,.027],[-.25,.63,-.07,.023],[.35,.69,-.09,.016],[.82,.67,-.09,.010]],blood,96,18);
    mesh("diaphragm",grid(24,49,(u,v)=>{const a=tau*v,r=u;return V(-.49-.13*(1-r*r)+.22*(.5+.5*Math.cos(a))*r,.385+.47*r*Math.cos(a),.342*r*Math.sin(a));}),mat(0xba8b79));
    tube("esophagus",[[-1.81,.676,.132],[-1.60,.719,.112],[-1.41,.688,.075],[-1.18,.649,.031],[-.918,.617,.014],[-.69,.547,.041],[-.522,.392,.065],[-.431,.286,.104]],.032,mat(0xc48d7e),35,10);
    const unitDir=(u,v)=>{const t=u*PI,a=v*tau,s=Math.sin(t);return V(-Math.cos(t),s*Math.cos(a),s*Math.sin(a));};
    function bodyPoint(id,d,k=1){
      if(id==="rumen"){
        const pinch=Math.exp(-d.y*d.y/.017),caudal=Math.max(0,d.x)**2;
        return V(.39+k*(.825*Math.sign(d.x)*Math.abs(d.x)**.84-.077*caudal*pinch),.325+k*(.537*d.y-.017*d.x),.125+k*(.252*d.z*(1-.20*pinch)+.069*d.y));
      }
      if(id==="reticulum")return V(-.456+k*(.239*d.x+.026*d.y),.132+k*(.240*d.y-.015*d.x),.074+k*(.223*d.z+.018*d.y));
      return V(-.197+k*(.289*d.x+.013*d.y),.310+k*(.282*d.y-.019*d.x),-.219+k*(.203*d.z+.013*d.x));
    }
    // Double-walled organ meshes have shared rims at anatomical openings.
    // Both wall layers occupy a single mesh so a physical slice retains the lumen.
    function hollow(id,rows,cols,fn,outerTone,innerTone,scale,opening){
      const p=[],cl=[],ix=[];const n=(rows+1)*cols;
      const keep=Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>!opening((i+.5)/rows,(j+.5)/cols)));
      for(let face=0;face<2;face++)for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
        const u=i/rows,v=j/cols,q=fn(u,v,face?scale:1),col=C(face?innerTone:outerTone);
        col.multiplyScalar(1+.045*Math.cos(v*tau*3.1+u*18)+.020*Math.sin(u*49+v*38));p.push(q.x,q.y,q.z);cl.push(col.r,col.g,col.b);}
      for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){if(!keep[i][j])continue;
        const l=i*cols+j,b=i*cols+(j+1)%cols,c=b+cols,d=l+cols;
        ix.push(l,d,b,b,d,c,l+n,b+n,d+n,b+n,c+n,d+n);
        const rim=(x,y)=>ix.push(x,y,y+n,x,y+n,x+n);
        if(!i||!keep[i-1][j])rim(l,b);if(i===rows-1||!keep[i+1][j])rim(c,d);
        if(!keep[i][(j-1+cols)%cols])rim(d,l);if(!keep[i][(j+1)%cols])rim(b,c);
      }
      const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(p,3));geo.setAttribute("color",new T.Float32BufferAttribute(cl,3));geo.setIndex(ix);geo.computeVertexNormals();mesh(id,geo,mat(0xffffff,{vertexColors:true,roughness:.78}));
    }
    const at=(id,u,v,k)=>bodyPoint(id,unitDir(u,v),k),dot=(a,b)=>a.dot(V(...b).normalize());
    const openR=d=>dot(d,[-.93,-.33,-.11])>.974;
    const openT=d=>dot(d,[.91,.26,.25])>.962||dot(d,[.45,.34,-.84])>.966;
    const openO=d=>dot(d,[-.64,-.18,.76])>.975||dot(d,[-.52,-.82,.19])>.969;
    hollow("rumen",48,80,(u,v,k)=>at("rumen",u,v,k),0xa77466,0x947051,.944,(u,v)=>openR(unitDir(u,v)));
    hollow("reticulum",42,68,(u,v,k)=>at("reticulum",u,v,k),0xb48765,0xd49e60,.915,(u,v)=>openT(unitDir(u,v)));
    hollow("omasum",43,68,(u,v,k)=>at("omasum",u,v,k),0x9e736e,0xc89c80,.921,(u,v)=>openO(unitDir(u,v)));
    const pillar=mat(0xc3916b),fineP=mat(0xc3a16f),honeyWall=mat(0xcda36a);
    for(const s of [-1,1]){
      const path=[];for(let k=0;k<=30;k++){const u=.06+.88*k/30,theta=PI*u,d=V(-Math.cos(theta),.03*Math.sin(theta),s*.9995*Math.sin(theta));path.push(bodyPoint("rumen",d,.925));}
      tube("rumen",path,.022,pillar,40,9);
      for(const ax of [.78,-.68]){const p=[];for(let i=0;i<19;i++){const a=-1.17+i*(2.34/18),r=Math.sqrt(1-ax*ax);p.push(bodyPoint("rumen",V(ax,r*Math.sin(a),s*r*Math.cos(a)),.924));}
        tube("rumen",p,.018,pillar,24,8);}
    }
    const fuzz=[];
    for(let j=0;j<1500;j++){
      const y=1-2*(j+.5+.30*(rand()-.5))/1500,a=j*2.399963+.025*(rand()-.5),r=Math.sqrt(1-y*y),d=V(r*Math.cos(a),y,r*Math.sin(a));
      if(y>.76||Math.abs(y)<.075||openR(d)||Math.abs(d.x-.78)<.043||Math.abs(d.x+.68)<.033)continue;
      const p=bodyPoint("rumen",d,.944),inward=V(-d.x/.825,-d.y/.537,-d.z/.252).normalize();
      const h=.024+.017*rand();fuzz.push([p.addScaledVector(inward,h*.38),[.0040+.0018*rand(),h*.57,.0078],inward]);}
    copies("rumen",new T.SphereGeometry(1,7,5),fineP,fuzz);
    // Dual of a subdivided icosahedron forms adjacent polygonal reticular cells.
    // The basal ridge is raised toward the lumen on both sides of each edge.
    const ico=new T.IcosahedronGeometry(1,2),vs=ico.attributes.position,edges=new Map(),key=v=>v.toArray().map(n=>Math.round(n*100000)).join(",");
    for(let t=0;t<vs.count;t+=3){const tri=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(vs,t+j).normalize()),c=tri[0].clone().add(tri[1]).add(tri[2]).normalize();
      for(let k=0;k<3;k++){const pair=[key(tri[k]),key(tri[(k+1)%3])].sort().join("/");if(!edges.has(pair))edges.set(pair,[]);edges.get(pair).push(c);}}
    ico.dispose();
    const retPos=[],retIx=[];
    for(const pair of edges.values()){if(pair.length!==2)continue;const [a,b]=pair,mid=a.clone().add(b).normalize();if(openT(mid))continue;
      const off=retPos.length/3;
      for(let i=0;i<=4;i++){const d=a.clone().lerp(b,i/4).normalize(),side=a.clone().cross(b).normalize();
        for(const [w,scale] of [[-.027,.916],[0,.827],[.027,.916]]){const p=bodyPoint("reticulum",d.clone().addScaledVector(side,w).normalize(),scale);retPos.push(p.x,p.y,p.z);}}
      for(let i=0;i<4;i++)for(let j=0;j<2;j++){const h=off+i*3+j;retIx.push(h,h+1,h+3,h+1,h+4,h+3);}
    }
    function fromArrays(id,pos,indices,m){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals();return mesh(id,g,m);}
    fromArrays("reticulum",retPos,retIx,honeyWall);
    for(const s of [-1,1]){
      const path=[];for(let j=0;j<22;j++){const t=j/21,d=V(-.16+.63*t+.09*s,.85-.63*t,-.37-.44*t).normalize();path.push(bodyPoint("reticulum",d,.875));}
      tube("reticulum",path,.008,mat(0xe0b477),22,7);}
    const laminae=[0xc79883,0xb28479,0xc2998a,0xbb8f80].map(c=>mat(c)),laminaEdge=mat(0xe1b59b),rough=[];
    const line=(id,points,r,m,n)=>tube(id,points,r,m,n||12,5);
    for(let j=0;j<23;j++){
      const x=-.88+1.76*j/22,reach=[.88,.40,.65,.34][j%4],q=Math.sqrt(1-x*x);
      function leaf(u,v){const a=lerp(-1.40,1.40,v),y=q*Math.sin(a),z=-q*Math.cos(a);
        const d=V(x+.022*Math.sin(PI*u)*Math.sin(a*2+j*.33),lerp(y,-.18*q+.73*y,u*reach),lerp(z,.84*q,u*reach));
        return bodyPoint("omasum",d,.916);}
      mesh("omasum",grid(6,25,leaf),laminae[j%4]);
      line("omasum",Array.from({length:14},(_,i)=>leaf(1,i/13)),.0035,laminaEdge,16);
      if(j%4===0)for(let k=0;k<12;k++){const v=.09+.82*((k*0.618)%1),u=.16+.69*(((k+.35)*.43)%1);rough.push([leaf(u,v),[.0038,.005,.0038],V(1,.08,0)]);}
    }
    copies("omasum",new T.SphereGeometry(1,6,4),laminaEdge,rough);
    // A single continuous hollow surface runs from the omasoabomasal opening
    // to the pylorus. Its fundus turns left, then its body returns to the right.
    const junction=(id,d)=>bodyPoint(id,V(...d).normalize());
    const inlet=junction("omasum",[-.52,-.82,.19]);
    const abKnots=[[...inlet.toArray(),.039,.037],[-.40,.043,-.091,.047,.045],[-.438,-.011,-.005,.064,.060],[-.449,-.083,.054,.110,.104],[-.314,-.151,.026,.144,.108],[-.125,-.190,-.015,.149,.101],[.076,-.211,-.073,.129,.085],[.257,-.196,-.135,.099,.066],[.378,-.126,-.195,.062,.050],[.365,-.039,-.229,.047,.041],[.286,.019,-.242,.036,.034]];
    const abPath=new T.CatmullRomCurve3(abKnots.map(p=>V(...p.slice(0,3))),false,"centripetal"),abOuter=loftFn(abKnots);
    const ab=(t,v,k)=>abPath.getPoint(t).lerp(abOuter(t,v),k);
    hollow("abomasum",64,48,ab,0xb7806e,0xcf9784,.84,()=>false);
    const fold=mat(0xdca895),foldEdge=mat(0xe2b39c);
    for(let j=0;j<13;j++){
      const start=.17+.013*(j%4),end=.79+.038*Math.sin(j*1.3);
      function ridge(u,v){const t=lerp(start,end,u),a=j/13+.123*u+.026*Math.sin(PI*u+j*.63),w=2*v-1;
        const scale=.842-.32*Math.sin(PI*u)**.38*(1-Math.abs(w));
        return ab(t,a+w*.018,scale);}
      mesh("abomasum",grid(30,5,ridge),fold);line("abomasum",Array.from({length:16},(_,i)=>ridge(i/15,.5)),.0027,foldEdge,21);
    }
    function lumen(id,points,ext,m){const path=new T.CatmullRomCurve3(points.map(p=>V(...p))),segs=16,b=path.computeFrenetFrames(segs,false);
      hollow(id,segs,18,(t,v,k)=>{const i=Math.round(t*segs);return path.getPointAt(t).addScaledVector(b.normals[i],Math.cos(tau*v)*ext*k).addScaledVector(b.binormals[i],Math.sin(tau*v)*ext*k);},m,m,.78,()=>false);}
    lumen("reticulum",[junction("rumen",[-.93,-.33,-.11]).toArray(),[-.308,.182,.111],junction("reticulum",[.91,.26,.25]).toArray()],.053,0xb48b64);
    lumen("omasum",[junction("reticulum",[.45,.34,-.84]).toArray(),[-.36,.236,-.096],junction("omasum",[-.64,-.18,.76]).toArray()],.042,0xad826c);
    // Abdominal viscera of an adult cow; most intestinal loops lie to her right.
    const gut=mat(0xc39c74),colon=mat(0xb38e68),liver=mat(0x8e594e),kidney=mat(0x925e51),urine=mat(0xd3b08d),sex=mat(0xc59185);
    tube("bowel",[[.286,.019,-.242],[.36,.082,-.26],[.36,.155,-.284],[.44,.193,-.315],[.66,.266,-.312],[.98,.30,-.269],[1.078,.228,-.209],[.99,.164,-.190]],.035,gut,27,8);
    const loop=[V(.99,.164,-.190)];for(let j=0;j<=108;j++){const t=j/108,a=t*tau*6.8;loop.push(V(.89-.52*t+.079*Math.cos(a),.119+.099*Math.sin(a),-.228-.045*Math.cos(a*.68)));}tube("bowel",loop,.031,gut,104,8);
    const spiral=[];for(let j=0;j<=72;j++){const t=j/72,a=t*tau*2.45,r=.176-.139*t;spiral.push(V(.715+r*1.42*Math.cos(a),.333+r*Math.sin(a),-.267-.038*t));}
    tube("bowel",spiral,.024,colon,78,8);
    tube("bowel",[spiral.at(-1),[.776,.413,-.272],[.97,.461,-.227],[1.126,.467,-.138],[1.306,.470,-.065],[1.423,.496,.01]],.036,colon,24,9);
    tube("bowel",[loop.at(-1),[.410,.21,-.226],[.53,.29,-.235],[.72,.33,-.260],spiral[0]],.027,gut,17,8);
    loft("bowel",[[.62,.335,-.208,.044],[.74,.302,-.218,.062],[.91,.25,-.218,.068],[1.044,.197,-.217,.050],[1.084,.193,-.207,.010]],colon,25,13);
    loft("liver",[[-.46,.485,-.162,.039,.09],[-.389,.526,-.25,.098,.174],[-.275,.522,-.292,.105,.201],[-.092,.459,-.307,.092,.172],[.087,.393,-.30,.076,.120],[.233,.350,-.267,.038,.046]],liver,35,22);
    oval("liver",V(-.205,.360,-.325),[.088,.048,.052],mat(0x839462),[0,0,-.27]);
    tube("liver",[[-.23,.373,-.304],[-.16,.345,-.257],[-.044,.296,-.271],[.195,.199,-.273],[.362,.155,-.284]],.012,mat(0xa49b6c),18);
    loft("spleen",[[-.38,.513,.277,.024,.055],[-.295,.589,.305,.048,.123],[-.127,.661,.323,.049,.136],[.064,.722,.326,.041,.106],[.225,.744,.303,.023,.054],[.287,.751,.293,.006,.015]],mat(0x9c6974),26,17);
    for(const [cx,cy,cz] of [[.42,.729,-.211],[.73,.677,-.042]]){
      oval("urinary",V(cx,cy,cz),[.167,.076,.082],kidney,[0,0,-.06]);
      for(let j=0;j<11;j++){const a=tau*j/11;oval("urinary",V(cx+.120*Math.cos(a),cy+.047*Math.sin(a),cz-.014*Math.cos(a*3)),[.060,.043,.065],kidney);}
      tube("urinary",[[cx,cy-.03,cz],[cx+.109,cy-.125,cz+.016],[.91,.502,cz*.7],[1.026,.351,cz*.48],[1.112,.258,.003]],.010,urine,19);}
    oval("urinary",V(1.128,.236,.010),[.099,.070,.070],urine,[0,0,-.19]);
    tube("urinary",[[1.14,.224,.01],[1.23,.233,.013],[1.32,.287,.016]],.016,urine,10);
    for(const s of [-1,1]){
      oval("uterus",V(.929,.489,s*.129),[.042,.027,.031],sex);
      tube("uterus",[[.938,.50,s*.135],[.915,.523,s*.146],[.891,.509,s*.154],[.887,.483,s*.135],[.902,.463,s*.141]],.0066,sex,11,5);
      loft("uterus",[[.902,.463,s*.141,.014],[.890,.426,s*.164,.027],[.935,.393,s*.173,.035],[1.011,.397,s*.138,.043],[1.068,.408,s*.078,.038],[1.095,.407,s*.025,.041]],sex,25,11);}
    loft("uterus",[[1.071,.410,0,.045],[1.135,.407,0,.057],[1.203,.403,0,.041],[1.289,.412,0,.042],[1.383,.421,0,.028]],sex,19,12);
    const {setGape,setOralPart}=window.buildUngulateMouth(T,outer,inner,faceSkin,false,lipContact);
    // Carry the skull, dental arcades and jaw hinges together. The cervical
    // tissues transition smoothly to the fixed thorax near the shoulder.
    const cranialTissues=new Set(['face','eyes','ears','coat','legs','incisors','premolars','cheekTeeth','mouth','brain','lungs','esophagus']);
    const rotation=new T.Matrix4().makeRotationZ(headAngle);
    const origin=cranialPoint(0,0,0);rotation.setPosition(...origin);
    for(const group of [outer,inner]){
      group.updateMatrixWorld(true);group.traverse(o=>{
        if(!o.isMesh||!cranialTissues.has(o.userData.part))return;
        const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
        const bounds=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
        if(bounds.min.x>=-.92)return;
        if(bounds.max.x<=-1.31){o.applyMatrix4(rotation);return;}
        const deformed=g.clone().applyMatrix4(o.matrixWorld),p=deformed.attributes.position,n=deformed.attributes.normal;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i);if(x>=-.92||(o.userData.part==='legs'&&p.getY(i)<-.42))continue;
          const y=p.getY(i),[px,py]=cranialPoint(x,y,0),t=sat((-.92-x)/.39),w=ease(t),dw=-6*t*(1-t)/.39;
          p.setXY(i,lerp(x,px,w),lerp(y,py,w));
          const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
          const ax=1+w*(headCos-1)+dw*(px-x),ay=w*headSin+dw*(py-y);
          const bx=-w*headSin,by=1+w*(headCos-1),det=ax*by-ay*bx;
          const normal=V((by*nx-ay*ny)/det,(ax*ny-bx*nx)/det,nz).normalize();
          n.setXYZ(i,normal.x,normal.y,normal.z);
        }
        deformed.applyMatrix4(o.matrixWorld.clone().invert());deformed.computeBoundingBox();deformed.computeBoundingSphere();
        o.geometry=deformed;
      });
    }
    return {outer,inner,setGape,setOralPart,center:[0,0,0],radius:2.54};
  }
  const headAngle=-.162,headCos=Math.cos(headAngle),headSin=Math.sin(headAngle);
  const cranialPoint=(x,y,z)=>[-1.425+(x+1.38)*headCos-(y-.89)*headSin,
    .900+(x+1.38)*headSin+(y-.89)*headCos,z];
  const summary="成年黑白花荷斯坦母牛。沿牛体左侧寻找占据大部分腹腔的瘤胃，再转到右侧，比较网胃、瓣胃和皱胃的内壁。";
  window.BIO_MODELS=window.BIO_MODELS||{};window.BIO_MODELS.cow={name:"荷斯坦奶牛",english:"Holstein dairy cow",latin:"Bos taurus",category:"脊索动物 · 哺乳纲",habitat:"家养奶牛品种，可在牧场或牛舍饲养。",summary,description:summary,
    note:"表现一头保留双角、未妊娠的成年泌乳母牛。白额、黑耳和黑白毛斑为本教学个体的原创外观。双角绘出角鞘轮廓，胃室按成年牛解剖位置绘制。胃内乳头、蜂窝、瓣叶和皱襞按观察尺度放大、减数。",view:{azimuth:-.32,elevation:.105},parts,build,
    muzzleView:{center:cranialPoint(-2.120,.50,.251),width:.66,height:.52,yaw:-.69,pitch:.035,hint:'鼻孔位于宽鼻唇镜两侧，沿鼻唇镜下缘可追到两侧口角。'},
    oralParts:['incisors','premolars','cheekTeeth','mouth'],
    mouthView:{center:cranialPoint(-2.067,.395,.250),width:.97,height:.72,yaw:-.68,pitch:-.23,hint:'教学张口时轻提颊壁：前方比较上齿垫与下前齿，向后寻找舌两侧的颊齿。'},
    oralViews:{incisors:{center:cranialPoint(-2.135,.355,.273),width:.62,height:.52,yaw:-1.16,pitch:-.08},
      premolars:{center:cranialPoint(-1.940,.501,.239),width:.64,height:.51,yaw:-.32,pitch:.01,hint:'教学提颊，可比较齿隙后方三枚较短的前臼齿。'},
      cheekTeeth:{center:cranialPoint(-1.834,.616,.205),width:.65,height:.53,yaw:-.24,pitch:.085,hint:'为观察后牙，本姿态将颊壁轻提。转动模型可比较上下颊齿的磨面。'},
      mouth:{center:cranialPoint(-1.984,.425,.258),width:.70,height:.52,yaw:-.98,pitch:.27}},
    partGroups:[{id:"stomach",name:"牛胃 · 四个胃室",system:"消化系统",location:"从腹腔左侧的瘤胃，到前方的网胃、右侧的瓣胃和腹底的皱胃。",role:"四室协同处理饲料。瘤网胃内的微生物发酵饲料，经过分选的内容物进入瓣胃，随后在皱胃接受胃酸与消化酶作用。",observe:"旋转到牛体右前方可同时比较四个胃室。点选单室，在剖面中寻找乳头状、蜂窝状、书页状和褶皱状四种内壁。",members:["rumen","reticulum","omasum","abomasum"],captions:["微生物发酵","分选与反刍","吸收水和电解质","胃酸与酶消化"],view:{azimuth:-2.50,elevation:-.12}}],
    sources:[{"title":"隆德大学生物博物馆 · 家牛头骨与角突三维扫描","url":"https://sketchfab.com/3d-models/cranium-of-cattle-bos-taurus-domesticus-214c87a938e745ad8b78db03c1e032ed"},{title:"威斯康星大学麦迪逊分校推广部 · 荷斯坦牛体型、额头、下颌和宽吻特征",url:"https://fyi.extension.wisc.edu/dairyyouth/files/2014/03/Linear_Holstein_BW_FINAL2.pdf"},
      {title:"兽医外科学 · 牛的唇、靠前的口角与口腔结构",url:"https://veteriankey.com/surgery-of-the-bovine-digestive-system/"},
      {title:"Algra 等 · 奶牛角的骨性角突、角质鞘与热成像观察",url:"https://www.mdpi.com/2076-2615/13/3/500"},
      {title:"爱给网 · 用户提供的有角奶牛多视角造型参考",url:"https://www.aigei.com/3d/model/nai_niu/"},
      {title:"《反刍动物解剖指南》图 1.17 · 牛头颈侧面解剖，咬肌、腮腺与胸骨下颌肌",url:"https://catalogimages.wiley.com/images/db/pdf/9781119800835.excerpt.pdf#page=25"},
      {title:"科罗拉多州立大学 · 反刍兽牙式和牛颊齿磨面实物图",url:"https://vivo.colostate.edu/hbooks/pathphys/digestion/pregastric/cowpage.html"},
      {title:"密西西比州立大学推广部 · 成年牛前齿、齿垫照片及颊齿位置",url:"https://extension.msstate.edu/sites/default/files/2025-08/P2779_web.pdf"},
      {title:"明尼苏达大学兽医解剖 · 牛眼的瞳孔、虹膜颗粒与瞬膜",url:"https://vanat.ahc.umn.edu/ungDissect/Lab19/Img19-14.html"},
      {title:"田纳西大学推广部 · 成年荷斯坦母牛侧面实照",url:"https://utdairy.tennessee.edu/wp-content/uploads/sites/104/2020/11/DairySkillathonStudyguide2020.pdf#page=6"},{title:"牛鼻唇镜的解剖、纹理与牛个体识别研究",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12372609/"},
      {title:"明尼苏达大学兽医解剖学 · 牛腹腔与四个胃室",url:"https://open.lib.umn.edu/ungulateanatomylabguide/chapter/part-3-bovine-abdomen/"},{title:"科罗拉多州立大学 · 反刍动物胃室解剖",url:"https://vivo.colostate.edu/hbooks/pathphys/digestion/herbivores/rumen_anat.html"},{title:"美国荷斯坦牛协会 · 品种特征",url:"https://www.holsteinusa.com/pdf/fact_sheet_cattle.pdf"},{title:"威斯康星大学推广部 · 奶牛乳房解剖",url:"https://dairy.extension.wisc.edu/files/2023/09/Udder_of_Cow_HS_Edits-1.pdf"},{title:"宾夕法尼亚州立大学推广部 · 母牛的生殖系统",url:"https://extension.psu.edu/dairy-repro-101-anatomy-and-function-in-a-dairy-cow"},{title:"明尼苏达大学 · 牛腹内脏与肾的位置",url:"https://pressbooks.umn.edu/largeanimalanatomy/chapter/abdomen-2/"}]};
})();
