/* Western European hedgehog; animal left faces +Z. */
(() => {
  "use strict";
  const records=[
    ["coat","吻面与腹毛","体表","覆于长吻、颊、腹侧以及四肢。","短毛隔热；口缘的长触须能感知近处物体。","旋转到侧面，从鼻镜下方沿口裂向后找到口角，再比较口裂下方的短下颌。"],
    ["quills","背刺","体表防御","从额后沿背面延伸到臀部，并下覆躯干两侧。","背刺是特化的毛，卷曲身体时能保护较柔软的腹部。","拉近看单根背刺的浅色基部、宽棕色带和浅色尖端。"],
    ["sense","眼与耳廓","感觉","双眼在吻部两侧，短圆耳廓位于眼后。","眼接收光线，耳廓收集声音。","旋转头部，观察耳缘从背刺前缘露出的位置。"],
    ["nose","鼻镜与鼻腔","嗅觉","湿润鼻镜位于长吻前端，后方鼻道接近脑的嗅球。","吸入空气经过鼻腔；鼻腔内的嗅觉上皮检测挥发性分子。","从正面看两个鼻孔，切到内部再由鼻道朝嗅球追踪。"],
    ["feet","四肢与五趾","运动","四条短肢位于身体下方，前后足均有五趾。","跖行足支撑移动，趾端的爪可扒开土壤和落叶。","由足底方向观察五趾及爪尖；第一、第五趾较小。"],
    ["brain","脑与嗅球","神经","位于颅腔内，成对嗅球朝向鼻腔，延髓向后接续脊髓。","整合感觉并协调运动；嗅球处理来自鼻腔的嗅觉信号。","从上方依次分辨嗅球、大脑双半球以及带横纹的小脑。"],
    ["airway","气管与支气管","呼吸","从喉部经过颈腹侧，在胸腔分叉进入左右肺。","为吸入和呼出的气体提供通道，管壁软骨帮助保持管腔开放。","沿浅色气管追至分叉，再与背侧较柔软的食管对照。"],
    ["lungs","肺","呼吸","胸腔内围在心脏两侧，尾侧邻膈。","肺内细小气腔与毛细血管进行气体交换。","两肺各示前、后叶，右侧另有较小的副叶。"],
    ["heart","心脏与大血管","循环","胸腔中部偏腹侧，在两肺之间。","四腔心脏将血液输往肺和身体其他部位。","由顶部的血管向下寻找收尖的心尖。"],
    ["liver","肝与胆囊","消化","腹腔前部、膈后方。小胆囊贴近肝叶。","肝参与代谢并分泌胆汁，胆囊储存胆汁。","沿肺后缘找到红褐色分叶，再看肝腹面的绿色胆囊。"],
    ["stomach","食管与胃","消化","食管由咽部下行，接入腹腔前部偏左的单胃。","食管输送食物，胃暂存并初步消化食物。","从颈部追踪食管，到其增宽处辨认胃，再寻找幽门通向肠的出口。"],
    ["gut","肠与直肠","消化","胃后方到骨盆之间，许多肠袢在腹腔中后段盘曲。","完成消化、吸收并将食物残渣排出。欧洲刺猬没有盲肠。","从胃出口沿管道追踪，在骨盆处找到较直的末段。"],
    ["spleen","脾","免疫与循环","位于胃附近的左侧腹腔，沿胃外缘延伸。","过滤血液，并参与免疫反应。","从左侧观察胃旁狭长的紫红色器官。"],
    ["renal","肾与输尿管","泌尿","成对肾位于腹腔背侧，两条输尿管向后延伸至膀胱。","肾过滤血液并调节水盐平衡，输尿管将尿液送至膀胱。","从背面见成对肾，再沿各自内缘追踪细小输尿管。"],
    ["bladder","膀胱","泌尿","位于后腹部偏腹侧、直肠下方。","暂存尿液并在排尿时经尿道排出。","比较细输尿管和较宽的膀胱储尿腔。"],
    ["muscle","刺被边缘环肌","肌肉与防御","沿背部带刺皮肤的周缘形成左右相续的肌带。","身体蜷曲时，肌带收紧刺被边缘，使头、腹部和足藏入保护范围。","从背上方转向侧面，追踪刺被下两侧的肌带，再观察它们在臀部相接。"]
  ];
  records.push(
    ['ovaries','卵巢与输卵管','生殖','左右卵巢位于腹腔后背侧、各自肾脏的尾侧。卵巢囊与弯曲的短输卵管邻接子宫角。','卵巢中的卵泡发育并排卵；卵母细胞由输卵管接纳，向同侧子宫角移动。','从背侧认出肾后两个浅金色卵巢，再沿其边缘的细管追至子宫角。卵巢囊留有观察窗。'],
    ['uterus','成对子宫角与汇合腔','生殖','两侧子宫角弯曲，在骨盆入口附近连为相通的短腔，其尾侧通向一个子宫颈。','子宫角提供胚胎着床和胎儿发育的部位；模型呈现非妊娠时的形态。','从背面看两角如何汇合。在“单独显示”中移动剖面，可见两侧管腔与共同出口相通。'],
    ['vagina','子宫颈、阴道与外阴','生殖','单个子宫颈接入阴道；阴道在直肠腹侧、膀胱与尿道背侧向后延伸，外阴在肛门紧前方。','子宫颈连接子宫与阴道；后者构成交配和分娩通道。','转向尾端看背侧直肠、中间生殖道和腹侧膀胱。尿道在远端与生殖通道会合，两个体表开口分别为外阴和肛门。']
  );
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
    const stations=[[-2.03,.047,.014,.020],[-1.96,.062,.084,.096],[-1.84,.091,.15,.141],[-1.65,.153,.229,.213],[-1.44,.219,.291,.284],[-1.22,.225,.354,.365],[-.98,.178,.430,.448],[-.70,.173,.541,.563],[-.36,.206,.645,.646],[.02,.222,.705,.704],[.42,.219,.696,.716],[.80,.186,.622,.658],[1.10,.137,.492,.554],[1.33,.100,.351,.407],[1.52,.104,.175,.216],[1.61,.124,.015,.024]];
    const coatMap=document.createElement('canvas');coatMap.width=384;coatMap.height=256;
    const ctx=coatMap.getContext('2d');ctx.fillStyle='#dbd6cb';ctx.fillRect(0,0,384,256);
    for(let i=0;i<16500;i++){const x=rand()*384,y=rand()*256,dx=1+rand()*7,dy=rand()*2-.82;ctx.strokeStyle=rand()<.54?'rgba(38,34,28,.26)':'rgba(254,251,231,.62)';ctx.lineWidth=.45+rand()*.50;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.52,y+dy*.20,x+dx,y+dy);ctx.stroke();}
    const fur=new T.CanvasTexture(coatMap);fur.wrapS=fur.wrapT=T.RepeatWrapping;fur.repeat.set(4,2);fur.colorSpace=T.SRGBColorSpace;
    const hide=mat(0xffffff,{vertexColors:true,map:fur,side:T.DoubleSide,roughness:1});
    const base=C(0x786e61),muzzle=C(0x9e9380),tummy=C(0xb1a594),dark=C(0x50483e);
    function lipSection(x,a){
      const t=clip((x+2.015)/.475),angle=Math.acos(Math.cos(a));
      const center=2.23+.73*Math.exp(-t/.10)+.065*Math.sin(P*t)-.040*t*t;
      const width=.045+.080*Math.exp(-t/.3),d=(angle-center)/width;
      const fade=soften((x+2.023)/.023)*soften((-1.535-x)/.072);
      return {crease:fade*Math.exp(-d*d),margin:fade*Math.exp(-((d-1.8)**2)/1.7)};
    }
    const shell=(x,a)=>{
      const [c,h,w]=profile(stations,x),cos=Math.cos(a),sin=Math.sin(a);
      if(x>-1.51){
        const y=c+h*cos,earHollow=.041*Math.exp(-(((x+1.132)/.081)**2+((y-.365)/.090)**2));
        return V(x,y,(w-earHollow)*sin);
      }
      const {crease,margin}=lipSection(x,a),chin=soften((-cos-.38)/.62)*Math.exp(-((x+1.946)**2)/.006);
      return V(x-.034*chin,c+(h-.0045*crease+.0015*margin)*cos-.009*chin,(w-.0045*crease+.0015*margin)*sin);
    };
    const depth=(x,y)=>{const [c,h,w]=profile(stations,x);return w*Math.sqrt(Math.max(.001,1-((y-c)/h)**2));};
    // Sample the lips densely. Their crease and pale lower rim are part of
    // the same surface as the snout and chin on both sides.
    mesh(outer,'coat',grid(185,154,(u,v)=>{
      const x=u<=.37?mix(-2.03,-1.50,u/.37):mix(-1.50,1.61,(u-.37)/.63),a=v*TAU,p=shell(x,a),top=Math.cos(a);
      const tone=base.clone().lerp(tummy,soften((.22-top)/1.05)).lerp(muzzle,(1-soften((x+1.28)/.43))*.83);
      const mask=Math.exp(-(((x+1.50)/.26)**2+((p.y-.235)/.156)**2));tone.lerp(dark,mask*.79);
      if(x<-1.51){
        const {crease,margin}=lipSection(x,a);
        tone.lerp(C(0xb6a58d),margin*.30).lerp(C(0x58493b),crease*.86);
      }
      return [...p.toArray(),tone];
    },true),hide);
    // The sockets run in a mirrored pattern down the flanks. A bent tapered spine has
    // distinct basal, dark middle and pale distal zones and tapers to both ends.
    const band=C(0x4d3b2b),tip=C(0xe4d6b6),warm=C(0x957c56);
    const spine=grid(15,6,(u,v)=>{
      const r=(.019+.025*soften(u/.16))*(1-u)**.44*(1-.61*soften((u-.71)/.29))+.0004;
      const a=v*TAU, pale=(1-soften((u-.10)/.17))*.94+soften((u-.73)/.16)*.98;
      const tone=band.clone().lerp(warm,.12+.22*Math.cos(2*a)**2).lerp(tip,clip(pale));
      return [r*Math.cos(a)+.075*u*u,u,r*Math.sin(a),tone];
    },true);
    const number=3680,spines=new T.InstancedMesh(spine,mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.86}),number);
    spines.userData.part='quills';outer.add(spines);const marker=new T.Object3D(),up=V(0,1,0);
    let n=0;while(n<number){
      const x=mix(-1.43,1.55,rand()),a=(rand()*2-1)*2.13,t=Math.cos(a);
      // The forehead parting exposes a narrow wedge of fur. The flank and
      // rump have low-lying quills swept back in overlapping tracts.
      const boundary=-1.39+.69*(1-Math.max(0,t))+.20*Math.exp(-((a/.14)**2))+.031*Math.sin(a*11);
      if(x<boundary||rand()>.38+profile(stations,x)[2]*.96)continue;
      const p=shell(x,a),px=shell(x+.002,a).sub(shell(x-.002,a)),pa=shell(x,a+.003).sub(shell(x,a-.003)),normal=pa.cross(px).normalize();
      if(normal.y*Math.cos(a)+normal.z*Math.sin(a)<0)normal.negate();
      const crown=soften((.82-Math.abs(a))/.70),whorl=Math.sin(4.9*x+2*a+.42*Math.sin(8*x));
      const foreCrown=crown*soften((-.55-x)/.55);
      const direction=normal.clone().multiplyScalar(.41+.25*crown+.36*foreCrown+rand()*.28)
        .add(V(.72+rand()*.35-.47*foreCrown,.016-.18*(1-crown),.18*Math.sin(a)+.23*whorl+(rand()-.5)*.40)).normalize();
      const L=(.201+.126*rand())*(.65+.35*soften((x-boundary)/.35)),R=.24+.085*rand();
      marker.position.copy(p).addScaledVector(normal,-.016);marker.quaternion.setFromUnitVectors(up,direction);marker.scale.set(R,L,R);marker.updateMatrix();spines.setMatrixAt(n,marker.matrix);
      const brightness=.57+rand()*.43+.07*whorl;spines.setColorAt(n,C(0xffffff).setRGB(brightness,brightness*(.96+.04*rand()),brightness*(.91+.08*rand())));n++;
    }
    const guardPos=[],guardColor=[],guardNormals=[];
    for(let j=0;j<14500;j++){
      const x=mix(-1.98,1.43,rand()),a=(rand()*2-1)*P;
      const boundary=-1.32+.59*(1-Math.max(0,Math.cos(a)));
      if(x>boundary+.08&&Math.abs(a)<2.03)continue;
      const p=shell(x,a);
      if(((x+1.483)/.080)**2+((p.y-.280)/.068)**2<1.20||
         ((x+1.12)/.117)**2+((p.y-.377)/.133)**2<1.05)continue;
      const n=shell(x,a+.002).sub(shell(x,a-.002)).cross(shell(x+.001,a).sub(shell(x-.001,a))).normalize();
      if(n.y*Math.cos(a)+n.z*Math.sin(a)<0)n.negate();
      const ruff=soften((x+1.62)/.42)*soften((-.37-x)/.52);
      const flowNoise=.19*Math.sin(18*x+4.5*a)+.13*Math.sin(9*x-11*a)+.19*(rand()-.5);
      const direction=V(.86-.24*ruff+flowNoise,-.34-.47*ruff+flowNoise,.20*Math.sin(a)+.36*flowNoise);
      direction.addScaledVector(n,-direction.dot(n)).normalize();
      const b=n.clone().cross(direction).multiplyScalar(.00076+(.0011+.00074*ruff)*rand());
      const length=(x<-1.63?.022:.038+.061*ruff)*(.62+.84*rand()),tip=p.clone().addScaledVector(direction,length).addScaledVector(n,length*(.26+.12*ruff));
      // Guard hairs rooted outside the eyelid can still cross the cornea.
      const mask=Math.exp(-(((x+1.50)/.26)**2+((p.y-.235)/.156)**2));
      const mid=p.clone().lerp(tip,.5);
      if([mid,tip].some(q=>((q.x+1.483)/.079)**2+((q.y-.280)/.067)**2<1.04))continue;
      const shade=muzzle.clone().lerp(dark,.11+.64*rand()).lerp(C(0xc7c0aa),ruff*rand()*.49);
      shade.lerp(C(0x493d32),mask*.72);
      for(const q of [p.clone().add(b),p.clone().sub(b),tip]){
        guardPos.push(...q.toArray());guardColor.push(shade.r,shade.g,shade.b);guardNormals.push(...n.toArray());
      }
    }
    const guard=new T.BufferGeometry();
    for(const [name,data] of [['position',guardPos],['normal',guardNormals],['color',guardColor]])guard.setAttribute(name,new T.Float32BufferAttribute(data,3));
    mesh(outer,'coat',guard,mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.94}));
    const eyeMat=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.25,envMapIntensity:.21});
    const legMat=mat(0x93836e,{map:fur,roughness:.98}),toeMat=mat(0x7d6657),nail=mat(0xb69f84),whisk=mat(0x999082);
    // The two nares are indented in the sides of a single slightly mobile
    // rhinarium. Each aperture becomes a narrow slit as it turns outward.
    const noseTone=C(0x49423b),noseRim=C(0x5e554a),noseOpening=C(0x201d1a);
    mesh(outer,'nose',grid(74,112,(u,v)=>{
      const theta=P*u,b=TAU*v,forward=Math.cos(theta),sy=Math.sin(theta)*Math.cos(b),sz=Math.sin(theta)*Math.sin(b);
      const q=(u-.322)/.166,angle=Math.acos(Math.cos(b)),h=1.39+.21*q-.09*Math.cos(P*clip(q,-1,1));
      const width=.095+.200*Math.exp(-((q+.26)**2)/.27),dist=Math.sqrt(q*q+((angle-h)/width)**2);
      const aperture=1-soften((dist-.49)/.55),rim=Math.exp(-((dist-1.03)**2)/.068);
      const x=-2.006-.075*Math.sign(forward)*Math.abs(forward)**.76+.009*aperture;
      const y=.064+.059*sy+.004*forward-.003*aperture,z=.093*sz*(.91+.16*sy)*(1-.095*aperture);
      const color=noseTone.clone().lerp(noseRim,rim*.63).lerp(noseOpening,aperture);
      color.multiplyScalar(.987+.016*Math.sin(u*572+sz*38)*Math.cos(b*72+sy*38));
      return [x,y,z,color];
    }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.50}));
    for(const s of [-1,1]){
      const x=-1.483,y=.280;
      // The cornea meets a slim pigmented lid attached along the sloping cheek.
      function eyeAt(u,a){
        const ca=Math.cos(a),sa=Math.sin(a),xx=x+.063*u*ca,yy=y+.050*u*sa*(.70+.30*Math.abs(sa))+.006*u*ca;
        return [xx,yy,s*(depth(xx,yy)+.002+.020*Math.max(0,1-u*u))];
      }
      mesh(outer,'sense',grid(29,60,(u,v)=>{
        const a=v*TAU,col=C(0x141310).lerp(C(0x563c29),.76*soften((u-.46)/.30)*(1-soften((u-.84)/.15)));
        col.lerp(C(0xe4eef7),.87*Math.exp(-(((u*Math.cos(a)+.29*s)/.10)**2+((u*Math.sin(a)-.35)/.076)**2)));
        return [...eyeAt(Math.max(.00001,u),a),col];
      }),eyeMat);
      mesh(outer,'sense',grid(7,60,(u,v)=>{
        const a=v*TAU,p=eyeAt(1+u*.21,a),c=C(0x40372f).lerp(C(0x796956),soften(u));
        p[2]+=s*.0028*Math.sin(P*u);return [...p,c];
      }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.79}));
      mesh(outer,'sense',grid(21,48,(u,v)=>{
        const a=v*TAU,dx=u*Math.cos(a),dy=u*Math.sin(a),ex=-1.120+.100*dx+.043*dy,ey=.377+.130*dy+.009*dx;
        const innerFold=Math.exp(-(((dx+.43)/.16)**2+((dy+.05)/.64)**2));
        const concha=Math.exp(-(((dx+.22)/.32)**2+((dy+.18)/.38)**2));
        const earDepth=.041*Math.exp(-(((ex+1.132)/.081)**2+((ey-.365)/.090)**2));
        const ez=depth(ex,ey)-earDepth*.73+.008-.008*concha+.046*soften((u-.46)/.39)-.057*soften((u-.86)/.14)+.014*innerFold;
        const tt=C(0x51473c).lerp(C(0x786e5e),.14+.56*soften((u-.56)/.27)).lerp(C(0x655c51),soften((u-.85)/.15));
        tt.lerp(C(0x443a33),.72*concha).multiplyScalar(1+innerFold*.17);
        return [ex,ey,s*ez,tt];
      }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide}));
      for(let i=0;i<8;i++){const x=-1.938+.055*(i%3),y=.031+.021*Math.floor(i/3),z=depth(x,y);
        const dx=(i%3-1)*.094,h=(Math.floor(i/3)-1)*.078,w=.20+.13*rand();
        sweep(outer,'coat',whisk,[[x,y,s*(z-.005),.0018],[x+dx*.30,y+h*.56+.008,s*(z+w*.46),.0012],[x+dx,y+h-.012,s*(z+w),.00018]],12,5);
      }
      for(const front of [true,false]){
        const step=s<0?.095:-.044,x=(front?-.72:.91)+step,z=s*(front?.296:.339),ankle=x+(front?-.061:.083),foot=ankle-(front?.142:.182);
        sweep(outer,'feet',legMat,[[x,.02,z,.107,.153],[x+.035,-.14,z+s*.027,.136,.13],[ankle+.028,-.287,z+s*.036,.080,.092],[ankle,-.424,z+s*.033,.060,.066],[foot,-.467,z+s*.046,.078,.046]],31,13);
        for(let j=0;j<5;j++){const d=j-2,len=.125-.014*d*d,pz=z+s*(.046+d*.027),end=foot-len;
          sweep(outer,'feet',toeMat,[[foot+.061,-.464,pz,.034],[foot+.010,-.482,pz+s*.006*d,.023],[end,-.489,pz+s*.015*d,.016]],16,8);
          sweep(outer,'feet',nail,[[end+.016,-.486,pz+s*.015*d,.0135],[end-.020,-.493,pz+s*.018*d,.010],[end-.057,-.505,pz+s*.020*d,.002]],9,6);
        }
      }
    }
    sweep(outer,'coat',legMat,[[1.22,-.077,.025,.096],[1.465,-.121,.015,.072],[1.60,-.113,.018,.033],[1.68,-.102,.022,.006]],20,10);
    const milk=mat(0xd0b197),brain=mat(0xc3998d),bronchus=mat(0xc0b6a0),lung=mat(0xb77877),blood=mat(0xae6559),liver=mat(0x8b5148),kidney=mat(0x955b58),gut=mat(0xc5a184),urine=mat(0xd0b89a);
    for(const s of [-1,1]){
      sweep(inner,'nose',mat(0xb58476),[[-1.996,.083,s*.048,.017,.018],[-1.872,.118,s*.047,.028,.033],[-1.747,.160,s*.061,.047,.043],[-1.592,.203,s*.057,.051,.057],[-1.490,.239,s*.051,.025,.035]],29,12);
      for(let j=0;j<3;j++){
        const y=.129+j*.026;
        sweep(inner,'nose',milk,[[-1.835,y-.018,s*.044,.006],[-1.745,y,s*(.057+j*.007),.012],[-1.653,y+.018,s*.071,.014],[-1.573,y+.027,s*.046,.006]],13,7);
      }
      oval(inner,'brain',brain,[-1.480,.260,s*.060],[.093,.048,.049],.18);
      sweep(inner,'brain',brain,[[-1.443,.275,s*.052,.039,.051],[-1.342,.297,s*.076,.085,.093],[-1.230,.310,s*.083,.093,.104],[-1.131,.294,s*.066,.053,.071]],27,13);
      sweep(inner,'airway',bronchus,[[-.652,.158,0,.040],[-.556,.178,s*.070,.038],[-.447,.212,s*.124,.031]],15,9);
      sweep(inner,'lungs',lung,[[-.752,.157,s*.105,.034,.053],[-.663,.197,s*.161,.095,.136],[-.544,.217,s*.186,.126,.173],[-.437,.173,s*.195,.120,.124],[-.382,.155,s*.187,.073,.070]],26,15);
      sweep(inner,'lungs',lung,[[-.504,.259,s*.152,.059,.071],[-.391,.294,s*.179,.139,.178],[-.257,.264,s*.190,.142,.180],[-.164,.203,s*.197,.138,.133],[-.105,.146,s*.168,.082,.083]],27,16);
      const x=s>0?.74:.56;
      sweep(inner,'renal',kidney,[[x-.14,.347,s*.255,.033,.055],[x-.074,.369,s*.265,.083,.090],[x+.008,.374,s*.279,.084,.105],[x+.090,.348,s*.266,.075,.082],[x+.143,.320,s*.255,.027,.034]],27,13);
      sweep(inner,'renal',urine,[[x,.327,s*.207,.012],[x+.100,.275,s*.178,.015],[.937,.140,s*.130,.016],[1.047,.041,s*.090,.016],[1.107,-.031,s*.048,.014]],27,8);
    }
    const margin=[],marginPoint=(x,a)=>{const p=shell(x,a);p.y+=.008;p.z*=.88;return p;};
    for(let i=0;i<=20;i++){const t=i/20;margin.push(marginPoint(mix(-.96,1.36,t),1.76+.24*Math.sin(P*t)));}
    margin.push(V(1.46,.060,.214),V(1.50,.062,.099),V(1.51,.063,0),V(1.50,.062,-.099),V(1.46,.060,-.214));
    for(let i=20;i>=0;i--){const t=i/20;margin.push(marginPoint(mix(-.96,1.36,t),-1.76-.24*Math.sin(P*t)));}
    for(let i=1;i<17;i++){const t=i/17,a=mix(-1.76,1.76,t),x=-.96-.254*Math.sin(P*t);margin.push(marginPoint(x,a));}
    const rimCurve=new T.CatmullRomCurve3(margin,true),rimSegments=152,rimFrame=rimCurve.computeFrenetFrames(rimSegments,true);
    mesh(inner,'muscle',grid(rimSegments,18,(u,v)=>{
      const i=Math.round(u*rimSegments),a=v*TAU,p=rimCurve.getPointAt(u),g=.82+.18*soften((p.x+.82)/.38);
      p.addScaledVector(rimFrame.normals[i],.053*g*Math.cos(a)).addScaledVector(rimFrame.binormals[i],.042*g*Math.sin(a));
      const c=C(0xa76d63).multiplyScalar(.96+.06*Math.cos(a*9+.4*Math.sin(u*TAU*3)));return [...p.toArray(),c];
    },true),mat(0xffffff,{vertexColors:true,side:T.DoubleSide}));
    oval(inner,'brain',milk,[-1.104,.282,0],[.079,.077,.093]);for(let j=0;j<5;j++){
      const x=-1.151+j*.023,r=Math.sqrt(Math.max(.01,1-((x+1.104)/.08)**2));
      sweep(inner,'brain',brain,[[x,.279,-.09*r,.005],[x,.277+.057*r,-.045*r,.005],[x,.282+.077*r,0,.005],[x,.277+.057*r,.045*r,.005],[x,.279,.09*r,.005]],12,6);}
    sweep(inner,'brain',milk,[[-1.217,.232,0,.070],[-1.131,.211,0,.064],[-1.03,.210,0,.052],[-.910,.22,0,.037]],24,11);
    sweep(inner,'airway',bronchus,[[-1.464,.096,0,.035],[-1.271,.115,0,.042],[-1.03,.130,0,.042],[-.815,.144,0,.043],[-.640,.159,0,.038]],32,11);
    for(let j=0;j<9;j++){const t=j/8,x=mix(-1.24,-.71,t),y=mix(.115,.154,t);sweep(inner,'airway',milk,[[x,y+.005,-.040,.003],[x,y-.032,-.025,.005],[x,y-.039,0,.006],[x,y-.032,.025,.005],[x,y+.005,.040,.003]],11,5);}
    sweep(inner,'lungs',lung,[[-.48,.132,-.076,.026],[-.348,.097,-.064,.081,.073],[-.237,.080,-.035,.069,.047],[-.188,.077,-.007,.022]],19,11);
    sweep(inner,'heart',mat(0xa4554f),[[-.697,.135,0,.055,.047],[-.615,.102,.006,.126,.127],[-.526,.042,.022,.141,.139],[-.428,-.038,.049,.079,.087],[-.373,-.102,.063,.009]],29,17);
    sweep(inner,'heart',blood,[[-.590,.12,.050,.040],[-.648,.219,.025,.052],[-.579,.269,-.035,.046],[-.436,.275,-.057,.034],[-.293,.286,-.055,.026]],21,9);
    for(const [z,x,k] of [[-.210,-.115,.90],[-.073,-.063,1.0],[.092,-.051,1.0],[.226,.007,.79]]){
      sweep(inner,'liver',liver,[[x-.132,.230,z*.76,.050,.070],[x-.071,.177,z,.111*k,.181*k],[x+.018,.101,z,.128*k,.19*k],[x+.100,.034,z*.96,.102*k,.141*k],[x+.174,-.043,z*.87,.020,.027]],30,13);
    }
    oval(inner,'liver',mat(0x78855a),[.046,-.024,-.126],[.071,.039,.034],-.22);
    const stomach=mat(0xce9e86);
    sweep(inner,'stomach',mat(0xbd9383),[[-1.634,.123,0,.025],[-1.417,.163,-.014,.034],[-1.163,.184,-.017,.036],[-.884,.207,-.022,.038],[-.628,.225,-.025,.039],[-.347,.254,.005,.041],[-.084,.248,.098,.045],[.083,.187,.168,.058]],46,11);
    sweep(inner,'stomach',stomach,[[.060,.190,.145,.050,.058],[.142,.176,.205,.112,.123],[.220,.102,.239,.152,.139],[.292,.018,.203,.127,.104],[.289,-.027,.107,.065,.054],[.253,-.034,.024,.039,.038]],34,16);
    sweep(inner,'spleen',mat(0x8b626a),[[.100,.182,.321,.017,.029],[.163,.130,.351,.033,.073],[.247,.062,.359,.041,.082],[.337,.005,.320,.027,.057],[.385,-.02,.286,.011,.021]],24,11);
    const bowel=[[.253,-.034,.024,.042],[.377,-.076,-.074,.045],[.257,-.106,-.198,.041],[.168,-.041,-.226,.043],[.245,.028,-.196,.042]];
    for(let j=0;j<=65;j++){const t=j/65,a=t*P*9.5;bowel.push([.310+.652*t+.091*Math.sin(a),.029+.124*Math.sin(a*.61),.005+.218*Math.cos(a),.044]);}
    bowel.push([1.046,.153,.053,.047],[1.118,.191,.013,.051],[1.258,.166,.006,.043],[1.380,.118,.003,.038],[1.457,.025,0,.030],[1.497,shell(1.497,P).y+.006,0,.019]);
    sweep(inner,'gut',gut,bowel,195,10);
    sweep(inner,'bladder',urine,[[.974,-.014,0,.019,.024],[1.041,-.031,0,.084,.068],[1.149,-.055,0,.091,.061],[1.226,-.071,0,.050,.039],[1.309,-.082,0,.019,.014],[1.354,-.095,0,.014,.011],[1.393,-.111,0,.010,.008]],35,13);
    const ovaryMat=mat(0xc0a17d),follicleMat=mat(0xd2b893),ductMat=mat(0xc5a390);
    const hornPaths=[];
    for(const s of [-1,1]){
      const x=s>0?.929:.754,y=.294,z=s*.275;
      oval(inner,'ovaries',ovaryMat,[x,y,z],[.049,.032,.038],-.19);
      for(const [dx,dy,r] of [[-.026,.011,.010],[.002,.021,.008],[.024,.010,.012]]){
        oval(inner,'ovaries',follicleMat,[x+dx,y+dy,z+s*.025],[r,r,r*.80]);
      }
      // The bursa encloses the gonad in the specimen; the near wall is opened here.
      mesh(inner,'ovaries',grid(24,32,(u,v)=>{
        const a=P*u,p=mix(.76,5.52,v),sa=Math.sin(a);
        const color=C(0xc6b192).lerp(C(0xe1c9a3),.28+.16*Math.sin(p*4+a*3));
        return [x-.055*Math.cos(a),y+.041*sa*Math.cos(p),z+s*.045*sa*Math.sin(p),color];
      }),mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.76}));
      sweep(inner,'ovaries',ductMat,[[x-.035,y+.019,z+s*.028,.012,.009],[x-.054,y+.018,z+s*.044,.011],[x-.062,y-.005,z+s*.057,.008],[x-.044,y-.014,z+s*.063,.009],[x-.046,y-.032,z+s*.057,.009],[x-.019,y-.057,z+s*.058,.012]],25,9);
      // The oviduct arrives at the lateral wall of the uterine horn. The
      // uterine horns have blind cranial tips and a short shared caudal lumen.
      const begin=x-.073;
      hornPaths.push([[begin,.228,s*.319,.017],[x-.036,.226,s*.331,.025],[x+.015,.222,s*.333,.032],[x+.081,.198,s*.311,.033],[x+.125,.165,s*.260,.031],[x+.69*(1.12-x),.146,s*.201,.032],[1.070,.135,s*.150,.031],[1.098,.112,s*.099,.032],[1.120,.089,s*.049,.035],[1.132,.083,0,.038]]);
    }
    hornPaths.push([[1.131,.084,0,.035],[1.145,.079,0,.035],[1.160,.074,0,.030]]);
    // Sample the union of three outer tubes and their connected lumina. This
    // produces a genuine opening at the junction rather than three capped tubes.
    const segments=[];
    for(const path of hornPaths){
      const curve=new T.CatmullRomCurve3(path.map(p=>V(...p.slice(0,3)))),steps=path.length*3;
      let prev=curve.getPoint(0),r0=path[0][3];
      for(let j=1;j<=steps;j++){
        const t=j/steps,f=t*(path.length-1),i=Math.min(path.length-2,Math.floor(f)),r=mix(path[i][3],path[i+1][3],f-i),p=curve.getPoint(t),d=p.clone().sub(prev);
        d.y*=1.20;
        segments.push({p:prev,d,rr:r0,dr:r-r0,l2:d.lengthSq(),xmin:Math.min(prev.x,p.x)-.052,xmax:Math.max(prev.x,p.x)+.052});
        prev=p;r0=r;
      }
    }
    const nx=78,ny=42,nz=119,lo=V(.620,.015,-.398),dx=.605/(nx-1),dy=.275/(ny-1),dz=.796/(nz-1),plane=nx*ny,count=plane*nz;
    const scalar=new Float32Array(count),lining=new Uint8Array(count);
    const slices=Array.from({length:nx},(_,i)=>{const x=lo.x+i*dx;return segments.filter(q=>x>=q.xmin-dx&&x<=q.xmax+dx);});
    function wallDistance(x,y,z,local,index=-1){
        let skin=.18,lumen=.18;
        for(const q of local){
          const px=x-q.p.x,py=(y-q.p.y)*1.20,pz=z-q.p.z,t=clip((px*q.d.x+py*q.d.y+pz*q.d.z)/q.l2);
          const radius=q.rr+t*q.dr,rad=Math.sqrt((px-t*q.d.x)**2+(py-t*q.d.y)**2+(pz-t*q.d.z)**2);
          skin=Math.min(skin,rad-radius);lumen=Math.min(lumen,rad-radius*.53);
        }
        // The outgoing cervical lumen continues through the end of the uterine wall.
        if(x>1.148&&x<1.199)lumen=Math.min(lumen,Math.hypot((y-(.074-(x-1.16)*.30))*1.20,z)-.017);
        if(index>=0)lining[index]=-lumen>skin?1:0;
        return Math.max(skin,-lumen,x-1.170);
    }
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){
      const index=i+j*nx+k*plane;
      scalar[index]=wallDistance(lo.x+i*dx,lo.y+dy*j,lo.z+dz*k,slices[i],index);
    }
    const coordinates=[],normal=[],tint=[],indices=[],edges=new Map();
    function lattice(i){return V(lo.x+(i%nx)*dx,lo.y+(Math.floor(i/nx)%ny)*dy,lo.z+Math.floor(i/plane)*dz);}
    function wallNormal(p){
      const g=.00055,{x,y,z}=p,local=slices[Math.round((x-lo.x)/dx)];
      return V(wallDistance(x+g,y,z,local)-wallDistance(x-g,y,z,local),wallDistance(x,y+g,z,local)-wallDistance(x,y-g,z,local),wallDistance(x,y,z+g,local)-wallDistance(x,y,z-g,local)).normalize();
    }
    function crossEdge(a,b){
      if(a>b)[a,b]=[b,a];const key=a*count+b,old=edges.get(key);if(old!==undefined)return old;
      const w=scalar[a]/(scalar[a]-scalar[b]),p=lattice(a).lerp(lattice(b),w),n=wallNormal(p),index=coordinates.length/3;
      const color=C(0xb97b73).lerp(C(0xd4a199),mix(lining[a],lining[b],w)).multiplyScalar(.99+.018*Math.sin(p.x*117+p.z*31));
      coordinates.push(...p.toArray());normal.push(...n.toArray());tint.push(...color.toArray());edges.set(key,index);return index;
    }
    function triangle(a,b,c){
      const p=V(0,0,0).fromArray(coordinates,a*3),q=V(0,0,0).fromArray(coordinates,b*3),r=V(0,0,0).fromArray(coordinates,c*3);
      const v=q.sub(p).cross(r.sub(p));if(v.lengthSq()<1e-18)return;
      if(v.dot(V(0,0,0).fromArray(normal,a*3))<0)indices.push(a,c,b);else indices.push(a,b,c);
    }
    const offsets=[0,1,nx,nx+1,plane,plane+1,plane+nx,plane+nx+1],tetra=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
    for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
      const base=i+j*nx+k*plane,sign=scalar[base]<0;
      if(offsets.every(o=>(scalar[base+o]<0)===sign))continue;
      for(const tet of tetra){
        const inside=[],out=[];
        for(const v of tet){const k=base+offsets[v];(scalar[k]<0?inside:out).push(k);}
        if(!inside.length||!out.length)continue;
        if(inside.length===2){
          const a=crossEdge(inside[0],out[0]),b=crossEdge(inside[0],out[1]),c=crossEdge(inside[1],out[0]),d=crossEdge(inside[1],out[1]);
          triangle(a,b,c);triangle(c,b,d);
        }else{
          const [single,many]=inside.length===1?[inside,out]:[out,inside];triangle(...many.map(v=>crossEdge(single[0],v)));
        }
      }
    }
    // A wall thinner than a grid diagonal can leave sub-voxel isosurface
    // islands at the rim. The anatomical wall is one connected surface.
    const roots=Array.from({length:coordinates.length/3},(_,i)=>i);
    function representative(i){while(i!==roots[i]){roots[i]=roots[roots[i]];i=roots[i];}return i;}
    for(let i=0;i<indices.length;i+=3){
      const r=representative(indices[i]);roots[representative(indices[i+1])]=r;roots[representative(indices[i+2])]=r;
    }
    const sizes=new Map();
    for(let i=0;i<indices.length;i+=3){const r=representative(indices[i]);sizes.set(r,(sizes.get(r)||0)+1);}
    let main=null;for(const [r,n] of sizes)if(main===null||n>sizes.get(main))main=r;
    const wallFaces=[];for(let i=0;i<indices.length;i+=3)if(representative(indices[i])===main)wallFaces.push(indices[i],indices[i+1],indices[i+2]);
    const uterineWall=new T.BufferGeometry();
    for(const [name,values] of [['position',coordinates],['normal',normal],['color',tint]])uterineWall.setAttribute(name,new T.Float32BufferAttribute(values,3));
    uterineWall.setIndex(wallFaces);mesh(inner,'uterus',uterineWall,mat(0xffffff,{vertexColors:true,roughness:.77}));
    // The pelvic tract runs between the rectum and bladder. The inner and
    // outer mucosal contours are joined at the lips of the two open ends.
    const outletX=1.426,outletY=shell(outletX,P).y;
    const tract=[[1.159,.074,0,.026,.023],[1.185,.063,0,.034,.026],[1.209,.051,0,.030,.022],[1.231,.042,0,.040,.024],[1.265,.019,0,.044,.023],[1.306,-.012,0,.041,.022],[1.342,-.050,0,.036,.020],[1.376,-.086,0,.029,.018],[1.400,-.119,0,.023,.016],[outletX,outletY+.002,0,.018,.010]];
    const canal=new T.CatmullRomCurve3(tract.map(p=>V(...p.slice(0,3)))),steps=50,sides=20,pos=[],colors=[],faces=[];
    const walls=[C(0xb68d82),C(0xd7afa2)];
    for(let layer=0;layer<2;layer++)for(let j=0;j<=steps;j++){
      const u=j/steps,f=u*(tract.length-1),h=Math.min(tract.length-2,Math.floor(f)),t=f-h,p=canal.getPoint(u),dir=canal.getTangent(u),radial=V(0,0,1),across=dir.clone().cross(radial).normalize();
      const rw=mix(tract[h][3],tract[h+1][3],t),rh=mix(tract[h][4],tract[h+1][4],t);
      for(let k=0;k<sides;k++){
        const a=k/sides*TAU,scale=layer?(.57-.06*Math.cos(6*a)*Math.min(1,u*5)) : 1;
        const pt=p.clone().addScaledVector(radial,rw*scale*Math.cos(a)).addScaledVector(across,rh*scale*Math.sin(a));
        const shade=walls[layer].clone().multiplyScalar((.995+.028*Math.cos(a*6+u*2))*(1-.14*soften((.27-u)/.15)));
        pos.push(...pt.toArray());colors.push(...shade.toArray());
      }
    }
    const slab=(steps+1)*sides;
    for(let j=0;j<=steps;j++)for(let k=0;k<sides;k++){
      const a=j*sides+k,b=j*sides+(k+1)%sides;
      if(j<steps){faces.push(a,b,a+sides,b,b+sides,a+sides,a+slab,a+sides+slab,b+slab,b+slab,a+sides+slab,b+sides+slab);}
      if(j===0)faces.push(a,a+slab,b,b,a+slab,b+slab);
      if(j===steps)faces.push(a,b,a+slab,b,b+slab,a+slab);
    }
    const passage=new T.BufferGeometry();passage.setAttribute('position',new T.Float32BufferAttribute(pos,3));passage.setAttribute('color',new T.Float32BufferAttribute(colors,3));passage.setIndex(faces);passage.computeVertexNormals();
    mesh(inner,'vagina',passage,mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.77}));
    return {outer,inner,center:[-.08,.27,0],radius:2.1};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.hedgehog={
    name:"欧洲刺猬",
    latin:"Erinaceus europaeus",
    category:"脊索动物 · 哺乳纲",
    habitat:"欧洲的树篱、草地边缘、庭院和落叶层，夜间在地面觅食。",
    summary:"从尖吻后的嗅球向后看，短圆耳旁开始出现带棕色环带的背刺。切入体内可追踪胸中的气道、腹内的单胃和连续盘绕的无盲肠肠道。",
    note:"本模型呈现成年、非妊娠雌性欧洲刺猬。两侧子宫角的汇合腔、单个子宫颈及外阴相对于肛门的位置依据本物种解剖图绘制。管腔略有放大，卵巢囊局部敞开。阴道末端和尿道开口仅示相对位置，附属腺未逐一绘制。背刺密度、环肌和肠长也作了教学简化。",
    view:{"azimuth":-0.39,"elevation":0.24},
    sources:[{"title":"索邦大学 SorbonNum · 欧洲刺猬全身摄影测量","url":"https://sketchfab.com/3d-models/erinaceus-europaeus-ed2d71f60a4649afaee2ab01ce61e8a7"},{"title":"The Watt Institution · 刺猬亚科全身装架标本","url":"https://sketchfab.com/3d-models/hedgehog-erinaceinae-6d05b26e7a974c4cb1a0542cc7d97ea0"},{"title":"密歇根大学 ADW · 欧洲刺猬的被毛、背刺和五趾足","url":"https://animaldiversity.org/accounts/Erinaceus_europaeus/"},{"title":"LafeberVet · 欧洲刺猬、背刺与卷曲肌","url":"https://lafeber.com/vet/basic-information-sheet-european-hedgehog/"},{"title":"欧洲刺猬鼻腔与感觉结构的解剖学研究","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC12535753/"},{"title":"欧洲刺猬肺叶的肉眼解剖","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10804698/"},{"title":"刺猬消化道的比较解剖与组织学","url":"https://doi.org/10.1111/1749-4877.70219"},{"title":"Pfäffle · 欧洲刺猬生殖解剖，图15、16B（据 Reeve）","url":"https://publikationen.bibliothek.kit.edu/1000020384/1500126#page=50"},{"title":"Deanesly · 欧洲刺猬雌性生殖周期","url":"https://doi.org/10.1098/rstb.1934.0006"}],
    parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();

