/* Leopard gecko with continuous sculpted head, torso and annulated original tail. */
(() => {
  'use strict';
  const rows=[
    ['skin','颗粒鳞与疣鳞','体表','头、躯干及四肢表面，背面可见散在的较大疣状鳞。','角质鳞片构成体表屏障，覆盖并保护皮肤。','沿背部的黄褐底色寻找深色斑块，再放大辨认细小颗粒间突起的较大鳞。'],
    ['eyes','眼与活动眼睑','感觉','头侧，位于耳孔前上方。','视觉参与定位猎物。眼睑可活动并保护眼球。','观察浅金色虹膜环绕的狭长竖瞳，以及上下眼睑的弧形边缘。竖瞳的宽度会随光照改变。'],
    ['ear','外耳孔','听觉','头部两侧，在眼的后下方。','外耳孔开口深处的鼓膜接收空气振动。','轻微转向头侧，辨认眼后小而暗的开口。'],
    ['feet','四肢与趾爪','运动','胸带与骨盆两侧，各有一对向身体外展开的短肢。','细趾和爪帮助地栖守宫在粗糙地面行走和攀附。','观察五趾长度和方向的差异。豹纹守宫的趾端细长，缺少一些树栖守宫具有的宽大黏附趾垫。'],
    ['tail','环节状粗尾','储能与运动','泄殖腔之后。尾根变窄，较粗的尾体逐渐过渡到尖尾端。','尾部可储存脂肪，在食物短缺时提供能量。','转到背侧对照环状鳞列与深浅相间的色带。该模型表现成年个体的原生尾。'],
    ['lung','肺与气管','呼吸','气管经过颈腹侧，成对的肺位于体腔前部偏背侧。','空气经气管和支气管进入肺，在肺壁与血液进行气体交换。','观察气管的分支，沿左右两条浅色肺囊向尾端查看。'],
    ['heart','心脏','循环','体腔前方、前肢根部稍后，位于两肺之间偏腹侧。','心房与心室推动血液流经肺循环和体循环。多数蜥蜴具有两个心房及内部分隔的心室。','沿动脉向后找到深红色心室，再比较心脏与肝脏的位置。'],
    ['liver','肝与胆囊','消化与代谢','位于心脏后方、体腔中前部。胆囊紧靠肝叶。','肝参与营养代谢并分泌胆汁。胆囊储存胆汁，参与脂质消化。','红褐色肝叶边缘附近有一枚小型绿色胆囊，转动能观察其相对位置。'],
    ['stomach','胃','消化','食管尾端相连的长囊，位于肝后方偏左。','胃壁的收缩与胃液共同参与食物的分解。','顺着细长食管往后观察较宽的胃体，再追踪收窄的幽门端。'],
    ['intestine','肠道','消化','由胃的幽门端延续到腹腔中后段，末端向泄殖腔方向延伸。','小肠消化并吸收营养，后肠运送食物残渣。','转动标本，辨认相互错开的肠袢，并与偏背侧的肾区分。'],
    ['kidney','肾','泌尿','成对位于躯干尾侧、骨盆附近的背侧区域。','肾参与代谢废物的排出和水盐调节。','从背面看接近后肢的一对深色组织，比较其与肠袢的深浅位置。'],
  ];
  rows.push(
    ['brain','脑与延髓','神经','头部颅腔内，在两眼之间及其后方。','脑整合感觉与运动信息，后端由延髓连续至脊髓。','从头背面比较前方成对的大脑半球与后方的视叶和狭窄延髓。'],
    ['ovaries','卵巢与输卵管','生殖','雌性个体体腔中后部偏背，左右卵巢靠近肾前端。','卵巢中的卵泡发育；排出的卵由输卵管接纳，再向泄殖腔输送。','寻找左右两簇大小不一的卵泡。输卵管前端的漏斗邻近卵巢。'],
    ['fat','腹腔脂肪体','储能','位于体腔后部、肠袢与腹侧体壁间，左右成对。','储存能量，与粗尾中的脂肪共同组成能量储备。','找出浅黄色的两条脂肪体，再跟背侧的小球状卵泡比较轮廓。'],
    ['cloaca','泄殖腔','消化与泌尿生殖','位于后肢之间、尾根之前，接受肠道和泌尿生殖管道的开口。','是粪便及泌尿、生殖产物通向体外的共同通道。','沿后肠向尾根追踪，注意体腔器官止于尾基之前。']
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

    // x, middle height, vertical radius, lateral radius, lateral center. The
    // centerline curves subtly along the body and more strongly along the tail.
    const stations=[[-2.22,.067,0,0,-.043],[-2.17,.080,.077,.105,-.042],[-2.04,.104,.12,.163,-.044],[-1.87,.123,.165,.211,-.046],[-1.64,.135,.209,.272,-.04],[-1.41,.122,.19,.288,-.031],[-1.235,.104,.152,.221,-.019],[-1.04,.073,.151,.196,-.009],[-.80,.058,.198,.285,.004],[-.52,.057,.237,.322,.035],[-.13,.036,.256,.354,.069],[.24,.016,.229,.336,.081],[.54,.001,.207,.276,.069],[.73,-.011,.150,.188,.059],[.90,-.042,.111,.137,.054],[1.10,-.070,.146,.187,.084],[1.34,-.095,.174,.215,.139],[1.64,-.126,.16,.194,.223],[1.94,-.146,.121,.144,.271],[2.23,-.173,.067,.081,.233],[2.49,-.198,.027,.033,.15],[2.61,-.211,0,0,.077]];
    const xMin=stations[0][0],xMax=stations.at(-1)[0],tailX=.902;
    function proportions(x){
      const [c,h,w,z]=profile(stations,x);
      const cheekMass=Math.exp(-(((x+1.49)/.225)**2)),tail=soften((x-.82)/1.68);
      const chestLift=.065*Math.exp(-(((x+.815)/.45)**2));
      const tip=soften((x-xMin)/.032),u=clip((x-xMin)/.05),arc=Math.sqrt(u*(2-u));
      // Round the snout through its anterior pole without an open end ring.
      const height=mix(.077*arc,h,soften(u)),width=mix(.105*arc,w,soften(u));
      return [c+chestLift+.015*cheekMass+.018*Math.sin(P*tail),height+.019*cheekMass*tip+.011*Math.sin(P*tail),
        width+.032*cheekMass*tip+.018*Math.sin(P*tail),z+.29*Math.sin(1.5*P*tail)*tail];
    }
    function shape(x,a){
      const [c,h,w,z]=proportions(x),sin=Math.sin(a),cos=-Math.cos(a);
      const tail=soften((x-.82)/.29),t=(x-.83)*53+1.7*Math.sin(a)*Math.sin((x-.83)*2.7);
      const band=1-tail*(.026+.048*(.5+.5*Math.cos(t))**7);
      const exp=x<-1?.84:.94;
      return [x,c+Math.sign(cos)*Math.abs(cos)**exp*h*band,z+Math.sign(sin)*Math.abs(sin)**exp*w*band];
    }
    function cheek(x,y,s) {
      const [c,h,w,mid]=proportions(x),q=clip((y-c)/h,-.996,.996);
      return mid+s*w*Math.max(.002,1-Math.abs(q)**(2/.84))**(.84/2);
    }
    const hash=(i,j)=>{let n=Math.imul(i^95717,1610612741)^Math.imul(j+1229,2097593);n=Math.imul(n^(n>>>15),2246822519);return ((n^(n>>>13))>>>0)/4294967296;};
    const wrap=(x,n)=>(x%n+n)%n;
    const W=1024,H=448,data=new Uint8Array(W*H*4),relief=new Uint8Array(W*H);
    const cells=Array.from({length:36},(_,x)=>Array.from({length:15},(_,y)=>({cx:.19+.62*hash(x,y),cy:.19+.62*hash(x+41,y),r:.15+.24*hash(x+109,y),shade:hash(x+76,y),phi:hash(x+123,y)*TAU})));
    for(let row=0;row<H;row++)for(let col=0;col<W;col++){
      const u=(col+.5)/W,v=(row+.5)/H,a=v*TAU,c=-Math.cos(a),x=mix(xMin,xMax,u);
      const dorsal=soften((c+.60)/.98), fore=1-soften((x+1.25)/.32),tail=soften((x-.82)/.31);
      const gold=soften((x+1.4)/1.0)*(1-.4*tail),folds=Math.cos(11*x+.46*Math.sin(v*TAU*3.0));
      let r=mix(220,188+25*gold,dorsal),g=mix(211,153+15*gold,dorsal),b=mix(187,83-3*gold,dorsal);
      const band=tail*soften((folds-.40)/.35)*dorsal*.70;
      r=mix(r,143,band);g=mix(g,129,band);b=mix(b,117,band);
      const cap=tail*(1-soften((folds+.42)/.48))*.65;
      r=mix(r,218,cap);g=mix(g,209,cap);b=mix(b,185,cap);
      // Distorted patch boundaries and subordinate flecks give the leopard
      // marks their irregular silhouettes. The ventral side fades to cream.
      const xx=36*u+.105*Math.sin(8*a+9*x)+.033*Math.sin(19*x+3*a);
      const yy=15*v+.104*Math.sin(8*x+3*a)+.054*Math.cos(9*a-12*x);
      const cx=Math.floor(xx),cy=Math.floor(yy);
      let ink=0,shade=0;
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
        const cell=cells[wrap(cx+i,36)][wrap(cy+j,15)];
        const dx=xx-(cx+i+cell.cx),dy=(yy-(cy+j+cell.cy))*.91;
        const theta=Math.atan2(dy,dx)+cell.phi;
        const size=cell.r*(.84+.22*fore)*(1+.25*tail*Math.max(0,folds))*(1+.12*Math.sin(3*theta)+.085*Math.cos(5*theta));
        const ring=1-soften((Math.hypot(dx,dy)-size+.032)/.060);
        if(ring>ink){ink=ring;shade=cell.shade;}
      }
      ink*=soften((x-xMin)/.092)*soften((c+.5)/.43)*(.87+.10*fore);r=mix(r,47+19*shade,ink);g=mix(g,45+13*shade,ink);b=mix(b,42+12*shade,ink);
      const gy=v*88,rr=Math.floor(gy),gx=u*212+(rr%2)*.5+.16*Math.sin(88*u+15*v);
      const rim=1-soften(Math.abs(Math.hypot((gx%1-.5)*1.12,(gy%1-.5)*.95)-.405)/.10);
      const noise=(hash(col,row)-.5)*10,grain=noise-7*rim+2.3*Math.sin(51*u+20*a);
      relief[row*W+col]=Math.round(136-66*rim+noise*1.2+17*Math.sin(P*(gy%1))*Math.sin(P*(gx%1)));
      const o=(row*W+col)*4;data[o]=clip(r+grain,0,255);data[o+1]=clip(g+grain,0,255);data[o+2]=clip(b+grain,0,255);data[o+3]=255;
    }
    const tex=new T.DataTexture(data,W,H,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
    const grainMap=new T.DataTexture(relief,W,H,T.RedFormat);grainMap.wrapT=T.RepeatWrapping;
    grainMap.minFilter=T.LinearMipmapLinearFilter;grainMap.magFilter=T.LinearFilter;grainMap.generateMipmaps=true;grainMap.needsUpdate=true;
    const surface=mat(0xffffff,{map:tex,bumpMap:grainMap,bumpScale:.0022,side:T.DoubleSide,roughness:.80});
    function coat(id,first,last,num) {
      const along=t=>mix(first,last,.5-.5*Math.cos(t*P));
      const g=grid(num,78,(t,b)=>shape(along(t),b*TAU));
      const uv=g.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setX(i,(along(uv.getX(i))-xMin)/(xMax-xMin));
      mesh(outer,id,g,surface);
    }
    coat('skin',xMin,tailX,186);coat('tail',tailX,xMax,135);
    // Low rounded tubercles: sample the coat beneath each one so pigment is
    // continuous over darker as well as lighter scales.
    function addTubercles(first,last,id,count){
      const o=new T.InstancedMesh(new T.SphereGeometry(1,8,5),mat(0xffffff),count),dummy=new T.Object3D();
      for(let i=0;i<count;i++){
        const x=mix(first,last,rand()),v=mix(.16,.84,rand()),p=shape(x,v*TAU),u=(x-xMin)/(xMax-xMin);
        const n=V(0,-Math.cos(v*TAU),Math.sin(v*TAU)).normalize();dummy.position.set(...p);
        dummy.quaternion.setFromUnitVectors(V(0,1,0),n);const r=(.009+.011*rand())*(id==='tail'?.83:1);
        dummy.scale.set(r*1.1,r*.49,r);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);
        const j=(Math.floor(v*H)*W+Math.floor(u*W))*4;
        const c=new T.Color().setRGB(data[j]/255,data[j+1]/255,data[j+2]/255,T.SRGBColorSpace);
        o.setColorAt(i,c.multiplyScalar(.95+rand()*.12));
      }o.userData.part=id;outer.add(o);
    }
    addTubercles(-1.37,.83,'skin',365);addTubercles(1.0,2.23,'tail',106);
    const dark=mat(0x433e33),ochre=mat(0xb0945c),ivory=mat(0xc4bba0);
    const headScales=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.79});
    function facialPigment(xx,yy,s){
      const [cy,h]=proportions(xx),q=clip((yy-cy)/h,-1,1),c=Math.sign(q)*Math.abs(q)**(1/.84);
      const angle=Math.acos(-c),u=clip((xx-xMin)/(xMax-xMin)),v=(s>0?angle:TAU-angle)/TAU;
      const j=(Math.min(H-1,Math.floor(H*v))*W+Math.min(W-1,Math.floor(W*u)))*4;
      return new T.Color().setRGB(data[j]/255,data[j+1]/255,data[j+2]/255,T.SRGBColorSpace);
    }
    const jaw=[[-2.22,.067],[-2.113,.050],[-1.973,.042],[-1.805,.014],[-1.658,-.012],[-1.536,.003]];
    const jawHeight=xx=>profile(jaw,xx)[0];
    const commissure=Array.from({length:61},(_,i)=>{
      const u=(i-30)/30,x=mix(xMin,-1.536,u*u),y=jawHeight(x),lift=.0018;
      return [x-lift*Math.exp(-45*u*u),y,cheek(x,y,Math.sign(u))+lift*Math.tanh(11*u),.0042-.003*Math.abs(u)**6];
    });
    sweep(outer,'skin',dark,commissure,128,9);
    for(const s of [-1,1]){
      const x=-1.725,y=.184;
      mesh(outer,'eyes',grid(36,112,(r,t)=>{
        const a=t*TAU,xx=r*Math.cos(a),yy=r*Math.sin(a);
        const vein=Math.sin(a*38+r*8+.7*Math.sin(a*11))+.68*Math.cos(a*67-r*7);
        const core=C(0xa18b62).lerp(C(0x635c43),(.22+.43*soften((vein-.30)/1.0))*(.72+.28*r));
        const opening=Math.abs(xx+.06*yy+.055)/(.155*Math.max(.025,1-(yy/.92)**2)**.72);
        core.lerp(C(0x171912),1-soften((opening-.79)/.28)).lerp(C(0x605641),soften((r-.79)/.21)*.86);
        const dx=.112*xx,dy=.081*yy;
        return [x+dx,y+dy,cheek(x+dx,y+dy,s)+s*(.0014+.024*(1-r*r)),core];
      }),mat(0xffffff,{side:T.DoubleSide,vertexColors:true,roughness:.25}));
      for(const f of [-1,1]){
        mesh(outer,'eyes',grid(46,10,(u,v)=>{
          const a=P*u,taper=Math.sin(a)**.70,xx=x+.112*Math.cos(a);
          const reach=(f>0?.047:.030)*v*taper,yy=y+f*(.081*Math.sin(a)+reach);
          const height=.002*(1-v)+.010*Math.sin(P*v)*taper-.0015*v;
          const tint=facialPigment(xx,yy,s).lerp(C(0xa18b60),.22*(1-v));
          return [xx,yy,cheek(xx,yy,s)+s*height,tint];
        }),headScales);
      }
      // Inset dark auricular opening and pale raised anterior margin.
      const ex=-1.381,ey=.115,ez=cheek(ex,ey,s);
      oval(outer,'ear',ochre,[ex,ey,ez+s*.004],[.044,.059,.012],.53);
      oval(outer,'ear',dark,[ex+.003,ey+.004,ez+s*.014],[.034,.048,.007],.53);
      oval(outer,'skin',dark,[-2.09,.148,cheek(-2.09,.148,s)+s*.002],[.019,.011,.007],.15);
      // Enlarged lip scales sit directly on each jaw and taper at the oral commissure.
      for(const upper of [true,false])for(let i=0;i<9;i++){
        const from=-2.177+i*.066,to=from+.065,crest=upper?.031:.021;
        mesh(outer,'skin',grid(9,6,(u,v)=>{
          const xx=mix(from,to,u),taper=Math.sin(P*u)**.39,mouth=jawHeight(xx),height=crest*(.50+.5*taper);
          const yy=mouth+(upper?1:-1)*(.004+v*height),h=.0007+.0022*taper*Math.sin(P*v);
          const tone=facialPigment(xx,yy,s).lerp(C(upper?0xb19c75:0xc1ac85),.12+.18*(1-v));
          return [xx,yy,cheek(xx,yy,s)+s*h,tone];
        }),headScales);
      }
    }
    const pawCanvas=document.createElement('canvas');pawCanvas.width=256;pawCanvas.height=128;
    const pc=pawCanvas.getContext('2d');pc.fillStyle='#cbb277';pc.fillRect(0,0,256,128);
    for(let i=0;i<80;i++){pc.fillStyle=i%3?'#645947':'#907d57';pc.beginPath();pc.ellipse(rand()*256,rand()*128,2+rand()*6,2+rand()*5,rand()*P,0,TAU);pc.fill();}
    for(let i=0;i<9500;i++){pc.fillStyle=rand()<.5?'rgba(58,52,40,.20)':'rgba(248,237,188,.33)';pc.fillRect(rand()*256,rand()*128,1,1);}
    const pawTex=new T.CanvasTexture(pawCanvas);pawTex.colorSpace=T.SRGBColorSpace;
    const limb=mat(0xffffff,{map:pawTex,roughness:.8}),digits=mat(0xb49b72),claw=mat(0xb7a995);
    for(const side of [-1,1])for(const front of [true,false]){
      const shift=side>0?0:(front?-.12:.125), x=(front?-.81:.55)+shift,spread=side>0?0:.104;
      const shoulder=[x,front?.086:.011,side*(front?.178:.151)];
      const elbow=[x+(front?.182:-.195),front?-.058:-.129,side*((front?.516:.480)+spread*.6)];
      const wrist=[x+(front?-.111:.205),-.281,side*((front?.592:.581)+spread)];
      const upper=[(x+elbow[0])*.5,front?.047:-.022,(shoulder[2]+elbow[2])*.5,front?.115:.088,front?.102:.082];
      const forearm=[elbow[0]*.54+wrist[0]*.46,front?-.161:-.222,elbow[2]*.54+wrist[2]*.46,.065,front?.059:.069];
      sweep(outer,'feet',limb,[[...shoulder,front?.112:.09,front?.10:.086],upper,[...elbow,front?.068:.069,.067],forearm,[...wrist,.046,.032]],40,16);
      const fwd=front?-.131:.041, palm=[wrist[0]+fwd,-.305,wrist[2]+side*.072];
      sweep(outer,'feet',limb,[[...wrist,.046,.032],[(wrist[0]+palm[0])/2,-.3,(wrist[2]+palm[2])/2,.067,.037],[...palm,.063,.026]],15,11);
      // A low metacarpal pad covers the bases of all five rays. The wrist
      // and freely bent outer digits must stay connected in ventral views.
      oval(outer,'feet',limb,wrist,[.046,.033,.045]);
      oval(outer,'feet',limb,palm,[.078,.026,.058]);
      for(let j=0;j<5;j++){
        const fan=(j-2)*.054,dx=(front?-.115:-.05)+(j-2)*.069, dz=.102+.087*Math.sin(j/4*P),sx=palm[0]+fan*.55,sz=palm[2];
        const end=[sx+dx,-.325,sz+side*dz];
        sweep(outer,'feet',digits,[[sx,-.303,sz,.016],[sx+dx*.33,-.316,sz+side*dz*.32,.018],[sx+dx*.68,-.317,sz+side*dz*.65,.011],[...end,.009]],15,7);
        sweep(outer,'feet',claw,[[end[0]-dx*.065,-.324,end[2]-side*dz*.065,.008],[end[0]+dx*.083,-.331,end[2]+side*.019,.006],[end[0]+dx*.141,-.349,end[2]+side*.031,.002]],8,6);
      }
    }
    const lungs=mat(0xbc8581), tr=mat(0xbab8a0),myo=mat(0xad5149), hepatic=mat(0x935d49), gastric=mat(0xc69078), gut=mat(0xbb9a70),renal=mat(0x865951);
    for(const s of [-1,1]){
      sweep(inner,'lung',lungs,[[-.91,.125,s*.096,.024,.028],[-.72,.144,s*.121,.082,.080],[-.49,.156,s*.135,.107,.094],[-.17,.156,s*.14,.091,.075],[.072,.12,s*.12,.031,.042]],36,14);
      for(let i=0;i<4;i++){
        const xx=-.70+i*.135;
        sweep(inner,'lung',mat(0xa37170),[[xx,.212,s*.110,.004],[xx+.043,.194,s*.182,.006],[xx+.088,.157,s*.21,.004]],10,5);
      }
      sweep(inner,'kidney',renal,[[.35,.085,s*.078,.019,.020],[.45,.092,s*.109,.050,.052],[.60,.091,s*.108,.058,.059],[.72,.075,s*.081,.049,.052],[.795,.051,s*.061,.017,.021]],28,11);
      sweep(inner,'liver',hepatic,[[-.68,.041,s*.044,.032,.035],[-.48,-.004,s*.095,.113,.126],[-.25,-.034,s*.104,.125,.13],[-.045,-.059,s*.091,.055,.067],[.065,-.064,s*.074,.013,.016]],32,15);
    }
    sweep(inner,'lung',tr,[[-1.71,.085,0,.022],[-1.44,.083,.003,.03],[-1.22,.079,.009,.031],[-.99,.075,.012,.034],[-.873,.104,0,.032]],24,11);
    for(const s of [-1,1])sweep(inner,'lung',tr,[[ -.902,.099,0,.027],[-.835,.115,s*.046,.025],[-.752,.137,s*.095,.020]],15,8);
    sweep(inner,'heart',myo,[[ -.906,.063,.023,.024,.028],[-.831,.058,.01,.087,.087],[-.749,-.002,0,.096,.086],[-.649,-.07,0,.021,.019]],25,15);
    sweep(inner,'heart',mat(0xb67c72),[[ -.802,.018,.02,.033],[-.879,.097,.02,.032],[-.813,.145,-.026,.027],[-.710,.144,-.052,.018]],19,9);
    oval(inner,'liver',mat(0x85935d),[-.12,-.092,-.139],[.088,.053,.040],.23);
    sweep(inner,'stomach',gastric,[[-1.42,.13,-.022,.024,.025],[-.96,.102,-.017,.043,.04],[-.56,.071,.032,.041,.047],[-.28,.036,.099,.06,.06],[-.045,-.010,.19,.092,.096],[.173,-.033,.175,.087,.105],[.278,-.071,.119,.045,.059],[.238,-.102,.062,.034,.034]],48,15);
    sweep(inner,'intestine',gut,[[.238,-.102,.062,.036],[.084,-.137,.067,.043],[.037,-.134,-.012,.046],[.174,-.154,-.095,.042],[.348,-.110,-.095,.043],[.411,-.108,-.003,.043],[.267,-.132,.045,.043],[.226,-.09,.105,.043],[.427,-.092,.127,.045],[.533,-.067,.047,.043],[.47,-.061,-.046,.041],[.351,-.067,-.062,.041],[.456,-.088,-.036,.043],[.664,-.091,.023,.048],[.809,-.086,.020,.036],[.883,-.113,.017,.020]],84,12);
    const neural=mat(0xc79c8b),optic=mat(0xb68d82),oviduct=mat(0xbc9186),yolk=mat(0xd7b07a);
    for(const s of [-1,1]){
      sweep(inner,'brain',neural,[[-1.94,.173,-.042+s*.017,.015],[-1.82,.198,-.040+s*.027,.031],[-1.69,.219,-.038+s*.047,.068,.061],[-1.58,.213,-.036+s*.048,.061,.057],[-1.55,.193,-.031+s*.034,.025]],24,12);
      oval(inner,'brain',optic,[-1.512,.203,-.032+s*.046],[.068,.048,.046],-.11);
      const fore=s>0?.015:-.065,mid=.204+fore;
      sweep(inner,'ovaries',mat(0xbca081),[[mid-.091,.087,.076+s*.123,.014,.021],[mid-.040,.099,.076+s*.124,.039,.029],[mid+.048,.094,.076+s*.130,.043,.031],[mid+.114,.082,.076+s*.126,.019,.017]],22,11);
      for(const [dx,dy,r] of [[-.066,.012,.036],[-.012,.038,.046],[.055,.025,.038],[.100,-.007,.030],[.028,-.009,.030]]){
        const zz=.076+s*(.135+.022*Math.sin(dx*27));
        oval(inner,'ovaries',yolk,[mid+dx,.073+dy,zz],[r*1.10,r,r*.98],.12);
        sweep(inner,'ovaries',mat(0xbb937b),[[mid+dx-.018,.103,.076+s*.126,.0035],[mid+dx-.024,.080+dy,zz+s*r*.61,.004],[mid+dx-.019,.083+dy,zz+s*r*.83,.003],[mid+dx-.008,.089+dy,zz+s*r*.90,.0015]],10,6);
      }
      sweep(inner,'ovaries',oviduct,[[mid-.050,.08,.072+s*.177,.025,.015],[mid-.009,.054,.075+s*.191,.017],[mid+.045,.038,.075+s*.176,.016],[mid+.085,.049,.073+s*.157,.015],[.341,.031,.072+s*.152,.017],[.395,.027,.073+s*.141,.019],[.483,.010,.065+s*.122,.022],[.525,.016,.062+s*.106,.023],[.640,-.011,.058+s*.077,.022],[.805,-.078,.055+s*.045,.018],[.855,-.104,.055+s*.025,.014]],41,12);
      sweep(inner,'fat',mat(0xc5aa70),[[.025,-.143,.075+s*.168,.022,.025],[.178,-.147,.073+s*.184,.042,.046],[.343,-.129,.073+s*.175,.051,.046],[.515,-.102,.065+s*.150,.040,.036],[.670,-.079,.061+s*.089,.014,.021]],29,13);
      sweep(inner,'kidney',mat(0xc1a58b),[[.59,.056,s*.094,.012],[.699,.013,.022+s*.072,.011],[.790,-.049,.046+s*.045,.010],[.855,-.103,.056+s*.016,.011]],17,7);
    }
    sweep(inner,'brain',neural,[[-1.53,.184,-.031,.048],[-1.451,.181,-.031,.057,.043],[-1.375,.169,-.029,.046],[-1.265,.153,-.024,.027],[-1.18,.140,-.02,.018]],22,11);
    sweep(inner,'cloaca',mat(0xb58c7e),[[.804,-.091,.03,.029],[.844,-.109,.043,.057,.036],[.877,-.112,.051,.052,.028],[.902,-.13,.054,.026,.017]],19,12);
    return {outer,inner,center:[.10,-.01,.10],radius:2.60};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.gecko={name:'豹纹守宫',latin:'Eublepharis macularius',category:'脊索动物 · 爬行纲',habitat:'南亚和西南亚的干燥岩地与半荒漠地面。',summary:'成体背面常为黄褐色，带有不规则深斑。宽头向颈部收窄，低伏的躯干连接有环状鳞列的粗尾。头侧可见活动的眼睑，足趾细长有爪。',view:{azimuth:-.27,elevation:.61},
    note:'成年雌性、原生尾与野生型花纹的教学重建。体腔布局参考本物种超声资料。卵泡大小随生殖周期变化，模型只绘代表性的卵泡、肠袢和输卵管弯曲。',
    sources:[{"title":"WildMesh · 豹纹守宫全身三维模型","url":"https://sketchfab.com/3d-models/leopard-gecko-gameready-model-9547d01197f346938259283ddb6d0903"},{title:'圣迭戈动物园野生生物联盟 · 豹纹守宫',url:'https://animals.sandiegozoo.org/animals/leopard-gecko'},{title:'豹纹守宫正常解剖结构的超声影像研究',url:'https://pubmed.ncbi.nlm.nih.gov/29458234/'},{title:'四种蜥蜴泌尿生殖系统的比较超声研究',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12357754/'}],
    parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build};
})();

