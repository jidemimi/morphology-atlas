/* Eurasian blue tit. Individual folded remiges, coverts and rectrices are modelled in layers. */
(() => {
  'use strict';
  const rows=[
    ['plumage','体羽与头部斑纹','体表','头顶、颊部、背面和胸腹。','体羽隔热，覆在体表的羽片形成平滑的外轮廓。','从额部向后追踪蓝顶、白眉、穿眼的暗纹和白颊，再比较橄榄色背与黄色腹面。'],
    ['eye','眼','感觉','位于头侧深色过眼纹中。','眼接收光线，帮助觅食和定位枝条。','从略偏头端的方向观察，深色虹膜与中央瞳孔紧靠过眼纹。'],
    ['bill','喙','摄食','头部前端，上、下喙向前收窄。','短而尖的喙便于啄取小型无脊椎动物或处理种子。','拉近观察喙缘的闭合缝，喙基上方有一对鼻孔。'],
    ['wing','折叠翼与翼羽','飞行','背外侧，由肩部向尾基部收拢。','飞羽构成翼面，覆羽层叠覆盖飞羽的基部。','从翼基向后看，短小覆羽逐层过渡到长飞羽。白色翼斑位于蓝色翅面上。'],
    ['tail','尾羽','飞行','位于臀部之后，形成稍微张开的尾扇。','尾羽能帮助控制飞行方向并参与制动。','从背上方看每片尾羽的羽轴，再与折翼末端的飞羽比较。'],
    ['feet','跗跖与趾爪','运动','跗跖向下延伸到足部。三趾朝前，一趾向后。','前、后趾可相对抓握枝条，弯爪帮助稳住身体。','转向腹面，观察后趾与三个前趾的夹角，爪尖从每个趾的末节延伸。'],
    ['lungs','肺与气管','呼吸','左右肺贴近胸部背壁，气管在颈部向胸内延伸。','空气经支气管进入肺，血液在肺内与空气交换气体。','把模型旋转到背侧，比较成对肺与腹侧心脏的位置。'],
    ['air','腹气囊','通气','位于肺后方，薄壁囊向腹腔内延伸。','气囊随呼吸运动扩张和收缩，参与驱动空气流经肺。','两枚半透明薄囊示意腹气囊的大致范围。鸟类还具有其他位置的气囊。'],
    ['heart','心脏','循环','胸部中央偏腹侧，两肺之间偏前。','心脏将血液泵入肺循环和体循环。鸟类心脏有两个心房和两个心室。','沿大血管向尾侧找到较尖的心尖，心脏两侧与肝叶相邻。'],
    ['liver','肝','消化与代谢','紧接心脏之后，肝叶向腹侧延伸。','肝参与营养代谢、储存，并产生胆汁。','由头端稍向后旋转，观察两叶的边界和与肌胃的遮挡关系。'],
    ['stomach','腺胃与肌胃','消化','食管后接腺胃，肌胃位于其后方并偏向体腔左侧。','腺胃分泌消化液，壁厚的肌胃收缩以机械处理食物。','细长腺胃沿通道进入较圆厚的肌胃。浅色斑块示意肌胃外表的腱性区域。'],
    ['gut','肠','消化','腹腔中后部，多段肠袢位于肌胃之后。','肠道继续消化并吸收营养，末端肠段与泄殖腔相通。','从肌胃后方沿弯折肠袢追踪至尾端。展示的肠袢数量和长度均为简化。'],
  ];
  rows.push(
    ['brain','脑与延髓','神经','颅腔内，两眼之间偏后；延髓向颈部延续。','大脑整合感觉与行为，小脑参与平衡和动作协调。','从背侧看大脑双半球；后方较窄，有横向叶片纹理的区域是小脑。'],
    ['oesophagus','食管','消化','从口咽部向颈后方下行，到胸入口后通向腺胃。','食物经食管输送到胃，食管与运送空气的气管相邻。','从头部沿粉褐色管向下，比较食管和分成两支的气管。'],
    ['kidneys','肾与输尿管','泌尿','左右肾沿骨盆背壁分布，各有前、中、后三个主要分区。','肾调节水盐并排出代谢废物，输尿管将其送入泄殖腔。','从背侧找成对暗红色肾，再沿浅色管朝尾端追踪。'],
    ['cloaca','泄殖腔','消化与泌尿','躯干后下方，接收直肠与输尿管开口。','接收并排出粪便、尿酸盐等物质。','转向腹后部，对照粗直肠与细输尿管汇入的共同腔室。']
  );
  function build(T) {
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

    const bodyStations=[[-1.61,.56,.036,.055],[-1.56,.59,.187,.18],[-1.40,.612,.335,.325],[-1.17,.604,.421,.395],[-.98,.536,.435,.410],[-.80,.384,.438,.406],[-.57,.224,.577,.482],[-.33,.135,.646,.534],[.03,.09,.60,.484],[.36,.053,.46,.414],[.71,.014,.332,.298],[.984,-.035,.178,.162],[1.15,-.102,.018,.025]];
    // A short nape sinks into the rounded mantle; the lower breast projects
    // forward beneath the throat, even in a relatively alert sitting posture.
    const section=x=>{
      const [cy,h,w]=profile(bodyStations,x);
      const breast=Math.exp(-(((x+.72)/.41)**2)),nape=Math.exp(-(((x+.68)/.47)**2));
      return [cy-.053*breast,h+.097*breast+.004*nape,w+.047*breast];
    };
    const sideZ=(x,y)=>{const [c,h,w]=section(x);return w*Math.sqrt(Math.max(.01,1-((y-c)/h)**2));};
    const gold=C(0xdebc41), olive=C(0x889345), cream=C(0xf2ece0), black=C(0x182d3a), teal=C(0x3969a3);
    const featherCanvas=document.createElement('canvas');featherCanvas.width=384;featherCanvas.height=256;
    const ctx=featherCanvas.getContext('2d');ctx.fillStyle='#efede4';ctx.fillRect(0,0,384,256);
    for(let i=0;i<20000;i++){const x=rand()*384,y=rand()*256,span=1+rand()*8,k=.18*Math.sin(y*.04)+.25*(rand()-.5);
      ctx.strokeStyle=rand()<.52?'rgba(83,66,43,.27)':'rgba(255,255,248,.83)';ctx.lineWidth=.35+rand()*.65;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+span*.48,y+k*span*.38,x+span,y+k*span);ctx.stroke();}
    const fuzz=new T.CanvasTexture(featherCanvas);fuzz.wrapS=fuzz.wrapT=T.RepeatWrapping;fuzz.repeat.set(4,3);fuzz.colorSpace=T.SRGBColorSpace;
    const plum=mat(0xffffff,{vertexColors:true,map:fuzz,side:T.DoubleSide,roughness:.92});
    function plumageAt(x,a) {
      const [cy,h,w]=section(x),c=-Math.cos(a),s=Math.sin(a),y=cy+h*c,z=w*s;
      const color=gold.clone().lerp(olive,soften((c+.08)/.77));
      const cheek=1-soften((x+.82+Math.max(0,.55-y)*.84)/.17);
      color.lerp(cream,cheek);
      const cap=soften((y-.792+.075*(x+1.22)-.27*(x+1.19)**2)/.034)*soften((x+1.56)/.097)*(1-soften((x+.86)/.13));
      color.lerp(teal,cap);
      const eyeLine=.628+.048*Math.sin((x+1.6)*4.6);
      const stripe=(1-soften((Math.abs(y-eyeLine)-.023)/.035))*(1-soften((x+.85)/.14));
      // The collar curves from the rim of each cheek to the central throat.
      const lateral=Math.abs(s),collarAxis=-1.16+.34*lateral**1.6-.53*Math.max(0,y-.42);
      const collar=(1-soften((Math.abs(x-collarAxis)-.033)/.053))*soften((.794-y)/.10);
      const chinWidth=.066+.033*soften((.52-y)/.26)+.004*Math.cos(27*x);
      const bib=(1-soften((Math.abs(z)-chinWidth)/.037))*soften((-1.09-x)/.073)
        *(1-soften((y-.514)/.048));
      color.lerp(black,Math.max(stripe,bib,collar));
      const breastEnd=soften((x+.70)/.30)*(1-soften((x-.13)/.30));
      const mid=.053+.048*breastEnd+.013*Math.sin(17*x+.6)+.008*Math.cos(33*x);
      const belly=(1-soften((Math.abs(z)-mid*.25)/(mid*.75)))*breastEnd*soften((-c-.76)/.18);
      color.lerp(C(0x37413e),belly*.85);return [x,y,z,color];
    }
    mesh(outer,'plumage',grid(144,88,(u,v)=>plumageAt(mix(-1.61,1.15,u),TAU*v)),plum);
    // Each short contour feather follows the same skin as the plumage pattern.
    // Tips on the looser breast turn out slightly; cheek feathers lie sleek.
    const featherPos=[],featherUV=[],featherCol=[],featherIdx=[];
    for(let row=0;row<30;row++)for(let j=0;j<49;j++){
      const start=-1.52+row*.059+.019*(rand()-.5),angle=(j+.48*(row%2)+.48*(rand()-.5))*TAU/49;
      const breast=soften((start+1.1)/.39),span=.079+.069*breast+.023*rand(),width=.085+.030*rand();
      if(start>-.42&&Math.abs(Math.sin(angle))>.67&&-Math.cos(angle)>-.28)continue;
      const baseIndex=featherPos.length/3,shade=.975+.045*rand();
      for(let k=0;k<=5;k++)for(let b=0;b<=4;b++){
        const t=k/5,l=b/2-1,x=start+t*span;
        const a=angle+l*width*.77*Math.sin(P*t)**.80+t*.066*Math.sin(angle);
        const [px,py,pz,tone]=plumageAt(x,a),lift=.0007+.0038*breast*t+.0019*Math.sin(P*t)*(1-l*l);
        featherPos.push(px,py-Math.cos(a)*lift,pz+Math.sin(a)*lift);featherUV.push(t,b/4);
        featherCol.push(...tone.multiplyScalar(shade*(.986+.021*t)).toArray());
        const n=baseIndex+k*5+b;
        if(k<5&&b<4)featherIdx.push(n,n+5,n+1,n+1,n+5,n+6);
      }
    }
    const contours=new T.BufferGeometry();
    for(const [name,array,n] of [['position',featherPos,3],['uv',featherUV,2],['color',featherCol,3]])
      contours.setAttribute(name,new T.Float32BufferAttribute(array,n));
    contours.setIndex(featherIdx);contours.computeVertexNormals();
    const shortVanecanvas=document.createElement('canvas');shortVanecanvas.width=96;shortVanecanvas.height=64;
    const shortVane=shortVanecanvas.getContext('2d');shortVane.fillStyle='#f9f9f6';shortVane.fillRect(0,0,96,64);
    for(let side=-1;side<=1;side+=2)for(let j=0;j<108;j++){
      const x=rand()*125-30,y=32+side*(27+5*rand());
      shortVane.strokeStyle=rand()<.64?'rgba(82,75,63,.085)':'rgba(255,255,255,.52)';
      shortVane.lineWidth=.35+.60*rand();shortVane.beginPath();shortVane.moveTo(x,32);
      shortVane.quadraticCurveTo(x+13,32+(y-32)*.35,x+31,y);shortVane.stroke();
    }
    const shortVaneMap=new T.CanvasTexture(shortVanecanvas);shortVaneMap.colorSpace=T.SRGBColorSpace;
    mesh(outer,'plumage',contours,mat(0xffffff,{map:shortVaneMap,vertexColors:true,side:T.DoubleSide,roughness:.92}));
    // A common commissure joins the two horn sheaths along both tomia.
    // The dorsal ridge rounds off at the forehead; the tip stays slender.
    const billStations=[[-1.853,.523,0,0,0],[-1.799,.527,.021,.023,.010],[-1.717,.540,.051,.039,.021],
      [-1.648,.552,.073,.053,.026],[-1.590,.556,.092,.065,.029],[-1.516,.558,.097,.069,.030],[-1.466,.561,.078,.057,.028]];
    mesh(outer,'bill',grid(70,96,(u,v)=>{
      const x=mix(-1.853,-1.466,u),[edge,w,up,down]=profile(billStations,x),a=v*TAU,c=Math.cos(a),s=Math.sin(a);
      const pore=Math.exp(-(((x+1.658)/.018)**2+((Math.abs(s)-.887)/.074)**2))*soften((c-.2)/.2);
      const lip=Math.exp(-((c/.077)**2));
      const z=w*s*(1-.045*lip)-.005*Math.sign(s)*pore,y=edge+(c>0?up:down)*c;
      const hue=C(0x282c2d).lerp(C(0x52524d),.23+.48*soften((-c+.24)/1.05)+.13*u);
      hue.lerp(C(0x14191a),.68*lip+.76*pore);
      return [x,y,z,hue];
    }),mat(0xffffff,{side:T.DoubleSide,vertexColors:true,roughness:.57}));
    for(const s of [-1,1]){
      const x=-1.326,y=.673,z=sideZ(x,y);
      mesh(outer,'eye',grid(30,86,(r,v)=>{
        const a=v*TAU,dx=.066*r*Math.cos(a),dy=.058*r*Math.sin(a),xx=x+dx,yy=y+dy+.09*dx;
        const color=C(0x101415).lerp(C(0x463a2f),(.38+.14*Math.cos(29*a+3*r))*soften((r-.57)/.19))
          .lerp(C(0x2b2b2a),soften((r-.80)/.17));
        return [xx,yy,s*(sideZ(xx,yy)+.0015+.014*(1-r*r)),color];
      }),mat(0xffffff,{roughness:.22,vertexColors:true,side:T.DoubleSide}));
      // Feathered lid folds blend the orbital rim into the eye stripe.
      for(const sign of [-1,1])mesh(outer,'eye',grid(50,10,(u,v)=>{
        const a=P*u,dx=.066*Math.cos(a),xx=x+dx*(1+.080*v),tip=Math.sin(a)**.67;
        const yy=y+.09*(xx-x)+sign*(.058*Math.sin(a)+v*(sign>0?.022:.014)*tip);
        const tint=C(0x362c27).lerp(black,.77*v).lerp(C(0x202629),.12*Math.sin(72*u));
        return [xx,yy,s*(sideZ(xx,yy)+.0026-.005*v+.006*Math.sin(P*v)*tip),tint];
      }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.82}));
    }
    // Feather blades have a central ridge, asymmetric vanes, narrow pale edging
    // and oblique barb lines. Coverts are laid over the roots of the remiges.
    const vaneCanvas=document.createElement('canvas');vaneCanvas.width=384;vaneCanvas.height=96;
    const vane=vaneCanvas.getContext('2d');vane.fillStyle='#f2f2ed';vane.fillRect(0,0,384,96);
    for(let side=-1;side<=1;side+=2)for(let i=0;i<680;i++){
      const x=-50+rand()*455,limit=27+rand()*22,span=12+rand()*25;
      vane.lineWidth=.32+rand()*.55;vane.strokeStyle=rand()<.61?'rgba(52,58,61,.20)':'rgba(255,255,255,.78)';
      vane.beginPath();vane.moveTo(x,48);vane.quadraticCurveTo(x+span*.49,48+side*limit*.38,x+span,48+side*limit);vane.stroke();
    }
    const vaneMap=new T.CanvasTexture(vaneCanvas);vaneMap.colorSpace=T.SRGBColorSpace;
    const wingMat=mat(0xffffff,{vertexColors:true,map:vaneMap,side:T.DoubleSide,roughness:.96});
    function blade(id,at,baseHex,edgeHex,whiteTip=false){
      const base=C(baseHex),edge=C(edgeHex);
      return mesh(outer,id,grid(42,10,(t,v)=>{
        const a=v*2-1, coords=at(t,a);
        const c=base.clone().lerp(edge,soften((Math.abs(a)-.72)/.28)*.50);
        c.multiplyScalar(.91+.082*(.5+.5*Math.cos(2*P*(t*23-Math.abs(a)*1.6)))+.05*(1-Math.abs(a))+.045*t);
        if(Math.abs(a)<.06)c.lerp(edge,.23);
        if(whiteTip)c.lerp(cream,soften((t-.79-.046*Math.abs(a))/.16)*.96);return [...coords,c];
      }),wingMat);
    }
    // The overlapping ventral webs of the closed tail form a continuous fan;
    // keep its fine outer edges visible even when the fan is viewed edge-on.
    mesh(outer,'tail',grid(74,42,(u,v)=>{
      const x=mix(.67,2.066,u),s=Math.sin(P*u)**.55,w=(.190+.216*u)*s;
      const y=mix(.003,-.302,u)-.036+(.040-.015*u)*s*Math.cos(v*TAU);
      const z=w*Math.sin(v*TAU),c=C(0x435968).lerp(C(0x6c8090),.45+.29*Math.cos(v*TAU));
      return [x,y,z,c];
    },true),mat(0xffffff,{vertexColors:true,map:fuzz,side:T.DoubleSide,roughness:.92}));
    for(const s of [-1,1]){
      const wingDepth=(x,y)=>Math.max(x<1.147?sideZ(x,y):0,.241*clip((1.50-x)/.80));
      mesh(outer,'wing',grid(45,20,(t,v)=>{
        const a=2*v-1,x=mix(-.56,1.47,t),wid=(.265-.087*t)*Math.sin(P*t)**.7;
        const y=mix(.252,-.232,t)+wid*a, z=wingDepth(x,y)+.002+.020*(1-.60*a*a)*Math.sin(P*t);
        return [x,y,s*z];}),mat(0x526c75,{side:T.DoubleSide,roughness:.82}));
      // Tail blades share a splayed attachment at the rump and tilt downwards.
      for(let f=5;f>=0;f--){const k=f/5;
        blade('tail',(t,a)=>{const w=(.067+.016*k)*Math.sin(P*t)**.52;
          return [mix(.68,2.08-.15*k,t),mix(.014,-.301-.067*k,t)+(.015*(1-a*a)+.025*k*a)*Math.sin(P*t),s*(mix(.015+.082*k,.022+.297*k,t)+a*w)];},0x435d76,0x8196a5);
      }
      function wingFeather(x0,y0,x1,y1,w,layer,base,edge,white=false){
        blade('wing',(t,a)=>{
          const x=mix(x0,x1,t), width=w*Math.sin(P*t)**.63*(a<0?.80:1),y=mix(y0,y1,t)+width*a+.024*Math.sin(P*t);
          const depth=wingDepth(x,y)+layer*(-.12+1.12*soften(t/.425))+.0028*(1-Math.abs(a));
          return [x,y,s*depth];},base,edge,white);
      }
      for(let i=0;i<10;i++){const f=i/9;
        wingFeather(-.16+.21*f,.025+.275*f,1.49-.354*f,-.287+.232*f,.055,.032+.012*f,0x354753,0x8298a7);}
      for(let i=0;i<7;i++){const f=i/6;
        wingFeather(-.20+.15*f,.045+.28*f,.89+.19*f,-.20+.299*f,.085,.054+.009*f,0x426781,0x90aab1);}
      for(let i=0;i<8;i++){const f=i/7;
        wingFeather(-.43+.13*f,.13+.228*f,.32+.14*f,-.11+.314*f,.086,.069+.010*f,0x376987,0x718e9d,true);}
      for(let i=0;i<7;i++){const f=i/6;
        wingFeather(-.46+.102*f,.21+.20*f,.05+.13*f,.037+.248*f,.095,.085+.010*f,0x3c7292,0x648490);}
      for(let j=0;j<3;j++) for(let i=0;i<6;i++){
        const f=i/5,start=-.60+.046*j+.182*f,span=.30+.07*j+.075*f;
        const y0=.253+.218*f+.015*j,y1=.157+.269*f-.029*j;
        const shade=C(0x7c884e).lerp(C(0x53778a),.32+.20*j+.13*(1-f));
        wingFeather(start,y0,start+span,y1,.044+.006*j,.097+.006*f+.004*j,shade,0x7d8c80);
      }
    }
    const leg=mat(0x626a6a),joint=mat(0x93948b),claw=mat(0x514c43);
    for(const side of [-1,1]){
      const z=side*.184,x=side>0?-.032:.12;
      sweep(outer,'feet',leg,[[x+.033,-.35,z,.059],[x+.08,-.50,z,.047],[x+.014,-.625,z+.014*side,.038],[x-.059,-.855,z+.03*side,.030]],26,10);
      for(let n=0;n<5;n++){const t=(n+1)/7;oval(outer,'feet',joint,[mix(x+.016,x-.055,t),mix(-.634,-.848,t),z+.041*side],[.03,.009,.018],-.3);}
      oval(outer,'feet',leg,[x-.06,-.852,z+.03*side],[.039,.029,.041]);
      for(const [dx,dz] of [[-.28,-.09],[-.34,.015],[-.235,.115],[.185,-.048]]){
        const start=x-.06,base=z+.03*side,end=start+dx,ez=base+dz*side;
        sweep(outer,'feet',leg,[[start,-.85,base,.027],[start+dx*.30,-.87,base+.28*dz*side,.025],[start+dx*.67,-.855,base+.72*dz*side,.020],[end,-.875,ez,.014]],17,8);
        sweep(outer,'feet',claw,[[end-dx*.07,-.872,ez,.014],[end+.036*Math.sign(dx),-.888,ez+.007*side,.011],[end+.058*Math.sign(dx),-.925,ez+.009*side,.002]],10,7);
      }
    }
    const lung=mat(0xad6966), heart=mat(0x954646),vessel=mat(0xaf625a),liver=mat(0x8c5848),stomach=mat(0xb57e67);
    for(const s of [-1,1]){
      sweep(inner,'lungs',lung,[[-.69,.35,s*.08,.026,.022],[-.48,.383,s*.147,.105,.135],[-.19,.337,s*.173,.13,.143],[.08,.24,s*.176,.115,.117],[.20,.19,s*.148,.032,.032]],32,16);
      sweep(inner,'air',mat(0xa8c5bd,{transparent:true,opacity:.48,depthWrite:false}),[[.07,.18,s*.138,.034,.036],[.24,.153,s*.182,.106,.131],[.47,.115,s*.160,.079,.105],[.68,.09,s*.095,.024,.054]],30,16);
      sweep(inner,'liver',liver,[[-.55,.13,s*.059,.034,.038],[-.31,.05,s*.124,.14,.155],[-.10,-.018,s*.147,.12,.131],[.09,-.119,s*.095,.015,.033]],33,16);
    }
    sweep(inner,'lungs',mat(0xafb7a3),[[-1.29,.42,0,.030],[-1.01,.34,.014,.041],[-.79,.26,.014,.045],[-.59,.245,0,.035]],24,11);
    for(const s of [-1,1])sweep(inner,'lungs',mat(0x98a594),[[-.61,.247,0,.034],[-.55,.30,s*.07,.031],[-.49,.36,s*.11,.021]],14,9);
    sweep(inner,'heart',heart,[[-.72,.17,0,.030,.054],[-.61,.123,.001,.119,.135],[-.51,.025,.007,.132,.145],[-.343,-.129,.016,.014,.018]],31,19);
    sweep(inner,'heart',vessel,[[-.616,.13,.004,.036],[-.665,.226,.019,.045],[-.58,.276,-.035,.043],[-.462,.252,-.07,.03]],20,11);
    sweep(inner,'stomach',stomach,[[-.62,.20,.040,.051,.048],[-.44,.118,.081,.058,.072],[-.19,.033,.088,.075,.080],[.031,-.068,.107,.06,.055]],25,13);
    oval(inner,'stomach',stomach,[.108,-.115,.108],[.234,.18,.151],-.27);
    oval(inner,'stomach',mat(0xd5b69a),[.118,-.115,.247],[.110,.073,.015],-.36);
    sweep(inner,'gut',mat(0xc6a478),[[.10,-.189,.045,.042],[.32,-.214,.075,.052],[.48,-.175,.079,.053],[.36,-.112,.10,.049],[.20,-.114,-.03,.05],[.34,-.156,-.084,.052],[.52,-.121,-.069,.045],[.49,-.039,.006,.045],[.39,-.053,.079,.045],[.52,-.114,.090,.048],[.74,-.136,.05,.04],[.88,-.164,.005,.023]],78,12);
    const brain=mat(0xc3968c),cerebellum=mat(0xcfad91),nerve=mat(0xd5b89c);
    for(const s of [-1,1]){
      sweep(inner,'brain',brain,[[-1.48,.66,s*.035,.018,.032],[-1.35,.70,s*.074,.082,.104],[-1.19,.735,s*.086,.109,.123],[-1.07,.713,s*.060,.076,.086],[-1.015,.68,s*.042,.027,.034]],28,15);
      oval(inner,'brain',brain,[-1.153,.647,s*.135],[.082,.061,.064],-.1);
    }
    oval(inner,'brain',cerebellum,[-1.034,.719,0],[.091,.102,.099],-.22);
    for(let i=0;i<6;i++){
      const x=-1.10+i*.023,r=Math.sqrt(Math.max(.06,1-((x+1.034)/.091)**2));
      sweep(inner,'brain',nerve,[[x,.731,-.092*r,.006],[x,.712+.077*r,-.056*r,.006],[x,.719+.103*r,0,.006],[x,.712+.077*r,.056*r,.006],[x,.731,.092*r,.006]],12,6);
    }
    sweep(inner,'brain',nerve,[[-1.13,.644,0,.069],[-1.01,.620,0,.052],[-.903,.540,0,.048],[-.822,.470,0,.031]],20,10);
    sweep(inner,'oesophagus',mat(0xb48575),[[-1.50,.511,-.022,.029],[-1.31,.530,-.041,.035],[-1.09,.462,-.068,.044],[-.89,.380,-.088,.043],[-.74,.257,-.044,.046],[-.62,.20,.04,.049]],34,12);
    for(const s of [-1,1]){
      const z=s*.116;
      sweep(inner,'kidneys',mat(0x91605e),[[.125,.267,z,.017,.023],[.212,.287,z,.072,.069],[.298,.249,z,.041,.045],[.385,.222,z,.062,.051],[.46,.191,z,.042,.040],[.553,.156,z,.058,.048],[.687,.11,s*.073,.019,.029]],39,13);
      sweep(inner,'kidneys',mat(0xd0b5a1),[[.248,.23,s*.078,.013],[.436,.145,s*.077,.016],[.635,.035,s*.055,.015],[.79,-.086,s*.041,.014],[.872,-.135,s*.026,.012]],27,8);
    }
    sweep(inner,'cloaca',mat(0xb78f80),[[.833,-.145,.012,.034,.032],[.884,-.136,0,.063,.046],[.934,-.153,0,.057,.043],[.982,-.165,0,.028,.019]],22,13);
    return {outer,inner,center:[.12,.04,0],radius:2.22};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.bluetit={name:'欧亚蓝山雀',latin:'Cyanistes caeruleus',category:'脊索动物 · 鸟纲',habitat:'欧洲林地、公园和花园中的树冠与林缘。',
    summary:'钴蓝色头顶与白颊之间隔着一条细暗纹。沿身体向后观察，蓝色折翼上叠有浅色翼斑，黄色胸腹延伸至跗跖上方。体内成对的肺紧贴背壁，薄壁气囊向后延伸。',
    note:'成年鸟教学重建。外形依据欧亚蓝山雀物种描述，内脏采用鸟类共有结构的相对布局。折翼羽片、气囊和肠袢均为代表性示意，器官颜色与尺寸用于辨认。',view:{azimuth:-.32,elevation:.26},
    sources:[{"title":"Fayer Wildlife 3D · 蓝山雀全身三维模型","url":"https://sketchfab.com/3d-models/eurasian-blue-tit-9a5d6541762249bb98ab30f5c81fc0a7"},{title:'英国皇家鸟类保护协会 · 欧亚蓝山雀',url:'https://www.rspb.org.uk/birds-and-wildlife/blue-tit'},{title:'英国鸟类学信托 · 物种与生境',url:'https://www.bto.org/learn/about-birds/birdfacts/blue-tit'},{title:'鸟类呼吸系统的结构与功能',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11864839/'},{title:'Clinical Avian Medicine · 鸟类消化系统',url:'https://www.ivis.org/library/clinical-avian-medicine/evaluating-and-treating-gastrointestinal-system'}],
    parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build};
  window.BIO_MODELS.bluetit.sources.push({title:'北卡罗来纳州立大学 · 鸟类解剖导览（肾、输尿管与泄殖腔）',url:'https://repository.lib.ncsu.edu/server/api/core/bitstreams/d7d22209-3a9c-4c5d-9296-e6eadfab3f29/content'});
})();

