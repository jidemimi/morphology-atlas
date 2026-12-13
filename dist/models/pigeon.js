/* Rock pigeon; common blue-bar adult morph, female. */
(() => {
  "use strict";
  const records=[
    ["plumage","体羽与颈羽","体表","蓝灰色体羽包裹全身，颈部可见绿紫色光泽，腰部上方呈浅色。","体羽隔热并形成平顺外轮廓。颈羽的微观结构能够影响反射光的颜色。","转动鸟体，比较颈部、胸部、背部和腰部的羽色。"],
    ["bill","喙与蜡膜","摄食与嗅觉","短喙向前伸出，成年个体灰白色蜡膜覆盖上喙基部，鼻孔位于其中。","喙取食，鼻孔引导空气进入鼻腔。","转向头侧，在黑色喙基上方辨认较浅的蜡膜及其中的两个鼻孔。"],
    ["eyes","眼与眼周","视觉","双眼位于头部两侧，橙红色虹膜围绕深色瞳孔。","眼获取视觉信息，帮助识别食物与周边环境。","拉近对照瞳孔、虹膜以及紧贴眼球周缘的一圈眼睑。"],
    ["wings","折翼与双翼带","飞行","一对折翼覆盖躯干两侧。常见蓝灰型的灰色翼面上有两道深色横带。","飞羽构成主要翼面，覆羽叠盖其根部并使气流平顺。","由肩向后数两道黑翼带，再比较尖长的初级飞羽和更圆的覆羽。"],
    ["tail","尾羽","飞行","位于腰和躯干的后方，尾羽近末端合成深色尾带。","尾羽帮助制动、转向并维持飞行姿态。","旋转至背后观察羽轴以及末端横跨多片尾羽的黑带。"],
    ["feet","跗跖与趾爪","运动","一对粉红色跗跖在躯干下方，三趾向前，一趾向后。","足用于行走、着地及抓稳停栖处。","由底面比较前趾与后趾，并观察跗跖上的角质鳞片。"],
    ["brain","脑","神经","颅内双眼之间与其后方，前接嗅觉通路，延髓向颈部延伸。","脑整合感觉与行为，小脑参与平衡和运动协调。","从背面分辨成对大脑半球和后方具有横纹的小脑。"],
    ["airway","气管与鸣管","呼吸与发声","环状气管位于颈内，在胸腔入口内侧的分支处有鸣管。","气管输送空气，鸣管参与形成叫声。","在嗉囊后方寻找气管，再追至由一条管道分成两条支气管的位置。"],
    ["lungs","肺","呼吸","两肺贴近胸腔背壁，分别位于脊柱两侧。","肺中的气体交换区完成血液与空气之间的气体交换。","从背侧看较固定、颜色较深的肺，再比较后方薄壁气囊。"],
    ["air","气囊","通气","胸气囊与腹气囊由肺向体腔中后部延伸。","薄壁气囊像风箱一样推动空气流经肺。","比较较透明的囊与实质性肺；模型显示其中几对以便辨认。"],
    ["heart","心脏","循环","胸部中央偏腹侧，肝叶在其尾侧两旁。","四腔心脏将血液输向肺和身体各处。","看心脏上方的血管，再向尾腹侧追踪至心尖。"],
    ["crop","食管与嗉囊","消化","颈部食管在胸入口前膨大为具有两侧囊叶的嗉囊。","嗉囊暂存食物。育雏期亲鸽的嗉囊上皮可形成供幼鸽取食的鸽乳。","从喙后沿食管向下，到胸前辨认袋状扩张的左右两部分。"],
    ["liver","肝","消化与代谢","肝的两叶位于心脏两侧和后方。","肝调节营养代谢并产生胆汁，原鸽没有胆囊。","比较两肝叶夹在心脏两侧的关系，再找到后方的胃。"],
    ["stomach","腺胃与肌胃","消化","食管胸部段后接腺胃，腺胃连于偏左侧、壁厚的肌胃。","腺胃分泌消化液；肌胃收缩，机械研磨食物。","沿嗉囊向后追到长形腺胃，再看肌胃外侧的浅色腱性斑。"],
    ["pancreas","胰与十二指肠","消化","胰位于肌胃幽门之后、十二指肠折返形成的肠袢内。","胰分泌消化酶和调节血糖的激素，消化酶进入十二指肠。","在下方找到呈 U 形的十二指肠，两支中间夹着颜色较浅的胰组织。"],
    ["gut","肠与泄殖腔","消化","腹腔内的肠袢接收来自胃的食糜，后肠在骨盆内通向泄殖腔。","肠道吸收营养和水，泄殖腔是消化、泌尿和生殖管道共同的末端腔室。","跟随肠袢由腹腔进入骨盆，再辨认输尿管通入的位置。"],
    ["renal","肾与输尿管","泌尿","成对肾位于骨盆背壁的凹窝中，具有前、中、后三个分区。","肾调节水盐并排出代谢废物，输尿管通入泄殖腔。","从背面看左右肾及其分区，再沿比肠道细得多的输尿管向后追踪。"],
    ["gonad","左卵巢与输卵管","生殖","成鸟雌性有功能的卵巢和输卵管在左侧，卵巢位于左肾前方。","卵巢中的卵泡发育，排出的卵进入输卵管并逐步形成蛋的其他部分。","转向鸟体左侧，看肾前的卵泡簇及由此向后弯曲的输卵管。"]
  ];
  records.push(['keel','胸骨龙骨突与胸肌','运动','胸骨位于胸腹侧，正中龙骨突向腹侧延伸，左右胸肌附着在两侧。','龙骨突扩大肌肉附着面积。胸大肌收缩时带动翼下拍。','从腹面观察浅色的龙骨突，再向两侧转动，看薄透明表示的胸肌与内侧心脏的界限。']);
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),P=Math.PI,TAU=P*2;
    const V=(x,y,z)=>new T.Vector3(x,y,z), C=h=>new T.Color(h);
    const mix=(a,b,t)=>a+(b-a)*t,clip=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
    const soften=x=>{x=clip(x);return x*x*(3-2*x);};
    let seed=19627; const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.71,...extra});
    function mesh(group,id,geometry,material) {
      const obj=new T.Mesh(geometry,material);obj.userData.part=id;group.add(obj);return obj;
    }
    function oval(group,id,m,p,s,rotation=0) {
      const o=mesh(group,id,new T.SphereGeometry(1,30,20),m);o.position.set(...p);o.scale.set(...s);o.rotation.z=rotation;return o;
    }
    function grid(n,m,fn,reverse=false) {
      const pos=[],uv=[],idx=[],attr=[];
      for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){
        const a=i/n,b=j/m,q=fn(a,b);pos.push(q[0],q[1],q[2]);uv.push(a,b);
        if(q[3])attr.push(q[3].r,q[3].g,q[3].b);
        if(i<n&&j<m){const k=i*(m+1)+j; if(reverse)idx.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);else idx.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2);}
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
      if(attr.length)g.setAttribute('color',new T.Float32BufferAttribute(attr,3));g.computeVertexNormals();return g;
    }
    function profile(stations,x){
      let k=0;while(k<stations.length-2&&x>stations[k+1][0])k++;
      const a=stations[k],b=stations[k+1],p=stations[Math.max(0,k-1)],q=stations[Math.min(stations.length-1,k+2)];
      const dx=b[0]-a[0],t=clip((x-a[0])/dx);
      return a.slice(1).map((_,j)=>{const c=j+1,m0=(b[c]-p[c])/(b[0]-p[0])*dx,m1=(q[c]-a[c])/(q[0]-a[0])*dx;
        return (2*t**3-3*t*t+1)*a[c]+(t**3-2*t*t+t)*m0+(-2*t**3+3*t*t)*b[c]+(t**3-t*t)*m1;});
    }
    // Landmarks supply the center and local depth/height of a smooth closed volume.
    function sweep(group,id,m,knots,segments=32,sides=12){
      const curve=new T.CatmullRomCurve3(knots.map(p=>V(...p.slice(0,3))),false,'centripetal');
      const geometry=grid(segments,sides,(t,b)=>{
        const p=curve.getPoint(t),d=curve.getTangent(t),f=t*(knots.length-1),n=Math.min(knots.length-2,Math.floor(f));
        const axis=Math.abs(d.z)<.91?V(0,0,1):V(0,1,0);axis.addScaledVector(d,-axis.dot(d)).normalize();const perp=V(0,0,0).crossVectors(d,axis);
        const r=mix(knots[n][3],knots[n+1][3],soften(f-n)),h=mix(knots[n][4]??knots[n][3],knots[n+1][4]??knots[n+1][3],soften(f-n));
        let cap=1;if(t===0||t===1)cap=.002;
        p.addScaledVector(axis,Math.cos(b*TAU)*r*cap).addScaledVector(perp,Math.sin(b*TAU)*h*cap);
        return [p.x,p.y,p.z];},true);
      return mesh(group,id,geometry,m);
    }
    // The two outlines vary independently as they turn from crown and throat
    // down the near-vertical neck, then along the rounded breast and mantle.
    const rings=[[-1.59,1.015,-1.59,1.006,.009],[-1.53,1.225,-1.54,.854,.166],[-1.36,1.40,-1.46,.751,.268],[-1.13,1.411,-1.35,.662,.301],[-.961,1.299,-1.32,.447,.306],[-.869,1.011,-1.35,.190,.333],[-.763,.770,-1.265,-.087,.406],[-.558,.637,-1.079,-.328,.474],[-.223,.566,-.742,-.484,.529],[.105,.476,-.325,-.555,.554],[.484,.358,.149,-.510,.483],[.816,.233,.515,-.429,.391],[1.139,.098,.911,-.304,.263],[1.293,-.013,1.194,-.175,.129],[1.386,-.119,1.385,-.127,.008]].map((r,i)=>[i,...r]);
    const sample=Array.from({length:513},(_,i)=>{
      const u=i/512,[xt,yt,xb,yb,w]=profile(rings,14*u);
      const mantle=Math.exp(-(((u-.423)/.107)**2)),throat=Math.exp(-(((u-.286)/.105)**2));
      return [xt+.088*mantle,yt+.068*mantle,xb-.044*throat,yb,w+.038*mantle+.021*throat];
    });
    function ring(u){const f=clip(u)*512,i=Math.min(511,Math.floor(f));return sample[i].map((v,j)=>mix(v,sample[i+1][j],f-i));}
    function point(u,a){
      const [xt,yt,xb,yb,w]=ring(u),k=(1+Math.cos(a))*.5;
      return [mix(xb,xt,k),mix(yb,yt,k),w*Math.sin(a)];
    }
    function flank(x,y,lo=.33,hi=1){
      if(x< -1.55||x>1.38)return .01;
      for(let i=0;i<11;i++){const mid=(lo+hi)*.5,[xt,yt,xb,yb]=ring(mid),c=clip((y-yb)/(yt-yb)),xx=mix(xb,xt,c);if(xx<x)lo=mid;else hi=mid;}
      const [xt,yt,xb,yb,w]=ring((lo+hi)*.5),c=(2*y-yb-yt)/(yt-yb);
      return w*Math.sqrt(Math.max(.001,1-c*c));
    }
    function featherMap(long){
      const c=document.createElement('canvas');c.width=512;c.height=256;const p=c.getContext('2d');p.fillStyle='#ebece9';p.fillRect(0,0,512,256);
      for(let i=0;i<(long?7200:18800);i++){
        const x=rand()*512,y=rand()*256,tip=long?8+rand()*33:2+rand()*7,angle=long?Math.sign(y-128)*(.42+rand()*.71):.30*Math.cos(y*.030)+.26*(rand()-.5);
        p.strokeStyle=rand()<.55?'rgba(50,54,61,.24)':'rgba(255,255,248,.73)';p.lineWidth=.41+rand()*.49;
        p.beginPath();p.moveTo(x,y);p.quadraticCurveTo(x+tip*.45,y+tip*angle*.32,x+tip,y+tip*angle);p.stroke();
      }
      const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;if(!long)t.repeat.set(3.5,2.6);return t;
    }
    const down=featherMap(false),vanes=featherMap(true),gray=C(0x83909a),breast=C(0x717c86),crown=C(0x5d697b),neckGreen=C(0x2b6452),violet=C(0x744d75),pale=C(0xc6cbd0);
    mesh(outer,'plumage',grid(157,88,(u,v)=>{
      const a=v*TAU,p=point(u,a),[x,y,z]=p,c=Math.cos(a);
      const tone=breast.clone().lerp(gray,soften((c+.35)/1.13)).lerp(crown,1-soften((u-.30)/.24));
      const neck=soften((u-.24)/.095)*(1-soften((u-.45)/.10))*soften((Math.abs(Math.sin(a))-.09)/.45);
      const hue=soften((.73-y+.16*Math.cos(a)+.055*Math.sin(16*u+a*2))/.30);
      const ir=neckGreen.clone().lerp(violet,hue*.81);
      tone.lerp(ir,neck*.91);tone.lerp(pale,soften((u-.745)/.09)*soften((c-.32)/.58)*.91);
      return [...p,tone];
    },true),new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,map:down,roughness:.75,specularIntensity:.35,side:T.DoubleSide}));
    // A single batch contains the narrow pennaceous throat feathers. Their
    // rounded distal vanes overlap toward the breast and pick up an oblique sheen.
    const collarPos=[],collarUV=[],collarColor=[],collarIndices=[];
    for(let row=0;row<17;row++)for(let j=0;j<46;j++){
      const start=.23+.014*row+.007*(rand()-.5),a0=(j+(row%2)*.48+.36*(rand()-.5))*TAU/46;
      if(Math.abs(Math.sin(a0))<.18)continue;
      const width=.085+.023*rand(),span=.029+.009*rand(),idx=collarPos.length/3;
      for(let k=0;k<=5;k++)for(let i=0;i<=4;i++){
        const u=k/5,w=i/2-1,uu=start+span*u,a=a0+w*width*(.08+.92*Math.sin(P*u)**.60)+.030*u*Math.sin(a0);
        const pt=V(...point(uu,a)),dp=V(...point(uu+.0006,a)).sub(V(...point(uu-.0006,a))),da=V(...point(uu,a+.004)).sub(V(...point(uu,a-.004)));
        const norm=da.cross(dp).normalize();pt.addScaledVector(norm,.001+.008*Math.sin(P*u)*(1-.78*Math.abs(w))+.004*u);collarPos.push(...pt.toArray());collarUV.push(u,(w+1)*.5);
        const hue=soften((.73-pt.y+.16*Math.cos(a)+.055*Math.sin(16*uu+a*2))/.30),tint=neckGreen.clone().lerp(violet,hue*.81);
        tint.lerp(crown,(1-soften((uu-.25)/.080))*.86);tint.lerp(gray,soften((uu-.427)/.054)*.69);
        tint.multiplyScalar(.91+.14*u-.071*Math.abs(w)+.068*Math.cos(a0*3+4*u));collarColor.push(...tint.toArray());
        if(k<5&&i<4){const h=idx+k*5+i;collarIndices.push(h,h+1,h+5,h+1,h+6,h+5);}
      }
    }
    const collar=new T.BufferGeometry();
    for(const [name,values,n] of [['position',collarPos,3],['color',collarColor,3],['uv',collarUV,2]])collar.setAttribute(name,new T.Float32BufferAttribute(values,n));
    collar.setIndex(collarIndices);collar.computeVertexNormals();
    mesh(outer,'plumage',collar,new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,map:vanes,side:T.DoubleSide,roughness:.47,iridescence:.58,iridescenceIOR:1.34,iridescenceThicknessRange:[210,375],specularIntensity:.48}));
    // One continuous horn envelope bridges to the fleshy cere. A very shallow
    // crease divides the two mandibles and tapers at the gently hooked tip.
    const billStations=[[-1.928,.866,0,0,0],[-1.905,.883,.013,.023,.005],
      [-1.866,.899,.026,.043,.008],[-1.794,.914,.044,.064,.011],[-1.704,.922,.069,.076,.018],
      [-1.617,.937,.099,.077,.034],[-1.550,.948,.112,.066,.046],[-1.465,.951,.112,.056,.052]];
    mesh(outer,'bill',grid(76,80,(u,v)=>{
      const x=mix(billStations[0][0],billStations.at(-1)[0],u),[edge,w,up,down]=profile(billStations,x),a=v*TAU,c=Math.cos(a),s=Math.sin(a);
      const groove=Math.exp(-((c/.075)**2));
      const tint=C(0x35383b).lerp(C(0x69645e),.22+.37*soften((-c+.16)/.95)+.09*Math.cos(5*u));
      const lowerWidth=c<0?1-.19*Math.abs(c)*(1-.52*u):1;
      tint.lerp(C(0x242324),.64*groove);return [x,edge+(c>0?up:down)*c,w*s*lowerWidth*(1-.034*groove),tint];
    }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.59}));
    // Both lobes of the cere form a single saddle. Fold its lateral
    // margins into the horn and keep the median furrow shallow and closed.
    const waxSections=[[-1.727,.962,.005,.004],[-1.702,.980,.056,.028],[-1.657,1.007,.088,.048],
      [-1.611,1.019,.108,.052],[-1.568,1.029,.117,.052],[-1.521,1.033,.117,.036],[-1.488,1.034,.101,.017]];
    mesh(outer,'bill',grid(86,104,(u,b)=>{
      const xx=mix(-1.727,-1.488,u),[cy,w,h]=profile(waxSections,xx),f=2*b-1,v=Math.abs(f),a=f*2.28;
      const pore=1-soften((Math.hypot((u-.414)/.136,(v-.672+.15*(u-.414))/.064)-.42)/.67);
      const ruff=.0017*Math.sin(51*u+7*v)*Math.sin(P*u)*Math.sin(P*v);
      const seam=Math.exp(-((v/.145)**2)),fold=soften((v-.74)/.26);
      const yy=cy+(h+ruff-.010*pore)*Math.cos(a)-.012*seam*Math.sin(P*u)-.029*fold;
      const z=(w+ruff-.010*pore)*Math.sin(a)*(1-.48*fold);
      const tint=C(0xb0a8a1).lerp(C(0xe1dcd3),.31+.30*Math.cos(a)+.12*Math.sin(31*u+5*v));
      tint.lerp(C(0x443d36),.89*pore).lerp(C(0x74716d),.55*fold+.18*seam);
      return [xx,yy,z,tint];
    }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.79}));
    for(const s of [-1,1]){
      const x=-1.333,y=1.125;
      // Both lids seat in the curved orbital wall. The orange iris is visible
      // through one low corneal dome, so it cannot protrude in stacked rings.
      const orbit=(u,v)=>{
        const a=TAU*v,dx=.082*u*Math.cos(a),dy=.069*u*Math.sin(a);
        const xx=x+dx,yy=y+dy+.095*dx;
        return [xx,yy,s*(flank(xx,yy,.015,.32)+.001+.017*(1-u*u))];
      };
      mesh(outer,'eyes',grid(25,80,(r,v)=>{
        const ray=.54+.14*Math.sin(43*v*TAU+3*r)+.092*Math.cos(65*v*TAU-5*r)+.082*Math.sin(27*v*TAU-2*r);
        const tint=C(0x864e32).lerp(C(0xc98a45),ray);
        tint.lerp(C(0x171312),1-soften((r-.40)/.056)).lerp(C(0x44382f),soften((r-.77)/.08));
        tint.lerp(C(0x9e8e89),soften((r-.85)/.11)*(.62+.32*ray));
        return [...orbit(r,v),tint];
      }),mat(0xffffff,{vertexColors:true,roughness:.25,side:T.DoubleSide}));
      for(const sign of [-1,1])mesh(outer,'eyes',grid(40,7,(t,v)=>{
        const a=P*t,dx=.082*Math.cos(a),xx=x+dx,arc=Math.sin(a)**.67;
        const yy=y+.095*dx+sign*(.069*Math.sin(a)+.022*v*arc);
        const tint=C(0x716861).lerp(crown,.89*v).multiplyScalar(.97+.042*Math.sin(57*t));
        return [xx,yy,s*(flank(xx,yy,.015,.32)+.0014-.004*v+.008*arc*Math.sin(P*v)),tint];
      }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.78}));
    }
    const featherMaterial=mat(0xffffff,{vertexColors:true,map:vanes,side:T.DoubleSide,roughness:.93}), blackBar=C(0x353d47),lightEdge=C(0xbcc4c7);
    function feather(id,fn){return mesh(outer,id,grid(35,12,(u,v)=>fn(u,v*2-1)),featherMaterial);}
    function wingTone(x,y,shade){
      const w1=x-(.220+.49*y+.24*y*y+.017*Math.sin(8*y)),w2=x-(.612+.64*y+.40*y*y);
      const b1=1-soften((Math.abs(w1)-.044)/.023),b2=1-soften((Math.abs(w2)-.050)/.025);
      return shade.clone().lerp(blackBar,Math.max(b1,b2)*.93);
    }
    mesh(outer,'tail',grid(58,34,(u,v)=>{
      const x=mix(.796,2.109,u),breadth=(.175+.179*u)*Math.sin(P*u)**.50,top=Math.cos(v*TAU);
      const y=mix(-.085,-.389,u)-.016+top*(.038-.020*u)*Math.sin(P*u)**.48,z=breadth*Math.sin(v*TAU);
      const c=C(0x74818c).lerp(blackBar,soften((u-.65)/.06)*.92);
      return [x,y,z,c];
    },true),mat(0xffffff,{vertexColors:true,map:down,side:T.DoubleSide,roughness:.94}));
    for(const s of [-1,1]){
      // Paired rows of coverts and remiges conform to the body at their roots.
      const wingDepth=(x,y)=>Math.max(x<1.37?flank(x,y):0,.225*clip((1.74-x)/.84));
      mesh(outer,'wings',grid(62,28,(u,v)=>{
        const a=2*v-1,x=mix(-.775,1.72,u),w=(.16+.16*Math.sin(P*u))*(Math.sin(P*u)**.74)*(1-.67*soften((u-.35)/.59)),y=mix(.195,-.336,u)+a*w,z=wingDepth(x,y)+.017*Math.sin(P*u);
        return [x,y,s*z,wingTone(x,y,C(0x8f9aa2))];
      }),featherMaterial);
      function wingblade(x0,y0,x1,y1,w,layer,shade){
        feather('wings',(u,a)=>{
          const x=mix(x0,x1,u),blade=w*Math.sin(P*u)**.57*(a<0?.76:1),y=mix(y0,y1,u)+a*blade+.025*Math.sin(P*u);
          const z=wingDepth(x,y)+layer*(-.085+1.085*soften(u/.36))+.006*Math.sin(P*u)*(1-Math.abs(a));
          const c=wingTone(x,y,C(shade)).lerp(lightEdge,soften((Math.abs(a)-.86)/.14)*.26);
          if(Math.abs(a)<.045)c.multiplyScalar(1.13);return [x,y,s*z,c];
        });
      }
      for(let j=0;j<9;j++){const t=j/8;wingblade(-.12+.21*t,-.015+.252*t,1.734-.457*t,-.375+.235*t,.065+.014*t,.035+.016*t,0x505c68);}
      for(let j=0;j<8;j++){const t=j/7;wingblade(-.34+.22*t,.016+.270*t,1.158-.070*t,-.245+.311*t,.083+.020*t,.063+.006*t,0x82909b);}
      for(let j=0;j<9;j++){const t=j/8;wingblade(-.52+.227*t,.092+.302*t,.747-.017*t,-.200+.344*t,.093+.007*t,.080+.005*t,0x9ca6af);}
      for(let j=0;j<7;j++){const t=j/6;wingblade(-.60+.166*t,.132+.238*t,.368+.032*t,-.119+.310*t,.095,.092+.006*t,0x99a5ad);}
      for(let j=0;j<6;j++){const t=j/5;wingblade(-.736+.14*t,.193+.225*t,-.060+.115*t,.016+.277*t,.097,.101+.006*t,0x909da7);}
      for(let j=5;j>=0;j--){const k=j/5;
        feather('tail',(u,a)=>{
          const fan=.087*Math.sin(P*u)**.48,x=mix(.803,2.128-.157*k,u),z=s*(mix(.017+.095*k,.020+.265*k,u)+fan*a);
          const y=mix(-.070,-.389-.063*k,u)+.020*(1-a*a)*Math.sin(P*u)+.030*k*a*Math.sin(P*u);
          const c=C(0x707d89).lerp(blackBar,soften((u-.65)/.060)*(1-.25*soften((u-.94)/.04))).lerp(lightEdge,.26*soften((Math.abs(a)-.86)/.14));
          return [x,y,z,c];
        });
      }
      const skin=mat(0xac7e7d),scute=mat(0xc5908a),claw=mat(0x615955);
      const x=s>0?-.207:.028,z=s*.198;
      sweep(outer,'feet',skin,[[x+.105,-.375,z,.061],[x+.152,-.513,z+s*.012,.053],[x+.091,-.659,z+s*.021,.046],[x+.006,-.867,z+s*.032,.038]],24,11);
      for(let i=0;i<7;i++){const t=(i+1)/8;oval(outer,'feet',scute,[mix(x+.113,x+.008,t)-.025,mix(-.61,-.856,t),z+s*.044],[.033,.010,.016],-.25);}
      oval(outer,'feet',skin,[x,-.869,z+s*.032],[.056,.034,.046]);
      for(const [dx,dz] of [[-.29,-.114],[-.37,.009],[-.257,.153],[.212,-.036]]){
        const root=[x,-.870,z+s*.033],tip=[x+dx,-.903,z+s*(.033+dz)];
        sweep(outer,'feet',skin,[[...root,.037],[x+.25*dx,-.887,z+s*(.033+.23*dz),.030],[x+.55*dx,-.899,z+s*(.033+.54*dz),.025],[x+.78*dx,-.882,z+s*(.033+.78*dz),.018],[...tip,.012]],20,9);
        sweep(outer,'feet',claw,[[tip[0]-.045*dx,tip[1]+.003,tip[2]-.045*dz*s,.012],[tip[0]+Math.sign(dx)*.038,-.922,tip[2],.010],[tip[0]+Math.sign(dx)*.057,-.950,tip[2],.002]],9,7);
      }
    }
    const cerebrum=mat(0xc5968b),medulla=mat(0xd6b498),lung=mat(0xaa6866),trachea=mat(0xbdb9a4),larynx=mat(0xcfbba0),liver=mat(0x8b5348),crop=mat(0xc79781),kidney=mat(0x8e5d5b),renalDuct=mat(0xd0b5a0),intestine=mat(0xc1a383);
    for(const s of [-1,1]){
      sweep(inner,'brain',cerebrum,[[-1.431,1.105,s*.034,.023,.032],[-1.357,1.123,s*.058,.071,.091],[-1.267,1.153,s*.068,.088,.110],[-1.169,1.151,s*.057,.075,.087],[-1.114,1.104,s*.038,.031,.043]],27,14);
      oval(inner,'brain',cerebrum,[-1.222,1.067,s*.114],[.069,.052,.060],.04);
      sweep(inner,'airway',trachea,[[-.771,.206,-.008,.033],[-.669,.237,s*.055,.036],[-.540,.292,s*.109,.032],[-.430,.312,s*.153,.023]],22,10);
      sweep(inner,'lungs',lung,[[-.653,.275,s*.133,.024,.049],[-.509,.330,s*.177,.104,.138],[-.309,.328,s*.186,.127,.132],[-.106,.285,s*.182,.113,.102],[.094,.218,s*.159,.067,.066],[.153,.186,s*.143,.023,.032]],35,15);
      const sac=mat(0xa4c1bb,{transparent:true,opacity:.35,depthWrite:false});
      sweep(inner,'air',sac,[[-.379,.163,s*.195,.045,.062],[-.279,.155,s*.234,.109,.147],[-.133,.114,s*.256,.114,.154],[.012,.088,s*.229,.082,.116],[.107,.082,s*.181,.018,.033]],29,14);
      sweep(inner,'air',sac,[[.046,.148,s*.164,.044,.052],[.207,.132,s*.210,.107,.140],[.368,.085,s*.220,.112,.129],[.538,.047,s*.175,.082,.095],[.723,.010,s*.126,.024,.038]],34,15);
      sweep(inner,'liver',liver,[[-.652,.063,s*.082,.062,.087],[-.507,.048,s*.143,.136,.169],[-.340,-.041,s*.171,.161,.165],[-.190,-.127,s*.166,.136,.117],[-.068,-.158,s*.145,.068,.081],[.075,-.192,s*.112,.020,.028]],35,14);
      sweep(inner,'crop',crop,[[-1.112,.403,s*.080,.071,.067],[-1.108,.322,s*.151,.105,.110],[-1.077,.215,s*.174,.139,.139],[-1.006,.158,s*.155,.126,.124],[-.927,.160,s*.093,.062,.059]],30,15);
      for(let j=0;j<3;j++){
        const a=j-1;sweep(inner,'crop',mat(0xb58172),[[-1.139,.35,s*(.176+.013*a),.005],[-1.146,.286,s*(.236+.019*a),.006],[-1.102+.025*a,.205,s*(.287+.005*a),.006],[-1.034+.028*a,.144,s*(.251+.014*a),.004]],15,6);
      }
      const z=s*.137;
      sweep(inner,'renal',kidney,[[.074,.233,z,.025,.028],[.163,.236,z,.069,.071],[.273,.209,z,.050,.046],[.372,.176,z,.075,.057],[.490,.129,z,.052,.043],[.601,.089,z,.065,.048],[.730,.012,s*.092,.028,.025]],37,13);
      sweep(inner,'renal',renalDuct,[[.202,.200,s*.086,.014],[.386,.133,s*.092,.017],[.560,.034,s*.084,.015],[.721,-.075,s*.059,.016],[.890,-.158,s*.034,.012]],26,8);
    }
    oval(inner,'brain',medulla,[-1.124,1.123,0],[.083,.086,.094],-.14);
    for(let j=0;j<6;j++){const x=-1.186+j*.023,r=Math.sqrt(Math.max(.02,1-((x+1.124)/.084)**2));
      sweep(inner,'brain',cerebrum,[[x,1.116,-.091*r,.005],[x,1.118+.066*r,-.049*r,.005],[x,1.122+.085*r,0,.005],[x,1.118+.066*r,.049*r,.005],[x,1.116,.091*r,.005]],13,6);}
    sweep(inner,'brain',medulla,[[-1.193,1.056,0,.056],[-1.113,1.033,0,.052],[-1.085,.965,0,.040],[-1.057,.889,0,.029]],20,10);
    sweep(inner,'airway',trachea,[[-1.476,.956,-.014,.036],[-1.321,.819,-.009,.040],[-1.205,.636,-.012,.040],[-1.108,.484,-.014,.043],[-.975,.318,-.014,.043],[-.773,.206,-.008,.038]],35,11);
    for(let i=0;i<8;i++){const t=(i+.7)/9,x=mix(-1.279,-.953,t),y=mix(.751,.302,t);
      sweep(inner,'airway',larynx,[[x+.020,y+.014,-.042,.003],[x-.012,y-.009,-.049,.004],[x-.025,y-.023,-.012,.005],[x-.011,y-.012,.024,.004],[x+.016,y+.009,.026,.003]],10,6);}
    oval(inner,'airway',larynx,[-.771,.206,0],[.066,.048,.054],-.29);
    sweep(inner,'heart',mat(0xa15450),[[-.749,.134,.007,.036,.048],[-.663,.081,.007,.133,.144],[-.545,-.018,.015,.144,.152],[-.425,-.135,.022,.085,.097],[-.336,-.225,.027,.011,.018]],32,17);
    sweep(inner,'heart',mat(0xac695c),[[-.652,.095,-.020,.043],[-.698,.214,-.053,.050],[-.592,.265,-.109,.049],[-.442,.281,-.100,.036]],24,10);
    sweep(inner,'crop',crop,[[-1.482,.987,-.037,.033],[-1.344,.869,-.064,.043],[-1.230,.710,-.087,.048],[-1.148,.540,-.088,.050],[-1.107,.398,-.050,.080],[-1.048,.278,-.013,.102],[-.952,.222,-.022,.069],[-.819,.216,-.019,.054],[-.657,.169,.017,.050]],38,13);
    const gastric=mat(0xc68e78);
    sweep(inner,'stomach',gastric,[[-.674,.171,.015,.045,.043],[-.516,.126,.041,.060,.065],[-.363,.081,.076,.085,.095],[-.210,.009,.115,.079,.092],[-.076,-.048,.135,.056,.055],[.034,-.094,.145,.065,.071]],29,14);
    sweep(inner,'stomach',gastric,[[-.053,-.066,.128,.055,.081],[.037,-.117,.147,.152,.160],[.165,-.157,.154,.184,.171],[.279,-.128,.154,.147,.139],[.335,-.101,.098,.062,.065]],31,16);
    oval(inner,'stomach',mat(0xd7b59b),[.151,-.149,.309],[.102,.075,.026],-.31);
    sweep(inner,'pancreas',intestine,[[.318,-.098,.097,.034],[.425,-.177,.064,.045],[.603,-.214,.075,.045],[.686,-.225,.019,.042],[.631,-.204,-.046,.039],[.451,-.173,-.038,.043],[.335,-.121,-.032,.040]],32,11);
    sweep(inner,'pancreas',mat(0xc5aa77),[[.363,-.130,.019,.016,.025],[.453,-.161,.013,.036,.039],[.566,-.185,.010,.032,.034],[.645,-.203,.010,.015,.023]],23,10);
    sweep(inner,'gut',intestine,[[.335,-.121,-.032,.040],[.218,-.102,-.091,.041],[.276,-.088,-.177,.039],[.413,-.130,-.169,.040],[.488,-.148,-.116,.040],[.428,-.093,-.072,.041],[.345,-.057,-.100,.041],[.390,-.036,-.170,.041],[.513,-.084,-.162,.042],[.587,-.121,-.095,.040],[.533,-.088,-.049,.040],[.491,-.054,-.050,.039],[.568,-.039,-.067,.041],[.672,-.084,-.052,.043],[.796,-.125,-.018,.044],[.895,-.164,.003,.035]],90,11);
    sweep(inner,'gut',mat(0xb78b7c),[[.855,-.155,0,.039],[.903,-.166,0,.064,.045],[.962,-.178,0,.058,.044],[1.023,-.188,0,.026,.024]],18,11);
    const ovum=mat(0xd6ae76);
    for(const [x,y,z,r] of [[-.017,.205,.145,.058],[.055,.199,.168,.066],[.092,.177,.203,.052],[.033,.157,.194,.048],[-.043,.174,.175,.038],[.055,.227,.186,.034]])
      oval(inner,'gonad',ovum,[x,y,z],[r*1.04,r,r*.99]);
    sweep(inner,'gonad',mat(0xbe9486),[[-.044,.167,.220,.048,.032],[.062,.127,.240,.027],[.151,.109,.239,.032],[.235,.087,.211,.038],[.297,.047,.185,.035],[.359,.066,.152,.033],[.438,.048,.133,.033],[.510,.016,.139,.033],[.614,-.023,.121,.040],[.717,-.062,.083,.053],[.812,-.118,.064,.037],[.902,-.158,.030,.020]],49,11);
    const bone=mat(0xd3c7a9),pectoral=mat(0xad736d,{transparent:true,opacity:.39,depthWrite:false});
    sweep(inner,'keel',bone,[[-.880,-.121,0,.030,.042],[-.713,-.199,0,.034,.112],[-.492,-.270,0,.032,.142],[-.246,-.307,0,.028,.143],[-.020,-.307,0,.024,.110],[.176,-.300,0,.019,.060],[.298,-.291,0,.008,.016]],34,11);
    for(const s of [-1,1]){
      sweep(inner,'keel',pectoral,[[-.926,-.037,s*.112,.040,.049],[-.792,-.064,s*.193,.126,.133],[-.588,-.114,s*.262,.136,.166],[-.360,-.143,s*.304,.137,.177],[-.148,-.181,s*.292,.126,.151],[.063,-.194,s*.234,.088,.112],[.238,-.205,s*.169,.034,.061]],38,14);
    }
    return {outer,inner,center:[.04,.22,0],radius:2.23};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.pigeon={
    name:"原鸽",
    latin:"Columba livia",
    category:"脊索动物 · 鸟纲",
    habitat:"野生型原鸽栖于岩壁；家鸽和城市中常见的野化鸽与其同属一个物种。",
    summary:"常见蓝灰型有灰白色蜡膜、绿紫颈羽、两道黑翼带与一条深色尾带。内部从食管进入双侧膨大的嗉囊，再沿腺胃、肌胃与十二指肠追踪食物路径。",
    note:"成年雌性、常见蓝灰型教学重建。种群与家养品种间羽色可不同。示意几对气囊、代表性肠袢及发育程度不一的卵泡，彩色器官用于在三维空间区分结构。",
    view:{"azimuth":-0.36,"elevation":0.22},
    sources:[{"title":"比萨大学自然史博物馆 · 原鸽颅骨三维扫描","url":"https://sketchfab.com/3d-models/common-pigeon-aa4f7b9fe1a548eda8b787e5bf95ebb6"},{"title":"康奈尔鸟类学实验室 · 原鸽的形态识别","url":"https://www.allaboutbirds.org/guide/Rock_Pigeon/id"},{"title":"新西兰鸟类在线 · 原鸽与蓝灰型羽色","url":"https://www.nzbirdsonline.org.nz/species/rock-pigeon"},{"title":"原鸽食管与嗉囊的肉眼解剖和组织学研究","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11421117/"},{"title":"鸽与鹌鹑肝胆系统的比较解剖","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8182306/"},{"title":"北卡罗来纳州立大学 · 鸟类解剖导览","url":"https://repository.lib.ncsu.edu/server/api/core/bitstreams/d7d22209-3a9c-4c5d-9296-e6eadfab3f29/content"},{"title":"默沙东兽医手册 · 鸟类雌性生殖器官","url":"https://www.msdvetmanual.com/reproductive-system/reproductive-system-introduction/the-gonads-and-tubular-genital-tract-in-animals"}],
    parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();

