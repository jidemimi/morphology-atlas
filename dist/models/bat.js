/* Plecotus auritus. Head toward +Y, animal's left toward +X; +Z faces the ventral surface. */
(() => {
  'use strict';
  const records=[
    ['coat','背毛与腹毛','体表','毛被覆盖头、颈和躯干，沿上臂根部和大腿内侧延伸。','短绒毛与较长的外层毛有助保温。','由腹面转向背面，对照浅灰褐色胸腹、较暗的棕色背毛和几乎裸露的翼膜。'],
    ['eyes','眼','感觉','眼位于短吻两侧、耳根前方。','辅助识别环境与光线，配合听觉完成定位。','转至头部斜侧，比较小眼、鼻孔和庞大耳廓各自的位置。'],
    ['muzzle','短吻、鼻孔与口唇','感觉与摄食','位于面部前端，成对鼻孔位于吻上，口唇在其下方闭合。','鼻孔引入空气，嘴唇和颌协助摄取昆虫。','靠近吻端找鼻孔、人中浅沟和口角，再沿脸颊寻找触须。'],
    ['ears','长耳廓','听觉','一对大型耳廓自头顶两侧伸出，其内侧基部在额部靠近。','耳廓收集声音。长耳蝠可利用猎物发出的微弱声音觅食。','端面呈长椭圆，耳尖圆钝。转向背面比较薄耳壳和内面的横向褶皱。'],
    ['tragus','耳屏','听觉','位于外耳道开口前缘，在每个大耳廓的基部另行竖起。','耳屏参与改变声音进入耳道时的频谱，为声源定位提供线索。','观察较窄、较浅色的耳屏，沿它与大耳廓之间的空隙找到耳道口。'],
    ['forearm','上臂、肘与前臂','运动','肩关节至肘为上臂，肘到翼前缘突出的腕关节为前臂。','前臂和腕传递飞行肌产生的力，改变膜翼的形状。','由肩沿弯折的上臂到肘，再折向外前方到腕。前臂主要由桡骨支撑。'],
    ['thumb','游离拇指与爪','运动与攀附','位于腕部前缘，是独立伸出翼膜的第一指。','短而灵活的拇指借助弯爪抓附和攀爬。','在每个腕前方找带钩爪的独立指，与另外四根支撑翼膜的长指对照。'],
    ['digits','翼指与指关节','运动','第二至第五指从腕部向外扇开，掌骨和指骨沿膜面延伸。','骨性支架张开手翼，关节可屈伸以调节翼面。','第二指贴近前缘的第三指，第四、第五指依次靠后。移动到斜视角可看到关节微曲。'],
    ['wingMembrane','翼膜','飞行','前膜在肩和腕之间；指间膜跨在翼指之间；臂膜从第五指延续至体侧和后肢。','柔韧的皮膜形成承受气动力的翼面，膜张力与骨架姿态影响飞行控制。','先找腕和第五指，再分辨指间膜与连接体侧的较大臂膜；细线标出部分血管与弹性纤维纹理。'],
    ['hindlimbs','后肢、足趾与爪','运动','成对后肢从骨盆向外后方展开，足趾和弯爪自踝外伸出。','后肢可帮助调节膜张力，足爪可抓附悬挂。','沿股、胫到踝，再数足端的五个趾爪。踝部另有跟距支撑尾膜。'],
    ['calcar','跟距','运动','细长的支撑结构从踝部斜向尾膜游离缘。','支撑尾膜边缘，使膜在后肢与尾之间展开。','从踝向尾端追踪这根细支条，比较它与向外伸出的足趾。'],
    ['tailMembrane','尾与尾膜','飞行与捕食','尾膜张在两后肢之间，中线包入大部分细长的尾，末端稍露出。','尾膜参与飞行控制，也可在捕食时辅助兜住猎物。','从腹侧看尾干位于膜中央，再沿外缘追到踝和两侧跟距。'],
    ['brain','脑与脑干','神经','位于颅腔内。前部为成对大脑半球，小脑和脑干靠近颈部。','整合感觉信号并调节动作与平衡。','剖开头部后比较半球间的纵沟、小脑横纹和向颈部延伸的脑干。'],
    ['cochlea','内耳耳蜗','听觉','成对位于颅底外侧、外耳道的深面。','耳蜗将声音引起的机械振动转换为听神经信号。','从腹背方向转动标本，寻找两侧的螺旋管和相连的听神经。螺旋走向是示意。'],
    ['pectorals','胸肌','肌肉','胸骨两侧浅层的成对肌群向肩和上臂会聚。','胸肌参与带动前肢下扑，提供飞行动力。','从腹面观察红棕色肌束由胸骨向两肩收束，与胸腔内的肺、心脏区分。'],
    ['thorax','胸椎与肋弓','骨骼','胸椎沿背中线排列，弧形肋骨从两侧环抱胸腔。','骨性胸廓支撑并保护心肺，为呼吸肌提供附着。','转至背面看肋弓起点，向腹面追踪它们如何围住肺。示意选取代表性肋弓。'],
    ['airway','喉、气管与支气管','呼吸','由咽喉经颈部进入胸腔，分出支气管进入两肺。','输送空气，喉部也参与发声。','沿可见软骨环向尾侧找到分叉，再与靠背侧的食管比较。'],
    ['lungs','双肺','呼吸','两肺位于胸腔内、心脏两侧，尾端邻近膈。','肺内完成气体交换，向飞行肌等组织供氧。','胸肌深面可见左右肺，靠近中线处与心脏大血管相邻。'],
    ['heart','心脏与大血管','循环','两肺之间略偏腹侧，心底连大血管，心尖指向尾侧并偏左。','四腔心脏推动血液经过肺循环和体循环。','追踪心底的主动脉弓及肺动脉干，再向尾侧辨认心尖。'],
    ['diaphragm','膈','呼吸','位于胸腹腔之间，肺在其头侧，肝紧靠其尾侧。','膈收缩可扩大胸腔容积，帮助吸气。','从斜侧看穹隆的弯度，再沿边缘找胸腹分界。'],
    ['liver','肝','消化与代谢','在膈尾侧、腹腔前部，邻近胃。','处理吸收的营养物质并分泌胆汁。','腹面可见深红褐色肝叶，比较它与胃体的遮挡关系。'],
    ['stomach','食管与胃','消化','食管从咽部沿气管背侧向后，穿膈接入偏左的胃。','食管运送食团，单胃储存并开始消化昆虫等食物。','从食管追到其膨大的胃底，再看较窄的幽门如何接入小肠。'],
    ['gut','小肠与后段肠道','消化','胃后方可见数个小肠袢，较直的末段肠道通向骨盆。','肠道继续消化并吸收营养，末段运送残渣。','从幽门追至腹部回折的肠道，向后辨认末段。肠长和袢数已简化。'],
    ['kidneys','肾与输尿管','泌尿','成对肾脏位于腹腔背侧，输尿管从内侧肾门走向膀胱。','肾形成尿液并调节水盐平衡。','由背面辨认豆形轮廓，再沿各自内缘的细管追到后腹部。'],
    ['bladder','膀胱与尿道','泌尿','膀胱位于骨盆前方偏腹侧，尿道从膀胱颈延向尾侧。','暂存并排出尿液。','转至腹后方，比较细输尿管、较宽的储尿囊和单条尿道。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),PI=Math.PI,TAU=2*PI;
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
    const smooth=t=>{t=cl(t);return t*t*(3-2*t);};
    let seed=40815;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const materials=new Map();function mat(h,extras){if(extras)return new T.MeshStandardMaterial({color:h,roughness:.77,side:T.DoubleSide,...extras});if(!materials.has(h))materials.set(h,new T.MeshStandardMaterial({color:h,roughness:.74,side:T.DoubleSide}));return materials.get(h);}
    const paint=mat('#fff',{vertexColors:true}),attach=(g,id,geo,m)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.userData.part=id;g.add(o);return o;};
    function grid(n,m,fn){const p=[],color=[],idx=[],uv=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=i/n,b=j/m,v=fn(a,b);p.push(v[0],v[1],v[2]);uv.push(a,b);if(v[3])color.push(v[3].r,v[3].g,v[3].b);if(i<n&&j<m){const k=i*(m+1)+j;idx.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(color.length)g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();return g;}
    function oval(g,id,m,p,s,rz=0){const o=attach(g,id,new T.SphereGeometry(1,28,18),m);o.position.set(...p);o.scale.set(...s);o.rotation.z=rz;return o;}
    function curve(points){const c=new T.CatmullRomCurve3(points.map(p=>V(...p.slice(0,3))),false,'centripetal');return t=>c.getPoint(cl(t));}
    function sweep(g,id,m,pts,n=33,k=14){const c=new T.CatmullRomCurve3(pts.map(p=>V(...p.slice(0,3))),false,'centripetal'),frames=c.computeFrenetFrames(n,false);
      const geo=grid(n,k,(u,v)=>{const p=c.getPointAt(u),j=Math.round(u*n),t=c.getUtoTmapping(cl(u,0,.999999))*(pts.length-1),i=Math.min(pts.length-2,Math.floor(t)),f=t-i,a=TAU*v,r=mix(pts[i][3],pts[i+1][3],f),r2=mix(pts[i][4]??pts[i][3],pts[i+1][4]??pts[i+1][3],f);
        p.addScaledVector(frames.normals[j],Math.cos(a)*r).addScaledVector(frames.binormals[j],Math.sin(a)*r2);return p.toArray();});return attach(g,id,geo,m);}
    function threads(g,id,m,paths,radius,sides=6){const pos=[],idx=[];for(const path of paths){const c=new T.CatmullRomCurve3(path.map(p=>V(...p)),false,'centripetal'),n=Math.max(5,(path.length-1)*3),f=c.computeFrenetFrames(n,false),start=pos.length/3;
      for(let i=0;i<=n;i++){const p=c.getPointAt(i/n),r=typeof radius==='function'?radius(i/n):radius;for(let j=0;j<sides;j++){const a=TAU*j/sides,q=p.clone().addScaledVector(f.normals[i],Math.cos(a)*r).addScaledVector(f.binormals[i],Math.sin(a)*r);pos.push(q.x,q.y,q.z);if(i<n){const u=start+i*sides+j,v=start+i*sides+(j+1)%sides;idx.push(u,u+sides,v,u+sides,v+sides,v);}}}}
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return attach(g,id,geo,m);}
    function shape(rows,u){const t=cl(u)*(rows.length-1),i=Math.min(rows.length-2,Math.floor(t)),f=t-i,a=rows[Math.max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[Math.min(rows.length-1,i+2)];
      return b.map((_,j)=>.5*((2*b[j])+(-a[j]+c[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(-a[j]+3*b[j]-3*c[j]+d[j])*f*f*f));}
    const bodyRows=[[-.43,-.024,.018,.017],[-.386,-.025,.096,.076],[-.287,-.025,.139,.111],[-.153,-.012,.171,.130],[-.006,.002,.207,.154],[.132,.015,.222,.169],[.219,.022,.199,.139],[.278,.043,.146,.111],[.344,.079,.139,.104],[.418,.088,.157,.123],[.488,.063,.151,.127],[.541,.040,.106,.095],[.565,.023,.014,.014]];
    const coatLight=C('#aca088'),coatMid=C('#806c57'),coatDark=C('#4c4037');
    function bodySurface(u,a){
      const [y,cz,w,h]=shape(bodyRows,u),d=Math.cos(a),front=Math.sin(a);
      const arch=.014*Math.exp(-(((y-.421)/.034)**2+((front-.62)/.32)**2));
      const temple=.011*Math.exp(-(((y-.473)/.036)**2+((front-.49)/.33)**2));
      const chin=.019*Math.exp(-(((y-.369)/.035)**2+((d/.65)**2)))*Math.max(0,front);
      return [(w+arch-temple)*d,y,cz+h*front+chin];
    }
    function furColor(u,a){
      const v=(Math.sin(a)+1)/2,neck=1-.52*smooth((u-.60)/.26),r=coatDark.clone().lerp(coatMid,.17+.64*v);
      r.lerp(coatLight,.78*smooth((v-.47)/.38)*neck);
      if(u>.68&&v>.61){
        const [x,y]=bodySurface(u,a),darkEye=Math.exp(-(((Math.abs(x)-.095)/.047)**2+((y-.465)/.036)**2));
        const cheek=Math.exp(-(((Math.abs(x)-.077)/.068)**2+((y-.408)/.049)**2));
        r.lerp(coatDark,.65*darkEye+.24*cheek);
      }
      return r.multiplyScalar(.97+.054*Math.sin(a*8+u*9)+.029*Math.sin(18*a-26*u));
    }
    // The undercoat follows the body axis. Use a fixed local seed so additional
    // texture sampling never changes the placement of visible guard hairs.
    function undercoat(){
      const n=192,pixels=new Uint8Array(n*n*4);let seed=5731;
      const grain=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      const field=Float32Array.from({length:n*n},grain);
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        let l=0;
        for(let k=0;k<7;k++){
          const offset=Math.round(.24*k*Math.cos(6*TAU*i/n+TAU*j/n));
          l+=field[((j+offset+n)%n)*n+(i+k)%n];
        }
        const shade=Math.min(255,Math.max(88,Math.round(196+50*(l-3.5))));
        pixels.set([shade,shade,shade,255],(j*n+i)*4);
      }
      const tex=new T.DataTexture(pixels,n,n);
      tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(6,6);
      tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
      return tex;
    }
    const hide=grid(98,80,(u,v)=>[...bodySurface(u,v*TAU),furColor(u,v*TAU)]);
    attach(outer,'coat',hide,mat('#fff',{map:undercoat(),vertexColors:true,roughness:.95}));
    const hairP=[],hairC=[];
    for(let j=0;j<10200;j++){const u=.02+.955*rand(),a=TAU*rand(),P=V(...bodySurface(u,a)),[x,y,z]=P.toArray(),rad=shape(bodyRows,u)[2];if(rand()>.27+3.7*rad)continue;
      const facial=smooth((y-.29)/.11)*smooth((z-.022)/.085),mask=((Math.abs(x)-.095)/.042)**2+((y-.465)/.035)**2;
      if(facial>.5&&(mask<1||((x/.081)**2+((y-.403)/.052)**2<1)))continue;
      const N=V(Math.cos(a),.08*Math.sin(u*9),Math.sin(a)).normalize(),side=V(-Math.sin(a),0,Math.cos(a)),len=(.020+.022*rand()+(Math.sin(a)<-.1?.009:0))*(1-.73*facial),b=.00046+.00076*rand();
      const roll=(rand()-.5)*.012,root=P.clone().addScaledVector(N,-.0005),tip=root.clone().addScaledVector(N,(.007+rand()*.007)*(1-.42*facial)).addScaledVector(side,roll);tip.y-=len;
      const e1=root.clone().addScaledVector(side,b),e2=root.clone().addScaledVector(side,-b),c=furColor(u,a).multiplyScalar(.68+.56*rand());hairP.push(...e1.toArray(),...e2.toArray(),...tip.toArray());hairC.push(c.r,c.g,c.b,c.r,c.g,c.b,c.r*1.14,c.g*1.14,c.b*1.14);}
    const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(hairP,3));hg.setAttribute('color',new T.Float32BufferAttribute(hairC,3));hg.computeVertexNormals();attach(outer,'coat',hg,paint);
    const faceRows=[[.351,.189,.013,.009],[.365,.198,.046,.019],[.381,.207,.062,.029],[.399,.207,.079,.037],[.413,.208,.071,.039],[.427,.212,.060,.038],[.441,.197,.048,.035],[.452,.181,.035,.027],[.462,.170,.021,.017]];
    // Sculpt both nasal rims in the muzzle so their openings remain recessed
    // in profile. The groove between the nares meets the curved lip crease.
    function muzzleAt(u,a){
      const [y,z,w,h]=shape(faceRows,u),d=Math.cos(a),front=Math.sin(a),x=w*d,side=Math.abs(x),visibility=smooth(front/.44);
      const gland=.006*Math.exp(-((y-.411)**2)/.00013)*Math.exp(-((Math.abs(d)-.60)**2)/.055)*Math.max(0,front);
      const r=Math.hypot((side-.031)/.014,(y-.427-.32*(side-.031))/.0054);
      const nare=(1-smooth((r-.43)/.64))*visibility,rim=Math.exp(-(((r-1.33)/.51)**2))*visibility;
      const lip=Math.exp(-(((y-.384+.002*Math.cos(65*x))/.00165)**2))*visibility*(1-smooth((side-.044)/.023));
      const groove=Math.exp(-((x/.0029)**2))*smooth((y-.381)/.005)*(1-smooth((y-.415)/.014))*visibility;
      const c=C('#735949').lerp(C('#aa8371'),.34*Math.max(0,front)+.14*Math.sin(PI*u)).lerp(coatMid,.70*smooth((u-.60)/.38));
      c.lerp(C('#281f1d'),.94*nare+.66*lip+.44*groove).lerp(C('#be9381'),.47*rim);
      return [x,y,z+h*front+gland+.0041*rim-.008*nare-.0028*lip-.0018*groove,c];
    }
    const muzzleSkin=grid(110,148,(u,v)=>muzzleAt(u,v*TAU));attach(outer,'muzzle',muzzleSkin,paint);
    // Solve the coat surface at the eye instead of adding convex spheres.
    function eyeDepth(x,y){
      let lo=0,hi=1;
      for(let i=0;i<15;i++){const u=(lo+hi)*.5;if(shape(bodyRows,u)[0]<y)lo=u;else hi=u;}
      const u=(lo+hi)*.5;lo=0;hi=PI/2;
      for(let i=0;i<15;i++){const a=(lo+hi)*.5;if(bodySurface(u,a)[0]>x)lo=a;else hi=a;}
      return bodySurface(u,(lo+hi)*.5)[2];
    }
    for(const side of [-1,1]){
      const sx=side;
      const orbit=(t,v)=>{
        const r=Math.max(.0001,t),a=TAU*v,q=r*Math.cos(a),k=r*Math.sin(a),x=.095+.019*q,y=.465+.015*k+.0021*q;
        return [sx*x,y,eyeDepth(x,y)+.0012+.007*Math.max(0,1-r*r)];
      };
      attach(outer,'eyes',grid(28,54,(t,v)=>{
        const a=TAU*v,shine=Math.exp(-(((t*Math.cos(a)+sx*.30)/.12)**2+((t*Math.sin(a)-.29)/.1)**2));
        const col=C('#151411').lerp(C('#51382a'),.76*smooth((t-.50)/.21)*(1-smooth((t-.76)/.22))).lerp(C('#eff6f3'),.84*shine);
        return [...orbit(t,v),col];
      }),mat('#fff',{vertexColors:true,roughness:.29,envMapIntensity:.22}));
      attach(outer,'eyes',grid(9,54,(t,v)=>{
        const p=orbit(1+.49*t,v);p[2]+=.0028*Math.sin(PI*t)-.002*t;
        return [...p,C('#342721').lerp(C('#7a6350'),smooth(t))];
      }),paint);
      const whisk=[];for(let j=0;j<10;j++){const q=j%4,k=(j/4)|0,[X,Y,Z]=muzzleAt(.355+.052*k+.01*q,.95-.18*q);
        whisk.push([[sx*X,Y,Z-.001],[sx*(X+.022),Y+.008*(k-1),Z+.012],[sx*(X+.071+.009*Math.cos(2*j)),Y+.020*(k-1)-.004*q,Z+.029-.006*q]]);}
      threads(outer,'muzzle','#aaa086',whisk,t=>.00069*(1-.94*t),4);
    }
    function earPos(u,w,side,back=false){
      const center=.077+.239*u+.080*u*u,wide=.150*Math.pow(Math.max(.00008,Math.sin(PI*Math.pow(u,.77))),.49)+.010*(1-u),x=center+Math.min(wide,center-.007)*w;
      const y=.486+.807*u+.027*w*Math.sin(PI*u),shape=Math.max(0,1-w*w),sin=Math.sin(PI*u),rim=.044*w*w*sin;
      const arch=u*PI*23+1.34*w+.57*w*w+.66*Math.sin(2.1*w+.9*u);
      const fold=Math.sin(arch),cross=.0092*fold*(.76+.24*fold)*shape*sin;
      const baseScoop=.039*Math.exp(-(((u-.19)/.14)**2+((w+.31)/.38)**2));
      const antihelix=.032*Math.exp(-(((w-.35-.2*u)/.13)**2+((u-.24)/.22)**2));
      const z=.025+.054*(1-u)-.043*u+.063*w*sin+rim-.049*shape*sin-baseScoop+antihelix+cross-(back?(0.006+.008*shape*sin):0);
      return [side*(x+.046*u*u*(side>0?1:-.3)),y-.024*u*u+(side<0?.014:-.012)*w*sin,z+.103*u*u*(side>0?-.70:1)];
    }
    function earColor(u,w,back){
      const base=Math.exp(-(((u-.18)/.14)**2+((w+.30)/.42)**2));
      const p=C(back?'#847067':'#aa8175'),q=C('#694e47');
      const curl=Math.sin(PI*23*u+1.34*w+.57*w*w+.66*Math.sin(2.1*w+.9*u));
      p.lerp(q,cl(.17+.30*cl(1-u*2)+.18*(1-w*w)+.17*curl+.45*base)).lerp(C('#b79884'),.39*Math.pow(Math.abs(w),3));
      return p;
    }
    for(const side of [-1,1]){
      for(const back of [false,true])attach(outer,'ears',grid(86,28,(u,v)=>{const w=2*v-1;return [...earPos(u,w,side,back),earColor(u,w,back)];}),paint);
      const rims=[],smallVeins=[];
      for(const w of [-1,1])rims.push(Array.from({length:23},(_,j)=>earPos(j/22,w,side)));
      for(let b=0;b<4;b++){const path=[];for(let j=0;j<8;j++){const t=j/7,u=.16+t*(.50+.065*b),w=-.70+.31*b+.11*Math.sin(4*t+b);const p=earPos(u,w,side,true);p[2]-=.001;path.push(p);}smallVeins.push(path);}
      threads(outer,'ears','#a28772',rims,t=>.002+.0032*Math.sin(PI*t),6);threads(outer,'ears','#82665c',smallVeins,.0011,4);
      oval(outer,'ears','#5b4b43',[side*.111,.520,.086],[.038,.037,.014],-side*.27);
      const trag=grid(58,34,(u,v)=>{const a=TAU*v,f=Math.pow(Math.max(.00005,Math.sin(PI*Math.pow(u,.75))),.71),x=.105+.079*u+.0355*f*Math.cos(a),y=.503+.331*u+.008*Math.cos(a)*f,z=.107-.005*u+.012*f*Math.sin(a)+.012*u*u;const c=C('#b38e80').lerp(C('#80685d'),.27*(1-Math.sin(a))+.20*(1-u)).lerp(C('#ccb098'),.20*u);return [side*x,y,z,c];});attach(outer,'tragus',trag,paint);
    }
    const wrist=[1.120,.438,.031],elbow=[.555,-.188,-.043],shoulder=[.166,.190,-.003],hip=[.115,-.274,-.024],knee=[.315,-.409,-.055],ankle=[.467,-.664,-.085];
    const fingers=[
      [wrist,[1.393,.445,.053],[1.682,.397,.033],[1.923,.303,-.002],[2.184,.214,-.055]],
      [wrist,[1.409,.419,.064],[1.779,.347,.049],[2.162,.198,-.008],[2.437,.084,-.086],[2.566,.024,-.135]],
      [wrist,[1.386,.298,.057],[1.656,.110,.025],[1.867,-.083,-.043],[2.048,-.242,-.118]],
      [wrist,[1.174,.197,.077],[1.260,-.046,.063],[1.335,-.282,-.039],[1.478,-.483,-.122]]
    ];
    const curves=fingers.map(curve);
    const preLead=curve([shoulder,[.430,.323,.022],[.746,.397,.040],wrist]),preBend=curve([shoulder,[.373,-.058,-.036],elbow,[.854,.137,.006],wrist]);
    const sideRoot=curve([shoulder,[.191,.048,-.022],[.163,-.126,-.033],hip,[.224,-.304,-.038],knee,[.399,-.514,-.069],ankle]);
    const armCenter=V(.540,-.310,.001),wristV=V(...wrist),ankleV=V(...ankle),tipV=curves[3](1);
    // Radial patches keep the membrane below the re-entrant elbow, even with the wrist extended.
    function armEdge(v){
      const q=4*v,sector=Math.min(3,Math.floor(q)),t=q-sector;let edge;
      if(sector===0)edge=curves[3](t);
      else if(sector===1)edge=tipV.clone().lerp(ankleV,t).lerp(wristV,.11*Math.sin(PI*t));
      else if(sector===2)edge=sideRoot(1-t);
      else edge=preBend(t);
      return edge;
    }
    const baseline=(x,y)=>.100*y-.013+.062*Math.exp(-((x-1.18)**2)/.119-((y+.068)**2)/.117)-.035*smooth((-y-.26)/.38);
    const armSamples=Array.from({length:88},(_,i)=>{const s=armEdge(i/88);return [s.x,s.y,s.z-baseline(s.x,s.y)];});
    function armPanel(u,v){
      const edge=armEdge(v),p=armCenter.clone().lerp(edge,u);
      let sums=.3,weighted=0,nearest=9;
      for(const [x,y,residual] of armSamples){const dx=p.x-x,dy=p.y-y,d=dx*dx+dy*dy,w=Math.exp(-d/.019);weighted+=w*residual;sums+=w;nearest=Math.min(nearest,d);}
      const z=baseline(p.x,p.y)+weighted/sums;
      p.z=mix(z,edge.z,smooth((u-.90)/.10)*Math.exp(-nearest/.0018));
      return p;
    }
    const membrane=C('#6c5148'),edgeColor=C('#473b36'),warmMem=C('#aa8270');
    function mirror(p,side){const a=Array.isArray(p)?p:p.toArray();return [side*a[0],a[1],a[2]];}
    function makePanel(ca,cb,kind,tuck){
      return (u,v)=>{const a=ca(u),b=cb(u),p=a.clone().lerp(b,v),arch=Math.sin(PI*v),edge=Math.pow(u,3)*arch;
        if(tuck){p.x+=(wrist[0]-p.x)*tuck*edge;p.y+=(wrist[1]-p.y)*tuck*edge;}
        const length=a.distanceTo(b),w=cl(length/.85),wave=Math.sin(PI*u),lobe=kind==='arm'?.110:kind==='front'?.042:.057;
        p.z+=(1.42*lobe+.010*Math.sin(23*u+v*4)+.0028*Math.sin(64*u+v*12))*arch*wave*w;
        return p;};
    }
    function surfaceColor(u,v,p,j,tail=false){
      const edge=cl((Math.min(v,1-v))/.15),mid=.21+.20*Math.sin(PI*u)*Math.sin(PI*v)+.13*Math.sin(4.2*p.x-2.9*p.y+.4*j);
      const thin=edge*smooth((Math.sin(PI*u)+.24)/1.18),strain=49*u+5*v+.43*Math.sin(17*v+9*u)+.6*j;
      const c=membrane.clone().lerp(warmMem,cl(mid+.26*thin)*(tail?.75:1)).lerp(edgeColor,.34*(1-edge)+.14*u*u);
      c.multiplyScalar(.92+.055*Math.sin(strain)+.024*Math.sin(2.8*strain+12*v));return c;
    }
    for(const side of [-1,1]){
      const panelDefs=[
        [preLead,preBend,'front',0],
        [curves[0],curves[1],'hand',.030],
        [curves[1],curves[2],'hand',.105],
        [curves[2],curves[3],'hand',.145],
        [curves[3],sideRoot,'arm',0]
      ];
      const vascular=[],fibers=[],borders=[];
      panelDefs.forEach(([ra,rb,kind,tuck],j)=>{
        const panel=kind==='arm'?armPanel:makePanel(ra,rb,kind,tuck),f=(u,v,lift=0)=>{const p=panel(u,v);p.z+=lift;return mirror(p,side);};
        const g=grid(kind==='arm'?38:63,kind==='arm'?144:30,(u,v)=>{const p=panel(u,v);return [...mirror(p,side),surfaceColor(u,v,p,j)];});attach(outer,'wingMembrane',g,paint);
        if(kind==='arm'){
          borders.push(Array.from({length:25},(_,k)=>f(1,.25+.25*k/24,.0012)));
          for(let k=0;k<13;k++){const a=.256+.237*k/12;
            fibers.push(Array.from({length:14},(_,z)=>{const t=z/13;return f(.10+.84*t,a-.065*(1-t),.0024);}));
            if(k%3===0)vascular.push(Array.from({length:16},(_,z)=>{const t=z/15;return f(.12+.85*t,a+.070*(1-t)+.004*Math.sin(9*t),.0033);}));
          }
          return;
        }
        if(j>1)borders.push(Array.from({length:23},(_,k)=>f(.999,k/22,.001)));
        if(j===0){borders.push(Array.from({length:23},(_,k)=>f(k/22,0,.002)));return;}
      const branchCount=j===1?1:3;
        for(let k=0;k<branchCount;k++){
          const base=.14+.12*k,start=.08+.018*(k%3),end=.65+.022*k,path=[];
          for(let z=0;z<12;z++){const t=z/11;path.push(f(mix(base,cl(base+.27),t),mix(start,end,t)+.024*Math.sin(6*t+k)*Math.sin(PI*t),.0032));}
          vascular.push(path);
          if(j>1)for(const d of [-1,1]){const mid=.54+.10*d,child=[];for(let z=0;z<7;z++){const t=z/6;child.push(f(cl(base+.27*mid+t*.105*d),mix(mix(start,end,mid),cl(end+.16),t),.0028));}vascular.push(child);}
        }
        if(j>1){const count=13;for(let k=0;k<count;k++){const u=.13+.80*k/(count-1),path=[];for(let z=0;z<9;z++){const v=.06+.86*z/8;path.push(f(cl(u+.028*Math.sin(PI*v)*Math.sin(5*u+v)),v,.0018));}fibers.push(path);}}
      });
      threads(outer,'wingMembrane','#765e57',vascular,t=>.0023*(1-.80*t),5);
      threads(outer,'wingMembrane','#796358',fibers,t=>.00032+.00025*Math.sin(PI*t),4);
      threads(outer,'wingMembrane','#5b4a42',borders,.0029,6);
      const exact=(g,id,m,pts,radii)=>sweep(g,id,m,pts.map((p,j)=>[...mirror(p,side),radii[j]]),Math.max(25,pts.length*10),12);
      exact(outer,'forearm','#73614f',[shoulder,[.339,-.030,-.029],elbow],[.063,.042,.028]);
      exact(outer,'forearm','#8c7568',[elbow,[.746,.031,-.010],[.919,.211,.019],wrist],[.032,.028,.022,.024]);
      oval(outer,'forearm','#8a7568',mirror(wrist,side),[.044,.034,.025],.13*side);
      fingers.forEach((pts,j)=>{const max=[.015,.019,.017,.022][j],r=pts.map((_,k)=>mix(max,.0022,k/(pts.length-1)));exact(outer,'digits',j<2?'#8d7666':'#917a6b',pts,r);
        for(let k=1;k<pts.length-1;k++){const p=pts[k];if((j===0&&k<2)||k===1)continue;oval(outer,'digits','#8c7163',mirror(p,side),[r[k]*1.2,r[k]*1.20,r[k]*1.10]);}});
      exact(outer,'thumb','#a38676',[[1.114,.434,.038],[1.103,.496,.063],[1.118,.559,.061],[1.145,.599,.045]],[.027,.021,.014,.010]);
      exact(outer,'thumb','#d3bb91',[[1.141,.591,.049],[1.154,.613,.036],[1.174,.611,.020],[1.184,.594,.008]],[.012,.009,.005,.0008]);
      exact(outer,'hindlimbs','#82715d',[hip,[.223,-.306,-.035],knee],[.048,.034,.023]);
      exact(outer,'hindlimbs','#9c8171',[knee,[.407,-.523,-.071],ankle],[.025,.018,.016]);
      oval(outer,'hindlimbs','#a48a76',mirror([.462,-.691,-.081],side),[.020,.039,.014],-.13*side);
      for(let toe=0;toe<5;toe++){const q=(toe-2)/2,base=[.462+.014*q,-.706,-.080],mid=[.465+.025*q,-.736-.007*(1-q*q),-.074],tip=[.465+.035*q,-.755-.010*(1-q*q),-.067];
        exact(outer,'hindlimbs','#a68b79',[base,mid,tip],[.0056,.0049,.0033]);exact(outer,'hindlimbs','#ccb594',[tip,[tip[0]+.002,tip[1]-.008,tip[2]+.010],[tip[0],tip[1]-.007,tip[2]+.020]],[.0044,.003,.0005]);}
      const margin=curve([hip,[.224,-.302,-.034],knee,[.401,-.523,-.071],ankle,[.361,-.799,-.114],[.235,-.896,-.138],[.115,-1.020,-.154],[.0009,-1.125,-.148]]);
      const tailAxis=curve([[0,-.268,-.036],[.003,-.468,-.058],[.007,-.699,-.108],[.001,-.915,-.147],[0,-1.125,-.148]]);
      function tailSurf(u,v){const a=tailAxis(u),b=margin(u),p=a.lerp(b,v);p.z+=.025*Math.sin(PI*u)*Math.sin(PI*v)+.002*Math.sin(28*u+5*v)*Math.sin(PI*v);return p;}
      attach(outer,'tailMembrane',grid(74,25,(u,v)=>{const p=tailSurf(u,v);return [...mirror(p,side),surfaceColor(u,v,p,6,true)];}),paint);
      const tailLines=[];for(let k=0;k<4;k++)tailLines.push(Array.from({length:9},(_,j)=>{const p=tailSurf(.26+.11*k+.18*j/8,.05+.79*j/8);p.z+=.002;return mirror(p,side);}));
      threads(outer,'tailMembrane','#7c6259',tailLines,t=>.0017*(1-.65*t),5);
      exact(outer,'calcar','#a58d78',[ankle,[.423,-.723,-.096],[.361,-.799,-.114],[.300,-.846,-.127],[.249,-.881,-.135]],[.011,.010,.0075,.004,.001]);
    }
    sweep(outer,'tailMembrane','#8c7665',[[0,-.293,-.024,.026],[.003,-.483,-.046,.022],[.007,-.706,-.099,.015],[.001,-.917,-.140,.010],[0,-1.123,-.145,.006],[0,-1.159,-.155,.001]],54,12);
    function organ(id,color,rows){const geo=grid(42,32,(u,v)=>{const [y,x,z,w,h]=shape(rows,u),a=v*TAU;return [x+Math.max(.001,w)*Math.cos(a),y,z+Math.max(.001,h)*Math.sin(a)];});return attach(inner,id,geo,color);}
    const bone='#ccbc99';
    for(const side of [-1,1]){
      const sk=(id,pts,sizes)=>sweep(inner,id,bone,pts.map((p,j)=>[...mirror(p,side),sizes[j]]),pts.length*9,10);
      sk('forearm',[shoulder,[.366,-.047,-.032],elbow],[.034,.019,.026]);
      sk('forearm',[elbow,[.748,.030,-.009],[.919,.211,.019],wrist],[.022,.012,.010,.017]);
      sk('forearm',[[.557,-.184,-.044],[.630,-.129,-.044],[.710,-.030,-.030],[.78,.071,-.010]],[.011,.006,.005,.001]);
      fingers.forEach((pts,j)=>{for(let k=0;k<pts.length-1;k++){
        const p1=V(...pts[k]),p2=V(...pts[k+1]),a=p1.clone().lerp(p2,k?.014:0),b=p1.clone().lerp(p2,.986),mid=a.clone().lerp(b,.5),r=mix([.010,.013,.012,.014][j],.0025,k/(pts.length-1));
        sk('digits',[a.toArray(),mid.toArray(),b.toArray()],[r,r*.66,r*.88]);}});
      sk('thumb',[[1.115,.443,.038],[1.102,.494,.060],[1.119,.556,.059],[1.144,.596,.046]],[.011,.008,.006,.003]);
      sk('hindlimbs',[hip,[.224,-.306,-.035],knee],[.021,.012,.014]);sk('hindlimbs',[knee,[.407,-.523,-.071],ankle],[.014,.008,.009]);
      sk('calcar',[ankle,[.423,-.723,-.096],[.361,-.799,-.114],[.30,-.846,-.127],[.249,-.881,-.135]],[.007,.006,.004,.0025,.0005]);
    }
    for(const side of [-1,1]){const s=side;
      organ('brain','#b49391',[[.509,.034*s,.053,.005,.009],[.494,.035*s,.055,.041,.038],[.466,.037*s,.055,.048,.044],[.430,.031*s,.056,.041,.036],[.413,.025*s,.055,.016,.019]]);
      oval(inner,'brain','#b69d94',[s*.019,.493,.086],[.014,.023,.019]);
      const shell=[];for(let i=0;i<=36;i++){const t=i/36,a=t*TAU*2.10,r=.022*(1-.84*t);shell.push([s*(.090+r*Math.cos(a)),.427+r*Math.sin(a),.071+.026*t]);}
      threads(inner,'cochlea','#cfad86',[shell],t=>.0047*(1-.5*t),7);
      threads(inner,'cochlea','#c4ad88',[[[s*.091,.426,.092],[s*.072,.425,.076],[s*.052,.418,.060]]],.004,6);
      const muscleRows=[[.205,.155*s,.084,.007,.009],[.175,.125*s,.105,.029,.017],[.105,.090*s,.124,.044,.017],[.028,.074*s,.127,.044,.017],[-.026,.074*s,.111,.030,.014],[-.045,.072*s,.104,.005,.005]];
      organ('pectorals','#a96556',muscleRows);
      const streak=[];for(let k=0;k<6;k++){const f=k/5;streak.push([[s*(.048+.040*f),-.013+.024*f,.126-.009*f],[s*(.057+.044*f),.065,.144-.002*f],[s*(.084+.031*f),.133,.132-.010*f],[s*.146,.186,.099]]);}
      threads(inner,'pectorals','#b57a62',streak,.0019,5);
      const r=[];for(let j=0;j<9;j++){const y=.194-j*.022,rad=.122+.038*Math.sin((j+1)*.29);
        r.push([[s*.019,y,-.077],[s*rad*.60,y-.007,-.074],[s*rad*.96,y-.017,-.032],[s*rad,y-.025,.024],[s*rad*.73,y-.033,.076],[s*rad*.26,y-.037,.105]]);}
      threads(inner,'thorax',bone,r,.0041,7);
      organ('lungs',s>0?'#ae7c79':'#b27d79',[[.191,s*.072,.018,.003,.003],[.177,s*.077,.011,.039,.040],[.123,s*.089,-.003,.060,.059],[.064,s*.096,-.010,.060,.069],[.011,s*.094,-.020,.057,.073],[-.020,s*.097,-.017,.034,.044],[-.028,s*.100,-.017,.005,.007]]);
      organ('lungs','#b98a83',[[.108,s*.106,.035,.004,.006],[.083,s*.114,.042,.030,.030],[.045,s*.111,.042,.041,.039],[.005,s*.108,.034,.031,.028],[-.013,s*.118,.026,.005,.006]]);
    }
    oval(inner,'brain','#aa8a83',[0,.402,.044],[.043,.024,.043]);sweep(inner,'brain','#baa494',[[0,.424,.043,.015],[0,.396,.036,.018],[0,.358,.020,.014],[0,.312,.001,.013]],21,11);
    const cere=[];for(let j=0;j<5;j++){const y=.391+.005*j;cere.push([[-.031,y,.053],[-.016,y+.002,.077],[0,y+.002,.085],[.016,y+.002,.077],[.031,y,.053]]);}
    threads(inner,'brain','#99796f',cere,.0016,5);
    threads(inner,'thorax',bone,[[[0,.302,-.035],[0,.202,-.079],[0,.085,-.104],[0,-.040,-.106],[0,-.180,-.098],[0,-.319,-.073]]],.010,10);
    for(let j=0;j<12;j++){const y=.189-j*.038,z=-.080-.023*Math.sin((j+.2)*.34);oval(inner,'thorax',bone,[0,y,z],[.018,.013,.012]);}
    const trach=[[0,.388,.123,.011],[0,.335,.108,.014],[0,.269,.078,.015],[0,.210,.046,.015],[0,.149,.024,.015]];
    sweep(inner,'airway','#af9a8a',trach,36,14);
    const rings=[],tr=curve(trach);
    for(let k=0;k<15;k++){const t=.10+k*.056,p=tr(t),row=[];for(let j=0;j<=12;j++){const a=mix(-.36*PI,1.36*PI,j/12);row.push([p.x+.0155*Math.cos(a),p.y-.004*Math.sin(a),p.z+.0125*Math.sin(a)]);}rings.push(row);}
    threads(inner,'airway','#d0bda1',rings,.0022,6);
    for(const s of [-1,1])sweep(inner,'airway','#bca58e',[[0,.151,.024,.014],[s*.021,.139,.020,.011],[s*.052,.124,.014,.008],[s*.088,.107,.012,.003]],20,11);
    organ('heart','#995c56',[[.139,-.010,.034,.010,.011],[.124,-.007,.046,.049,.042],[.094,.001,.053,.063,.056],[.058,.012,.055,.058,.049],[.026,.028,.051,.034,.030],[.006,.039,.047,.004,.005]]);
    sweep(inner,'heart','#af6c60',[[.007,.112,.051,.015],[.019,.150,.051,.016],[.008,.167,.028,.016],[-.011,.155,.006,.014],[-.016,.113,-.046,.014],[-.014,-.037,-.065,.010],[-.012,-.286,-.076,.005]],39,13);
    sweep(inner,'heart','#728b98',[[-.029,.105,.076,.012],[-.024,.143,.085,.015],[-.002,.157,.065,.013],[.031,.155,.038,.009],[.072,.140,.017,.004]],24,12);
    const dia=grid(20,50,(r,v)=>{const a=TAU*v;return [.161*r*Math.cos(a),-.031+.054*(1-r*r),-.007+.121*r*Math.sin(a)];});
    attach(inner,'diaphragm',dia,mat('#a78275',{opacity:.76,transparent:true,depthWrite:false}));
    const liverRows=[
      [[-.019,-.086,.016,.006,.009],[-.038,-.072,.024,.059,.060],[-.075,-.074,.030,.058,.065],[-.119,-.079,.035,.045,.043],[-.152,-.083,.031,.006,.009]],
      [[-.022,-.019,.040,.008,.008],[-.05,-.012,.061,.044,.041],[-.084,-.018,.061,.045,.044],[-.124,-.025,.045,.034,.035],[-.143,-.024,.035,.005,.007]],
      [[-.034,.047,.032,.005,.006],[-.059,.045,.043,.042,.038],[-.09,.048,.039,.047,.038],[-.12,.059,.029,.032,.027],[-.134,.064,.023,.006,.008]],
      [[-.032,-.060,-.046,.006,.008],[-.061,-.063,-.047,.039,.027],[-.10,-.078,-.050,.032,.026],[-.121,-.078,-.049,.005,.007]]];
    for(const [j,rows] of liverRows.entries())organ('liver',['#915f50','#996653','#8d594d','#865a4e'][j],rows);
    sweep(inner,'stomach','#bb8b78',[[.006,.389,.102,.009],[.007,.299,.061,.010],[.009,.17,.001,.010],[.011,.061,-.027,.010],[.023,-.033,-.015,.013],[.053,-.072,.016,.014]],38,12);
    sweep(inner,'stomach','#c29b84',[[.051,-.068,.019,.012,.014],[.086,-.082,.015,.032,.039],[.095,-.116,.023,.048,.044],[.075,-.151,.032,.041,.038],[.038,-.156,.037,.026,.023],[.001,-.144,.039,.015,.014],[-.030,-.138,.039,.010,.011]],42,21);
    const gut=[[-.030,-.138,.039],[-.072,-.152,.034],[-.094,-.190,.032],[-.080,-.228,.020],[-.045,-.229,.010],[-.022,-.188,-.002],[.014,-.177,.004]];
    for(let j=0;j<=47;j++){const t=j/47,a=t*TAU*3.2;gut.push([.070*Math.sin(a+.3),-.197-.102*t+.026*Math.cos(a),.021+.027*Math.sin(a-.58)]);}
    gut.push([.054,-.307,.000],[.029,-.325,-.011],[.008,-.342,-.012],[.002,-.377,-.016]);
    sweep(inner,'gut','#b78a78',gut.map((p,k)=>[...p,k>gut.length-5?.011:.0125]),127,12);
    for(const side of [-1,1]){const y=side>0?-.174:-.149,z=-.069,x=side*.077;
      const kidney=grid(28,34,(u,v)=>{const a=(u-.5)*PI,b=v*TAU,ay=Math.sin(a),r=Math.cos(a),cx=r*Math.cos(b),cz=r*Math.sin(b),dent=Math.exp(-((ay/.46)**2+(cz/.57)**2))*Math.max(0,-cx)*.40;return [x+side*.035*(cx+dent),y+.052*ay,z+.031*cz];});attach(inner,'kidneys',kidney,'#9a6e62');
      threads(inner,'kidneys','#c2aa91',[[[x-side*.017,y-.004,z+.002],[side*.054,y-.048,-.049],[side*.037,-.264,-.023],[side*.014,-.314,.023]]],.0035,7);}
    organ('bladder','#b9a074',[[-.288,0,.020,.004,.004],[-.300,0,.026,.021,.017],[-.324,0,.028,.027,.023],[-.346,0,.024,.018,.012],[-.360,0,.015,.005,.005],[-.380,0,.011,.003,.003]]);
    // Camber the entire outstretched wing around the wrist. Use the same
    // specimen-space map for skin, digits and internal bones at a given point.
    const world=V(),inverse=new T.Matrix4(),normalMatrix=new T.Matrix3();
    for(const group of [outer,inner]){
      group.updateMatrixWorld(true);
      group.traverse(node=>{
        if(!node.isMesh)return;
        const geometry=node.geometry,positions=geometry.attributes.position;
        geometry.computeBoundingBox();
        const bounds=geometry.boundingBox.clone().applyMatrix4(node.matrixWorld);
        if(bounds.min.x>-.33&&bounds.max.x<.33)return;
        inverse.copy(node.matrixWorld).invert();
        normalMatrix.getNormalMatrix(node.matrixWorld);
        const normals=geometry.attributes.normal,normal=V(),localNormal=new T.Matrix3().getNormalMatrix(inverse);
        for(let i=0;i<positions.count;i++){
          world.fromBufferAttribute(positions,i).applyMatrix4(node.matrixWorld);
          const side=Math.sign(world.x)||1,span=(Math.abs(world.x)-.31)/2.26;
          if(span<=0)continue;
          const u=cl(span),lift=side>0?.27:.41,arch=lift*u*u-.12*Math.sin(PI*u);
          // The slope of the same bend transports normals without faceting the fur and membrane.
          const dx=.041*(side>0?1:.55),dxScale=1-2*dx*u/2.26;
          const slopeY=side*(side>0?.11:-.08)*2*u/2.26;
          const slopeZ=side*(2*lift*u-.12*PI*Math.cos(PI*u))/2.26;
          if(normals){
            normal.fromBufferAttribute(normals,i).applyMatrix3(normalMatrix);
            normal.x=(normal.x-slopeY*normal.y-slopeZ*normal.z)/dxScale;
            normal.applyMatrix3(localNormal).normalize();normals.setXYZ(i,normal.x,normal.y,normal.z);
          }
          world.x-=side*dx*u*u;world.y+=(side>0?.11:-.08)*u*u;world.z+=arch;
          world.applyMatrix4(inverse);positions.setXYZ(i,world.x,world.y,world.z);
        }
        geometry.computeBoundingBox();geometry.computeBoundingSphere();
      });
    }
    return {outer,inner,center:[0,.03,0],radius:2.62};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.bat={name:'普通长耳蝠',latin:'Plecotus auritus',category:'脊索动物 · 哺乳纲',habitat:'欧洲多类林地与林缘，也可在邻近林地的建筑或树洞内栖息。',summary:'长而有横褶的耳廓包着独立耳屏。顺着带爪的拇指与四根翼指观察翼膜，再比较后肢之间的尾膜和其中的细尾。',note:'成年个体教学重建，以半展翼、腹面朝前的静态姿态展示。外形参考本物种资料；内脏参考食虫性蝙蝠及哺乳类共有解剖。耳蜗、肋弓、肺叶分界、肠袢和膜内血管均有简化，颜色用于识别。',view:{azimuth:.10,elevation:.14},
    sources:[{"title":"波兰科学院哺乳动物研究所 · 普通长耳蝠颅骨显微 CT","url":"https://sketchfab.com/3d-models/plecotus-auritus-brown-long-eared-bat-e472317873c24e278d39ce122a81e2d9"},{title:'联合国《迁徙物种公约》· 普通长耳蝠与栖息环境',url:'https://www.cms.int/species/plecotus-auritus'},{title:'布里斯托大学 · 普通长耳蝠的外形、耳屏与觅食',url:'https://www.bio.bris.ac.uk/research/bats/britishbats/batpages/brownlongeared.htm'},{title:'Bat Conservation Trust · 普通长耳蝠照片与飞行',url:'https://www.bats.org.uk/about-bats/what-are-bats/uk-bats/brown-long-eared-bat'},{title:'密歇根大学动物博物馆 · 蝙蝠的翼与尾',url:'https://animaldiversity.org/collections/mammal_anatomy/bat_wings/'},{title:'Naturalis 生物多样性中心 · 长耳蝠耳廓、耳屏与尾',url:'https://bats-india.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=152&id=112898'},{title:'Chiroptera · 翼手目比较解剖',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7182108/'},{title:'食虫性近缘蝙蝠消化道研究 · 普通伏翼',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4503967/'}],
    parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build};
})();
