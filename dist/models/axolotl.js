/* Ambystoma mexicanum. Head at −X; +Y dorsal, +Z the animal's left. */
(() => {
  'use strict';
  const rows=[
    ['skin','皮肤与躯干','外形','宽扁的头部在两侧外鳃前方，躯干逐渐收窄为侧扁的尾。','湿润的皮肤保护躯体，也参与气体交换。','本件采用白体黑眼的白变型（leucistic）外观；头背可见少量色素斑。'],
    ['fins','背鳍褶与尾鳍褶','运动','鳍褶从躯干背面沿正中线延伸，在尾部加高，并绕至尾腹面。','增大尾部摆动时与水接触的面积。','从上方看鳍褶很窄；转到侧面看上下缘，尾端逐渐收尖。'],
    ['gills','三对羽状外鳃','呼吸','头后两侧各有三个鳃柄，细长的鳃丝主要着生在鳃柄的腹面和两侧。','薄而多血管的鳃丝与水交换氧和二氧化碳。','先从侧面找到三个鳃柄的着生点。转到斜后方，比较较光滑的柄背与分层伸出的鳃丝。'],
    ['forelimbs','前肢与四指','运动','前肢起自外鳃后方的肩区，前臂在肘处折向前下方。','前肢支撑身体，帮助在水底行走和调整姿势。','在一只前足上从内到外数出四指。'],
    ['hindlimbs','后肢与五趾','运动','后肢位于躯干近尾根两侧，膝和踝各向不同方向弯折。','后肢与尾部共同帮助在底面爬行和移动。','与前足的四指对照，后足有五趾。'],
    ['eyes','眼与瞳孔','感觉','小眼位于扁平头部背外侧，略高于口裂。','眼接收光线，提供视觉信息。','黑色瞳孔与深色虹膜嵌在皮肤里，绕到头前方可同时看到双眼。'],
    ['mouth','上下唇与口裂','摄食','宽口开在头端，口角位于头部两侧。','张口时水流把小型猎物带入口中。','沿上唇前缘从一侧口角追到另一侧，观察宽口的弧度。'],
    ['brain','脑','神经','位于两眼内侧及后方，由前端的嗅部向后过渡到延髓。','整合感觉信息并协调行为与运动。','可辨成对的嗅部、大脑半球和后方接脊髓的脑干。'],
    ['cord','脊髓','神经','从脑干向后，位于躯干和尾部脊柱的椎管内。','在脑与外周之间传递感觉及运动信号。','沿中线向尾部追踪细长的神经结构。'],
    ['spine','脊柱与短肋','支撑','脊柱沿背侧中线排列，躯干椎两旁带有短肋。','支撑身体，保护脊髓并为侧向弯曲提供支点。','区分体干椎两侧较短的肋和尾段逐渐变细的椎体。椎节数为示意。'],
    ['lungs','成对肺囊','呼吸','两条细长的肺囊位于体腔背外侧，前端与咽喉区连通。','美西螈也可浮到水面吞入空气，用肺补充呼吸。','先定位宽大的外鳃，再进入内部观察伸入躯干的左右肺囊。'],
    ['heart','心脏与流出道','循环','在外鳃根部后方、体腔前端腹侧，位于肝的前方。','心房接收回流血液，心室将血液泵入流出道。','由腹面辨认较大的心室和前上方的心房。'],
    ['liver','肝与胆囊','消化','肝位于前腹腔，胆囊紧邻肝的内侧。','肝参与营养物质的代谢并生成胆汁，胆囊储存胆汁。','旋到腹面辨认褐色的宽大肝叶和腹面较小的绿色胆囊。'],
    ['stomach','食管与胃','消化','较短食管通向前腹腔偏左的胃，胃后端再接入肠。','食物在胃内暂存并开始消化。','顺着靠近头部的细食管向后，可见胃体先扩张、后端再收窄。'],
    ['gut','肠与泄殖腔','消化','在肝、胃后方的体腔内，肠道屈曲后向后肢之间的泄殖腔延伸。','吸收消化产物；未消化残余经后肠排出。','从胃后端跟踪弯曲的肠管，再找到后方变直的末段。'],
    ['kidneys','肾与输尿管','泌尿','左右肾为细长结构，贴于后体腔背壁，输尿管向后延伸。','参与排出代谢废物及水盐调节。','从背面观察脊柱两旁的肾，并与更靠前外侧的肺囊比较。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),buffers=new Map();
    const pi=Math.PI,tau=2*pi,V=(x,y,z)=>new T.Vector3(x,y,z),C=hex=>new T.Color(hex);
    const mix=(a,b,t)=>a+(b-a)*t,cap=x=>Math.max(0,Math.min(1,x));
    let random=28119;const rand=()=>((random=(Math.imul(1664525,random)+1013904223)>>>0)/4294967296);
    const newBuffer=()=>({pos:[],rgb:[],ix:[]});
    for(const [id] of rows)buffers.set(id,newBuffer());
    function solid(id,n,k,point,shade){
      const b=buffers.get(id),base=b.pos.length/3,indices=[];
      function vertex(u,a){
        const p=point(u,a),col=typeof shade==='function'?shade(u,a,p):shade;
        b.pos.push(...p.toArray());b.rgb.push(col.r,col.g,col.b);
      }
      vertex(0,0);
      for(let i=1;i<n;i++)for(let j=0;j<k;j++)vertex(i/n,tau*j/k);
      vertex(1,0);
      const end=1+(n-1)*k;
      for(let j=0;j<k;j++){
        const l=(j+1)%k;indices.push(0,1+j,1+l);
        for(let i=0;i<n-2;i++){const p=1+i*k;indices.push(p+j,p+k+j,p+l,p+l,p+k+j,p+k+l);}
        indices.push(end,end-k+l,end-k+j);
      }
      let volume=0;
      const a=V(),d=V(),e=V(),origin=V().fromArray(b.pos,base*3);
      for(let i=0;i<indices.length;i+=3){
        a.fromArray(b.pos,3*(base+indices[i])).sub(origin);
        d.fromArray(b.pos,3*(base+indices[i+1])).sub(origin);
        e.fromArray(b.pos,3*(base+indices[i+2])).sub(origin);
        volume+=a.dot(d.cross(e));
      }
      for(let i=0;i<indices.length;i+=3)b.ix.push(base+indices[i],base+indices[i+(volume<0?2:1)],base+indices[i+(volume<0?1:2)]);
    }
    function blob(id,center,r,col,tilt=0,k=20){
      const [x,y,z]=center,[rx,ry,rz]=r,cs=Math.cos(tilt),sn=Math.sin(tilt);
      solid(id,Math.ceil(k*.7),k,(u,a)=>{const longitudinal=-Math.cos(pi*u),q=Math.sin(pi*u),xx=rx*longitudinal,yy=ry*q*Math.cos(a);
        return V(x+xx*cs-yy*sn,y+xx*sn+yy*cs,z+rz*q*Math.sin(a));},col);
    }
    function tube(id,coords,radii,col,k=9,n=18){
      const curve=new T.CatmullRomCurve3(coords.map(p=>V(...p))),frames=curve.computeFrenetFrames(n,false);
      solid(id,n,k,(u,a)=>{
        const i=Math.round(n*u),p=curve.getPointAt(u);
        if(i===0||i===n)return p;
        const t=u*(radii.length-1),l=Math.min(radii.length-2,Math.floor(t)),r=mix(radii[l],radii[l+1],t-l);
        return p.addScaledVector(frames.normals[i],r*Math.cos(a)).addScaledVector(frames.binormals[i],r*Math.sin(a));},col);
    }
    // Axial stations: x, height of midline, lateral centre, vertical and transverse radii.
    const stations=[[-2.03,.052,0,0,0],[-1.994,.054,0,.067,.17],[-1.91,.067,0,.119,.277],[-1.76,.086,0,.164,.385],[-1.51,.101,.002,.193,.426],[-1.27,.099,.007,.19,.418],[-1.07,.081,.012,.178,.319],[-.90,.037,.016,.177,.271],[-.69,.015,.021,.211,.284],[-.39,.002,.006,.256,.315],[.06,-.005,-.023,.261,.315],[.47,-.02,-.058,.23,.272],[.79,-.035,-.088,.179,.215],[1.05,-.039,-.112,.146,.144],[1.33,-.025,-.155,.12,.098],[1.62,.017,-.166,.096,.070],[1.89,.061,-.126,.070,.046],[2.13,.10,-.027,.047,.029],[2.35,.106,.101,.025,.015],[2.49,.099,.196,0,0]];
    function sample(x){
      let i=0;while(i<stations.length-2&&x>stations[i+1][0])i++;
      const l=stations[i],h=stations[i+1],t=cap((x-l[0])/(h[0]-l[0])),p=stations[Math.max(0,i-1)],q=stations[Math.min(stations.length-1,i+2)];
      return [1,2,3,4].map(j=>{const s=(h[0]-l[0]),m=(h[j]-p[j])/(h[0]-p[0])*s,n=(q[j]-l[j])/(q[0]-l[0])*s;
        return (1-t)*(1-t)*(1+2*t)*l[j]+t*t*(3-2*t)*h[j]+t*(1-t)*((1-t)*m-t*n);});
    }
    const light=C(0xf0cfc6),rose=C(0xc38c92),cream=C(0xf7dec8);
    function costalFold(x,a){
      const lift=Math.cos(a),flank=Math.abs(Math.sin(a));
      const range=T.MathUtils.smoothstep(x,-.76,-.57)*(1-T.MathUtils.smoothstep(x,.57,.78));
      const extent=range*T.MathUtils.smoothstep(flank,.30,.86);
      const position=(x+.70)*6.75+.24*lift-.31*lift*lift+.036*Math.sin(8*x+2*a);
      const phase=position-Math.round(position);
      const groove=Math.exp(-((phase/.125)**2)),fold=Math.exp(-(((phase-.19)/.22)**2));
      return [extent*groove,extent*fold];
    }
    function skinPoint(x,a){
      const [y,z,h,w]=sample(x),sn=Math.sin(a),cs=Math.cos(a),head=cap((-x-.9)/.4);
      const [groove,fold]=costalFold(x,a),relief=-.0125*groove+.0065*fold;
      return V(x,y+(h+.32*relief)*Math.sign(cs)*Math.pow(Math.abs(cs),1-.24*head),z+(w+relief)*sn);
    }
    function skinTone(x,a){
      const dors=Math.max(0,Math.cos(a)),m=.50+.22*Math.sin(19*x+8*a)+.16*Math.sin(57*x-13*a)+.1*Math.cos(23*a);
      const flush=Math.exp(-((x+1.27)**2/.16))*Math.max(0,1-Math.cos(a)**2);
      const [groove,fold]=costalFold(x,a);
      return light.clone().lerp(rose,.09+dors*.19*m+flush*.19+.075*groove).lerp(cream,.21*(1-dors)+.055*fold);
    }
    solid('skin',376,76,(u,a)=>skinPoint(mix(-2.03,2.49,u),a),(u,a,p)=>skinTone(p.x,a));
    // Pigment lies within the skin. Draw the markings at texture resolution so they
    // stay flat in close-ups and add no volume to the recorded skin geometry.
    function skinTextures(){
      const w=1024,h=512,col=new Uint8Array(w*h*4),height=new Uint8Array(w*h*4);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const i=4*(x+w*y),fine=rand(),grain=cap(.5+.22*Math.sin(.077*x+.053*y)+.12*Math.cos(.16*y-.043*x)+.22*(fine-.5));
        col[i]=252-5*grain;col[i+1]=250-8*grain;col[i+2]=249-8*grain;col[i+3]=255;
        height[i]=height[i+1]=height[i+2]=117+24*fine+9*grain;height[i+3]=255;
      }
      function speck(x,y,rx,ry,tint,alpha){
        const phase=rand()*tau;
        for(let py=Math.max(0,Math.floor(y-ry*1.3));py<=Math.min(h-1,y+ry*1.3);py++)for(let px=Math.max(0,Math.floor(x-rx*1.3));px<=Math.min(w-1,x+rx*1.3);px++){
          const dx=(px-x)/rx,dy=(py-y)/ry,dir=Math.atan2(dy,dx);
          const r=Math.hypot(dx,dy)*(1+.14*Math.sin(3*dir+phase)+.08*Math.sin(7*dir-phase));
          const k=alpha*(1-T.MathUtils.smoothstep(r,.18,1.15)),o=(py*w+px)*4;
          for(let c=0;c<3;c++)col[o+c]=mix(col[o+c],tint[c],k);
        }
      }
      for(let j=0;j<245;j++){
        const cx=(-1.925+Math.pow(rand(),1.22)*(j<213?.91:2.76)+2.03)/4.52*w;
        const cy=h*(.48+.53*Math.pow(rand(),.70)),span=.75+2.35*rand()**1.8;
        const tint=rand()<.21?[218,185,149]:[94+rand()*29,78+rand()*23,82+rand()*17];
        const intensity=.19+.43*rand();
        speck(cx,cy,span*1.10,span*2.65,tint,intensity);
        for(let i=0;i<1+Math.floor(3*span);i++){
          const a=rand()*tau,d=2+rand()*6;
          speck(cx+d*Math.cos(a),cy+d*Math.sin(a),.65+rand()*1.15,.65+rand()*1.25,tint,intensity*.69);
        }
      }
      function texture(data){
        const map=new T.DataTexture(data,w,h,T.RGBAFormat);
        map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
        return map;
      }
      const map=texture(col);map.colorSpace=T.SRGBColorSpace;
      return {map,bumpMap:texture(height)};
    }
    // A continuous median fold becomes deepest above and below the muscular tail.
    solid('fins',94,22,(u,a)=>{
      const x=mix(-.84,2.485,u),[y,z,h]=sample(x),s=Math.sin(pi*u),t=cap((x-.58)/.60);
      const dorsal=.06*s+(.21+.05*Math.sin(3*u))*Math.sin(pi*cap((x+.04)/2.55))**.85;
      const ventral=.155*t*Math.sin(pi*cap((x-.70)/1.78))**.88;
      const top=y+h+dorsal,bottom=y-h*t-ventral,cos=Math.cos(a);
      const w=(.008+.017*(1-Math.abs(cos)))*Math.pow(s,.45);
      return V(x,mix(bottom,top,(cos+1)*.5),z+w*Math.sin(a));},
      (u,a)=>C(0xc89287).lerp(C(0xf4c5ae),.35+.32*Math.abs(Math.cos(a))+.09*Math.sin(104*u)));
    // Smooth, exposed backs of the rami face away from the filament-bearing surface.
    // Hand-shaped axes share the local coordinate system of the skin and the cut sections.
    const rami=[
      [[-1.218,.162,.296],[-1.239,.259,.454],[-1.308,.651,.565],[-1.188,.784,.694]],
      [[-1.145,.109,.296],[-1.088,.214,.493],[-1.027,.714,.786],[-.849,.723,.908]],
      [[-1.057,.063,.271],[-.966,.135,.425],[-.720,.499,.844],[-.443,.421,.998]]
    ];
    const shaftBack=C(0xe4afa8),shaftVentral=C(0xab5065);
    const filamentBase=C(0x8e3653),filamentEdge=C(0xdd7187),filamentTip=C(0xf29ea5);
    let gillSeed=64511;
    const gillRandom=()=>((gillSeed=(Math.imul(1664525,gillSeed)+1013904223)>>>0)/4294967296);
    function gillFrame(axis,t,side){
      const tangent=axis.getTangent(t).normalize();
      const ventral=V(.57,-1,side*.06);
      ventral.addScaledVector(tangent,-ventral.dot(tangent)).normalize();
      const flank=V().crossVectors(tangent,ventral).normalize().multiplyScalar(side);
      // A short basal flare lies under the skin. Each radius tapers to a rounded distal tip.
      const radius=(.037+.036*Math.exp(-7*t))*(1-.80*t)*Math.min(1,Math.sqrt((1-t)*19));
      return {p:axis.getPoint(t),tangent,ventral,flank,radius};
    }
    function buildGill(side,g){
      const control=rami[g].map(([x,y,z],i)=>{
        const flex=side<0?(i/3)**2:0;
        return V(x+(.082-.037*g)*flex,y+(.051*g-.038)*flex,side*(z-(.052+.015*g)*flex));
      });
      const axis=new T.CubicBezierCurve3(...control),rings=44;
      const frames=Array.from({length:rings+1},(_,i)=>gillFrame(axis,i/rings,side));
      function neckCoordinates(t){
        const p=axis.getPoint(t),[y,z,h,w]=sample(p.x),head=cap((-p.x-.9)/.4);
        const sn=(p.z-z)/w,ny=(p.y-y)/h,cs=Math.sign(ny)*Math.abs(ny)**(1/(1-.24*head));
        return {x:p.x,a:Math.atan2(sn,cs),outside:sn*sn+cs*cs>1};
      }
      let inside=0,outside=.6;
      for(let i=0;i<14;i++){
        const t=(inside+outside)/2;
        if(neckCoordinates(t).outside)outside=t;else inside=t;
      }
      const neck=neckCoordinates(outside),basalColor=skinTone(neck.x,neck.a);
      // A shallow fold follows the actual neck surface and slopes into the base of each ramus.
      function rootSkin(u,a){
        const r=Math.sin(pi*u),x=neck.x+.092*r*Math.cos(a);
        const angle=neck.a+side*.48*r*Math.sin(a);
        return {x,angle};
      }
      solid('gills',20,28,(u,a)=>{
        const {x,angle}=rootSkin(u,a),p=skinPoint(x,angle);
        const along=skinPoint(x+.001,angle).sub(skinPoint(x-.001,angle));
        const around=skinPoint(x,angle+.002).sub(skinPoint(x,angle-.002));
        const normal=around.cross(along).normalize(),height=-Math.cos(pi*u);
        return p.addScaledVector(normal,-.006+(height>0?.030*height**4:-.015*height**2));
      },(u,a)=>{
        const {x,angle}=rootSkin(u,a);
        return skinTone(x,angle).lerp(shaftBack,.18*Math.max(0,-Math.cos(pi*u))**3);
      });
      solid('gills',rings,26,(t,a)=>{
        const f=frames[Math.round(t*rings)];
        if(t===0||t===1)return f.p;
        return f.p.clone().addScaledVector(f.flank,f.radius*1.15*Math.sin(a)).addScaledVector(f.ventral,f.radius*.81*Math.cos(a));
      },(t,a)=>{
        const underside=.5+.5*Math.cos(a);
        const vein=Math.exp(-12*(1-Math.cos(a-.19*Math.sin(t*14+g))));
        const color=shaftBack.clone().lerp(shaftVentral,.1+.48*underside+.28*vein);
        return color.lerp(basalColor,1-T.MathUtils.smoothstep(t,outside+.012,outside+.22));
      });
      // Unequally spaced bundles along the underside form a fringe with depth.
      // Each filament is one closed, flattened soft body containing no artificial branching.
      const density=[34,39,35][g];
      for(const [band,meanAngle] of [-1.35,-.72,-.06,.62,1.36].entries()){
        const edge=band===0||band===4,count=density+(edge?1:-5);
        const offset=[.17,.61,.35,.52,.77][band];
        for(let i=0;i<count;i++){
          const station=(i+offset+(gillRandom()-.5)*.70)/count;
          const t=.18+.796*station+.012*Math.sin(station*7*pi+g*.8+side*.61);
          const f=gillFrame(axis,t,side),wave=t*16.3+g*.83;
          const angle=meanAngle+.27*Math.sin(wave+band*.62)+.5*(gillRandom()-.5);
          const c=Math.cos(angle),s=Math.sin(angle);
          const radial=f.ventral.clone().multiplyScalar(c).addScaledVector(f.flank,s).normalize();
          const lateral=f.flank.clone().multiplyScalar(c).addScaledVector(f.ventral,-s);
          const start=f.p.clone().addScaledVector(f.flank,s*f.radius*.95).addScaledVector(f.ventral,c*f.radius*.66);
          const envelope=Math.sin(pi*cap((t-.07)/.95))**.62;
          const length=(.048+.14*envelope)*(edge?1:.91)*(.70+.48*gillRandom()+.16*Math.sin(wave));
          const sweep=.10+.31*t+.25*Math.sin(wave+band)+.26*(gillRandom()-.5);
          const curl=(.28*Math.sin(wave*1.3+band)+.42*(gillRandom()-.5))*length;
          const bend=length*(.08+.22*gillRandom());
          const p1=start.clone().addScaledVector(radial,length*.32).addScaledVector(f.tangent,-.11*length);
          const p2=start.clone().addScaledVector(radial,length*.78).addScaledVector(f.tangent,sweep*length).addScaledVector(lateral,curl*.26+bend);
          const end=start.clone().addScaledVector(radial,length*.84).addScaledVector(f.tangent,(sweep+.33)*length).addScaledVector(lateral,curl);
          const filament=new T.CubicBezierCurve3(start,p1,p2,end);
          const twist=(gillRandom()-.5)*2.6,ripplePhase=gillRandom()*tau;
          const ripple=length*(.034+.079*gillRandom()),frequency=5.9+3*gillRandom();
          const flow=V(.26+.47*gillRandom(),-.53+.45*gillRandom(),side*(gillRandom()-.49));
          function filamentPoint(u){
            return filament.getPoint(u).addScaledVector(flow,length*u*u*.54)
              .addScaledVector(lateral,ripple*u**1.45*Math.sin(ripplePhase+u*frequency));
          }
          const stations=[0,.07,.18,.31,.45,.60,.74,.86,.94,.984,1],steps=stations.length-1;
          const maxWidth=(.0050+.0026*gillRandom())*(.75+.25*envelope);
          const shade=filamentBase.clone().lerp(filamentEdge,(edge?.13:.01)+.28*gillRandom());
          const filamentRings=stations.map(u=>{
            const tangent=filamentPoint(Math.min(1,u+.001)).sub(filamentPoint(Math.max(0,u-.001))).normalize();
            const wide=lateral.clone().addScaledVector(tangent,-lateral.dot(tangent)).normalize();
            wide.applyAxisAngle(tangent,twist*u);
            const thin=V().crossVectors(tangent,wide);
            const width=maxWidth*(.74+.24*Math.sin(pi*u))*(1-.30*u)*Math.sqrt(Math.min(1,(1-u)*13));
            return {p:filamentPoint(u),wide,thin,width};
          });
          solid('gills',steps,7,(u,a)=>{
            const k=filamentRings[Math.round(u*steps)];
            if(u===0||u===1)return k.p;
            return k.p.clone().addScaledVector(k.wide,k.width*Math.cos(a)).addScaledVector(k.thin,k.width*.52*Math.sin(a));
          },(u,a)=>shade.clone().lerp(filamentEdge,.05+.34*u+.31*Math.abs(Math.cos(a))**3).lerp(filamentTip,.54*u**3));
        }
      }
    }
    for(const side of [-1,1]){
      for(let g=0;g<rami.length;g++)buildGill(side,g);
      const eye=skinPoint(-1.692,side*.91),gaze=V(-.20,.59,side*.78).normalize();
      const right=V(1,0,0).addScaledVector(gaze,-gaze.x).normalize(),up=gaze.clone().cross(right).normalize();
      eye.addScaledVector(gaze,-.006);
      const iris=C(0x483a36),outerEye=C(0x735d59),pupil=C(0x1b191c);
      solid('eyes',30,56,(u,a)=>{
        const r=Math.sin(pi*u);
        return eye.clone().addScaledVector(gaze,-Math.cos(pi*u)*.033).addScaledVector(right,.046*r*Math.cos(a)).addScaledVector(up,.041*r*Math.sin(a));
      },(u,a)=>{
        const r=Math.sin(pi*u);
        if(u<.5)return outerEye;
        const grain=.13*Math.sin(17*a+.5)+.1*Math.cos(23*a-4*u);
        return iris.clone().lerp(outerEye,cap(.16+grain+.67*T.MathUtils.smoothstep(r,.80,1))).lerp(pupil,1-T.MathUtils.smoothstep(r,.54,.64));
      });
      const nose=skinPoint(-1.91,side*.78);blob('skin',nose.toArray(),[.015,.006,.011],C(0x9b7b6c),0,10);
      const joint=(x,y,z)=>[x,y,side*z];
      for(const hind of [false,true]){
        const id=hind?'hindlimbs':'forelimbs',x0=hind?.73:-.66,asym=side<0?(hind?.063:-.038):0;
        const root=joint(x0,-.055,(hind?.166:.202)),elbow=joint(x0+(hind?-.206:.133)+asym,-.180,.385);
        const ankle=joint(x0+(hind?.174:-.103)+asym,-.289,hind?.628:.548);
        const palm=joint(ankle[0]-.065,-.30,Math.abs(ankle[2])+.079);
        tube(id,[root,elbow,ankle,palm],[hind?.105:.092,hind?.076:.06,.039,.025],light,14,27);
        // The short palm overlaps the wrist and all proximal phalanges.
        blob(id,palm,[.052,.020,.048],light,0,18);
        for(let j=0;j<(hind?5:4);j++){
          const frac=j/(hind?4:3),an=-.99+frac*1.95,len=(.10+.102*Math.sin(pi*(.11+.78*frac)))*(hind?1.10:1);
          const dx=-Math.cos(an+.65)*len,dz=Math.sin(an+.65)*len;
          const b=joint(palm[0]+(frac-.5)*.063,-.300,Math.abs(palm[2])+(frac-.5)*.041);
          const t=[b[0]+dx,-.313+.012*frac,b[2]+side*dz];
          tube(id,[b,[(b[0]+t[0])/2,-.309,(b[2]+t[2])/2],t],[.016,.012,.003],light.clone().lerp(rose,.13),8,10);
        }
      }
    }
    // The commissures curve around the broad head and meet in one arc.
    // Each lip follows the transverse shape all the way to the anterior pole.
    const lips=Array.from({length:73},(_,j)=>{
      const q=(j-36)/36,t=q*q,x=-2.03+.565*t,a=1.76-.11*Math.sin(pi*t)-.12*t;
      const p=skinPoint(x,Math.sign(q)*a);
      p.y+=.0005;
      return p.toArray();
    });
    const seam=lips.map(([x,y,z])=>[x-.0045*Math.exp(-65*(x+2.03)),y-.004,z+.0045*Math.tanh(15*z)]);
    const lip=lips.map(([x,y,z])=>[x+.001,y-.011,z-.001*Math.tanh(15*z)]);
    tube('mouth',lips,[.0004,.004,.006,.006,.006,.004,.0004],C(0xc88e88),10,110);
    tube('mouth',lip,[.0004,.006,.008,.008,.008,.006,.0004],C(0xe6baaa),10,110);
    tube('mouth',seam,[.0001,.002,.0026,.0027,.0026,.002,.0001],C(0x865b5a),8,110);
    const nerve=C(0xf3d5a2),bone=C(0xebd1ad),lung=C(0xd5988f);
    for(const side of [-1,1]){
      blob('brain',[-1.66,.130,side*.055],[.103,.04,.042],nerve,-.05);
      blob('brain',[-1.46,.129,side*.070],[.15,.073,.068],nerve);
      blob('brain',[-1.245,.130,side*.050],[.081,.050,.048],nerve);
      tube('lungs',[[-.92,.001,side*.055],[-.77,.051,side*.114],[-.54,.061,side*.152],[-.16,.07,side*.178],[.26,.070,side*.134],[.48,.057,side*.104]],[.010,.022,.060,.048,.035,.002],lung,18,38);
      tube('kidneys',[[.04,.115,side*.082],[.26,.113,side*.101],[.50,.102,side*.115],[.70,.075,side*.095],[.81,.064,side*.061]],[.011,.027,.039,.037,.014],C(0x9e665c),16,29);
      tube('kidneys',[[.55,.096,side*.085],[.76,.047,side*.057],[.89,-.055,side*.022]],[.009,.007,.003],C(0xd1a281));
      blob('heart',[-.837,-.030,side*.054],[.07,.049,.046],C(0xb66468),.3);
      for(let i=0;i<15;i++){const x=-.82+i*.099,[y,z,h]=sample(x),width=.10+.043*Math.sin(pi*i/15);
        tube('spine',[[x,y+h*.52,z+side*.015],[x+.017,y+h*.46,z+side*width*.66],[x+.040,y+h*.23,z+side*width]],[.011,.008,.003],bone,7,9);}
    }
    blob('brain',[-1.13,.116,0],[.119,.042,.052],nerve,-.09);
    const chord=[];for(let j=0;j<24;j++){const x=mix(-1.1,2.15,j/23),[y,z,h]=sample(x);chord.push([x,y+h*.72,z]);}
    tube('cord',chord,[.020,.016,.012,.004],nerve,9,57);
    for(let i=0;i<36;i++){
      const x=-1.025+i*.092,[y,z,h]=sample(x),s=1-.70*i/35;
      blob('spine',[x,y+h*.49,z],[.048,.027*s,.033*s],bone,-.025,12);
      blob('spine',[x+.008,y+h*.49+.020*s,z],[.021,.029*s,.015*s],bone,0,10);
    }
    blob('heart',[-.798,-.086,.006],[.093,.063,.075],C(0xb16764),.22);
    tube('heart',[[-.778,-.066,0],[-.839,-.032,-.035],[-.94,-.049,-.027]],[.024,.018,.012],C(0xc1776b));
    blob('liver',[-.39,-.096,-.078],[.273,.082,.120],C(0x9b6353),-.06,28);
    blob('liver',[-.47,-.096,.051],[.18,.067,.085],C(0xa66d59),.06,24);
    blob('liver',[-.248,-.153,-.012],[.057,.027,.032],C(0x829056),.22);
    tube('stomach',[[-1.21,-.034,.026],[-.91,-.02,.047],[-.68,-.018,.106],[-.40,-.022,.14],[-.10,-.047,.15],[.037,-.07,.096],[.025,-.075,.034]],[.027,.027,.034,.071,.078,.044,.025],C(0xd8a998),18,44);
    const gut=[[.027,-.076,.034],[.105,-.088,-.064],[.245,-.087,-.13],[.355,-.105,-.055],[.221,-.105,.025],[.154,-.100,.134],[.332,-.104,.137],[.478,-.093,.026],[.418,-.105,-.099],[.53,-.077,-.147],[.659,-.073,-.086],[.784,-.072,-.066],[.87,-.103,-.047]];
    tube('gut',gut,[.024,.033,.038,.036,.042,.037,.022],C(0xc99b88),14,88);
    for(const [i,[id]] of rows.entries()){
      const b=buffers.get(id),g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3));g.setIndex(b.ix);g.computeVertexNormals();
      let mat;
      const base={vertexColors:true,side:T.DoubleSide};
      if(id==='skin'){
        const uv=[];
        for(let j=0;j<b.pos.length;j+=3){
          const x=b.pos[j],[y,z,ry,rz]=sample(x),head=cap((-x-.9)/.4);
          const dy=(b.pos[j+1]-y)/Math.max(.00001,ry),dz=(b.pos[j+2]-z)/Math.max(.00001,rz);
          const a=Math.atan2(dz,Math.sign(dy)*Math.abs(dy)**(1/(1-.24*head)));
          uv.push(cap((x+2.03+.055*Math.sin(a))/4.52),1-Math.abs(a)/pi);
        }
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        mat=new T.MeshPhysicalMaterial({...base,...skinTextures(),roughness:.53,bumpScale:.0012,clearcoat:.26,clearcoatRoughness:.29,envMapIntensity:.70});
      }else if(id==='gills'){
        mat=new T.MeshPhysicalMaterial({...base,roughness:.59,sheen:.30,sheenColor:0xc5657e,sheenRoughness:.61,clearcoat:.11,clearcoatRoughness:.36,envMapIntensity:.61});
      }else if(id==='eyes'){
        mat=new T.MeshPhysicalMaterial({...base,roughness:.23,clearcoat:.59,clearcoatRoughness:.16,envMapIntensity:.95});
      }else mat=new T.MeshStandardMaterial({...base,roughness:.69});
      const mesh=new T.Mesh(g,mat);mesh.userData.part=id;(i<7?outer:inner).add(mesh);
    }
    return {outer,inner,center:[.07,.08,0],radius:2.72};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.axolotl={name:'美西螈',latin:'Ambystoma mexicanum',category:'脊索动物 · 两栖纲',view:{azimuth:-.49,elevation:.41},
    habitat:'墨西哥城南部索奇米尔科淡水湿地。野外个体常呈暗色，本件采用饲养种群常见的白体黑眼外观。',
    summary:'头后各有三枝羽状外鳃，四肢与带鳍褶的长尾并存。成体仍保持外鳃，适于在淡水中生活。',
    note:'白体黑眼型成年个体的原创教学模型。三对外鳃保留各自的鳃柄和鳃丝，鳃丝数量、姿态及颜色为示意。椎节和肠袢按观察尺度减数。模型将脑、心、肺、肝与泌尿消化器官绘在同一体轴上。',
    sources:[{"title":"Animal Animator · 美西螈全身三维模型","url":"https://sketchfab.com/3d-models/pink-axolotl-ambystoma-mexicanum-d9740a64074d40c98f87bc793f12cef5"},{title:'美国地质调查局 · 美西螈的形态、生境与终生外鳃',url:'https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=3973'},
      {title:'肯塔基大学 Ambystoma Genetic Stock Center · 外部结构、头部近照与白色个体',url:'https://ambystoma.uky.edu/teachers-materials/images/'},
      {title:'Saito 等 · 美西螈外鳃的完整鳃柄与鳃丝，图 1–2',url:'https://doi.org/10.1016/j.ydbio.2019.04.011'},
      {title:'Gross and ultrasonographic anatomy of the coelomic organs of healthy axolotls · 体腔器官解剖',url:'https://pubmed.ncbi.nlm.nih.gov/38251990/'},
      {title:'Magnetic resonance imaging and histology of the axolotl brain · 脑图谱',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8110773/'}],
    parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build};
})();
