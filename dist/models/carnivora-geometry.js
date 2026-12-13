/* Shared procedural sculpting tools and teaching anatomy for the domestic cat and beagle. */
(() => {
  'use strict';
  const records=[
    ['coat','被毛','体表'],['ears','耳廓','感觉'],['eyes','眼','感觉'],['muzzle','鼻镜和吻部','感觉'],['feet','趾掌','运动'],['tail','尾','运动'],
    ['brain','脑和嗅球','神经','颅腔内。左右大脑半球前端连嗅球，后方接小脑和脑干。','整合感觉信息，协调运动和行为。嗅球参与处理气味信号。','从背侧看中央纵裂与成对嗅球，再观察有横叶的小脑。'],
    ['upperTeeth','上颌齿列','口腔'],['lowerTeeth','下颌齿列','口腔'],['canines','犬齿','口腔'],['tongue','舌','消化'],['airway','喉、气管和支气管','呼吸','喉在舌根后方，气管沿颈部腹侧进入胸腔，再分成左右主支气管。','使气体往返于上呼吸道和肺。气管软骨支撑管壁。','追踪浅色气管环至分叉，辨认在其背面通过的食管。'],
    ['lungs','肺与肺叶','呼吸','左右肺分别占据胸腔两侧。肺底贴近膈，心脏位于两肺之间。','肺中细小气腔与毛细血管之间交换氧和二氧化碳。','左前叶有前、后两部，另有左后叶。右侧有前、中、后叶及贴近中线的小副叶。'],
    ['heart','心脏与大血管','循环','胸腔两肺之间，心尖指向腹尾侧并略偏左。','心脏将血液分别泵入肺循环和体循环。','由心底追踪主动脉弓、肺动脉干，再寻找渐细的心尖。'],
    ['ribs','肋骨与胸骨','骨骼','胸椎两侧有十三对肋骨，腹侧前部与胸骨相连。','保护心肺，并随呼吸运动改变胸腔容积。','从上方数成对肋弓，观察尾端数对长短及末端位置的变化。'],
    ['diaphragm','膈','呼吸与肌肉','胸腹腔交界，呈向头端隆起的穹隆，肝在其腹腔面。','收缩使胸腔容积增大，帮助吸气。','转到侧面比较肺底、膈与肝脏的相对位置。'],
    ['liver','肝和胆囊','消化','位于膈尾侧的前腹部，多叶环绕大血管，胆囊附于右侧肝叶之间。','肝代谢营养、分泌胆汁；胆囊储存并浓缩胆汁。','比较大小、走向不同的肝叶，再在右腹面寻找绿色胆囊。'],
    ['stomach','食管和胃','消化','食管沿气管背侧穿膈，在左前腹与胃相接，幽门转向右侧十二指肠。','食管输送食团，单胃储存、混合食物并开始消化。','沿食管追至贲门，绕过胃底与胃体后找到变窄的幽门。'],
    ['pancreas','胰','消化与内分泌','胰体在胃幽门附近，胰右叶沿十二指肠下行，左叶伸向胃后方。','分泌消化酶，并产生胰岛素等调节血糖的激素。','由十二指肠内侧寻找细长右叶，沿胰体转向左叶。'],
    ['smallgut','小肠','消化','自右侧幽门开始，经十二指肠、盘曲的空肠，最后以回肠接入大肠。','完成消化并吸收多数营养物质。','先找较固定的十二指肠，再追踪腹部中央的代表性肠袢。'],
    ['caecum','盲肠','消化'],['colon','结肠和直肠','消化','短升结肠在右侧，横结肠转至左侧，降结肠向尾侧接入骨盆内的直肠。','回收水和电解质，运送并暂存粪便。','从盲肠附近的起点追踪到背侧较直的末段。'],
    ['spleen','脾','免疫与循环','狭长扁平，沿胃大弯位于左侧腹壁内。','过滤血液并参与免疫反应。','从左侧观察沿胃边缘延伸、尾端较宽的深紫红色器官。'],
    ['kidneys','双肾','泌尿'],['bladder','输尿管、膀胱和尿道','泌尿','左右输尿管从肾门向尾侧进入膀胱，膀胱颈接尿道，位于生殖道腹侧。','输尿管运输尿液，膀胱暂存尿液，尿道在排尿时将尿液导出。','由两侧细管向后找到梨形膀胱，再比较尿道、阴道与直肠的上下位置。'],
    ['ovaries','卵巢和输卵管','生殖','每侧卵巢在同侧肾尾端附近，短而迂曲的输卵管绕至子宫角前端。','产生卵母细胞和性激素。输卵管接纳卵母细胞。','从背侧找到成对卵巢，再看卵巢旁较细的弯曲管道。'],
    ['uterus','子宫和阴道','生殖','左右子宫角向后汇成短子宫体，接续子宫颈与阴道，阴道在膀胱、尿道背侧和直肠腹侧。','子宫容纳并支持发育中的胚胎，阴道通向生殖道外口。','由两侧子宫角向后寻找共同管段，比较骨盆内的三条通道。']
  ];
  const generalSources=[['世界小动物兽医师协会 · 犬猫齿式、牙齿排列与咬合','https://doi.org/10.1111/jsap.13132'],['兽医比较眼解剖 · 眼裂、眼睑和角膜','https://pmc.ncbi.nlm.nih.gov/articles/PMC7170210/'],['明尼苏达大学 · 犬猫胸腔和肺叶解剖','https://vanat.ahc.umn.edu/carnLabs/Lab11/Lab11.html'],['明尼苏达大学 · 犬猫腹部脏器','https://vanat.ahc.umn.edu/carnLabs/Lab16/Lab16.html'],['明尼苏达大学 · 犬猫腹腔与泌尿生殖器官','https://vanat.ahc.umn.edu/carnLabs/Lab17/Lab17.html']];
  function specimen(form,meta,overrides,sources){
    const parts=records.map(([id,name,system,location,role,observe])=>{
      if(overrides[id])[name,location,role,observe]=overrides[id];
      return {id,name,system,location,role,observe};
    });
    const feline=form.id==='cat',mouthView=feline?{center:[-1.253,.495,.171],width:.80,height:.58,yaw:-.45,pitch:.02}:{center:[-1.469,.462,.191],width:1.06,height:.73,yaw:-.54,pitch:.015};
    const oralViews={upperTeeth:{...mouthView,pitch:-.24,yaw:mouthView.yaw-.11,hint:'观察上颌切齿及侧后方的前臼齿。'},lowerTeeth:{...mouthView,pitch:.28,yaw:mouthView.yaw-.18,hint:'观察下颌牙弓、内侧舌面和裂齿。'},canines:{...mouthView,pitch:.025,yaw:mouthView.yaw+.04},tongue:{...mouthView,pitch:.22,yaw:mouthView.yaw-.22}};
    return {...meta,view:form.view,mouthView,oralViews,oralParts:['upperTeeth','lowerTeeth','canines','tongue'],sources:[...sources,...generalSources].map(([title,url])=>({title,url})),parts,build:T=>build(T,form)};
  }
  function build(T,F){
    const cat=F.id==='cat',O=new T.Group(),I=new T.Group(),pi=Math.PI,TAU=pi*2;
    const vec=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
    const smooth=(x)=>{x=cl(x);return x*x*(3-2*x);}, mixd=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
    const cos=Math.cos(F.head[3]),sin=Math.sin(F.head[3]);
    const head=(x,y,z)=>[F.head[0]+cos*x+sin*z,F.head[1]+y,F.head[2]-sin*x+cos*z];
    function fromHead(x,y,z){const dx=x-F.head[0],dz=z-F.head[2];return [dx*cos-dz*sin,y-F.head[1],dx*sin+dz*cos];}
    function stations(A,x){
      let j=0;while(j<A.length-2 && A[j+1][0]<x)j++;
      const l=A[j],r=A[j+1],t=cl((x-l[0])/(r[0]-l[0])),s=t*t*(3-2*t);
      return [lerp(l[1],r[1],t),lerp(l[2],r[2],.65*t+.35*s),lerp(l[3],r[3],.65*t+.35*s)];
    }
    function lut(A){const a=A[0][0],b=A[A.length-1][0],n=700,data=Array.from({length:n},(_,i)=>stations(A,lerp(a,b,i/(n-1))));return x=>data[Math.round(cl((x-a)/(b-a))*(n-1))];}
    const trunk=lut(F.trunk),skull=lut(F.skull);
    function hside(x,y){const [c,h,w]=skull(x);return w*Math.sqrt(Math.max(.008,1-((y-c)/h)**2));}
    const anatomical=(x,h,w)=>{const [cy,ry,rz]=trunk(x);return [x,cy+h*ry,w*rz];};
    function material(color,extra={}){return new T.MeshStandardMaterial({color,roughness:.70,side:T.DoubleSide,...extra});}
    const mats=new Map();function M(c){if(!mats.has(c))mats.set(c,material(c));return mats.get(c);}
    function obj(g,id,geometry,m){const mesh=new T.Mesh(geometry,m);mesh.userData.part=id;g.add(mesh);return mesh;}
    function oval(g,id,c,p,s,tilt=0){const o=obj(g,id,new T.SphereGeometry(1,28,18),typeof c==='string'?M(c):c);o.position.set(...p);o.scale.set(...s);o.rotation.z=tilt;return o;}
    const localOval=(g,id,c,p,s,tilt=0)=>{const o=oval(g,id,c,head(...p),s,0);o.rotation.y=F.head[3];o.rotation.z=tilt;return o;};
    function grid(n,m,fn){
      const positions=[],uv=[],colors=[],indices=[];
      for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const p=fn(i/n,j/m);positions.push(...p.slice(0,3));uv.push(i/n,j/m);if(p[3])colors.push(p[3].r,p[3].g,p[3].b);if(i<n&&j<m){const a=i*(m+1)+j;indices.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1);}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g;
    }
    function sweep(g,id,c,pts,n=28,m=12,paint=null){
      const curve=new T.CatmullRomCurve3(pts.map(a=>vec(...a.slice(0,3))),false,'centripetal'),centers=[],frames=[],rs=[];
      for(let i=0;i<=n;i++){
        const u=i/n,p=curve.getPoint(u),d=curve.getTangent(Math.max(.0001,Math.min(.9999,u))).normalize();
        const x=vec(0,0,1).addScaledVector(d,-d.z);if(x.lengthSq()<.04)x.set(0,1,0).addScaledVector(d,-d.y);x.normalize();
        const y=vec().crossVectors(d,x).normalize(),t=u*(pts.length-1),k=Math.min(pts.length-2,Math.floor(t)),f=t-k;
        centers.push(p);frames.push([x,y]);rs.push([lerp(pts[k][3],pts[k+1][3],f),lerp(pts[k][4]??pts[k][3],pts[k+1][4]??pts[k+1][3],f)]);
      }
      const geo=grid(n,m,(u,v)=>{const j=Math.round(u*n),p=centers[j].clone(),a=TAU*v;p.addScaledVector(frames[j][0],rs[j][0]*Math.cos(a)).addScaledVector(frames[j][1],rs[j][1]*Math.sin(a));return paint?[p.x,p.y,p.z,paint(u,v,p)]:[p.x,p.y,p.z];});
      return obj(g,id,geo,paint?material('#ffffff',{vertexColors:true}):typeof c==='string'?M(c):c);
    }
    function tubes(g,id,c,paths,rad=.006,sides=6){
      const p=[],ind=[];
      paths.forEach(path=>{const raw=path.map(k=>vec(...k.slice(0,3)));const curve=new T.CatmullRomCurve3(raw,false,'centripetal'),N=Math.max(6,(path.length-1)*4),f=curve.computeFrenetFrames(N,false),off=p.length/3;
        for(let i=0;i<=N;i++){const t=i/N,o=curve.getPointAt(t),r=typeof rad==='function'?rad(t):rad;for(let k=0;k<sides;k++){const a=k*TAU/sides,q=o.clone().addScaledVector(f.normals[i],Math.cos(a)*r).addScaledVector(f.binormals[i],Math.sin(a)*r);p.push(q.x,q.y,q.z);if(i<N){const a0=off+i*sides+k,b=off+i*sides+(k+1)%sides;ind.push(a0,b,a0+sides,b,b+sides,a0+sides);}}}
      });const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(p,3));g0.setIndex(ind);g0.computeVertexNormals();return obj(g,id,g0,M(c));
    }
    const paws=[],segments=[];let limbID=0;
    function limb(path,isNeck=false){
      const index=limbID++,centerline=new T.CatmullRomCurve3(path.map(p=>vec(...p.slice(0,3))),false,'centripetal');
      const intermediate=path.flatMap((node,i)=>{
        if(i===path.length-1)return [node];
        const middle=centerline.getPoint((i+.5)/(path.length-1));
        return [node,[...middle.toArray(),(node[3]+path[i+1][3])*.5,(node[4]+path[i+1][4])*.5]];
      });
      for(let k=1;k<intermediate.length;k++){
      const a=intermediate[k-1],b=intermediate[k],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],q=1/(dx*dx+dy*dy+dz*dz);
      segments.push({a,b,dx,dy,dz,q,index,minX:Math.min(a[0],b[0])-Math.max(a[3],b[3])-.13,maxX:Math.max(a[0],b[0])+Math.max(a[3],b[3])+.13,minY:Math.min(a[1],b[1])-Math.max(a[3],b[3])-.12,maxY:Math.max(a[1],b[1])+Math.max(a[3],b[3])+.12,k:isNeck?.14:.065});
    }}
    limb(F.neck,true);
    for(const [side,s] of [1,-1].entries())for(const [index,key] of ['front','hind'].entries()){
      const A=F.legs[key],leg=A.map((a,i)=>[a[0]+F.steps[index][side]*smooth(i/(A.length-1)),a[1],a[2]*s,a[3],a[4]]);limb(leg);
      const end=leg[leg.length-1];paws.push([end[0]-.042,F.footY,end[2],s,index]);
    }
    function ell(x,y,z,rx,ry,rz){const k=Math.sqrt((x/rx)**2+(y/ry)**2+(z/rz)**2);return (k-1)*Math.min(rx,ry,rz);}
    function profile(x,y,z,rows,table){const lo=rows[0][0],hi=rows[rows.length-1][0];if(x<lo)return Math.hypot(x-lo,y-rows[0][1],z)-.013;if(x>hi)return Math.hypot(x-hi,y-rows[rows.length-1][1],z)-.013;const p=table(x);return (Math.sqrt(((y-p[0])/p[1])**2+(z/p[2])**2)-1)*Math.min(p[1],p[2]);}
    const oralOrigin=cat?-.192:-.323,oralAngle=cat?1.77:2.02;
    const lipHeights=cat?[-.099,-.111,-.124,-.121,-.104,-.090]:[-.148,-.154,-.165,-.171,-.166,-.157];
    function oralLevel(theta){
      const f=cl(Math.abs(theta)/oralAngle)*(lipHeights.length-1),i=Math.min(lipHeights.length-2,Math.floor(f)),t=f-i;
      return lerp(lipHeights[i],lipHeights[i+1],smooth(t));
    }
    function muzzleField(lx,ly,lz){
      // Recess the original ventral envelope so that the upper lip can overhang a distinct, narrower mandible.
      const mask=smooth((-.065-lx)*7)*smooth((.038-ly)*9),widthZ=lz*(1+(cat?.105:.15)*mask);
      let h=profile(lx,ly+mask*(cat?-.006:-.009),widthZ,F.skull,skull);
      if(lx>-.053||ly>.045||ly<-.33)return h;
      const az=Math.abs(lz);
      if(cat){
        h=mixd(h,ell(lx+.311,ly+.057,az-.084,.094,.069,.087),.021);
        h=mixd(h,ell(lx+.349,ly+.060,az-.045,.049,.045,.055),.019);
        h=mixd(h,ell(lx+.263,ly+.112,lz,.100,.048,.095),.023);
        h=mixd(h,ell(lx+.312,ly+.123,lz,.051,.038,.069),.022);
        h=mixd(h,ell(lx+.190,ly+.114,lz,.107,.052,.107),.026);
      }else{
        h=mixd(h,ell(lx+.495,ly+.101,az-.103,.182,.068,.076),.024);
        h=mixd(h,ell(lx+.343,ly+.104,az-.134,.132,.072,.058),.024);
        h=mixd(h,ell(lx+.593,ly+.101,az-.064,.087,.063,.079),.023);
        h=mixd(h,ell(lx+.478,ly+.139,lz,.179,.069,.122),.021);
        h=mixd(h,ell(lx+.583,ly+.147,lz,.081,.056,.089),.023);
        h=mixd(h,ell(lx+.320,ly+.127,lz,.151,.070,.135),.030);
      }
      const ang=Math.abs(Math.atan2(lz,oralOrigin-lx));
      if(ang<oralAngle+.10){
        const delta=ly-oralLevel(ang),wa=1-smooth((ang-oralAngle+.045)/.14);
        h+=(cat?.0055:.009)*Math.exp(-((delta/(cat?.016:.019))**2))*wa;
        if(lx<oralOrigin-.10&&delta>-.008){
          const groove=Math.exp(-((lz/(cat?.013:.016))**2))*smooth((delta+.009)/.015)*smooth((.004-ly)/.032);
          h+=(cat?.010:.014)*groove;
        }
      }
      return h;
    }
    function field(x,y,z){
      let d=profile(x,y,z,F.trunk,trunk);
      // Model the shoulder blade and muscular thigh in the skin field so their
      // planes continue across the limb roots on both flanks.
      if(x>-.98&&x<1.10&&y>-.25&&y<.62&&Math.abs(z)>.10){
        const ridge=(cx,cy,rx,ry,slope)=>Math.exp(-(((x-cx)/rx)**2+((y-cy-slope*(x-cx))/ry)**2));
        const relief=(cat?.038:.052)*ridge(-.66,.21,.22,.13,1.22)
          +(cat?.029:.044)*ridge(.73,.14,.27,.19,.92)-.018*ridge(.48,.12,.20,.075,1.05);
        const deltoid=ridge(-.618,.084,.106,.175,-1.04);
        const thigh=ridge(.60,.006,.14,.154,1.63),knee=ridge(.47,-.097,.112,.087,-.38);
        const taper=smooth((y+.25)/.125)*smooth((.62-y)/.124);
        d-=(relief+(.012*deltoid+.016*thigh-.009*knee)*(cat?.80:1))*taper*smooth((Math.abs(z)-.10)/.14);
      }
      if(x<-.64&&y>.28){const dx=x-F.head[0],dz=z-F.head[2],lx=dx*cos-dz*sin,ly=y-F.head[1],lz=dx*sin+dz*cos;let h=lx<-.053&&ly<.046?muzzleField(lx,ly,lz):profile(lx,ly,lz,F.skull,skull);
        const [ex,ey,ew,eh]=F.eye;
        if(cat&&Math.abs(lz)>.095){
          // The arch flares below the orbit and runs backwards into the cheek.
          const cheek=Math.exp(-(((lx+.081)/.157)**2+((ly+.035-.16*lx)/.056)**2));
          const temple=Math.exp(-(((lx-.044)/.099)**2+((ly-.126)/.065)**2));
          const whiskerRoot=Math.exp(-(((lx+.191)/.095)**2+((ly+.043)/.083)**2));
          h+=smooth((Math.abs(lz)-.095)/.10)*(.009*temple-.017*cheek-.013*whiskerRoot);
        }
        if(Math.abs(lx-ex)<ew*1.65&&Math.abs(ly-ey)<eh*2.15&&Math.abs(lz)>.09){
          const q=(lx-ex)/(ew*1.08),k=(ly-ey)/eh,orb=Math.exp(-(q*q*1.4+k*k*1.03)),brow=Math.exp(-(q*q*1.2+((k-1.15)/.38)**2)),lower=Math.exp(-(q*q*1.6+((k+.83)/.38)**2));
          h+=(cat?.025:.026)*orb-(cat?.007:.011)*brow-.0045*lower;
        }
        d=mixd(d,h,.075);}
      let last=-1,groupDist=9,join=.05;
      for(const s of segments)if(x>=s.minX&&x<=s.maxX&&y>=s.minY&&y<=s.maxY){
        if(s.index!==last){if(last!==-1)d=mixd(d,groupDist,join);last=s.index;groupDist=9;join=s.index===0?.125:.083;}
        const a=s.a,t=cl(((x-a[0])*s.dx+(y-a[1])*s.dy+(z-a[2])*s.dz)*s.q),r=lerp(a[3],s.b[3],t),rz=lerp(a[4],s.b[4],t);
        const h=Math.hypot(x-a[0]-t*s.dx,y-a[1]-t*s.dy,(z-a[2]-t*s.dz)*r/rz)-r;groupDist=Math.min(groupDist,h);
      }
      if(last!==-1)d=mixd(d,groupDist,join);
      if(y<F.footY+.15)for(const p of paws)if(Math.abs(x-p[0])<.31&&Math.abs(z-p[2])<.18){
        const [rx,ry,rz]=F.paw;d=mixd(d,ell(x-p[0],y-p[1],z-p[2],rx,ry,rz),.028);
        for(let t=0;t<4;t++){const q=(t-1.5)/1.5;d=mixd(d,ell(x-(p[0]-rx*(.76+.10*(1-q*q))),y-p[1]+.013,z-p[2]-q*rz*.72,rx*.48,ry*.68,rz*.31),.008);}
      }return d;
    }
    let coatTexture;
    const palette=Object.fromEntries(Object.entries({cream:'#e5dbc6',tan:'#96592f',bright:'#b48356',white:'#eee8dd',black:'#2b2827',ginger:'#a59376',light:'#c8b99e',stripe:'#483f34',chin:'#e1d7bf',boot:'#b5a68b'}).map(([k,v])=>[k,col(v)]));
    function skinColor(x,y,z){
      const t=trunk(x),h=cl((y-t[0])/t[1],-1.30,1.35),dx=x-F.head[0],dz=z-F.head[2],lx=dx*cos-dz*sin,ly=y-F.head[1],lz=dx*sin+dz*cos,side=Math.sign(lz)||1;
      const face=x<-.62&&y>.29&&lx<.36&&Math.abs(lz)<.405;
      const headWeight=smooth((.348-lx)*4.8)*smooth((y-.29)*5.1)*smooth((.405-Math.abs(lz))*14);
      const p=palette;let c;
      if(cat){
        c=p.ginger.clone().lerp(p.light,cl(.16-.46*h));
        if(face){
          c=p.ginger.clone().lerp(p.chin,smooth((-.004-ly)*7.4)+.0);
          const stripe=(target,width)=>Math.exp(-(((lx-target)/width)**2));
          const forehead=cl((ly-.081)*10)*cl((.27-Math.abs(lz))*18);
          const mark=.96*forehead*Math.pow(Math.cos(Math.abs(lz)*40+3.3*lx+.55*Math.sin(lx*12)),6);
          const cheekBand=Math.exp(-(((ly-(-.048+.22*(lx+.12)))/.018)**2))+.70*Math.exp(-(((ly-(.008+.26*(lx+.13)))/.017)**2));
          const cheek=(stripe(-.12+1.65*(ly+.011),.024)+stripe(-.012+1.3*(ly+.020),.026))*cl((.10-ly)*15)*cl((Math.abs(lz)-.115)*18);
          c.lerp(p.stripe,cl(mark+cheek*.68+cheekBand*.64*cl((lx+.20)*15)*cl((.19-lx)*14)*cl((Math.abs(lz)-.12)*13)));
          const ocular=Math.exp(-(((lx+.173)/.097)**2+((ly-.081)/.085)**2))*cl((Math.abs(lz)-.11)*14);c.lerp(p.stripe,ocular*.53);
          const cheekFlash=Math.exp(-(((ly-.026-.14*(lx+.18))/.021)**2))*smooth((Math.abs(lz)-.073)*12);
          c.lerp(p.cream,.54*cheekFlash);
          const brow=Math.exp(-(((ly-.133-.19*(lx+.20))/.022)**2))*stripe(-.18,.108);
          c.lerp(p.cream,.48*brow);
          c.lerp(p.ginger,1-headWeight);
          if(lx<-.17&&ly<.008){
            const pale=smooth((-.17-lx)*6)*smooth((.01-ly)*12),below=1-smooth((ly+.139)/.030);
            c.lerp(p.chin,(.54-.32*below)*pale);c.lerp(p.ginger,.28*below*smooth((-.14-lx)*7));
          }
        }else{
          const bend=.45*Math.sin(x*9.1+side*1.7)+.53*Math.sin(12*x+2*h);
          const wave=x*32+2.8*h+bend+1.25*Math.sin(5.1*x-2*h+.44*side);
          const broken=.52+.48*smooth((h+.14+.42*Math.sin(10.1*x+side)+.16*Math.sin(wave*.46))*4.1);
          const bands=Math.pow((1+Math.cos(wave))/2,3.2)*broken;
          const neck=Math.exp(-(((x+.71+.14*h)/.23)**2));
          const shoulders=neck*Math.pow((1+Math.cos(14*h-5*x+1.7*h*h))*.5,3);
          c.lerp(p.stripe,cl((1-.93*neck)*.86*bands*smooth((h+.73+.19*Math.sin(11*x))*3.5)+.56*shoulders+.78*smooth((h-.77)*4.9))*smooth((x+.96)*7));
          c.lerp(p.cream,.65*smooth((-h-.54)*2.7));
          const leg=smooth((-.10-y)/.21),k=cl((-.11-y)*5)*cl((y-F.footY+.035)*6);
          const boot=p.boot.clone().lerp(p.stripe,.67*k*Math.pow((Math.cos(38*y+1.4*x)+1)/2,4)).lerp(p.cream,.38*smooth((F.footY+.13-y)*7));
          c.lerp(boot,leg);
        }
      }else{
        const tan=p.tan,white=p.white;c=tan.clone().lerp(p.bright,.38+.20*Math.sin(4.5*x-1.6*y));
        if(face){let blaze=.030+.034*smooth((-lx-.21)*4)+.014*smooth((ly-.06)*5);const top=cl((ly+.002)*20);
          c.lerp(white,smooth((blaze-Math.abs(lz))*60)*top);if(lx<-.37)c.lerp(white,smooth((-ly+.004)*13)*smooth((-lx-.35)*10)*.88);
          const socket=Math.exp(-(((lx+.246)/.097)**2+((ly-.096)/.076)**2))*smooth((Math.abs(lz)-.081)*13);
          c.lerp(p.black,socket*.65);
          const brow=Math.exp(-(((ly-.169-.2*(lx+.23))/.031)**2+((lx+.251)/.099)**2));
          c.lerp(p.bright,.74*brow);
        }else{
          const edge=-.09+.24*Math.sin(4.2*x+.36*side)+.10*Math.sin(9*x+z*3)+1.94*Math.max(-.45-x,0)+2.35*Math.max(x-.65,0);
          const saddle=smooth((h-edge)*7)*smooth((x+.66+.08*h)*12)*smooth((1.13-x)*11);
          const dark=p.black.clone().lerp(p.tan,.035+.025*Math.cos(6*x+3*h));
          c.lerp(dark,saddle);let collar=smooth((.15-Math.abs(x+.75+.39*h+.035*Math.sin(8*z)))*16);
          c.lerp(white,Math.max(collar,smooth((-.62-h)*4)*smooth((-x+.45)*2)));
          const leg=smooth((-.12-y)/.23),stocking=smooth((-.33-y+.07*Math.sin(x*5+z*10))*13);
          c.lerp(tan.clone().lerp(white,stocking),leg);
        }
      }
      const fleck=.035*Math.sin(199*x+131*y+51*z)+.027*Math.sin(83*x-127*z);
      return c.multiplyScalar(.94+fleck+.07*Math.sin(3.6*x+1.1*y+1.9*z));
    }
    function fur(){
      const cv=document.createElement('canvas');cv.width=cv.height=512;const a=cv.getContext('2d');a.fillStyle='#e8e3dc';a.fillRect(0,0,512,512);
      let seed=1937;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      // The short undercoat and longer groups of guard hairs share a gently
      // curving direction field. Wrap strokes across tile boundaries.
      for(let i=0;i<41000;i++){
        const x=rnd()*512,y=rnd()*512,guard=i>31500;
        const length=(guard?8:2)+(guard?10:6)*rnd();
        const drift=.17*Math.sin(TAU*(x+2*y)/512)+.10*Math.cos(TAU*(3*y-x)/512);
        const dy=length*(drift+.44*(rnd()-.5));
        a.strokeStyle=rnd()<.52?'rgba(47,38,30,.23)':'rgba(255,255,248,.57)';
        a.lineWidth=guard?.74+rnd()*.46:.42+rnd()*.46;
        for(const left of x+length>512?[x,x-512]:[x]){
          const rows=y<9?[y,y+512]:y>503?[y,y-512]:[y];
          for(const top of rows){
            a.beginPath();a.moveTo(left,top);
            a.quadraticCurveTo(left+.53*length,top+.5*dy+.5,left+length,top+dy);a.stroke();
          }
        }
      }
      const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return tx;
    }
    function furCoordinates(x,y,z){
      const [lx,ly,lz]=fromHead(x,y,z);
      const side=Math.abs(lz),across=Math.atan2(ly+.028,side+.057);
      const face=smooth((.32-lx)*4)*smooth((y-.21)*5);
      const bodyV=Math.atan2(y-trunk(x)[0],Math.abs(z)+.08);
      return [lerp(1.9*x+.19*y,1.85*(lx+.39*side)-2,face),
        lerp(.59*bodyV+.09*Math.sin(3.4*x),.48*across+.054*Math.sin(12*lx),face)];
    }
    // Blend three directions on the continuous coat. A cylindrical wrap alone
    // pinches at the bridge of the nose and stretches below the jaw. Keep
    // projection in model space so it follows the specimen as the camera turns.
    class CoatMaterial extends T.MeshStandardMaterial {
      onBeforeCompile(shader){
        shader.uniforms.coatHead={value:new T.Vector4(...F.head)};
        const varyings='varying vec3 hairPoint;\nvarying vec3 hairNormal;\n';
        shader.vertexShader=varyings+'uniform vec4 coatHead;\n'+
          shader.vertexShader.replace('#include <begin_vertex>',`
            #include <begin_vertex>
            hairPoint = position - coatHead.xyz;
            hairNormal = normal;
            float yaw = coatHead.w * (1.0-smoothstep(0.1,0.5,hairPoint.x)) *
              smoothstep(-0.38,-0.26,hairPoint.y);
            mat2 basis = mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
            hairPoint.xz = basis * hairPoint.xz;
            hairNormal.xz = basis * hairNormal.xz;
          `);
        shader.fragmentShader=varyings+shader.fragmentShader.replace('#include <map_fragment>',`
          #ifdef USE_MAP
            vec3 w = pow(abs(hairNormal), vec3(4.0));
            w /= max(dot(w, vec3(1.0)), 0.00001);
            vec3 p = hairPoint * 1.92;
            float whiskerPad = 1.0 - smoothstep(-0.14,-0.058,p.y);
            vec3 fibers = mix(texture2D(map,p.yz), texture2D(map,p.zy),whiskerPad).rgb * w.x
                        + texture2D(map, p.xz).rgb * w.y
                        + texture2D(map, vec2(p.x,p.y+0.045*sin(p.x*5.0))).rgb * w.z;
            diffuseColor.rgb *= fibers;
          #endif
        `);
      }
    }
    // Each crossing voxel contributes a single vertex; neighbors share position and field normals across part boundaries.
    function skin(){
      const x0=cat?-1.65:-2.02,y0=cat?-.938:-1.04,z0=-.58,step=cat?.022:.024,nx=Math.ceil((1.30-x0)/step),ny=Math.ceil((1.02-y0)/step),nz=Math.ceil((.76-z0)/step);
      const S=nx+1,Q=S*(ny+1),D=new Float32Array(Q*(nz+1)),cells=new Int32Array(D.length);cells.fill(-1);
      for(let k=0;k<=nz;k++)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)D[i+j*S+k*Q]=field(x0+i*step,y0+j*step,z0+k*step);
      const o=[0,1,S,S+1,Q,Q+1,Q+S,Q+S+1],edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],vertex=[],norm=[],colors=[],uv=[];
      for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const id=i+j*S+k*Q,sign=D[id]<0;if(o.every(h=>(D[id+h]<0)===sign))continue;let a=0,b=0,c=0,n=0;
        for(const [l,r] of edges){const v=D[id+o[l]],w=D[id+o[r]];if((v<0)===(w<0))continue;const t=v/(v-w);a+=lerp(l&1,r&1,t);b+=lerp((l>>1)&1,(r>>1)&1,t);c+=lerp(l>>2,r>>2,t);n++;}
        const x=x0+(i+a/n)*step,y=y0+(j+b/n)*step,z=z0+(k+c/n)*step,h=step*.24;
        const normal=vec(field(x+h,y,z)-field(x-h,y,z),field(x,y+h,z)-field(x,y-h,z),field(x,y,z+h)-field(x,y,z-h)).normalize(),cc=skinColor(x,y,z);
        cells[id]=vertex.length/3;vertex.push(x,y,z);norm.push(...normal.toArray());colors.push(cc.r,cc.g,cc.b);uv.push(...furCoordinates(x,y,z));
      }
      const groups=[[],[]];function quad(a,b,c,d,rev){const A=cells[a],B=cells[b],C=cells[c],E=cells[d];if(Math.min(A,B,C,E)<0)return;const g=groups[vertex[A*3+1]<F.footY+.12?1:0];if(rev)g.push(A,C,B,A,E,C);else g.push(A,B,C,A,C,E);}
      for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const id=i+j*S+k*Q,neg=D[id]<0;if(neg!==(D[id+1]<0))quad(id,id-S,id-S-Q,id-Q,!neg);if(neg!==(D[id+S]<0))quad(id,id-Q,id-Q-1,id-1,!neg);if(neg!==(D[id+Q]<0))quad(id,id-1,id-1-S,id-S,!neg);}
      coatTexture=fur();
      const coat=new CoatMaterial({vertexColors:true,map:coatTexture,roughness:.92,side:T.DoubleSide});
      groups.forEach((inds,i)=>{const table=new Map(),P=[],N=[],C=[],U=[],J=[];for(const old of inds){if(!table.has(old)){table.set(old,P.length/3);P.push(...vertex.slice(old*3,old*3+3));N.push(...norm.slice(old*3,old*3+3));C.push(...colors.slice(old*3,old*3+3));U.push(...uv.slice(old*2,old*2+2));}J.push(table.get(old));}const g=new T.BufferGeometry();for(const [key,varr,size] of [['position',P,3],['normal',N,3],['color',C,3],['uv',U,2]])g.setAttribute(key,new T.Float32BufferAttribute(varr,size));g.setIndex(J);obj(O,i?'feet':'coat',g,coat);});
    }
    skin();
    function surfaceAt(x,y,side){let lo=0,hi=.421;for(let k=0;k<15;k++){const m=(lo+hi)/2,p=head(x,y,m*side);if(field(...p)>0)hi=m;else lo=m;}return (lo+hi)/2;}
    function eyeFrame(side){
      const [ex,ey,ew,eh]=F.eye,front=cat?.84:.76,out=Math.sqrt(1-front*front),axis=vec(-front,.018,side*out).normalize(),horizontal=vec(out,0,side*front),vertical=vec().crossVectors(horizontal,axis).normalize();
      if(vertical.y<0)vertical.negate();return {ew,eh,axis,horizontal,vertical,anchor:vec(ex,ey,side*surfaceAt(ex,ey,side))};
    }
    const eyeFrames=[eyeFrame(-1),eyeFrame(1)];
    const aperture=(q,top)=>Math.pow(Math.max(.00001,1-q*q),top?.71:.82)*(top?.85:.74);
    function openSockets(){
      const m=O.children.find(q=>q.userData.part==='coat'),g=m.geometry,a=g.attributes,original=g.index.array,buffers={},faces=[],cuts=new Map();
      for(const n of Object.keys(a))buffers[n]=Array.from(a[n].array);
      function metric(p,frame){
        const delta=vec(...p).sub(frame.anchor),q=delta.dot(frame.horizontal)/(frame.ew*1.10),k=(delta.dot(frame.vertical)-q*.004)/frame.eh;
        if(Math.abs(q)>=1)return Math.abs(q)-1+.0001;
        return Math.abs(k)/(aperture(q,k>=0)*1.16)-1;
      }
      for(let j=0;j<original.length;j+=3){const tri=[original[j],original[j+1],original[j+2]],P=tri.map(i=>fromHead(...buffers.position.slice(i*3,i*3+3))),p=P[0],frame=eyeFrames[p[2]>0?1:0];
        if(Math.abs(p[0]-F.eye[0])>.20||Math.abs(p[1]-F.eye[1])>.145||Math.abs(p[2])<.027){faces.push(...tri);continue;}
        const d=P.map(v=>metric(v,frame));if(d.every(x=>x>=0)){faces.push(...tri);continue;}if(d.every(x=>x<0))continue;const poly=[];
        for(let k=0;k<3;k++){const a=tri[k],b=tri[(k+1)%3],i=d[k]>=0,z=d[(k+1)%3]>=0;if(i)poly.push(a);if(i===z)continue;
          const key=(a<b?a+'/'+b:b+'/'+a);if(cuts.has(key)){poly.push(cuts.get(key));continue;}
          let l=0,r=1;const start=P[k],end=P[(k+1)%3];for(let h=0;h<11;h++){const t=(l+r)/2,x=start.map((v,j)=>lerp(v,end[j],t));if((metric(x,frame)>=0)===i)l=t;else r=t;}const t=(l+r)/2,n=buffers.position.length/3;
          for(const [attr,buf] of Object.entries(buffers)){const size=g.attributes[attr].itemSize;for(let j=0;j<size;j++)buf.push(lerp(buf[a*size+j],buf[b*size+j],t));}cuts.set(key,n);poly.push(n);
        }for(let k=1;k+1<poly.length;k++)faces.push(poly[0],poly[k],poly[k+1]);
      }
      for(const [attr,buf] of Object.entries(buffers))g.setAttribute(attr,new T.Float32BufferAttribute(buf,a[attr].itemSize));g.setIndex(faces);
    }
    openSockets();
    function sculptEye(side){
      const frame=eyeFrames[side>0?1:0],{ew,eh,axis,horizontal,vertical,anchor}=frame;
      const plane=(q,k)=>anchor.clone().addScaledVector(horizontal,ew*q).addScaledVector(vertical,eh*k+.004*q);
      const lens=(q,k)=>plane(q,k).addScaledVector(axis,.0145-.018*q*q-.009*k*k+.003*(1-q*q)*Math.max(0,1-1.15*k*k));
      function skinEdge(q,k){const p=plane(q,k);let lo=-.15,hi=.115;
        for(let j=0;j<17;j++){const m=(lo+hi)/2,r=p.clone().addScaledVector(axis,m);if(field(...head(r.x,r.y,r.z))<0)lo=m;else hi=m;}return p.addScaledVector(axis,(lo+hi)/2);}
      const irisOuter=col(cat?'#75845d':'#583623'),irisInner=col(cat?'#b8a566':'#985b33');
      const limbus=col(cat?'#263527':'#201712'),pupil=col('#101311'),glimmer=col('#eef8f5');
      const globe=grid(164,84,(u,v)=>{
        const q=2*u-1,k=lerp(-aperture(q,false),aperture(q,true),v);
        const radius=cat?.062:.067,ix=(q+.025)*ew/radius,iy=(k-.025)*eh/radius;
        const r=Math.hypot(ix,iy),a=Math.atan2(iy,ix),alongLid=Math.abs(k)/(aperture(q,k>=0)+.0001);
        const threads=Math.sin(81*a+2*Math.sin(9*a)+4*r)*Math.cos(23*a-8*r)+.42*Math.cos(151*a+6*r);
        const band=.46+.062*Math.cos(12*a)+.022*Math.sin(23*a);
        const c=irisOuter.clone().lerp(irisInner,.59*(1-smooth((r-band)/.27)));
        c.multiplyScalar(1+.22*threads+.12*Math.cos(19*a+17*r));
        c.lerp(limbus,smooth((r-.72)/.24));
        const pr=cat?Math.hypot(ix/.293,iy/.577):Math.hypot(ix/.479,iy/.479);
        c.lerp(pupil,1-smooth((pr-.945)/.08));
        c.lerp(col('#724536'),.56*smooth((-.81-q)/.17)*smooth((.25-k)*3));
        c.multiplyScalar((.99-.53*smooth((k+.06)*1.42))*(1-.48*smooth((alongLid-.69)/.31)));
        // Small soft catchlights sit inside the broader corneal reflection.
        const windowLight=(x,y,w,h)=>Math.exp(-(((ix-x*side)/w)**2+((iy-y)/h)**2));
        c.lerp(col('#a4bfd3'),.115*windowLight(-.034,.24,.53,.127));
        c.lerp(glimmer,.82*windowLight(-.205,.211,.059,.041)+.35*windowLight(-.09,.201,.026,.032));
        const p=lens(q,k);return [...head(p.x,p.y,p.z),c];
      });
      const cornea=obj(O,'eyes',globe,new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,
        roughness:.19,specularIntensity:.37,envMapIntensity:.28,ior:1.36}));
      // Lid occlusion is sampled above at the scale of the iris. The full-body
      // shadow atlas is too coarse here and casts a staircase over the pupil.
      cornea.onBeforeRender=function(){this.receiveShadow=false;};
      // A fine lower tear rim follows the actual edge of the cornea.
      const rim=grid(70,5,(u,v)=>{
        const q=1.91*u-.955,w=Math.sin(pi*u),k=-aperture(q,false);
        const p=lens(q,k+.043*w*v).addScaledVector(axis,.0042+w*.0013*Math.sin(pi*v));
        return head(p.x,p.y,p.z);
      });
      obj(O,'eyes',rim,material(cat?'#635944':'#6b473b',{roughness:.24,envMapIntensity:.62}));
      if(!cat){
        const fringe=[];
        for(let j=0;j<33;j++){
          const q=-.60+1.50*j/33,k=aperture(q,true),p=lens(q,k).addScaledVector(axis,.0037);
          const len=.008+.004*Math.cos(2.1*j+side)+.007*(1-q*q);
          fringe.push([0,.47,1].map(t=>head(...p.clone().addScaledVector(axis,len*t)
            .addScaledVector(vertical,len*t*(.49+.42*t)).addScaledVector(horizontal,(q+.39)*len*t*.56).toArray())));
        }
        tubes(O,'eyes','#3a2b23',fringe,t=>.00068*(1-.87*t),4);
      }
      const tex=[],eyelid=grid(98,14,(u,v)=>{
        const a=u*TAU,q=Math.cos(a),t=Math.sin(a)>=0,k=aperture(q,t)*(t?1:-1),q2=q*1.26,k2=k*1.49+(t?.054:-.046)*(1-q*q);
        const p=lens(q,k).lerp(skinEdge(q2,k2),v);p.addScaledVector(axis,.004*(1-v)+.007*Math.sin(pi*v)*(t?1:.65)-.0012*v*v);const W=head(p.x,p.y,p.z);
        const c=skinColor(...W).lerp(col(cat?'#302d21':'#251813'),.99*(1-smooth(v/(t?.80:.65))));
        c.lerp(col('#87524a'),.49*(1-smooth((q+.93)/.15))*(1-smooth(v/.53)));
        tex.push(...furCoordinates(...W));return [...W,c];
      });
      eyelid.setAttribute('uv',new T.Float32BufferAttribute(tex,2));obj(O,'eyes',eyelid,material('#ffffff',{vertexColors:true,map:coatTexture,roughness:.84}));
    }
    const whiskerPaths=[],darkWhiskers=[],innerHair=[],nails=[];
    for(const side of [-1,1]){
      if(cat){
        // Sample the rim hairs from the same rolled surface as the pinna.
        function pinna(u,v){
          const a=TAU*v,b=Math.sin(a),f=Math.cos(a),width=(.133+.021*Math.sin(pi*u))*Math.pow(1-u,.70)+.0013,depth=.075*Math.pow(1-u,.69)+.0015;
          const core=Math.pow(1-Math.abs(b),1.1)*Math.sin(pi*Math.pow(u,.83));
          const fold=.022*Math.exp(-(((u-.33-.19*b)/.080)**2))*Math.max(0,-f);
          const x=.018+.069*u+depth*f+(f<0?.064*core*(-f)-fold:0)+.060*b*(1-u);
          const root=(1-smooth(u/.29));
          const y=.124+.320*u+.022*b*(1-u)-.056*root,z=side*(.134+.076*u+width*b-.063*root);
          const facing=cl((-f-.30)*2.4)*smooth(u*15)*cl((1-u)*12),c=col('#79694e').lerp(col('#bbab8b'),.57*Math.abs(b)).lerp(col('#b18a79'),facing);
          c.lerp(col('#503d32'),facing*core*.93);c.lerp(col('#4a4037'),smooth((u-.79)*5)*.82);c.multiplyScalar(.97+.035*Math.sin(u*100+v*56));return [...head(x,y,z),c];}
        const earGeo=grid(50,64,pinna);
        obj(O,'ears',earGeo,material('#fff',{vertexColors:true,map:coatTexture,bumpMap:coatTexture,bumpScale:.0011,roughness:.83}));
        for(let j=0;j<56;j++){const u=.27+.59*j/56,[X,Y,Z]=pinna(u,.711+.026*Math.sin(j*2.4)),p=fromHead(X,Y,Z);
          const length=.039*(1-u)*(.92+.38*Math.sin(j*3.7));
          innerHair.push([[X,Y,Z],head(p[0]-.005,p[1]+length*.50,p[2]+side*length*.53),head(p[0]-.011,p[1]+length,p[2]+side*length*1.18)]);}
      }else{
        const earGeo=grid(80,70,(u,v)=>{const a=TAU*v,b=Math.cos(a),f=Math.sin(a),sh=Math.pow(Math.max(.00001,Math.sin(pi*Math.pow(u,.93))),.41),width=(.155+.027*u)*sh+.002;
          const hang=.032*Math.sin(pi*u)*Math.exp(-(((b+.46-.14*u)/.33)**2));
          const x=.065+.018*Math.sin(pi*u)-.175*u+width*b*(1.08+.11*u),y=.143-.507*u+(.025-.045*u)*b*sh;
          const rootRoll=.022*Math.exp(-(((u-.23)/.14)**2))*sh;
          const z=side*(.151+.102*smooth(u*7)+.048*Math.sin(pi*u*.98)+.009*u+.029*sh*f+.016*b*b*sh+.40*width*b+hang+rootRoll);
          const c=col('#98623f').lerp(col('#573b2d'),.28*(1-f)+.15*(1-b)+.12*Math.sin(8*u-.6*b)).lerp(col('#bf8c58'),.23*u);c.multiplyScalar(.96+.039*Math.cos(42*u+5*b)+.024*Math.cos(112*u+3*b));return [...head(x,y,z),c];});
        obj(O,'ears',earGeo,material('#fff',{vertexColors:true,map:coatTexture,bumpMap:coatTexture,bumpScale:.0014,roughness:.85}));
      }
      sculptEye(side);
      const muzzleRoot=cat?[-.369,-.080]:[-.565,-.096],N=cat?16:8;
      for(let j=0;j<N;j++){const r=Math.floor(j/4),q=j%4,x=muzzleRoot[0]+.019*q+.007*(r%2),y=muzzleRoot[1]+r*.012-.0018*(q-1.4)**2+.003*q,sz=surfaceAt(x,y,side)-.002,ext=cat?.205+.062*Math.sin(j*1.7+.27*side):.070+.022*Math.cos(j+.26*side),bend=cat?.09:.035;
        const P=head(x,y,side*sz),path=[P,head(x-.007+q*.008,y+.008+r*.005,side*(sz+ext*.35)),head(x+.003+q*bend*.25,y+.011+(r-1)*.022,side*(sz+ext*.73)),head(x+.011+q*bend*.45,y-.016+(r-1)*.048,side*(sz+ext))];
        if(j%6===0)darkWhiskers.push(path);else whiskerPaths.push(path);
        if(j%2===0)oval(O,'muzzle',cat?'#796654':'#766a59',P,[.0026,.0022,.0024]);}
      if(cat){for(let j=0;j<3;j++){const x=-.04+.021*j,y=.14+.012*j,z=hside(x,y);whiskerPaths.push([head(x,y,z*side),head(x+.025,y+.06,(z+.035)*side),head(x+.067,y+.105,(z+.063)*side)]);}}
    }
    if(innerHair.length)tubes(O,'ears','#d7c4a3',innerHair,t=>.0011*(1-.9*t),4);
    if(whiskerPaths.length)tubes(O,'muzzle',cat?'#eee9da':'#c9b99d',whiskerPaths,t=>(cat?.00134:.00130)*(1-.87*t),5);
    if(darkWhiskers.length)tubes(O,'muzzle','#5e5141',darkWhiskers,t=>.0016*(1-.87*t),5);
    const [nX,nY,nW,nH]=F.nose;
    function noseRelief(){
      const width=192,height=384,data=new Uint8Array(width*height*4);
      const cells=cat?15:23;
      function jitter(x,y){
        const wrapped=(y+2*cells)%(2*cells);
        const value=Math.sin(31.18*x+74.83*wrapped)*22176.91;
        return .16+.68*(value-Math.floor(value));
      }
      for(let y=0;y<height;y++)for(let x=0;x<width;x++){
        const u=x*cells/width,v=y*2*cells/height;
        let first=3,second=3;
        for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++)for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++){
          const d=(u-i-jitter(i,j))**2+(v-j-jitter(i+53,j))**2;
          if(d<first){second=first;first=d;}else second=Math.min(second,d);
        }
        const relief=smooth((Math.sqrt(second)-Math.sqrt(first))/.19);
        const intensity= Math.round(173+58*relief+19*(1-first));
        data.set([intensity,intensity,intensity,255],4*(y*width+x));
      }
      const map=new T.DataTexture(data,width,height);
      map.wrapT=T.RepeatWrapping;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
      map.generateMipmaps=true;map.needsUpdate=true;return map;
    }
    const nasalMap=noseRelief();
    const rhinarium=grid(74,132,(u,v)=>{const a=(u-.5)*pi,b=TAU*v,y=Math.sin(a),w=Math.cos(a),z=(cat?.75+.25*y:.96+.04*y)*w*Math.cos(b),front=cl(-Math.sin(b)*2);
      const az=Math.abs(z),bend=.16-.22*(az-.45)-3.3*Math.max(0,az-.52)**2;
      const central=Math.exp(-(((az-.48)/(cat?.179:.216))**2+((y-bend)/(cat?.20:.256))**2));
      const lateral=.76*Math.exp(-(((az-.686)/.19)**2+((y-bend)/.068)**2));
      const slit=Math.max(central,lateral)*front;
      const wing=Math.exp(-(((az-.69)/.22)**2+((y-.12)/.41)**2))*front,midline=Math.exp(-((z/.056)**2))*cl((-y+.16)*1.7)*front;
      const depth=cat?.025:.040,x=nX+depth*w*Math.sin(b)+.012*z*z+depth*(.71*slit-.24*wing+.16*midline);
      const c=col(cat?'#b8786b':'#383634').lerp(col(cat?'#482e29':'#141413'),cl(slit*2.03));c.lerp(col(cat?'#6f4337':'#241f1e'),midline*.61);
      c.multiplyScalar(.948+.085*(.5+.5*Math.sin(126*b+Math.cos(a*89))*Math.sin(a*107)));
      const bottom=cat?.010:.005;return [...head(x,nY+nH*y-bottom*(1-az)*cl(-y),nW*z),c];});
    obj(O,'muzzle',rhinarium,new T.MeshPhysicalMaterial({vertexColors:true,map:nasalMap,bumpMap:nasalMap,
      side:T.DoubleSide,bumpScale:cat?.00037:.00072,roughness:cat?.59:.46,specularIntensity:cat?.31:.56,envMapIntensity:.37}));
    // Retessellate the original muzzle triangles. Lips, oral commissures and philtrum share the same closed skin surface.
    function modelLipMargins(){
      const body=O.children.find(node=>node.userData.part==='coat'),base=body.geometry,idx=base.index.array;
      const bp=base.attributes.position.array,bn=base.attributes.normal.array,bc=base.attributes.color.array,bu=base.attributes.uv.array;
      const coordinates=[],lipIndex=[],retained=[],p=[],norm=[],colors=[],uv=[];
      const pigment=col(cat?'#57463f':'#403a35'),rim=col(cat?'#aa8b7b':'#816e64'),phil=col(cat?'#786257':'#62554c');
      for(let i=0;i<bp.length;i+=3){const dx=bp[i]-F.head[0],dz=bp[i+2]-F.head[2];coordinates.push([dx*cos-dz*sin,bp[i+1]-F.head[1],dx*sin+dz*cos]);}
      for(let i=0;i<idx.length;i+=3){
        const ids=[idx[i],idx[i+1],idx[i+2]],tri=ids.map(id=>coordinates[id]);
        const x=(tri[0][0]+tri[1][0]+tri[2][0])/3,y=(tri[0][1]+tri[1][1]+tri[2][1])/3,z=(tri[0][2]+tri[1][2]+tri[2][2])/3;
        const theta=Math.atan2(z,oralOrigin-x),rail=oralLevel(theta),dy=y-rail;
        if(x>oralOrigin+.106||Math.abs(theta)>oralAngle+.24||dy<-.069||dy>.098){
          retained.push(...ids);continue;
        }
        const count=(Math.abs(dy)<.031||Math.abs(theta)<.17)?8:3,row=[];
        for(let j=0;j<=count;j++){row[j]=[];for(let k=0;k<=count-j;k++){
          const wb=j/count,wc=k/count,wa=1-wb-wc,blend=(arr,n,c)=>wa*arr[ids[0]*n+c]+wb*arr[ids[1]*n+c]+wc*arr[ids[2]*n+c];
          const point=vec(blend(bp,3,0),blend(bp,3,1),blend(bp,3,2)),direction=vec(blend(bn,3,0),blend(bn,3,1),blend(bn,3,2)).normalize();
          const dx=point.x-F.head[0],dz=point.z-F.head[2],lx=dx*cos-dz*sin,ly=point.y-F.head[1],lz=dx*sin+dz*cos,t=Math.atan2(lz,oralOrigin-lx),level=oralLevel(t),d=ly-level;
          const w=1-smooth((Math.abs(t)/oralAngle-.89)/.13),nx=direction.x*cos-direction.z*sin,nz=direction.x*sin+direction.z*cos;
          const facing=cl((-.03-Math.cos(t)*nx+Math.sin(t)*nz)*2.5),e=w*(.22+.78*facing);
          // Restore the smooth implicit-surface normal across the folds sampled by the coarse coat lattice.
          const blendNormal=.72*smooth((.046-Math.abs(d))/.018)*smooth((oralAngle+.06-Math.abs(t))/.23)*smooth((oralOrigin+.09-lx)/.05);
          if(blendNormal>0){
            const h=.0027,gx=muzzleField(lx+h,ly,lz)-muzzleField(lx-h,ly,lz),gy=muzzleField(lx,ly+h,lz)-muzzleField(lx,ly-h,lz),gz=muzzleField(lx,ly,lz+h)-muzzleField(lx,ly,lz-h);
            const n=vec(cos*gx+sin*gz,gy,-sin*gx+cos*gz).normalize();if(n.dot(direction)>.25)direction.lerp(n,blendNormal).normalize();
          }
          const mouth=Math.exp(-((d/(cat?.0031:.0041))**2)),transition=Math.exp(-((d/(cat?.0068:.0095))**2)),lower=Math.exp(-(((d+.006)/.006)**2));
          const c=new T.Color().setRGB(blend(bc,3,0),blend(bc,3,1),blend(bc,3,2));
          c.lerp(rim,lower*(cat?.28:.41)*e);c.lerp(pigment,(.31*transition+.61*mouth)*e);
          if(lx<oralOrigin-.085&&d>-.003){
            const mid=Math.exp(-((lz/(cat?.006:.0075))**2))*smooth((d+.003)/.009)*smooth((-.020-ly)/.026);
            c.lerp(phil,mid*.70);
          }
          row[j][k]=p.length/3;p.push(...point.toArray());norm.push(...direction.toArray());colors.push(c.r,c.g,c.b);uv.push(blend(bu,2,0),blend(bu,2,1));
        }}
        for(let j=0;j<count;j++)for(let k=0;k<count-j;k++){
          lipIndex.push(row[j][k],row[j+1][k],row[j][k+1]);
          if(k<count-j-1)lipIndex.push(row[j+1][k],row[j+1][k+1],row[j][k+1]);
        }
      }
      base.setIndex(retained);const g=new T.BufferGeometry();
      for(const [name,data,n] of [['position',p,3],['normal',norm,3],['color',colors,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
      g.setIndex(lipIndex);const face=obj(O,'muzzle',g,body.material);face.userData.labialSkin=true;
    }
    modelLipMargins();
    for(const paw of paws){const [x,y,z,side,index]=paw,[rx,ry,rz]=F.paw;
      oval(O,'feet',cat?'#847068':'#675953',[x-.008,y-ry*.93,z],[rx*.57,.012,rz*.64],.02);
      for(let k=0;k<4;k++){const q=(k-1.5)/1.5,tx=x-rx*(.81+.11*(1-q*q)),tz=z+rz*.73*q;
        oval(O,'feet',cat?'#967d73':'#6c5d54',[tx-.014,y-ry*.84,tz],[rx*.24,.012,rz*.21]);
        if(!cat)nails.push([[tx-rx*.23,y+.004,tz],[tx-rx*.43,y+.002,tz],[tx-rx*.62,y-.015,tz]]);
      }
      if(index===0){oval(O,'feet',cat?'#a49883':'#ded6c8',[x+.048,y+.09,z-side*rz*.56],[rx*.18,.027,rz*.19],-.4);}
    }
    if(nails.length)tubes(O,'feet','#948574',nails,t=>.0085*(1-.94*t),7);
    const tailPoints=F.tail.map(p=>[...p.slice(0,3),p[3],p[3]]);
    const tailSkin=sweep(O,'tail',null,tailPoints,108,28,(u,v)=>{const c=col(cat?'#a99879':'#ab7746');if(cat)c.lerp(col('#493f34'),cl(.86*Math.pow((1+Math.cos(42*u+.4*Math.sin(6*v)))/2,3)+smooth((u-.88)*10)));else{c.lerp(col('#4c4033'),.59*(1-u)*cl(.5+.5*Math.sin(v*TAU)));c.lerp(col('#f4efe3'),smooth((u-.64)*17));}return c;});
    // Fine guard hairs emerge from the pigmented surface and bend toward the
    // rump or tail tip. Area-weighting prevents bands at triangle boundaries.
    function guardHairs(base,tail){
      const geom=base.geometry,idx=geom.index.array;
      const {position,normal,color}=geom.attributes,total=idx.length/3,areas=new Float64Array(total);
      const A=vec(),B=vec(),D=vec(),point=vec(),n=vec(),dir=vec(),width=vec(),mid=vec(),tip=vec();
      let area=0,seed=tail?7021:19631;
      const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      for(let i=0;i<total;i++){
        A.fromBufferAttribute(position,idx[3*i]);B.fromBufferAttribute(position,idx[3*i+1]);D.fromBufferAttribute(position,idx[3*i+2]);
        const face=!tail&&A.x<-.93&&A.y>F.head[1]-.065;
        if(tail||face||A.x>-.99)area+=B.sub(A).cross(D.sub(A)).length()*.5*(face?4:1);
        areas[i]=area;
      }
      const pts=[],norms=[],cols=[],faces=[],count=tail?(cat?4800:2700):(cat?33700:28500);
      for(let j=0;j<count;j++){
        const target=random()*area;let lo=0,hi=total-1;
        while(lo<hi){const m=(lo+hi)>>1;if(areas[m]<target)lo=m+1;else hi=m;}
        const a=idx[3*lo],b=idx[3*lo+1],c=idx[3*lo+2];
        const s=Math.sqrt(random()),v=s*random(),u=s-v,read=(att,out)=>out.fromBufferAttribute(att,a).multiplyScalar(1-s).addScaledVector(B.fromBufferAttribute(att,b),u).addScaledVector(D.fromBufferAttribute(att,c),v);
        read(position,point);read(normal,n).normalize();
        const facial=!tail&&point.x<-.93&&point.y>F.head[1]-.065;
        if(facial){
          const [x,y,z]=fromHead(point.x,point.y,point.z);
          const [ex,ey,ew,eh]=F.eye;
          if(y<-.061||((x-ex)/ew)**2+((y-ey)/(eh*1.15))**2<1.03)continue;
          const lift=cl((y-.027)*7,-.45,1);
          const outward=Math.sign(z)*(.65-.4*lift);
          dir.set(cos+outward*sin,lift+.10*Math.sin(23*z),-sin+outward*cos);
        }else if(tail){
          const ring=Math.min(107,Math.floor(a/29)),turn=F.tail.length-1,k=Math.min(turn-1,Math.floor(ring/108*turn));
          dir.set(F.tail[k+1][0]-F.tail[k][0],F.tail[k+1][1]-F.tail[k][1],F.tail[k+1][2]-F.tail[k][2]).normalize();
        }else{
          const leg=smooth((-.015-point.y)/.30);
          dir.set(1-.89*leg,-.33-.69*leg+.11*Math.sin(point.x*5),.14*Math.sign(point.z));
        }
        dir.addScaledVector(n,-dir.dot(n));if(dir.lengthSq()<.01)continue;
        dir.normalize();width.crossVectors(n,dir).normalize();
        const length=(cat?.028:.017)*(tail?1.32:facial?.51:1)*(.65+.79*random());
        point.addScaledVector(n,-.0008);mid.copy(point).addScaledVector(dir,length*.51).addScaledVector(n,length*.29);
        tip.copy(point).addScaledVector(dir,length).addScaledVector(n,length*.26).addScaledVector(width,(random()-.5)*length*.17);
        width.multiplyScalar((cat?.00098:.00092)*(facial?.71:1)*(.65+.8*random()));
        const colV=read(color,A).multiplyScalar(.63+random()*.65),start=pts.length/3;
        for(const [p,w,light] of [[point,1,.82],[point,-1,.82],[mid,.65,1],[mid,-.65,1],[tip,0,cat?1.22:1.09]]){
          pts.push(p.x+w*width.x,p.y+w*width.y,p.z+w*width.z);norms.push(n.x,n.y,n.z);cols.push(colV.x*light,colV.y*light,colV.z*light);
        }
        faces.push(start,start+1,start+2,start+1,start+3,start+2,start+2,start+3,start+4);
      }
      const g=new T.BufferGeometry();g.setIndex(faces);
      for(const [k,arr] of [['position',pts],['normal',norms],['color',cols]])g.setAttribute(k,new T.Float32BufferAttribute(arr,3));
      obj(O,tail?'tail':'coat',g,material('#ffffff',{vertexColors:true,roughness:.94}));
    }
    guardHairs(O.children.find(m=>m.userData.part==='coat'),false);guardHairs(tailSkin,true);
    const scale=cat?1:1.16,A=anatomical;
    const organ=(id,color,nodes,n=36,m=16)=>sweep(I,id,color,nodes.map(q=>[...A(q[0],q[1],q[2]),q[3]*scale,(q[4]??q[3])*scale]),n,m);
    const anLine=(id,color,paths,r,sides=8)=>tubes(I,id,color,paths.map(p=>p.map(q=>A(...q))),r*scale,sides);
    const brainFolds=[];
    for(const side of [-1,1]){
      localOval(I,'brain','#c69e9a',[.008,.077,side*.052],[cat?.139:.151,.118,.080],.10);
      localOval(I,'brain','#b29d9b',[-.137,.058,side*.043],[cat?.047:.056,.036,.031],.12);
      for(let j=0;j<5;j++){const x=-.089+j*.043;brainFolds.push([[x-.016,.111,side*.115],[x-.003,.153,side*.093],[x+.014,.173,side*.061],[x+.036,.171,side*.038]].map(q=>head(...q)));}
    }
    tubes(I,'brain','#ac8180',brainFolds,.0038);
    localOval(I,'brain','#bf9690',[.139,.031,0],[.066,.074,.090],-.12);
    const hindbrain=[];for(let j=0;j<7;j++){const x=.097+j*.012,h=.035+.035*Math.sin((j+1)/8*pi);hindbrain.push([head(x,.050,-.071),head(x,.042+h,-.042),head(x,.047+h,0),head(x,.042+h,.042),head(x,.050,.071)]);}
    tubes(I,'brain','#a87875',hindbrain,.0037);
    const hpath=(path)=>path.map(p=>[...head(...p.slice(0,3)),...p.slice(3)]);
    sweep(I,'brain','#c7a197',[...hpath([[.085,-.006,0,.033],[.151,-.037,0,.045],[.222,-.072,0,.026]]),[-.80,.42,.008,.020]],24,12);
    const tongueLength=cat?.31:.53;
    sweep(I,'tongue','#b97875',hpath([[-tongueLength,-.103,0,.004,.003],[-tongueLength+.032,-.107,0,cat?.056:.080,.016],[-tongueLength*.52,-.082,0,cat?.063:.083,.033],[-.025,-.071,0,.059,.037],[.056,-.073,0,.038,.023],[.082,-.082,0,.008,.007]]),42,22);
    if(cat){const pap=[];for(let j=0;j<9;j++)for(let k=-2;k<=2;k++){const x=-.256+.022*j+.004*Math.cos(k),z=.017*k,y=-.094+.029*j/8+.012*(1-Math.abs(k)/3);pap.push([head(x,y,z),head(x+.004,y+.008,z),head(x+.011,y+.012,z)]);}tubes(I,'tongue','#d3a3a0',pap,t=>.0024*(1-.93*t),5);}
    const ph=head(.065,-.096,0);
    const airway=[ph,[-.99,.445,.020],[-.86,.315,.009],[-.72,.253,0],[-.55,.238,0]],es=[head(.044,-.053,-.012),[-.98,.491,-.010],[-.81,.370,-.018],[-.60,.323,-.017],[-.39,.310,-.006],[-.22,.292,.014],A(-.082,.27,.22)];
    const trachea=airway.map((p,j)=>[...p,(j===0?.033:.024)*scale]);sweep(I,'airway','#9d8880',trachea,40,14);
    localOval(I,'airway','#bb9f8b',[.083,-.099,0],[.049,.039,.046],-.35);
    const airCurve=new T.CatmullRomCurve3(airway.map(p=>vec(...p)),false,'centripetal'),rings=[];
    for(let n=0;n<26;n++){const t=.04+n*.035,d=airCurve.getTangent(t).normalize(),p=airCurve.getPoint(t),a=vec(0,0,1),b=vec().crossVectors(d,a).normalize();const rim=[];for(let j=0;j<=11;j++){const rad=.026*scale,ang=lerp(-.32*pi,1.32*pi,j/11);rim.push(p.clone().addScaledVector(a,Math.cos(ang)*rad).addScaledVector(b,Math.sin(ang)*rad).toArray());}rings.push(rim);}
    tubes(I,'airway','#d0b6a0',rings,.0036*scale,6);
    for(const side of [-1,1])sweep(I,'airway','#ba9c8c',[[...airway[4],.024*scale],[...A(-.484,.28,side*.20),.021*scale],[...A(-.411,.15,side*.40),.012*scale],[...A(-.331,.18,side*.52),.004]],23,12);
    for(const side of [-1,1]){
      // Wedge-shaped cranial, caudal and intermediate pieces; the broad convex face follows the lateral ribs.
      const lobes=[
        [[-.925,.30,.20,.006,.014],[-.825,.39,.34,.060,.081],[-.710,.32,.39,.077,.110],[-.606,.10,.48,.063,.098],[-.535,-.19,.54,.014,.019]],
        [[-.696,.28,.44,.008,.015],[-.617,.211,.515,.048,.064],[-.530,.008,.57,.057,.096],[-.459,-.23,.58,.052,.084],[-.394,-.47,.45,.005,.010]],
        [[-.614,.43,.30,.014,.021],[-.501,.40,.39,.070,.085],[-.385,.23,.48,.089,.146],[-.284,.06,.52,.090,.146],[-.187,-.11,.49,.057,.098],[-.160,-.27,.48,.012,.017]]
      ];
      lobes.forEach((l,j)=>organ('lungs',['#b47979','#ad7273','#b67e7c'][j],l.map(q=>[q[0],q[1],q[2]*side,q[3],q[4]]),40,24));
    }
    organ('lungs','#ae7574',[[-.56,.24,-.16,.009,.013],[-.458,.04,-.12,.050,.055],[-.370,-.10,-.05,.047,.072],[-.297,-.23,.01,.013,.014]],28,20);
    const ribs=[],cartilage=[];
    for(let j=0;j<13;j++)for(const side of [-1,1]){const f=j/12,x=lerp(-.857,-.029,f),lower=j<9?-.79:-.77+.15*(j-8);
      const r=[[x,.76,.12],[x+.014,.72,.50],[x+.040+.055*f,.44,.76],[x+.053+.058*f,.02,.88],[x+.047+.092*f,lower+.16,Math.sqrt(Math.max(.08,1-(lower+.16)**2))*.9]];
      ribs.push(r.map(q=>[q[0],q[1],q[2]*side]));if(j<12)cartilage.push([[r[4][0],r[4][1],r[4][2]*side],[r[4][0]-.015,lower+.01,side*r[4][2]*.72],[j<9?x+.028:r[4][0]-.085,j<9?-.839:lower-.052,j<9?0:side*.37]]);
    }
    anLine('ribs','#c9ba9b',ribs,cat?.0060:.0069,7);anLine('ribs','#ad9e87',cartilage,.0045,7);
    organ('ribs','#bea88a',[[-.926,-.58,0,.007],[-.834,-.80,0,.018],[-.661,-.85,0,.014],[-.418,-.84,0,.012],[-.243,-.80,0,.008]],38,10);
    const ventricle=organ('heart','#9b514f',[[-.659,.11,-.02,.042,.048],[-.617,.08,.015,.094,.102],[-.544,-.091,.049,.113,.117],[-.472,-.293,.085,.078,.088],[-.404,-.445,.13,.002,.003]],52,40);
    organ('heart','#aa716b',[[-.654,.15,.046,.021,.035],[-.612,.176,.14,.041,.034],[-.570,.145,.201,.015,.018]],22,14);
    organ('heart','#b46860',[[-.549,.09,-.01,.035],[-.590,.241,.031,.038],[-.558,.385,.061,.036],[-.480,.445,.054,.030],[-.303,.485,.048,.027],[.159,.56,.022,.018],[.693,.57,.015,.010]],52,16);
    organ('heart','#688a9c',[[-.573,.030,.17,.032],[-.586,.157,.19,.038],[-.555,.250,.12,.034],[-.497,.290,-.04,.026],[-.454,.25,-.31,.012]],30,14);
    organ('heart','#6c8190',[[-.875,.31,-.22,.020],[-.717,.25,-.20,.027],[-.619,.147,-.16,.034],[-.547,.06,-.19,.024]],25,12);
    // Derive coronary paths from the actual ventricular section rings.
    const cardiacPoint=(row,angle)=>{
      const a=(angle%40+40)%40,lo=Math.floor(a),base=row*41,pos=ventricle.geometry.attributes.position;
      return vec().fromBufferAttribute(pos,base+lo).lerp(vec().fromBufferAttribute(pos,base+lo+1),a-lo).toArray();
    };
    const cardiacArc=(angle,start,end,curve)=>Array.from({length:end-start+1},(_,i)=>{
      const row=i+start;return cardiacPoint(row,angle+.11*row-1.55*(Math.max(0,row-9)/36)**1.5+curve*(i/(end-start))**1.5);
    });
    for(const a of [-4,16]){
      tubes(I,'heart','#c6755c',[cardiacArc(a,9,45,0)],t=>.0042*scale*(1-.65*t),7);
      tubes(I,'heart','#806d79',[cardiacArc(a-.45,10,42,0)],t=>.0028*scale*(1-.70*t),6);
      const forks=Array.from({length:6},(_,j)=>cardiacArc(a,12+4*j,21+4*j,j%2?4.8:-4.5));
      tubes(I,'heart','#c87b67',forks,t=>.0023*scale*(1-.84*t),5);
    }
    const diaphragm=grid(18,52,(r,a)=>{const h=r*.78*Math.sin(a*TAU),w=r*.78*Math.cos(a*TAU),x=-.249+.145*r*r-.010*h;return A(x,h,w);});
    obj(I,'diaphragm',diaphragm,material('#a98278',{transparent:true,opacity:.78,depthWrite:false}));
    const liverLobes=[
      [[-.190,.34,.18,.010,.018],[-.134,.20,.37,.073,.079],[-.062,-.081,.45,.079,.107],[.012,-.375,.42,.059,.069],[.080,-.55,.37,.008,.014]],
      [[-.211,.30,.08,.009,.017],[-.170,.087,.19,.065,.086],[-.122,-.22,.19,.072,.095],[-.067,-.50,.16,.042,.057],[-.059,-.609,.12,.005,.009]],
      [[-.191,.23,-.066,.021,.026],[-.134,.01,-.048,.054,.081],[-.070,-.25,.01,.057,.072],[.014,-.485,.021,.011,.025]],
      [[-.192,.38,-.22,.015,.014],[-.128,.16,-.31,.065,.088],[-.080,-.097,-.31,.069,.096],[-.008,-.41,-.38,.029,.055],[.015,-.51,-.38,.006,.009]],
      [[-.146,.48,-.31,.015,.026],[-.090,.32,-.49,.071,.082],[-.018,.12,-.49,.073,.077],[.061,-.168,-.53,.057,.058],[.126,-.343,-.51,.009,.014]],
      [[-.101,.471,-.21,.014,.020],[.014,.43,-.29,.057,.052],[.114,.36,-.37,.055,.049],[.217,.35,-.42,.011,.014]]];
    liverLobes.forEach((q,j)=>organ('liver',['#854e41','#915747','#8d5244','#915444','#875046','#885343'][j],q,32,20));
    organ('liver','#839267',[[-.068,-.27,-.16,.007],[-.044,-.20,-.17,.024,.029],[-.058,-.117,-.18,.027,.032],[-.087,-.002,-.18,.011],[-.061,.080,-.21,.005]],25,15);
    sweep(I,'stomach','#b78478',es.map(q=>[...q,.024*scale]),45,13);
    organ('stomach','#c28e7b',[[-.082,.27,.22,.024,.020],[-.047,.268,.40,.092,.075],[.055,.133,.46,.115,.112],[.100,-.06,.27,.097,.084],[.097,-.14,.009,.065,.054],[.070,-.085,-.22,.041,.033],[.082,-.07,-.42,.026,.026]],57,25);
    organ('spleen','#805564',[[-.03,.25,.66,.007,.011],[.057,.09,.74,.032,.042],[.134,-.12,.76,.033,.066],[.212,-.30,.67,.041,.084],[.260,-.41,.56,.018,.044],[.270,-.44,.53,.005,.008]],42,21);
    const pancreasPaths=[[[.070,-.010,-.33,.010,.017],[.128,-.004,-.38,.024,.028],[.255,-.079,-.48,.023,.022],[.384,-.139,-.50,.021,.020],[.480,-.229,-.49,.008,.012]],[[.096,-.050,-.35,.019,.023],[.135,-.060,-.11,.029,.022],[.149,.018,.10,.026,.024],[.166,.093,.28,.025,.020],[.205,.164,.45,.008,.010]]];
    pancreasPaths.forEach(p=>organ('pancreas','#c0a06f',p,28,16));
    const knuckle=[];for(const q of pancreasPaths){for(let j=1;j<q.length-1;j++){const a=q[j],P=A(a[0],a[1],a[2]);for(let k=0;k<3;k++)knuckle.push([P[0]+.012*k,P[1]+.012*Math.cos(k*2),P[2]+.016*Math.sin(k*2)]);}}
    knuckle.forEach(p=>oval(I,'pancreas','#c4a678',p,[.017,.013,.014]));
    const small=[[.082,-.07,-.42],[.142,-.131,-.57],[.343,-.154,-.60],[.574,-.24,-.53],[.634,-.21,-.32],[.543,-.03,-.12],[.344,.03,-.08],[.182,-.09,-.05]];
    // An unbroken three-dimensional path represents the duodenum, jejunal coils, and terminal ileum.
    const coils=cat?4:5;for(let j=0;j<=coils*16;j++){const u=j/(coils*16),a=u*TAU*coils,x=.190+.412*u+.086*Math.sin(a);small.push([x,-.320-.195*Math.cos(a)+.040*Math.sin(2*a),.120+.446*Math.sin(a+.25*u)]);}
    const junction=[.348,.105,-.418];small.push([.608,-.216,.16],[.578,-.10,-.016],[.499,-.033,-.24],junction);
    organ('smallgut','#bc907d',small.map(q=>[...q,.026]),small.length*3,12);
    const caecum=cat?[[...junction,.027],[.381,.074,-.50,.034],[.400,.006,-.542,.030],[.388,-.051,-.528,.021],[.367,-.048,-.511,.006]]:
      [[...junction,.022],[.389,.144,-.51,.025],[.465,.124,-.59,.030],[.513,.037,-.60,.030],[.519,-.090,-.55,.028],[.489,-.154,-.47,.027],[.447,-.146,-.39,.024],[.424,-.060,-.34,.021],[.438,.014,-.35,.018],[.459,.015,-.37,.005]];
    organ('caecum','#a98869',caecum,cat?27:53,17);
    organ('colon','#a28172',[[...junction,.035],[.242,.16,-.449,.038],[.158,.151,-.365,.039],[.130,.161,-.07,.037],[.143,.184,.22,.041],[.191,.18,.44,.042],[.361,.191,.46,.044],[.564,.189,.36,.041],[.733,.151,.214,.043],[.866,.14,.077,.042],[.979,.084,.01,.033],[1.059,.019,0,.020]],75,16);
    const ureters=[],horns=[],oviducts=[],veins=[];
    for(const side of [-1,1]){
      const x=side===1?.362:.245,cp=A(x,.52,side*.46),rx=(cat?.103:.127),ry=(cat?.066:.074),rz=(cat?.060:.067);
      const geo=grid(34,44,(u,v)=>{const a=(u-.5)*pi,b=TAU*v,ax=Math.sin(a),k=Math.cos(a),yy=k*Math.sin(b),zz=k*Math.cos(b),indent=Math.exp(-((ax/.34)**2+(yy/.52)**2))*Math.max(0,-zz)*.46;
        return [cp[0]+rx*ax,cp[1]+ry*yy-.007*ax,cp[2]+side*rz*(zz+indent)];});obj(I,'kidneys',geo,M('#92645d'));
      if(cat){
        const cortical=(ax,b)=>{const w=Math.sqrt(1-ax*ax),yy=w*Math.sin(b),zz=w*Math.cos(b),indent=Math.exp(-((ax/.34)**2+(yy/.52)**2))*Math.max(0,-zz)*.46;
          return [cp[0]+(rx+.001)*ax,cp[1]+(ry+.0015)*yy-.007*ax,cp[2]+side*(rz+.0015)*(zz+indent)];};
        for(const vers of [-1,1]){const main=[];for(let j=0;j<=10;j++){const t=j/10;main.push(cortical(.10*Math.sin(t*pi),vers*(.24+2.78*t)));}veins.push(main);
          for(const end of [-1,1])for(let j=0;j<2;j++){const root=.22+.44*j,tip=.85-.17*j,path=[];
            for(let k=0;k<=9;k++){const t=k/9;path.push(cortical(end*tip*(1-t)+.10*Math.sin(root*pi)*t,vers*(.05+.27*j+.18*end+(root*2.78-.12*end)*t)));}
            veins.push(path);const branch=[];for(let k=0;k<=7;k++){const t=k/7;branch.push(cortical(end*(.70-.2*t),vers*(.92+.41*j-.56*t)));}veins.push(branch);}
        }
      }
      const start=[cp[0],cp[1]-.014,cp[2]-side*rz*.54];ureters.push([start,A(x+.13,.37,side*.32),A(.633,.14,side*.235),A(.750,-.065,side*.14),A(.801,-.205,side*.089)]);
      const ovx=x+.149,ov=A(ovx,.40,side*.48);oval(I,'ovaries','#b99b75',ov,[.036*scale,.021*scale,.022*scale],-.22);
      for(let j=0;j<4;j++){const q=j*pi*.52;oval(I,'ovaries','#cbb083',[ov[0]+.019*Math.cos(q),ov[1]+.012*Math.sin(q),ov[2]+side*.011],[.009,.008,.007]);}
      const tube=[];for(let j=0;j<=15;j++){const t=j/15,a=TAU*t*1.14;tube.push([ov[0]-.023+.061*t,ov[1]+.023*Math.sin(a),ov[2]+side*(.014+.012*Math.cos(a))]);}tube.push(A(ovx+.048,.317,side*.460));oviducts.push(tube);
      horns.push([[...A(ovx+.048,.317,side*.460),.010*scale],[...A(ovx+.100,.22,side*.410),.017*scale],[...A(.680,.086,side*.325),.016*scale],[...A(.752,-.002,side*.215),.017*scale],[...A(.815,-.044,side*.090),.017*scale],[...A(.843,-.057,0),.017*scale]]);
    }
    if(veins.length)tubes(I,'kidneys','#79818b',veins,.00145,6);
    tubes(I,'bladder','#c9ad8f',ureters,.0063*scale,7);
    organ('bladder','#c3a46c',[[.666,-.32,0,.009,.018],[.689,-.32,0,.052,.053],[.744,-.31,0,.068,.069],[.795,-.271,0,.052,.056],[.835,-.239,0,.022,.025],[.873,-.20,0,.010,.012],[.965,-.187,0,.007,.009],[1.022,-.15,0,.006,.006]],44,21);
    tubes(I,'ovaries','#cca779',oviducts,.0048*scale,6);
    horns.forEach(p=>sweep(I,'uterus','#bd8983',p,30,13));
    organ('uterus','#b8847e',[[.832,-.057,0,.014],[.864,-.064,0,.022,.020],[.892,-.073,0,.018],[.918,-.080,0,.014],[.948,-.079,0,.022,.020],[1.000,-.097,0,.017],[1.041,-.121,0,.009]],38,15);
    // The cut follows the original lips. Duplicating both sides of each crossing edge permits real mandibular rotation.
    const hingeX=cat?.106:.130,hingeY=cat?-.026:-.036,gapeAngle=cat?.49:.425;
    const upperOnly=[],poseBuffers=[],seamSamples=[];
    let mouthOpen=false;
    function turnJaw(p,w=1){
      const a=gapeAngle*w,c=Math.cos(a),s=Math.sin(a),dx=p[0]-hingeX,dy=p[1]-hingeY;
      return [hingeX+c*dx-s*dy,hingeY+s*dx+c*dy,p[2]];
    }
    function jawInfluence(p){
      const [x,y,z]=p;
      if(x>.23||x<-.87||y<-.34||y>.03||Math.abs(z)>.32)return 0;
      const a=Math.abs(Math.atan2(z,oralOrigin-x)),rail=oralLevel(a),front=1-smooth((a-oralAngle+.075)/.125),floor=smooth((rail-y)/.065);
      return Math.max(front,floor)*(1-smooth((x-.002)/.205))*smooth((y+.34)/.09)*(1-smooth((Math.abs(z)-.265)/.053));
    }
    function markGape(mesh){mesh.userData.gapeOnly=true;mesh.visible=false;upperOnly.push(mesh);return mesh;}
    function cachePose(g,target,targetNormals=null){
      const initial=g.attributes.position.array.slice(),normal=g.attributes.normal?.array.slice();
      if(!targetNormals&&normal){const tmp=new T.BufferGeometry();tmp.setIndex(g.index);tmp.setAttribute('position',new T.Float32BufferAttribute(target,3));tmp.computeVertexNormals();targetNormals=tmp.attributes.normal.array;}
      poseBuffers.push({g,initial,normal,open:Float32Array.from(target),openNormals:targetNormals});
    }
    function skinHinge(mesh){
      const old=mesh.geometry,vi=old.index.array,arrays={},types={};
      for(const [n,a] of Object.entries(old.attributes)){arrays[n]=Array.from(a.array);types[n]=a.itemSize;}
      const loc=[],dist=[],bottom=[],seamKeys=new Map(),faces=[];
      for(let i=0;i<old.attributes.position.count;i++){const p=fromHead(...arrays.position.slice(i*3,i*3+3)),d=p[1]-oralLevel(Math.atan2(p[2],oralOrigin-p[0]));loc.push(p);dist.push(d);bottom.push(d<0);}
      function cut(a,b,lower){
        const key=(a<b?a+'/'+b:b+'/'+a)+(lower?'L':'U');if(seamKeys.has(key))return seamKeys.get(key);
        const t=dist[a]/(dist[a]-dist[b]),i=loc.length;
        for(const n of Object.keys(arrays)){const data=arrays[n],size=types[n];for(let k=0;k<size;k++)data.push(lerp(data[a*size+k],data[b*size+k],t));}
        const p=loc[a].map((x,j)=>lerp(x,loc[b][j],t)),theta=Math.atan2(p[2],oralOrigin-p[0]);loc.push(p);dist.push(0);bottom.push(lower);seamKeys.set(key,i);
        if(!lower&&Math.abs(theta)<=oralAngle+.065&&p[0]<oralOrigin+.14)seamSamples.push({theta,p});
        return i;
      }
      for(let i=0;i<vi.length;i+=3){
        const tri=[vi[i],vi[i+1],vi[i+2]],p=loc[tri[0]],d=tri.map(j=>dist[j]);
        if(p[0]<-.86||p[0]>.18||p[1]<-.29||p[1]>.025||Math.abs(p[2])>.34||d.every(h=>h>=0)||d.every(h=>h<0)){faces.push(...tri);continue;}
        for(const lower of [false,true]){const poly=[];
          for(let k=0;k<3;k++){const a=tri[k],b=tri[(k+1)%3],ain=lower?dist[a]<0:dist[a]>=0,bin=lower?dist[b]<0:dist[b]>=0;if(ain)poly.push(a);if(ain!==bin)poly.push(cut(a,b,lower));}
          for(let k=1;k+1<poly.length;k++)faces.push(poly[0],poly[k],poly[k+1]);
        }
      }
      const g=new T.BufferGeometry();for(const [n,data] of Object.entries(arrays))g.setAttribute(n,new T.Float32BufferAttribute(data,types[n]));g.setIndex(faces);
      const open=[],norm=[];
      for(let i=0;i<loc.length;i++){
        const w=bottom[i]?jawInfluence(loc[i]):0,P=w?head(...turnJaw(loc[i],w)):arrays.position.slice(i*3,i*3+3);open.push(...P);
        const n=arrays.normal.slice(i*3,i*3+3);if(!w){norm.push(...n);continue;}
        const nx=cos*n[0]-sin*n[2],nz=sin*n[0]+cos*n[2],a=gapeAngle*w,rx=Math.cos(a)*nx-Math.sin(a)*n[1];norm.push(cos*rx+sin*nz,Math.sin(a)*nx+Math.cos(a)*n[1],-sin*rx+cos*nz);
      }
      cachePose(g,open,Float32Array.from(norm));mesh.geometry=g;old.dispose();
    }
    skinHinge(O.children.find(m=>m.userData.part==='coat'));skinHinge(O.children.find(m=>m.userData.labialSkin));
    seamSamples.sort((a,b)=>a.theta-b.theta);
    function railAt(t){
      let lo=0,hi=seamSamples.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(seamSamples[m].theta<t)lo=m;else hi=m;}
      const a=seamSamples[lo],b=seamSamples[hi],w=cl((t-a.theta)/Math.max(.000001,b.theta-a.theta));return a.p.map((x,j)=>lerp(x,b.p[j],w));
    }
    function oralSurface(a,v,upper){
      const P=railAt(a),throat=cat?.039:.055,xx=lerp(P[0],throat,v),z=P[2]*(1-v),crest=Math.sin(pi*v);
      const arch=upper?(cat?.031:.042):-(cat?.034:.053),finish=upper?-.075:-.132;
      const ridge=upper?.0022*crest*Math.cos((xx+.49)*159+.75*Math.abs(z)*22)*smooth(v/.23):0;
      const frac=Math.abs(a)/oralAngle,span=upper?.10:.115,alveolus=Math.exp(-(((v-(upper?.100:.145)-frac*(upper?.055:.102))/span)**2))*smooth(v/.068);
      const crestHeight=upper?-.010:(cat?.034:.049)*smooth((frac-.16)/.30);
      return [xx,lerp(P[1],finish,v)+crest*arch+ridge+alveolus*crestHeight,z];
    }
    const mucosa=material('#ffffff',{vertexColors:true,roughness:.74});
    function bridgeSurface(part,n,m,fn,clr,weight){
      const moved=[];
      const geometry=grid(n,m,(u,v)=>{const P=fn(u,v);moved.push(...head(...turnJaw(P,weight(u,v,P))));return [...head(...P),clr(u,v,P)];});
      const mesh=markGape(obj(O,part,geometry,mucosa));cachePose(geometry,moved);return mesh;
    }
    for(const upper of [true,false])bridgeSurface('muzzle',104,30,(u,v)=>oralSurface((2*u-1)*oralAngle,v,upper),(u,v,P)=>{
      const c=col(cat?'#a36f68':'#a36d68').lerp(col(upper?'#bb8a80':'#a97777'),smooth(v/.32));c.lerp(col('#875e60'),.38*smooth((v-.63)/.30));
      const rim=cat?'#745b56':'#614f51';c.lerp(col(rim),1-smooth(v/.088));if(upper)c.multiplyScalar(1+.037*Math.cos((P[0]+.49)*159+.75*Math.abs(P[2])*22)*Math.sin(pi*v));return c;
    },(u,v,P)=>upper?0:lerp(jawInfluence(railAt((2*u-1)*oralAngle)),1,smooth(v/.10)));
    const hairSide=O.children.find(m=>m.userData.part==='coat').material;hairSide.side=T.FrontSide;
    O.children.find(m=>m.userData.labialSkin).material.side=T.FrontSide;
    const jawStations=cat?[
      [-.379,-.119,.009,.013],[-.358,-.131,.075,.028],[-.327,-.139,.112,.036],[-.265,-.145,.143,.041],[-.190,-.143,.158,.041],[-.11,-.131,.150,.047],[-.028,-.105,.130,.046],[.052,-.070,.103,.044],[.11,-.035,.060,.032]
    ]:[
      [-.665,-.147,.010,.015],[-.635,-.158,.086,.035],[-.574,-.169,.133,.046],[-.490,-.180,.157,.052],[-.375,-.178,.173,.054],[-.245,-.164,.179,.055],[-.132,-.142,.168,.059],[-.018,-.112,.150,.056],[.078,-.070,.101,.050],[.132,-.040,.056,.034]
    ];
    const jawX0=jawStations[0][0],jawX1=jawStations[jawStations.length-1][0],jawUV=[];
    const jawGeo=grid(88,47,(u,v)=>{
      const x=lerp(jawX0,jawX1,u),[cy,width,height]=stations(jawStations,x),a=lerp(pi-.38,TAU+.38,v),y=cy+height*Math.sin(a),z=width*Math.cos(a),p=head(x,y,z);
      const c=skinColor(...p);c.lerp(col(cat?'#79675c':'#68594f'),.32*smooth((Math.sin(a)-.05)/.36));jawUV.push(p[0]*1.8+.19*p[1],(p[1]*1.9+.73*p[2])*(p[2]<0?-1:1));return [...p,c];
    });
    jawGeo.setAttribute('uv',new T.Float32BufferAttribute(jawUV,2));
    markGape(obj(O,'muzzle',jawGeo,material('#fff',{vertexColors:true,map:coatTexture,roughness:.87})));moveAll(jawGeo,()=>1);
    // One continuous sheet joins the two cheeks and the caudal isthmus. Interpolate the articulated attachments in space.
    const cheekG=grid(154,26,(u,v)=>{
      const side=u<.5?-1:1,run=1-Math.abs(2*u-1),turn=.49,t=cl(run/turn),back=cl((run-turn)/(1-turn));
      const theta=side*(lerp(oralAngle*.64,oralAngle,t)+.20*(1-t)**2*Math.sin(pi*v)),iv=lerp(.050,.994,smooth(back));
      const roof=oralSurface(theta,iv,true),floor=oralSurface(theta,iv,false),lower=turnJaw(floor,lerp(jawInfluence(railAt(theta)),1,smooth(iv/.10)));
      const p=roof.map((q,k)=>lerp(q,lower[k],v)),push=Math.sin(pi*v);p[2]*=1-.125*push;
      p[0]-=push*(.012+.020*back);p[1]+=.003*Math.sin(pi*v*2)*Math.abs(p[2]);
      const cc=col('#ac7776').lerp(col('#68494f'),.22+.59*run+.08*push);cc.multiplyScalar(.98+.020*Math.cos(14*u+2*v));return [...head(...p),cc];
    });markGape(obj(O,'muzzle',cheekG,mucosa));
    for(const side of [-1,1]){
      const covering=grid(78,12,(u,v)=>{const x=lerp(jawX0,jawX1,u),[cy,w,h]=stations(jawStations,x);
        const y=cy+h*(.37-.94*v),z=side*w*lerp(.929,.77,v),cc=col(cat?'#7b6560':'#695954').lerp(col(cat?'#986e6c':'#976c70'),v);
        return [...head(x,y,z),cc];});
      markGape(obj(O,'muzzle',covering,mucosa));moveAll(covering,()=>1);
    }
    // The lateral labial commissure stretches with gape. Its skin faces outward and its mucosal surface faces the oral cavity.
    for(const side of [-1,1]){
      const furUV=[];
      const wall=grid(56,28,(u,v)=>{
        const sweepAngle=lerp(cat?1.60:1.71,oralAngle,Math.min(1,u/.68))+.14*(1-u)*Math.sin(pi*v),a=side*Math.min(sweepAngle,oralAngle);
        const p=railAt(a).slice(),back=smooth((u-.67)/.33),cx=cat?.082:.104;
        p[0]=lerp(p[0],cx,back);p[1]=lerp(p[1],cat?-.014:-.022,back);p[2]=lerp(p[2],side*(surfaceAt(p[0],p[1],side)-.007),back);
        const lo=turnJaw([p[0],p[1]-(cat?.010:.014),p[2]],.99-.20*u),P=p.map((q,i)=>lerp(q,lo[i],v));
        P[0]+=.019*Math.sin(pi*v)*(1-u);P[1]+=.004*(1-v);P[2]+=side*(.002+.008*Math.sin(pi*v))*(1-back);
        const W=head(...P),base=skinColor(...head(...p));base.lerp(col(cat?'#786657':'#77604f'),.55*(1-smooth(u/.115)));
        furUV.push(...furCoordinates(...W));return [...W,base];
      });if(side<0){const a=wall.index.array;for(let i=0;i<a.length;i+=3){const q=a[i+1];a[i+1]=a[i+2];a[i+2]=q;}wall.computeVertexNormals();}
      wall.setAttribute('uv',new T.Float32BufferAttribute(furUV,2));markGape(obj(O,'muzzle',wall,material('#fff',{vertexColors:true,map:coatTexture,roughness:.85,side:T.FrontSide})));
    }
    const chinCap=grid(18,26,(u,v)=>{const a=(u-.5)*pi,b=v*TAU,x=jawX0+.003+.006*Math.sin(a),y=jawStations[0][1]+jawStations[0][3]*Math.cos(a)*Math.sin(b),z=jawStations[0][2]*Math.cos(a)*Math.cos(b),W=head(x,y,z);return [...W,skinColor(...W)];});
    markGape(obj(O,'muzzle',chinCap,material('#fff',{vertexColors:true,roughness:.86})));moveAll(chinCap,()=>1);
    function moveAll(g,weight){const a=g.attributes.position,open=[];for(let i=0;i<a.count;i++){const p=fromHead(a.getX(i),a.getY(i),a.getZ(i));open.push(...head(...turnJaw(p,weight(p))));}cachePose(g,open);}
    const enamel=material('#ffffff',{vertexColors:true,roughness:.42});
    function crown(upper,side,angle,v,type,label,length,width,height){
      const t=angle*side,P=oralSurface(t,v,upper),before=oralSurface(t-.013,v,upper),after=oralSurface(t+.013,v,upper),along=vec(after[0]-before[0],0,after[2]-before[2]).normalize(),cross=vec(-along.z,0,along.x);
      if(along.x<0&&angle>.37){along.negate();cross.negate();}
      const sign=upper?-1:1;P[1]-=sign*.003;
      const shade=(s)=>col('#d7be98').lerp(col('#f3ebd5'),.16+.84*cl(s*2.4));
      let g;
      if(type==='canine'){
        g=grid(24,24,(u,v)=>{const a=v*TAU,r=Math.pow(Math.max(.002,1-u),.73)*(1+.07*Math.sin(pi*u)),lx=P[0]+.012*u*u+(cat?.006:.010)*u,ly=P[1]+sign*height*u,lz=P[2]+side*.004*Math.sin(pi*u);
          return [...head(lx+length*r*Math.cos(a),ly,lz+width*r*Math.sin(a)),shade(u)];});
      }else if(type==='incisor'){
        g=grid(18,24,(u,vv)=>{const a=TAU*vv,r=u<.71?.85+.21*Math.sin(u/.71*pi/2):Math.max(.008,1.06*Math.cos(pi*.5*(u-.71)/.29)),edge=.040*Math.cos(3*pi*Math.cos(a)),x=P[0]+.003*u+width*r*Math.sin(a),y=P[1]+sign*height*u*(.94+.06*Math.cos(a)**2*r+edge*r*smooth((u-.65)/.25)),z=P[2]+length*r*Math.cos(a);
          return [...head(x,y,z),shade(u)];});
      }else{
        g=grid(38,26,(u,vv)=>{const q=u*2-1,a=TAU*vv,shape=Math.sqrt(Math.max(.0001,1-q*q)),positive=Math.max(0,Math.sin(a)),isMolar=type==='molar',large=type==='blade';
          const cusps=(q0,span)=>Math.exp(-(((q-q0)/span)**2));let profile;
          if(isMolar)profile=.27+.53*cusps(-.31,.26)+.45*cusps(.31,.27);
          else if(large)profile=.16+.84*cusps(-.13,.28)+.58*cusps(.55,.21)+.32*cusps(-.68,.18);
          else profile=.15+.80*cusps(-.15,.32)+.32*cusps(.56,.22);
          const span=length*q,thick=width*shape*Math.cos(a)*(1-(isMolar?.26:.62)*positive),crest=sign*(Math.sin(a)<0?-.004*shape:height*positive*shape*profile);
          return [...head(P[0]+along.x*span+cross.x*thick,P[1]+crest,P[2]+along.z*span+cross.z*thick),shade(positive*.97)];});
      }
      const part=type==='canine'?'canines':upper?'upperTeeth':'lowerTeeth',m=markGape(obj(O,part,g,enamel));m.userData.tooth=(upper?'upper':'lower')+'-'+(side>0?'left':'right')+'-'+label;m.userData.jaw=upper?'upper':'lower';
      if(!upper)moveAll(g,()=>1);
    }
    for(const upper of [true,false])for(const side of [-1,1]){
      const scale=cat?1:1.24;
      const incisors=upper?[.068,.192,.31]:[.062,.174,.286];
      incisors.forEach((a,i)=>crown(upper,side,a,upper?.073:.090,'incisor','I'+(i+1),(.007+.0009*i)*scale,.0056*scale,(.022+.0028*i)*scale));
      crown(upper,side,upper?.57:.432,upper?.088:.108,'canine','C',scale*(upper?.0122:.0104),scale*(upper?.0101:.0095),scale*(upper?.066:.055));
      const row=cat?
          (upper?[['P2',.82,.012,.007,.019],['P3',1.15,.025,.009,.032],['P4',1.52,.037,.013,.048],['M1',1.88,.012,.012,.014]]:
            [['P3',.98,.022,.009,.032],['P4',1.37,.027,.011,.038],['M1',1.77,.039,.013,.051]]):
          (upper?[['P1',.74,.012,.008,.016],['P2',.92,.021,.008,.023],['P3',1.14,.024,.009,.027],['P4',1.41,.034,.014,.046],['M1',1.69,.024,.021,.026],['M2',1.91,.017,.014,.017]]:
            [['P1',.67,.009,.006,.014],['P2',.82,.016,.008,.021],['P3',1.00,.021,.008,.026],['P4',1.21,.026,.010,.030],['M1',1.49,.038,.014,.045],['M2',1.77,.021,.013,.023],['M3',1.96,.013,.010,.014]]);
      row.forEach(([label,a,l,w,h],j)=>{
        const type=(upper&&label==='P4'||!upper&&label==='M1')?'blade':label.startsWith('M')?'molar':'premolar';
        const v=(upper?.110:.170)+(j/(row.length-1))*(cat?.08:.12);crown(upper,side,a,v,type,label,l*scale,w*scale,h*scale);
      });
    }
    // The raised dorsal surface and central sulcus of the tongue lie inside the opened lower arcade.
    for(const m of I.children.filter(v=>v.userData.part==='tongue'))m.userData.closedOnly=true;
    const tongueRows=cat?[[-.327,-.119,.004,.003],[-.307,-.124,.044,.009],[-.263,-.125,.060,.014],[-.192,-.116,.066,.020],[-.082,-.109,.060,.024],[.006,-.092,.050,.026],[.072,-.083,.023,.022]]:
      [[-.546,-.157,.004,.003],[-.526,-.165,.051,.010],[-.469,-.163,.078,.017],[-.350,-.151,.087,.023],[-.216,-.137,.078,.027],[-.078,-.117,.064,.029],[.028,-.094,.048,.029],[.087,-.080,.022,.023]];
    const tongueA=tongueRows[0][0],tongueB=tongueRows[tongueRows.length-1][0];
    const tongueG=grid(88,48,(u,v)=>{
      const x=lerp(tongueA,tongueB,u),[cy,w,h]=stations(tongueRows,x),a=TAU*v,z=w*Math.cos(a),up=Math.max(0,Math.sin(a)),sulcus=Math.exp(-((z/.011)**2))*up*smooth(u/.15)*(1-smooth((u-.72)/.24));
      const y=cy+h*Math.sin(a)+(cat?.015:.028)*(1-smooth((u-.65)/.28))-.0038*sulcus,c=col(cat?'#b97b7c':'#bf7d80').lerp(col('#9e696d'),.30*sulcus+.21*u);
      c.multiplyScalar(.995+.019*Math.sin(325*x+15*Math.cos(94*z))*.8*up);return [...head(x,y,z),c];
    });
    const tongueMesh=markGape(obj(O,'tongue',tongueG,material('#fff',{vertexColors:true,roughness:.59})));tongueMesh.userData.oralTongue=true;
    const lingualMotion=p=>.99-.39*smooth((p[0]+.036)/.117);moveAll(tongueG,lingualMotion);
    if(cat){const pap=[];for(let row=0;row<10;row++)for(let j=-3;j<=3;j++){
      const x=-.273+row*.0165+(j%2)*.002,[cy,w,h]=stations(tongueRows,x),z=j*.0125,y=cy+h*Math.sqrt(1-(z/w)**2)+.015-.004*Math.exp(-((z/.012)**2));
      pap.push([head(x,y,z),head(x+.002,y+.002,z),head(x+.005,y+.0035,z)]);
    }const m=tubes(O,'tongue','#b88781',pap,t=>.0012*(1-t*.91),5);markGape(m);m.userData.oralTongue=true;moveAll(m.geometry,lingualMotion);}
    function setGape(value){
      const active=Boolean(value);if(active===mouthOpen)return;mouthOpen=active;
      for(const b of poseBuffers){const pos=b.g.attributes.position;pos.array.set(active?b.open:b.initial);pos.needsUpdate=true;
        const n=b.g.attributes.normal;if(n&&b.openNormals){n.array.set(active?b.openNormals:b.normal);n.needsUpdate=true;}
        b.g.computeBoundingSphere();b.g.computeBoundingBox();}
      upperOnly.forEach(m=>m.visible=active);
    }
    return {outer:O,inner:I,center:[0,.08,0],radius:cat?1.99:2.03,setGape};
  }
  window.CarnivoraAtlas={specimen};
})();
