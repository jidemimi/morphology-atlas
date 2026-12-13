/* European rabbit, crouched adult. Animal left is +Z, cranial is -X, dorsal is +Y. */
(() => {
  const records = [
    ['coat','被毛与体表','体表','覆盖头、躯干与四肢。鼻下的上唇分为两瓣，两侧须垫生有触须。','被毛保温，背部的杂色有助于隐蔽。触须可探知口鼻近旁的物体。','从正面辨认鼻下唇裂，向两侧追踪口裂，观察较浅色的须垫和下颌。'],
    ['ears','耳廓','听觉与散热','一对长耳位于头顶，耳廓内侧有丰富的浅表血管。','耳廓收集声音。血液流经耳部时，也能向环境散热。','两只耳的朝向可以不同。转到耳廓内侧，观察由基部向上延伸的血管。'],
    ['eyes','眼','视觉','双眼位于头部两侧，位置比鼻稍高。','两侧的眼让兔能观察身边较大范围的动静。','从正面轻轻旋转模型，留意双眼在头部两侧的位置。'],
    ['limbs','四肢与足','运动','前肢位于胸部两侧。后肢折叠在躯干后侧，后足比前足长。','后肢提供跳跃时的主要推力，前肢参与着地支撑与掘土。','比较贴近地面的前、后足长度，再观察后足怎样折在后腿下方。'],
    ['tail','短尾','体表','短尾位于臀部末端，尾的下侧毛色较浅。','尾部可随行动抬起或放下，抬起时更容易看到浅色的下侧。','把模型转向后侧，找出短尾与后腿的分界。'],
    ['lungs','肺','呼吸系统','胸腔内成对分布于心脏两旁，接近前肢根部。','肺泡与血液交换氧和二氧化碳。气管向下分支，分别通向两侧肺。','从头部方向看两肺之间的空间，那里容纳着心脏。'],
    ['heart','心脏','循环系统','位于较小的胸腔内，两肺之间，靠近腹侧。','有节律地收缩，将血液输送到肺与全身。','先用透明体表定位，再点“单独显示”看心尖与大血管。'],
    ['liver','肝','消化与代谢','位于腹腔前部，紧贴膈的腹腔面，邻近胃。','处理吸收来的营养物质，也分泌帮助消化脂肪的胆汁。','模型用多个叶片呈现肝的外形。沿身体长轴比较肝、心和胃的位置。'],
    ['stomach','胃','消化系统','位于腹腔前部，主体偏左，邻近肝。','暂存、搅拌食物，并让它与胃液混合，随后送往小肠。','从兔自身的左侧看，胃比位于腹腔下部的盲肠靠前。'],
    ['kidneys','肾','泌尿系统','左右各一枚，靠近背侧腹壁；右肾较靠头端，左肾略靠尾端。','过滤血液，形成尿液，并参与维持体液平衡。','将标本转到背侧观察，辨认双肾前后错开的位置。'],
    ['caecum','盲肠','后肠发酵','位于腹腔腹侧，体积大而盘曲，末端延续为较细的蚓突。','其中的微生物发酵部分植物性成分，产生可供兔吸收的短链脂肪酸。','观察宽粗盘曲的盲肠和附近细窄的小肠。可沿盲肠追踪至逐渐变细的末端。'],
    ['intestine','小肠','消化系统','从胃延伸进入腹腔，形成许多细肠袢。末端连接盲肠与结肠交界处。','消化酶在此继续分解食物，肠壁吸收大部分可直接利用的营养物质。','“单独显示”能看清细肠袢的走向。为了便于辨认，此处只画出代表性肠袢。']
  ];
  records.push(
    ['brain','脑与延髓','神经','脑位于颅腔内，延髓在后下方接续颈段脊髓。','大脑整合感觉并参与行为调节，小脑协调运动。','从背侧看左右半球和中间的裂隙，再看靠后的小脑横纹。'],
    ['oesophagus','食管','消化','自咽部沿气管背侧进入胸腔，再穿过膈到达胃的贲门。','以蠕动将吞入的食物输送到胃内。','从头端追踪食管，并与向两肺分叉的气管比较。'],
    ['bladder','输尿管与膀胱','泌尿','两条输尿管由各自肾门向后，在骨盆入口附近通入膀胱。','输尿管运送尿液，膀胱暂存尿液并经尿道排出。','沿两条浅色细管自肾向后追踪。膀胱的位置低于直肠。'],
    ['uterus','卵巢与双子宫','生殖','雌兔的卵巢在肾后方，左右子宫各有独立的子宫颈，开口于同一阴道。','卵巢产生卵母细胞，输卵管接纳排出的卵；子宫为胚胎发育提供条件。','由成对卵巢沿细曲输卵管向后看，辨认两个子宫及两个子宫颈。'],
    ['colon','结肠与直肠','消化','起于回肠、盲肠与结肠相接处，后段在腹腔背侧延续至骨盆。','近端结肠参与分选食糜；后段吸收水分并输送粪便。','对照粗大的盲肠与较细的结肠，沿后段追踪至骨盆内的直肠。']
  );
  const oralParts=['incisors','pegteeth','cheekteeth','tongue'];
  records.push(
    ['incisors','上下大切齿','口腔与摄食','上颌第一对切齿在最前方，下颌的一对切齿在其稍后方。','切削草叶和茎，持续生长的齿体在咬合中磨耗。','从斜前方比较上下两对切齿和斜形切缘，每枚上大切齿的唇面都有一道纵沟。'],
    ['pegteeth','上颌第二切齿（小切齿）','口腔与摄食','成对位于上颌第一切齿的正后方，体积明显较小。','参与切齿的咬合关系。闭口时下切齿切缘靠近上切齿和小切齿之间。','先看清前方大切齿，再单独显示小切齿，或从上颌腹侧向后看。正前方的大切齿会遮住它们。'],
    ['cheekteeth','前臼齿与臼齿','口腔与摄食','每侧上颌三枚前臼齿和三枚臼齿，下颌两枚前臼齿和三枚臼齿。前方与切齿之间是无牙的齿隙。','成列的颊齿以有棱的咬合面磨碎植物性食物。','按名称选中颊齿时，左颊打开教学观察窗，可比较切齿、齿隙和后方的颊齿。活兔的颊部会遮住大部分后牙。'],
    ['tongue','舌','口腔与摄食','舌位于口底，前端在下切齿后方，两侧邻近颊齿。','移动食物，将食物送到颊齿并协助吞咽。','从斜前方经上下切齿之间看粉褐色的舌尖，再从侧面看舌体与下齿列的关系。']
  );
  function build(T) {
    const outer=new T.Group(), inner=new T.Group(), groups={};
    for(const [i,[id]] of records.entries()){
      const group=new T.Group();group.userData.part=id;groups[id]=group;
      if(oralParts.includes(id))group.userData.gapeOnly=true;
      (i<5||oralParts.includes(id)?outer:inner).add(group);
    }
    const material=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.78,...opts});
    const V=(x,y,z)=>new T.Vector3(x,y,z);
    const clamp=n=>Math.max(0,Math.min(1,n)), tau=Math.PI*2;
    let seed=2563;
    function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
    // Tileable short guard hairs and underfur are generated once per specimen.
    const canvas=document.createElement('canvas');canvas.width=canvas.height=384;
    const pen=canvas.getContext('2d');pen.fillStyle='#d8cdbd';pen.fillRect(0,0,384,384);
    for(let i=0;i<22000;i++){
      const x=random()*384,y=random()*384,dx=3.2+random()*11,dy=(random()-.51)*3.1+.12*dx*Math.sin(tau*(x+2*y)/384);
      pen.strokeStyle=random()<.52?'rgba(54,39,26,.25)':'rgba(255,249,234,.67)';
      pen.lineWidth=.57+random()*.69;
      for(const shift of (x+dx>384?[0,-384]:[0])){
        const rows=y<5?[y,y+384]:y>379?[y,y-384]:[y];
        for(const py of rows){
          pen.beginPath();pen.moveTo(x+shift,py);
          pen.quadraticCurveTo(x+shift+dx*.51,py+dy*.4+.5,x+dx+shift,py+dy);pen.stroke();
        }
      }
    }
    const furMap=new T.CanvasTexture(canvas);furMap.wrapS=furMap.wrapT=T.RepeatWrapping;
    furMap.repeat.set(3,2);furMap.colorSpace=T.SRGBColorSpace;furMap.anisotropy=4;
    // The neck, chest and folded limbs meet at steep angles. Sample the
    // undercoat along the three principal planes to avoid pinching at joints.
    class RabbitCoat extends T.MeshStandardMaterial {
      onBeforeCompile(shader){
        const varyings='varying vec3 coatPoint;\nvarying vec3 coatNormal;\n';
        shader.vertexShader=varyings+shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          coatPoint = position;
          coatNormal = normal;
        `);
        shader.fragmentShader=varyings+shader.fragmentShader.replace('#include <map_fragment>',`
          #ifdef USE_MAP
            vec3 w = pow(abs(coatNormal),vec3(4.0));
            w /= max(dot(w,vec3(1.0)),0.00001);
            vec3 p = coatPoint * 2.56;
            p.y -= 0.22 * sin((p.x + 3.9) * 1.54);
            vec3 detail = texture2D(map,p.zy).rgb * w.x +
                          texture2D(map,p.xz).rgb * w.y +
                          texture2D(map,p.xy).rgb * w.z;
            diffuseColor.rgb *= detail;
          #endif
        `);
      }
    }
    const fur=new RabbitCoat({map:furMap,vertexColors:true,side:T.DoubleSide,roughness:.93});
    const bone=material(0x987a61),lid=material(0x48372f);
    function place(id,geometry,mat){
      const mesh=new T.Mesh(geometry,mat);groups[id].add(mesh);
      if(oralParts.includes(id)){mesh.userData.part=id;mesh.userData.gapeOnly=true;}
      return mesh;
    }
    function oval(id,p,s,mat,r=0){
      const mesh=place(id,new T.SphereGeometry(1,32,22),mat);
      mesh.position.set(...p);mesh.scale.set(...s);mesh.rotation.z=r;return mesh;
    }
    function line(id,points,r,mat,segments=20,sides=8){
      const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));
      return place(id,new T.TubeGeometry(curve,segments,r,sides,false),mat);
    }
    // A closed longitudinal surface. Colors can follow anatomical landmarks along the body.
    function surface(id,rows,cols,sample,mat){
      const pos=[],uv=[],colors=[],indices=[];let colorSize=3;
      for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
        const u=row/rows,v=col/cols,{p,c,alpha}=sample(u,v*tau);
        pos.push(...p);uv.push(u,v);if(c)colors.push(c.r,c.g,c.b);
        if(alpha!==undefined){colors.push(alpha);colorSize=4;}
        if(row<rows&&col<cols){
          const a=row*(cols+1)+col,b=a+cols+1;
          indices.push(a,a+1,b,a+1,b+1,b);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,colorSize));
      g.setIndex(indices);g.computeVertexNormals();
      // Coincident texture seam vertices share their smooth normal.
      const normal=g.attributes.normal;
      for(let i=0;i<=rows;i++){
        const a=i*(cols+1),b=a+cols,n=V(0,0,0).fromBufferAttribute(normal,a).add(V(0,0,0).fromBufferAttribute(normal,b)).normalize();
        normal.setXYZ(a,n.x,n.y,n.z);normal.setXYZ(b,n.x,n.y,n.z);
      }
      return place(id,g,mat);
    }
    function profile(knots,u){
      const f=u*(knots.length-1),i=Math.min(Math.floor(f),knots.length-2),t=f-i,t2=t*t,t3=t2*t;
      const [a,b,c,d]=[-1,0,1,2].map(k=>knots[Math.min(knots.length-1,Math.max(0,i+k))]);
      return b.map((v,k)=>.5*(2*v+(-a[k]+c[k])*t+(2*a[k]-5*v+4*c[k]-d[k])*t2+(-a[k]+3*v-3*c[k]+d[k])*t3));
    }
    // A continuous surface from muzzle over the brow, neck, scapulae and rump.
    const outline=[
      [-1.82,.387,.008,.008],[-1.775,.383,.091,.13],[-1.64,.433,.172,.214],[-1.46,.50,.279,.316],
      [-1.26,.55,.352,.358],[-1.07,.505,.340,.332],[-.92,.398,.350,.320],[-.76,.314,.428,.376],
      [-.53,.233,.491,.419],[-.27,.231,.516,.461],[0,.238,.555,.504],[.34,.258,.619,.544],
      [.68,.259,.670,.572],[.95,.237,.646,.542],[1.19,.196,.54,.47],[1.38,.16,.405,.37],[1.51,.16,.225,.225],[1.56,.18,.015,.015]
    ];
    const back=new T.Color(0x6e6256),flank=new T.Color(0xa28b71),belly=new T.Color(0xe0d7c3);
    // Store a smooth longitudinal trunk profile by x. Upper limbs, feet and muzzle
    // blend into that profile before triangulation, sharing one coat and one normal field.
    const profilePoints=Array.from({length:181},(_,i)=>profile(outline,i/180));
    const startX=outline[0][0],endX=outline[outline.length-1][0],samples=480,bodyTable=[];
    for(let i=0,j=0;i<=samples;i++){
      const x=startX+(endX-startX)*i/samples;
      while(j<profilePoints.length-2&&profilePoints[j+1][0]<x)j++;
      const a=profilePoints[j],b=profilePoints[j+1],u=clamp((x-a[0])/(b[0]-a[0]));
      bodyTable.push(a.map((n,k)=>n+(b[k]-n)*u));
    }
    function bodyRing(x){
      const f=clamp((x-startX)/(endX-startX))*samples,i=Math.min(samples-1,Math.floor(f)),u=f-i,a=bodyTable[i],b=bodyTable[i+1];
      return [x,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,a[3]+(b[3]-a[3])*u];
    }
    function smoothUnion(a,b,k){const h=Math.max(k-Math.abs(a-b),0);return Math.min(a,b)-h*h/(4*k);}
    // Approximate ellipsoid distance in world units, with local long axis rotated in x/y.
    function lobe(cx,cy,cz,rx,ry,rz,a=0){
      return {cx,cy,cz,ix:1/rx,iy:1/ry,iz:1/rz,ca:Math.cos(a),sa:Math.sin(a),min:Math.min(rx,ry,rz)};
    }
    function dist(l,x,y,z){
      x-=l.cx;y-=l.cy;z-=l.cz;
      const u=(l.ca*x+l.sa*y)*l.ix,v=(-l.sa*x+l.ca*y)*l.iy,w=z*l.iz;
      const k=u*u+v*v+w*w;
      return k<1e-8?-l.min:(k-Math.sqrt(k))/Math.sqrt((u*l.ix)**2+(v*l.iy)**2+(w*l.iz)**2);
    }
    const faces=[lobe(-1.704,.288,0,.101,.053,.119,.06)],legs=[[],[]];
    const lipOrigin=-1.665,lipArc=1.64;
    const mouthY=t=>.326-.032*Math.sin(Math.PI*t)-.005*t*t;
    for(const s of [-1,1]){
      const side=s<0?0:1,shift=s<0?-.135:0;
      faces.push(lobe(-1.735,.355,s*.091,.104,.081,.107,.21));
      // Preserve the narrow nasal bridge while rounding the cheek below
      // the lateral eye and the masseter behind the whisker pad.
      faces.push(lobe(-1.365,.431,s*.227,.207,.173,.143,.22));
      faces.push(lobe(-1.514,.418,s*.174,.164,.126,.134,.32));
      const add=(x,y,z,rx,ry,rz,a,k)=>legs[side].push([lobe(x+shift,y,s*z,rx,ry,rz,a),k]);
      // Azimuth of the humerus, elbow, wrist and forward-set paw changes along the foreleg.
      add(-.552,.005,.308,.176,.286,.13,-.17,.145);
      add(-.625,-.243,.307,.087,.218,.087,-.24,.10);
      add(-.67,-.405,.306,.084,.127,.088,-.32,.07);
      add(-.774,-.491,.309,.229,.073,.108,.034,.072);
      // Hind thigh, flexed hock and the long metatarsal segment share a continuous outline.
      add(.814,.038,.367,.514,.447,.224,-.47,.144);
      add(.988,-.268,.367,.302,.169,.147,.29,.105);
      add(.918,-.385,.379,.182,.123,.132,.47,.078);
      add(.607,-.480,.407,.406,.094,.136,.075,.089);
      for(let toe=0;toe<4;toe++){
        const q=toe-1.5;
        add(-.954+.016*Math.abs(q),-.500,.307+q*.040,.084,.047,.032,.015,.022);
        add(.252+.024*Math.abs(q),-.501,.408+q*.049,.133,.052,.039,.012,.023);
      }
    }
    function field(x,y,z,label=false){
      const r=bodyRing(x),a=(y-r[1])/Math.max(.01,r[2]),b=z/Math.max(.01,r[3]);
      let trunk=(Math.sqrt(a*a+b*b)-1)*Math.min(r[2],r[3])+Math.max(0,startX-x,x-endX);
      if(x<-.99)for(const f of faces)trunk=smoothUnion(trunk,dist(f,x,y,z),.040);
      if(x< -1.17&&x> -1.66&&Math.abs(z)>.15){
        const surface=clamp((Math.abs(z)-.15)/.090);
        const orbitalFloor=Math.exp(-(((x+1.386)/.151)**2+((y-.520-.12*(x+1.386))/.038)**2));
        const nasalSide=Math.exp(-(((x+1.552)/.093)**2+((y-.516-.52*(x+1.552))/.068)**2));
        trunk+=surface*(.011*Math.exp(-((x+1.401)**2)/.010-((y-.621)**2)/.0048)-.019*orbitalFloor+.016*nasalSide);
      }
      if(x<-1.56&&y<.39){
        const az=Math.atan2(Math.abs(z),lipOrigin-x),t=az/lipArc;
        if(t<1)trunk+=.011*Math.exp(-((y-mouthY(t))**2)/.00014)*clamp((1-t)*5);
        if(x<-1.76)trunk+=.012*Math.exp(-((y-.348)**2)/.00044-z*z/.00023);
      }
      if(x< -1.26||x>1.56||y>.53||Math.abs(z)>.74)return label?0:trunk;
      const legSide=z<0?legs[0]:legs[1];let limb=4;
      for(const [l,k] of legSide){
        if(Math.abs(l.cx-x)>.80||Math.abs(l.cy-y)>.70)continue;
        limb=smoothUnion(limb,dist(l,x,y,z),k);
      }
      if(label)return limb<trunk+.017?1:0;
      return smoothUnion(trunk,limb,y>-.05?.134:.075);
    }
    function coatColor(x,y,z,n){
      const row=bodyRing(x),height=(y-row[1])/Math.max(.1,row[2]);
      const limbZone=clamp((-.04-y)*4)*clamp((Math.abs(z)-.15)/.15);
      const under=clamp((-height-.32)/.62)*(1-limbZone)+clamp((-y-.20)*1.55)*.60*limbZone;
      const c=flank.clone().lerp(back,clamp((height+.05)*1.00)).lerp(belly,under);
      if(x<-.94){
        const eyeRing=Math.exp(-(((x+1.405)/.160)**2+((y-.622)/.127)**2)*1.55)*clamp((Math.abs(z)-.145)/.11);
        const muzzle=Math.exp(-(((x+1.74)/.18)**2+((y-.321)/.128)**2));
        c.lerp(belly,.78*eyeRing).lerp(belly,.74*muzzle);
        const brow=Math.exp(-(((x+1.44)/.126)**2+((y-.692+.14*(x+1.42))/.038)**2));
        c.lerp(belly,.38*brow*clamp((Math.abs(z)-.15)/.09));
        const cheek=Math.exp(-(((x+1.387)/.26)**2+((y-.514-.07*(x+1.42))/.084)**2));
        c.lerp(back,.38*cheek*clamp((Math.abs(z)-.09)/.13));
      }
      const saddle=clamp((height+.1)*1.55),nape=Math.exp(-(((x+.83)/.27)**2+((height-.70)/.51)**2));
      c.lerp(new T.Color(0xab805f),.28*nape);
      const mottling=.94+.07*Math.sin(x*9.4+z*8.2)*Math.cos(y*10.1-z*5.5)+.07*saddle*Math.sin(x*39+z*17)*Math.sin(y*32-z*41);
      return c.multiplyScalar(mottling*(.98+.02*Math.max(0,n.y)));
    }
    function furFlow(p,n){
      const trot=p.y<-.19,behind=p.x>.34;
      const d=trot?(p.y<-.405?V(-1,-.07,.04*Math.sign(p.z)):V(behind?.25:-.30,-1,.07*Math.sign(p.z))):
        V(1,p.x<-.8?-.11:-.46,.24*Math.sign(p.z));
      d.addScaledVector(n,-d.dot(n));if(d.lengthSq()<.03)d.set(.09,-1,.02);
      return d.normalize();
    }
    function buildCoat(){
      const nx=95,ny=42,nz=39,x0=-1.90,y0=-.63,z0=-.695,dx=3.53/(nx-1),dy=1.60/(ny-1),dz=1.39/(nz-1);
      const plane=nx*ny,total=plane*nz,values=new Float32Array(total);
      for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)values[i+nx*j+plane*k]=field(x0+i*dx,y0+j*dy,z0+k*dz);
      const vertices=[],normals=[],uv=[],colors=[],facesById=[[],[]],edgeCache=new Map();
      function loc(q){return V(x0+(q%nx)*dx,y0+(Math.floor(q/nx)%ny)*dy,z0+Math.floor(q/plane)*dz);}
      function grad(q){return V((values[q+1]-values[q-1])/dx,(values[q+nx]-values[q-nx])/dy,(values[q+plane]-values[q-plane])/dz);}
      function edge(a,b){
        if(a>b)[a,b]=[b,a];
        const key=a*total+b,known=edgeCache.get(key);if(known!==undefined)return known;
        const t=values[a]/(values[a]-values[b]),p=loc(a).lerp(loc(b),t),n=grad(a).lerp(grad(b),t).normalize(),id=vertices.length;
        edgeCache.set(key,id);vertices.push(p);normals.push(n);colors.push(coatColor(p.x,p.y,p.z,n));
        const ring=bodyRing(p.x),vAng=Math.atan2((p.y-ring[1])/Math.max(.07,ring[2]),Math.abs(p.z)/Math.max(.07,ring[3]))/Math.PI;
        const limbUV=clamp((-.12-p.y)*4)*clamp((Math.abs(p.z)-.14)*8);
        uv.push([p.x*.77+.16*vAng,(1-limbUV)*(vAng*1.66+.13*Math.sin(p.x*2.2))+
          limbUV*(p.y*1.9+p.x*.15+.48*Math.abs(p.z))]);
        return id;
      }
      function face(a,b,c){
        const p=vertices[a],q=vertices[b],r=vertices[c],n=normals[a];
        const v=q.clone().sub(p).cross(r.clone().sub(p));
        if(v.lengthSq()<1e-17)return;
        const label=field((p.x+q.x+r.x)/3,(p.y+q.y+r.y)/3,(p.z+q.z+r.z)/3,true);
        if(v.dot(n)<0)facesById[label].push(a,c,b);else facesById[label].push(a,b,c);
      }
      const off=[0,1,nx,nx+1,plane,plane+1,plane+nx,plane+nx+1];
      const tets=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
      for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
        const base=i+j*nx+k*plane,sign=values[base]<0;
        if(off.every(v=>(values[base+v]<0)===sign))continue;
        for(const tet of tets){
          const inside=[],outside=[];
          for(const h of tet){const id=base+off[h];(values[id]<0?inside:outside).push(id);}
          if(!inside.length||!outside.length)continue;
          if(inside.length===2){
            const a=edge(inside[0],outside[0]),b=edge(inside[0],outside[1]),c=edge(inside[1],outside[0]),d=edge(inside[1],outside[1]);
            face(a,b,c);face(c,b,d);
          }else{
            const [one,many]=inside.length===1?[inside,outside]:[outside,inside];
            face(...many.map(v=>edge(one[0],v)));
          }
        }
      }
      for(const [tag,indices] of facesById.entries()){
        const ids=new Map(),positions=[],normal=[],tint=[],tex=[],local=[];
        for(const i of indices){
          if(!ids.has(i)){ids.set(i,ids.size);positions.push(...vertices[i].toArray());normal.push(...normals[i].toArray());tint.push(...colors[i].toArray());tex.push(...uv[i]);}
          local.push(ids.get(i));
        }
        const g=new T.BufferGeometry();
        for(const [name,a,size] of [['position',positions,3],['normal',normal,3],['color',tint,3],['uv',tex,2]])g.setAttribute(name,new T.Float32BufferAttribute(a,size));
        g.setIndex(local);const key=tag?'limbs':'coat';place(key,g,fur);
        // Each tapered guard hair leans with the local coat. Low-density geometry
        // breaks the silhouette while the underlying map represents dense underfur.
        const hp=[],hn=[],hc=[],hidx=[];const hairs=tag?4100:20500;
        for(let j=0;j<hairs;j++){
          const tri=Math.floor(random()*indices.length/3)*3,a=indices[tri],b=indices[tri+1],c=indices[tri+2];
          let u=random(),v=random();if(u+v>1){u=1-u;v=1-v;}
          const p=vertices[a].clone().multiplyScalar(1-u-v).addScaledVector(vertices[b],u).addScaledVector(vertices[c],v);
          if(p.x< -1.24&&((p.x+1.401)/.090)**2+((p.y-.621)/.061)**2<1.05)continue;
          const n=normals[a].clone().multiplyScalar(1-u-v).addScaledVector(normals[b],u).addScaledVector(normals[c],v).normalize();
          const flow=furFlow(p,n),lat=n.clone().cross(flow).normalize(),len=(p.x<-.95?.016:.031)*(.59+random()*1.24);
          const w=(.00058+random()*.00082),root=p.clone().addScaledVector(n,-.0008);
          const band=root.clone().addScaledVector(flow,len*.66).addScaledVector(n,len*.24);
          const tip=root.clone().addScaledVector(flow,len).addScaledVector(n,len*(.18+random()*.17));
          const color=colors[a].clone(),id=hp.length/3,shade=.36+.64*random();
          for(const [at,r,tone] of [[root,w,shade],[root,-w,shade],[band,w*.55,shade+.23],[band,-w*.55,shade+.23],[tip,0,shade*.72]]){
            hp.push(...at.clone().addScaledVector(lat,r).toArray());hn.push(...n.toArray());hc.push(color.r*tone,color.g*tone,color.b*tone);
          }
          hidx.push(id,id+1,id+2,id+1,id+3,id+2,id+2,id+3,id+4);
        }
        const hair=new T.BufferGeometry();hair.setAttribute('position',new T.Float32BufferAttribute(hp,3));hair.setAttribute('normal',new T.Float32BufferAttribute(hn,3));hair.setAttribute('color',new T.Float32BufferAttribute(hc,3));hair.setIndex(hidx);
        place(key,hair,material(0xffffff,{vertexColors:true,roughness:1}));
      }
    }
    buildCoat();
    function faceSurface(x,y){
      let lo=0,hi=.46;
      for(let n=0;n<13;n++){const mid=(lo+hi)/2;if(field(x,y,mid)>0)hi=mid;else lo=mid;}
      return (lo+hi)/2;
    }
    // Fit the creases to the triangulated coat, including its two rounded
    // whisker pads and chin. Limit ray tests to triangles on the muzzle.
    const coatMesh=groups.coat.children[0],headGeo=new T.BufferGeometry(),source=coatMesh.geometry;
    headGeo.setAttribute('position',source.attributes.position);
    const headIndex=[],idx=source.index.array,positions=source.attributes.position;
    for(let i=0;i<idx.length;i+=3)if(Math.min(...[idx[i],idx[i+1],idx[i+2]].map(n=>positions.getX(n)))< -1.53)headIndex.push(idx[i],idx[i+1],idx[i+2]);
    headGeo.setIndex(headIndex);
    const muzzleCoat=new T.Mesh(headGeo,fur),ray=new T.Raycaster();
    function coatPoint(center,dir){
      ray.set(center.clone().addScaledVector(dir,.68),dir.clone().negate());
      const hit=ray.intersectObject(muzzleCoat,false)[0];
      return hit.point.addScaledVector(dir,.0011);
    }
    const facing=V(-1,0,0);
    const acrossNose=(y,z)=>coatPoint(V(lipOrigin,y,z),facing);
    const crease=new T.Color(0x685449),lowerLip=new T.Color(0xa3907f),softLip=new T.Color(0xb8aa97);
    const lipSurface=material(0xffffff,{vertexColors:true,transparent:true,depthWrite:false,roughness:.93,side:T.DoubleSide});
    function lipTint(w,fade){
      const color=w<0?lowerLip.clone():softLip.clone();
      return color.lerp(crease,fade*Math.exp(-18*w*w));
    }
    const eyeMat=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.19,specularIntensity:.39,ior:1.37,envMapIntensity:.43,side:T.DoubleSide});
    const eyeFur=material(0xffffff,{vertexColors:true,map:furMap,roughness:1,side:T.DoubleSide,transparent:true,depthWrite:false});
    const follicle=material(0x685343),whisker=material(0xbdb5a4);
    function bristle(id,points,rad,mat){
      const path=new T.CatmullRomCurve3(points.map(p=>V(...p))),steps=13,frames=path.computeFrenetFrames(steps,false);
      return surface(id,steps,5,(u,t)=>{
        const i=Math.round(u*steps),r=rad*(.025+.975*(1-u)**.62),p=path.getPointAt(u);
        p.addScaledVector(frames.normals[i],r*Math.cos(t)).addScaledVector(frames.binormals[i],r*Math.sin(t));
        return {p:p.toArray()};
      },mat);
    }
    const padAttachments=[];
    for(const side of [-1,1]){
      // Curved pinnae, with a rim and a shallow concave inner face.
      const far=side<0,base=-1.13+(far?.095:0),sweep=far?.71:.24,rise=far?.73:.95;
      const earPoint=(u,theta)=>{
        const shape=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.60);
        const q=Math.cos(theta),face=Math.sin(theta),w=(far?.143:.153)*shape+.003;
        const x=base+sweep*u+.12*u*u+q*w*(far?.79:.96);
        const y=.80+rise*u-.023*q*shape;
        const cartilage=.017*Math.exp(-(((q+.58-.18*u)/.15)**2))*shape;
        const cup=shape*(.061*q*q-.033*(1-q*q)+.014*face);
        const z=side*(.135+(far?.21:.11)*u+.042*Math.sin(Math.PI*u)+(far?-.55:.28)*q*w+cup+cartilage);
        return [x,y,z];
      };
      const pink=new T.Color(0xc39486),rim=new T.Color(0xbda98e),blood=new T.Color(0x9c6f69);
      const earSkin=material(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.75});
      surface('ears',110,112,(u,t)=>{
        const front=Math.sin(t),interior=clamp((front-.46)/.32)*clamp((u-.09)/.18)*clamp((.97-u)/.10);
        const c=back.clone().lerp(rim,clamp((front+.1)/.9)).lerp(pink,interior);
        const tip=clamp((u-.89)/.11)*.59,edge=clamp((Math.abs(Math.cos(t))-.87)/.13)*.15;
        const q=Math.cos(t),bowl=interior*clamp((.71-Math.abs(q))/.64)*Math.sin(Math.PI*u);
        c.lerp(new T.Color(0xab7d71),bowl*.42);
        const center=.085*Math.sin(4.9*u)-.12,active=clamp((u-.14)/.12)*clamp((.86-u)/.15);
        let vessels=active*Math.exp(-(((q-center)/(.025+.015*(1-u)))**2));
        for(let j=0;j<5;j++){
          const start=.18+j*.099,v=(u-start)/(.25-.014*j);
          if(v<=0||v>=1)continue;
          const direction=j%2===0?1:-1,track=center+direction*(.58+.08*Math.sin(j))*v**.84;
          vessels+=.48*(1-v)*Math.exp(-(((q-track)/.029)**2));
        }
        c.lerp(blood,interior*clamp(vessels)*.74);
        c.lerp(new T.Color(0x675c52),tip+edge*(1-tip));return {p:earPoint(u,t),c};
      },earSkin);
      // Soft fur continues up the back and wraps over the edge. The thin
      // inner bowl remains bare enough to see its branching superficial vessels.
      const ep=[],en=[],ec=[];
      for(let j=0;j<4400;j++){
        const u=.012+.974*random(),angle=tau*random(),face=Math.sin(angle),q=Math.cos(angle);
        if(face>.48&&u>.19&&u<.90)continue;
        const p=V(...earPoint(u,angle)),along=V(...earPoint(u+.002,angle)).sub(V(...earPoint(u-.002,angle))).normalize();
        const around=V(...earPoint(u,angle+.002)).sub(V(...earPoint(u,angle-.002))).normalize();
        const n=along.clone().cross(around).multiplyScalar(side).normalize(),length=.009+.013*random();
        const w=.00053+.00054*random(),end=p.clone().addScaledVector(along,length).addScaledVector(n,.0033);
        const tone=back.clone().lerp(rim,.28+.49*Math.abs(q)).multiplyScalar(.78+.38*random());
        for(const point of [p.clone().addScaledVector(around,w),p.clone().addScaledVector(around,-w),end]){
          ep.push(...point.toArray());en.push(...n.toArray());ec.push(tone.r,tone.g,tone.b);
        }
      }
      const earCoat=new T.BufferGeometry();
      for(const [attr,data] of [['position',ep],['normal',en],['color',ec]])earCoat.setAttribute(attr,new T.Float32BufferAttribute(data,3));
      place('ears',earCoat,material(0xffffff,{vertexColors:true,roughness:1,side:T.DoubleSide}));
      // A corneal dome fits into an almond-shaped aperture. The canthi, lash
      // line and catch light sit on the actual sloping cheek, not on flat disks.
      const eyePoint=(u,t)=>{
        const sn=Math.sin(t),dx=.081*u*Math.cos(t),dy=(sn>0?.055:.047)*u*sn*(.77+.23*Math.abs(sn));
        const x=-1.401+dx,y=.621+dy+dx*.105;
        const z=faceSurface(x,y)+.0019+.0144*(1-u*u);
        return [x,y,side*z];
      };
      const pupil=new T.Color(0x121518),amber=new T.Color(0x744727),limbal=new T.Color(0x30251c);
      const reflectedSky=new T.Color(0x94b8c6),specular=new T.Color(0xf1faf5);
      surface('eyes',58,136,(u,t)=>{
        const p=eyePoint(u,t),ex=(p[0]+1.408)/.064,ey=(p[1]-.620)/.062,r=Math.hypot(ex,ey);
        const angle=Math.atan2(ey,ex),pr=Math.hypot(ex/.717,ey/.524);
        const spokes=Math.sin(angle*42+8*r)*Math.cos(7*angle+8*r);
        const c=amber.clone().lerp(limbal,clamp((r-.75)/.26));
        c.multiplyScalar((.81+.19*spokes+.09*Math.cos(61*angle-2*r))*(1-.47*clamp(ey+.3)));
        c.lerp(pupil,1-clamp((pr-.96)/.074));
        c.lerp(reflectedSky,.121*Math.exp(-(((ey-.35)/.12)**2+((ex+.05)/.52)**2)));
        const glint=Math.exp(-(((ex+.132)/.061)**2+((ey-.273)/.038)**2));
        const small=Math.exp(-(((ex+.244)/.028)**2+((ey-.257)/.022)**2));
        c.lerp(specular,.86*glint+.44*small).multiplyScalar(1-.55*clamp((u-.81)/.19));
        return {p,c};
      },eyeMat);
      for(const upper of [true,false]){
        const points=[];
        for(let j=0;j<=12;j++)points.push(eyePoint(1,(upper?1:-1)*Math.PI*j/12));
        line('eyes',points,upper?.0036:.0016,lid,32,8);
      }
      // The narrow furred margin follows the dome into both corners of the orbit.
      surface('eyes',8,64,(u,t)=>{
        const dir=V(Math.cos(t),Math.sin(t),0),p=eyePoint(1,t);
        const wide=(.016+.013*Math.max(0,dir.y))*u;
        p[0]+=dir.x*wide;p[1]+=dir.y*wide;p[2]=side*(faceSurface(p[0],p[1])+.001+.0048*Math.sin(Math.PI*u)*(.62+.38*Math.max(0,dir.y)));
        const base=coatColor(p[0],p[1],p[2],V(0,0,side)),edge=new T.Color(0x3b2c23);
        edge.lerp(base,clamp((u-.16)/.72));return {p,c:edge,alpha:1-clamp((u-.28)/.72)**1.3};
      },eyeFur);
      surface('coat',44,10,(u,b)=>{
        const a=lipArc*u,w=b/Math.PI-1,fade=Math.min(1,(1-u)*5),dir=V(-Math.cos(a),0,side*Math.sin(a));
        const y=mouthY(u)+w*(.0003+.0073*fade),p=coatPoint(V(lipOrigin,y,0),dir);
        return {p:p.toArray(),c:lipTint(w,fade),alpha:Math.max(0,1-w*w)*fade};
      },lipSurface);
      for(let j=0;j<13;j++){
        const row=j%3,col=Math.floor(j/3),x=-1.779+.022*col+.007*row,y=.344+.018*row+.004*Math.sin(col+row+side);
        const root=coatPoint(V(x,y,0),V(0,0,side)).toArray(),z=Math.abs(root[2]);
        const dot=oval('coat',root,[.0031,.0023,.0020],follicle,.20);
        padAttachments.push([dot,V(...root),dot.position.clone()]);
        if(j===4||j===10)continue;
        const a=(col-.60)*.059+random()*.04-.025,h=(row-.85)*.078+random()*.04,w=.25+random()*.17;
        const whisk=bristle('coat',[root,[x+a*.16,y+h*.43+.017,(z+w*.36)*side],[x+a*.63,y+h*.83+.009,(z+w*.78)*side],[x+a,y+h-.016,(z+w)*side]],.00148,whisker);
        padAttachments.push([whisk,V(...root),whisk.position.clone()]);
      }
      const shift=far?-.135:0;
      for(const [base,pawZ,width] of [[.252,.408,.049],[-.954,.307,.040]]){
        for(let j=0;j<4;j++){
          const q=j-1.5,x=base+shift+.02*Math.abs(q),z=side*(pawZ+q*width),tip=x-(base>0?.125:.079);
          bristle('limbs',[[tip+.017,-.510,z],[tip+.004,-.514,z],[tip-.011,-.526,z]],.0072,bone);
        }
      }
    }
    // The paired nares merge medially with the cleft in the upper lip.
    const noseBase=new T.Color(0xa57162),noseBorder=new T.Color(0xb69c84),naris=new T.Color(0x362820);
    const nasalPad=surface('coat',32,96,(u,t)=>{
      const dy=u*Math.cos(t),z=.083*(.82+.18*dy)*u*Math.sin(t),y=.393+.039*dy;
      const p=acrossNose(y,z),q=(Math.abs(z)-.037)/.030,h=.391+.009*q-.004*(1-q*q);
      const opening=clamp(1-q*q)*Math.exp(-((y-h)**2)/.000029);
      p.x-=.002+.018*(1-u*u)*(1-.84*opening);
      const c=noseBase.clone().lerp(noseBorder,clamp((u-.72)/.28)).lerp(naris,opening);
      const cleft=Math.exp(-((z/.0045)**2))*clamp((.399-y)*41);
      c.lerp(naris,cleft*.68).multiplyScalar(.95+.075*Math.cos(49*t+36*u)*Math.sin(33*u));
      return {p:p.toArray(),c};
    },material(0xffffff,{vertexColors:true,roughness:.71,side:T.DoubleSide}));
    surface('coat',20,10,(u,t)=>{
      const w=t/Math.PI-1,y=mouthY(0)+u*(.359-mouthY(0)),z=w*(.0047+.0028*Math.sin(u*Math.PI));
      return {p:acrossNose(y,z).toArray(),c:lipTint(w,.95),alpha:Math.max(0,1-w*w)};
    },lipSurface);
    headGeo.dispose();
    // Split triangles at the actual line of apposition. The two coincident lips
    // share a contour when closed and acquire separate boundaries when the jaw turns.
    const jawMeshes=[],jawAngle=12*Math.PI/180;
    const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
    function oralLevel(p){
      const a=Math.atan2(Math.abs(p.z),lipOrigin-p.x);
      return mouthY(clamp(a/lipArc));
    }
    function moved(p,lower){
      const q=p.clone(),weight=smooth((-1.50-p.x)/.14);
      if(lower){
        const a=jawAngle*weight,dx=p.x+1.30,dy=p.y-.465;
        q.x=-1.30+Math.cos(a)*dx-Math.sin(a)*dy;
        q.y=.465+Math.sin(a)*dx+Math.cos(a)*dy;
      }else{
        const lift=weight*Math.exp(-((p.y-.326)**2)/.00130);
        q.y+=.022*lift;q.x+=.006*lift;
      }
      return q;
    }
    function skinPose(p,lower){
      const rim=oralLevel(p),front=(1-smooth((p.x+1.75)/.146))*(1-smooth((Math.abs(p.z)-.058)/.078));
      const q=moved(p,lower);
      if(lower){
        // The posterior cheek stretches over the turning mandible while the
        // short commissure stays closed. Only the rostral lips part fully.
        const beneath=smooth((rim-p.y)/.105),amount=front+(1-front)*beneath;
        q.lerp(p,1-amount);
        q.y-=.008*front*Math.exp(-((p.y-rim)**2)/.00112);
      }else q.lerp(p,1-front);
      return q;
    }
    function articulate(mesh,refine=false){
      const g=mesh.geometry,attr=g.attributes,pos=attr.position;let oldIndex=g.index.array;
      const vectors=Array.from({length:pos.count},(_,i)=>V(0,0,0).fromBufferAttribute(pos,i));
      const dst=Object.fromEntries(Object.entries(attr).map(([key,a])=>[key,Array.from(a.array)]));
      // Add local degrees of freedom around the moving commissures. Linear
      // subdivision leaves the closed coat unchanged.
      for(let pass=0;refine&&pass<2;pass++){
        const out=[],edges=new Map();
        function middle(a,b){
          if(a>b)[a,b]=[b,a];const key=a+':'+b;if(edges.has(key))return edges.get(key);
          const k=vectors.length;vectors.push(vectors[a].clone().lerp(vectors[b],.5));
          for(const [key,attribute] of Object.entries(attr)){
            const n=attribute.itemSize,src=dst[key];for(let j=0;j<n;j++)src.push(.5*(src[a*n+j]+src[b*n+j]));
          }
          edges.set(key,k);return k;
        }
        for(let j=0;j<oldIndex.length;j+=3){
          const a=oldIndex[j],b=oldIndex[j+1],c=oldIndex[j+2];
          if(![a,b,c].some(i=>vectors[i].x<-1.50&&vectors[i].y<.407)){out.push(a,b,c);continue;}
          const ab=middle(a,b),bc=middle(b,c),ca=middle(c,a);
          out.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);
        }
        oldIndex=out;
      }
      const signed=vectors.map(p=>p.y-oralLevel(p));
      const target=[];for(let i=0;i<vectors.length;i++)target.push(...skinPose(vectors[i],signed[i]<0).toArray());
      const faces=[],edges=new Map();
      function split(a,b){
        if(a>b)[a,b]=[b,a];const key=a+':'+b;if(edges.has(key))return edges.get(key);
        const t=signed[a]/(signed[a]-signed[b]),p=vectors[a].clone().lerp(vectors[b],t),first=target.length/3;
        for(const lower of [false,true]){
          for(const [key,attribute] of Object.entries(attr)){
            const n=attribute.itemSize,src=dst[key];
            for(let j=0;j<n;j++)dst[key].push(src[a*n+j]+(src[b*n+j]-src[a*n+j])*t);
          }
          target.push(...skinPose(p,lower).toArray());
        }
        const edge={p,upper:first,lower:first+1};edges.set(key,edge);return edge;
      }
      for(let k=0;k<oldIndex.length;k+=3){
        const tri=[oldIndex[k],oldIndex[k+1],oldIndex[k+2]],below=tri.map(i=>signed[i]<0);
        if(below.every(v=>v===below[0])||tri.every(i=>vectors[i].x> -1.497)){faces.push(...tri);continue;}
        const top=[],bottom=[];
        for(let j=0;j<3;j++){
          const k=(j+1)%3;(below[j]?bottom:top).push(tri[j]);
          if(below[j]!==below[k]){const e=split(tri[j],tri[k]);top.push(e.upper);bottom.push(e.lower);}
        }
        for(const loop of [top,bottom])for(let j=1;j<loop.length-1;j++)faces.push(loop[0],loop[j],loop[j+1]);
      }
      const geo=new T.BufferGeometry();
      for(const [key,a] of Object.entries(attr))geo.setAttribute(key,new T.Float32BufferAttribute(dst[key],a.itemSize));
      geo.setIndex(faces);geo.morphAttributes.position=[new T.Float32BufferAttribute(target,3)];
      mesh.geometry=geo;mesh.updateMorphTargets();jawMeshes.push(mesh);g.dispose();
    }
    articulate(coatMesh,true);
    const outsideCoat=fur.clone();outsideCoat.side=T.FrontSide;coatMesh.material=outsideCoat;
    articulate(groups.coat.children[1]);
    const cheekWindowMeshes=[coatMesh,groups.coat.children[1]];
    articulate(nasalPad);
    for(const m of groups.coat.children)if(m.material===lipSurface)articulate(m);

    const mucosa=material(0x865858,{side:T.DoubleSide,roughness:.83});
    const palate=material(0x734746,{side:T.DoubleSide,roughness:.85});
    const innerCheek=material(0x865555,{side:T.DoubleSide,roughness:.84});
    const gum=material(0xbd8280,{roughness:.70,side:T.DoubleSide});
    function openSoft(points,indices,mat){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(indices);g.computeVertexNormals();
      const tones=[];for(let i=0;i<points.length;i+=3){
        const deep=smooth((points[i]+1.774)/.193),c=mat.color.clone().multiplyScalar(1.04-.61*deep);
        tones.push(c.r,c.g,c.b);
      }
      g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
      const shaded=mat.clone();shaded.color.set(0xffffff);shaded.vertexColors=true;
      const m=place('coat',g,shaded);m.userData.gapeOnly=true;m.userData.part='coat';cheekWindowMeshes.push(m);return m;
    }
    // Carry the true skin contour into the pink mucosa and then caudally along
    // the palate and floor. The posterior cheek closes the back of the mouth.
    // Sample from inside the snout toward each lip, then close the outline
    // across the fixed posterior palate. The path has one vertex per angle.
    const rimPoints=[];
    for(let i=0;i<=92;i++){
      const a=(i/92*2-1)*1.98,y=mouthY(clamp(Math.abs(a)/lipArc)),dir=V(-Math.cos(a),0,Math.sin(a));
      const q=coatPoint(V(lipOrigin,y,0),dir);rimPoints.push(q.addScaledVector(dir,-.0012));
    }
    const first=rimPoints[0],last=rimPoints.at(-1);
    for(let i=1;i<=20;i++)rimPoints.push(last.clone().lerp(first,i/20).add(V(.048*Math.sin(Math.PI*i/20),0,0)));
    // Sample the ventral skin of the *open* jaw so the floor of the mouth
    // stays in the oral cavity even where the chin is thin.
    const posed=coatMesh.geometry.morphAttributes.position[0],skinIdx=coatMesh.geometry.index.array;
    const bins=new Map(),cell=.018,bucket=(x,z)=>Math.floor((x+2)/cell)*128+Math.floor((z+.6)/cell);
    for(let i=0;i<skinIdx.length;i+=3){
      const a=V(0,0,0).fromBufferAttribute(posed,skinIdx[i]),b=V(0,0,0).fromBufferAttribute(posed,skinIdx[i+1]),c=V(0,0,0).fromBufferAttribute(posed,skinIdx[i+2]);
      if(Math.min(a.x,b.x,c.x)>-1.48||Math.min(a.y,b.y,c.y)>.40)continue;
      const d=b.clone().sub(a),e=c.clone().sub(a),det=d.x*e.z-e.x*d.z;
      if(Math.abs(det)<1e-12)continue;
      const tri={a,d,e,det},loX=Math.floor((Math.min(a.x,b.x,c.x)+2)/cell),hiX=Math.floor((Math.max(a.x,b.x,c.x)+2)/cell);
      const loZ=Math.floor((Math.min(a.z,b.z,c.z)+.6)/cell),hiZ=Math.floor((Math.max(a.z,b.z,c.z)+.6)/cell);
      for(let x=loX;x<=hiX;x++)for(let z=loZ;z<=hiZ;z++){
        const key=x*128+z;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(tri);
      }
    }
    function chinAt(x,z){
      let y=Infinity;
      for(const {a,d,e,det} of bins.get(bucket(x,z))||[]){
        const u=((x-a.x)*e.z-e.x*(z-a.z))/det,v=(d.x*(z-a.z)-(x-a.x)*d.z)/det;
        if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)y=Math.min(y,a.y+u*d.y+v*e.y);
      }
      return y;
    }
    for(const lower of [false,true]){
      const points=[],ix=[];
      const hub=V(-1.542,lower?.307:.344,0);
      for(const [i,p] of rimPoints.entries()){
        const skin=skinPose(p,lower);
        const front=1-smooth((p.x+1.736)/.111);
        for(let n=0;n<=10;n++){
          const r=n/10,q=hub.clone().lerp(skin,r);
          q.z*=.54+.46*r*r;
          q.y+=(lower?-.052:.018)*(.025+.975*front)*Math.sin(Math.PI*r);
          if(lower){
            const medial=1-smooth((Math.abs(q.z)-.022)/.068);
            q.y-=medial*(.042*(1-r*r)+.028*Math.sin(Math.PI*r));
            if(n<10){
              const floor=chinAt(q.x,q.z);
              if(Number.isFinite(floor))q.y=Math.max(q.y,floor+.011);
            }
          }
          points.push(...q.toArray());
        }
        if(!i)continue;
        for(let n=0;n<10;n++){const j=(i-1)*11+n;ix.push(j,j+1,j+11,j+11,j+1,j+12);}
      }
      openSoft(points,ix,lower?mucosa:palate);
    }
    {
      const points=[],ix=[];
      for(const [i,q] of rimPoints.entries()){
        const high=skinPose(q,false),low=skinPose(q,true);
        const cover=Math.max(smooth((Math.abs(q.z)-.062)/.069),smooth((q.x+1.748)/.112));
        for(let j=0;j<=5;j++){
          const t=j/5,p=high.clone().lerp(low,1-cover+cover*t);
          p.z*=1-.16*Math.sin(Math.PI*t)*cover;
          points.push(...p.toArray());
        }
        if(!i)continue;
        for(let j=0;j<5;j++){const n=(i-1)*6+j;ix.push(n,n+1,n+6,n+6,n+1,n+7);}
      }
      openSoft(points,ix,innerCheek);
    }
    const pharynx=oval('coat',[-1.514,.293,0],[.044,.058,.123],innerCheek);
    pharynx.userData.gapeOnly=true;pharynx.userData.part='coat';
    const enamel=material(0xffffff,{vertexColors:true,roughness:.54,side:T.DoubleSide});
    const ivory=new T.Color(0xe1d6b9),edgeIvory=new T.Color(0xece4ce),grooveIvory=new T.Color(0xb7a88b);
    function incisor(id,side,lower,peg=false){
      const z=side*(peg?.0185:lower?.0178:.0191),w=peg?.010:lower?.0148:.0183;
      const baseX=peg?-1.750:lower?-1.751:-1.786,tipX=peg?-1.766:lower?-1.775:-1.809;
      const baseY=peg?.348:lower?.269:.357,tipY=peg?.307:lower?.338:.277;
      surface(id,26,40,(u,t)=>{
        const sn=Math.sin(t),cs=Math.cos(t),end=clamp((u-.87)/.13),cap=.04+.96*Math.min(1,u/.075,(1-u)/.025);
        const across=Math.sign(sn)*Math.abs(sn)**(peg?.93:.56),fore=Math.sign(cs)*Math.abs(cs)**(peg?.90:.59);
        const width=w*(.92+.08*Math.sin(Math.PI*u))*cap,thick=(peg?.0088:lower?.0115:.014)*(1-.39*end)*cap;
        const groove=!peg&&!lower&&cs>0?Math.exp(-((across/.17)**2))*(.60+.39*u):0;
        const curvature=peg?.0018:lower?.003:.011;
        let p=V(baseX+(tipX-baseX)*u-curvature*Math.sin(Math.PI*u)-thick*fore+.0019*groove,
          baseY+(tipY-baseY)*u+(lower?-1:1)*end*.005*(1-fore),z+width*across);
        if(lower)p=moved(p,true);
        return {p:p.toArray(),c:ivory.clone().lerp(edgeIvory,end*.63).lerp(grooveIvory,.35*groove)};
      },enamel);
    }
    const cheekSupports=[];
    for(const side of [-1,1]){
      incisor('incisors',side,false);incisor('incisors',side,true);incisor('pegteeth',side,false,true);
      for(const lower of [false,true]){
        const x=lower?-1.74:-1.77,y=lower?.273:.345;
        const d=lower?moved(V(x,y,side*.019),true):moved(V(x,y,side*.019),false);
        const obj=oval('coat',d.toArray(),[.035,.021,.032],gum,lower?jawAngle:0);
        obj.userData.gapeOnly=true;obj.userData.part='coat';
      }
      for(const lower of [false,true]){
        const count=lower?5:6;
        const ridge=surface('coat',28,30,(u,t)=>{
          const x=-1.620+.232*u,round=Math.sin(Math.PI*u)**.39;
          const z=side*((lower?.083:.105)+.032*u)+.022*round*Math.sin(t);
          const y=(lower?.282:.347)+.022*round*Math.cos(t);
          let p=V(x,y,z);if(lower){
            p=moved(p,true);const floor=chinAt(p.x,p.z);if(Number.isFinite(floor))p.y=Math.max(p.y,floor+.012);
          }
          return {p:p.toArray()};
        },gum);ridge.userData.part='coat';ridge.userData.gapeOnly=true;
        cheekSupports.push(ridge);
        for(let j=0;j<count;j++){
          const a=j/(count-1),cx=-1.590+.173*a,cz=side*((lower?.083:.105)+.031*a);
          const baseY=(lower?.293:.332)+.001*Math.sin(j),tipY=lower?.319:.303;
          surface('cheekteeth',15,32,(u,t)=>{
            const plane=clamp((u-.74)/.26),radius=(1-.94*plane)*(.93+.07*Math.sin(u*Math.PI));
            const rx=(lower?.019:.0157),rz=.016,dx=rx*radius*Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.68,dz=rz*radius*Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**.63;
            const fold=.5+.5*Math.cos((dx/rx)*7+(dz/rz)*2.4),ridge=plane*.0032*fold;
            const y=baseY+(tipY-baseY)*Math.min(u/.76,1)+(lower?1:-1)*ridge;
            let p=V(cx+dx,y,cz+dz);if(lower)p=moved(p,true);
            return {p:p.toArray(),c:ivory.clone().lerp(grooveIvory,plane*(1-fold)*.64)};
          },enamel);
        }
      }
    }
    // The tongue rests on the mandible, behind the lower incisors. Its gently
    // convex dorsum has a shallow median groove in the free anterior portion.
    const tongueMat=material(0xffffff,{vertexColors:true,roughness:.60,side:T.DoubleSide});
    const tongueBody=new T.Color(0xbc817e),tongueTip=new T.Color(0xcf9690);
    surface('tongue',48,44,(u,t)=>{
      const sin=Math.sin(t),cos=Math.cos(t),rounded=Math.sin(Math.PI*u)**.56;
      const w=(.040+.034*u)*rounded+.0015,h=(.016+.017*u)*rounded+.001;
      const x=-1.751+.315*u,z=w*sin;
      const midline=.0028*Math.exp(-((z/.0075)**2))*(1-u)**2*Math.max(0,cos);
      const q=V(x,.294+.015*Math.sin(Math.PI*u)-.006*u+h*cos-midline,z);
      const c=tongueBody.clone().lerp(tongueTip,(1-u)*.66).multiplyScalar(.975+.022*Math.sin(182*u+sin*12)*Math.cos(61*t+u*39));
      return {p:moved(q,true).toArray(),c};
    },tongueMat);
    function setGape(open){
      for(const mesh of jawMeshes)mesh.morphTargetInfluences[0]=open?1:0;
      for(const [mesh,root,closed] of padAttachments){
        mesh.position.copy(closed);if(open)mesh.position.add(skinPose(root,false).sub(root));
      }
    }
    // A named cheek-tooth inspection opens a local teaching window on the left;
    // its underlying triangles are actually removed from both rendering and picking.
    const blankLining=new T.PlaneGeometry(.001,.001);blankLining.setDrawRange(0,0);
    // The opposite intact wall backs the teaching window. Use its real inner
    // silhouette for every viewing angle instead of placing a flat plate behind it.
    const farCheek=place('coat',blankLining,material(0x623d3d,{side:T.BackSide,roughness:.87}));
    farCheek.userData.part='coat';farCheek.userData.gapeOnly=true;
    for(const m of cheekSupports)m.geometry.setDrawRange(0,0);
    let cheekWindows;
    function setOralPart(id){
      const show=id==='cheekteeth';
      for(const m of cheekSupports)m.geometry.setDrawRange(0,show?m.geometry.index.count:0);
      if(!show&&!cheekWindows)return;
      if(!cheekWindows)cheekWindows=cheekWindowMeshes.map(m=>{
        const g=m.geometry,p=g.morphAttributes.position?.[0]||g.attributes.position,ix=g.index.array,trimmed=[];
        const scalar=Array.from({length:p.count},(_,i)=>Math.min((p.getZ(i)-.047)*9,
          1-((p.getX(i)+1.522)/.159)**2-((p.getY(i)-.306)/.076)**2));
        const arrays=Object.entries(g.attributes).map(([name,src])=>({name,src,dst:Array.from(src.array)}));
        for(const src of g.morphAttributes.position||[])arrays.push({name:'pose',src,dst:Array.from(src.array)});
        let next=p.count;const shared=new Map();
        function boundary(a,b){
          if(a>b)[a,b]=[b,a];const key=a+':'+b;if(shared.has(key))return shared.get(key);
          const t=scalar[a]/(scalar[a]-scalar[b]),idx=next++;
          for(const {src,dst} of arrays){const n=src.itemSize;
            for(let h=0;h<n;h++)dst.push(src.array[a*n+h]+t*(src.array[b*n+h]-src.array[a*n+h]));}
          shared.set(key,idx);return idx;
        }
        for(let j=0;j<ix.length;j+=3){
          const tri=[ix[j],ix[j+1],ix[j+2]],outside=tri.map(k=>scalar[k]<=0);
          if(outside.every(Boolean)){trimmed.push(...tri);continue;}if(!outside.some(Boolean))continue;
          const shape=[];for(let k=0;k<3;k++){const h=(k+1)%3;if(outside[k])shape.push(tri[k]);if(outside[k]!==outside[h])shape.push(boundary(tri[k],tri[h]));}
          for(let k=1;k<shape.length-1;k++)trimmed.push(shape[0],shape[k],shape[k+1]);
        }
        const opened=new T.BufferGeometry();for(const {name,src,dst} of arrays){
          const a=new T.Float32BufferAttribute(dst,src.itemSize);
          if(name==='pose')opened.morphAttributes.position=[a];else opened.setAttribute(name,a);
        }
        opened.setIndex(trimmed);return {mesh:m,full:g,opened};
      });
      for(const item of cheekWindows)item.mesh.geometry=show?item.opened:item.full;
      farCheek.geometry=show?cheekWindows[0].opened:blankLining;
      farCheek.updateMorphTargets();if(show)farCheek.morphTargetInfluences[0]=1;
    }
    const tailBack=new T.Color(0x8b7d6a),tailWhite=new T.Color(0xf0efe4);
    surface('tail',44,40,(u,t)=>{
      const s=Math.sin(Math.PI*u)**.68,top=Math.cos(t),r=s*(.183-.032*u);
      const c=tailBack.clone().lerp(tailWhite,clamp((.51-top)*1.9)).lerp(tailWhite,.23*u);
      return {p:[1.36+.442*u,.206+.206*u+top*r,Math.sin(t)*r*.86],c};
    },fur);

    const lungs=material(0xba7e83),heart=material(0xa84f52),artery=material(0xbd665b),air=material(0xb8b4a3);
    const liver=material(0x8e4b48),stomach=material(0xdb9a82),renal=material(0x925359);
    // Thoracic organs follow the long axis of the crouched animal. Lungs bracket the heart.
    for(const side of [-1,1]){
      const z=side*.16;
      oval('lungs',[-.535,.235,z],[.275,.213,.13],lungs,.23);
      oval('lungs',[-.644,.30,z*.87],[.189,.135,.098],lungs,.39);
      oval('lungs',[-.425,.17,z],[.147,.18,.112],lungs,.25);
      line('lungs',[[-.78,.38,0],[-.65,.335,z*.42],[-.51,.295,z]],.026,air);
    }
    line('lungs',[[-.99,.463,0],[-.87,.404,0],[-.772,.38,0]],.039,air);
    oval('heart',[-.59,.095,.022],[.144,.167,.133],heart,-.5);
    line('heart',[[-.62,.17,.041],[-.69,.235,.031],[-.667,.294,-.009],[-.562,.292,-.025]],.036,artery);
    for(const [x,y,z,w,h,d,r] of [[-.265,.194,-.18,.158,.243,.135,.18],[-.236,.239,.06,.159,.199,.19,.28],[-.216,.105,.224,.124,.18,.102,.17],[-.158,.27,-.04,.119,.116,.12,.2]]){
      oval('liver',[x,y,z],[w,h,d],liver,r);
    }
    oval('stomach',[-.038,.226,.20],[.206,.170,.146],stomach,.27);
    line('stomach',[[-.17,.19,.23],[-.11,.09,.23],[-.019,.086,.175],[.032,.124,.069]],.049,stomach);
    for(const side of [-1,1]){
      const mesh=oval('kidneys',[side===1?.57:.267,.47,.226*side],[.141,.086,.085],renal,-.16);
      // Slightly indented medial border at the hilum.
      const p=mesh.geometry.attributes.position;
      for(let i=0;i<p.count;i++){
        if(p.getZ(i)*side<0)p.setZ(i,p.getZ(i)+side*.32*Math.exp(-8*p.getX(i)**2-7*p.getY(i)**2));
      }
      mesh.geometry.computeVertexNormals();
    }
    const blindPoints=[];
    for(let j=0;j<=52;j++){
      const t=j/52,a=-.8+t*Math.PI*2.85,shrink=1-.35*t;
      blindPoints.push(V(.457+.45*shrink*Math.cos(a),-.018+.139*Math.sin(a)+.069*t,-.077+.19*shrink*Math.sin(a)+.128*t));
    }
    const blind=new T.CatmullRomCurve3(blindPoints),rings=180,frames=blind.computeFrenetFrames(rings,false);
    surface('caecum',rings,18,(u,t)=>{
      const i=Math.round(u*rings),r=(.109*(1-.55*u)+.012)*(1-.092*(.5+.5*Math.cos(u*tau*27+t)))*Math.min(1,.01+u*36,.01+(1-u)*24);
      const p=blind.getPointAt(u).addScaledVector(frames.normals[i],r*Math.cos(t)).addScaledVector(frames.binormals[i],r*Math.sin(t));
      return {p:p.toArray()};
    },material(0xb79176,{side:T.DoubleSide}));
    const end=blindPoints[52];
    line('caecum',[end.toArray(),[end.x-.08,end.y+.021,end.z+.10],[end.x-.20,end.y+.073,end.z+.10],[end.x-.25,end.y+.117,end.z+.065]],.021,material(0xc5ad89));
    const loops=[[.032,.124,.069],[-.022,.075,-.07],[.04,.10,-.22],[.20,.22,-.235]];
    for(let j=0;j<=66;j++){
      const t=j/66,a=t*Math.PI*9.7;
      loops.push([.205+.59*t+.13*Math.sin(a),.19+.097*Math.cos(a),-.10+.15*Math.sin(a*.76)]);
    }
    loops.push([.895,.11,-.06],blindPoints[0].toArray());
    line('intestine',loops,.034,material(0xcfad83),230,9);
    const cortex=material(0xc99c90),hindbrain=material(0xc6a48a),central=material(0xd9b89f),urine=material(0xccb5a1),uterine=material(0xbb8a80);
    function softTract(points,radii,mat,steps=45){
      const path=new T.CatmullRomCurve3(points.map(p=>V(...p))),frames=path.computeFrenetFrames(steps,false);
      return surface('uterus',steps,14,(t,a)=>{
        const i=Math.round(t*steps),j=Math.min(radii.length-2,Math.floor(t*(radii.length-1))),u=t*(radii.length-1)-j;
        const r=(radii[j]+(radii[j+1]-radii[j])*u)*Math.sqrt(Math.min(1,t*steps,(1-t)*steps)),p=path.getPointAt(t);
        p.addScaledVector(frames.normals[i],r*Math.cos(a)).addScaledVector(frames.binormals[i],r*.88*Math.sin(a));
        return {p:p.toArray()};
      },mat);
    }
    for(const s of [-1,1]){
      oval('brain',[-1.425,.626,s*.051],[.075,.038,.033],cortex,.16);
      oval('brain',[-1.273,.666,s*.070],[.163,.100,.079],cortex,.16);
      const ovX=s>0?.769:.51,ovZ=s*.192;
      const gonad=material(0xc8a585);
      oval('uterus',[ovX,.373,ovZ],[.064,.033,.040],gonad,-.16);
      for(const [dx,dy,r] of [[-.031,.010,.011],[.004,.021,.009],[.031,.006,.012]])oval('uterus',[ovX+dx,.373+dy,ovZ+s*.030],[r,r,r*.8],gonad);
      softTract([[ovX-.029,.378,ovZ+s*.042],[ovX+.014,.402,ovZ+s*.046],[ovX+.042,.381,ovZ+s*.019],[ovX+.050,.366,ovZ+s*.040],[ovX+.061,.349,ovZ+s*.048],[ovX+.090,.342,ovZ+s*.024]],[.019,.010,.009,.009,.011,.015],uterine,30);
      const start=ovX+.083,span=1.14-start;
      const horn=[[start,.342,ovZ+s*.024],[start+.22*span,.303,s*.201],[start+.49*span,.235,s*.166],[start+.75*span,.169,s*.119],[1.108,.123,s*.075],[1.147,.093,s*.044]];
      softTract(horn,[.014,.026,.035,.038,.031,.021],uterine);
      oval('uterus',[1.151,.092,s*.042],[.045,.031,.028],uterine,-.33);
      const kx=s===1?.57:.267;
      line('bladder',[[kx,.445,s*.171],[kx+.115,.345,s*.143],[.825,.178,s*.124],[.973,.053,s*.100],[1.027,.003,s*.062]],.013,urine,27,7);
    }
    oval('brain',[-1.105,.655,0],[.079,.076,.104],hindbrain,-.08);
    for(let j=0;j<6;j++){
      const x=-1.164+j*.022,r=Math.sqrt(Math.max(.03,1-((x+1.105)/.080)**2));
      line('brain',[[x,.656,-.101*r],[x,.65+.054*r,-.06*r],[x,.653+.077*r,0],[x,.65+.054*r,.06*r],[x,.656,.101*r]],.0048,central,14,5);
    }
    line('brain',[[-1.173,.60,0],[-1.104,.582,0],[-1.020,.535,0],[-.947,.480,0]],.039,central,21,9);
    line('oesophagus',[[-1.546,.414,-.004],[-1.301,.448,-.019],[-1.04,.485,-.025],[-.859,.456,-.015],[-.658,.389,-.014],[-.434,.343,.017],[-.260,.293,.080],[-.119,.276,.164]],.037,material(0xbd9383),52,11);
    oval('bladder',[1.049,.006,0],[.144,.082,.093],urine,-.22);
    line('bladder',[[1.124,-.003,0],[1.196,-.016,0],[1.259,-.030,0]],.019,urine,16,7);
    softTract([[1.135,.096,0],[1.178,.083,0],[1.227,.068,0],[1.287,.044,0]],[.031,.051,.043,.027],uterine,25);
    line('colon',[blindPoints[0].toArray(),[.687,.067,-.076],[.441,.13,-.190],[.186,.131,-.141],[.206,.058,-.033],[.410,.072,.018],[.630,.095,-.037],[.799,.145,-.036],[.998,.180,-.015],[1.164,.144,-.010],[1.32,.087,0]],.050,material(0xbb9b80),75,10);
    return {outer,inner,center:[0,.57,0],radius:2.26,setGape,setOralPart};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.rabbit={
    name:'穴兔',latin:'Oryctolagus cuniculus',category:'脊索动物 · 哺乳纲',
    habitat:'陆生。栖于草地、灌丛和林地边缘，常在疏松土壤中挖洞。家兔源于这一物种。',
    summary:'从长耳、短尾和折叠的后腿辨认穴兔，再从身体侧面观察胸腔与腹腔。腹部盘曲而粗大的盲肠，是这种草食哺乳动物消化系统的显著特点。',
    note:'成年雌性、非妊娠穴兔的蹲姿教学重建。张口展示上下大切齿、上颌小切齿与后方颊齿之间的齿隙。皱襞、咬合面与舌表纹理作教学简化。输尿管、双子宫和后段肠道依解剖位置绘制。',
    oralParts,mouthView:{center:[-1.725,.273,0],width:.55,height:.43,yaw:-1.16,pitch:-.055},
    oralViews:{
      pegteeth:{center:[-1.755,.319,0],width:.23,height:.18,yaw:-.48,pitch:-.49,hint:'从上颌腹侧比较前方大切齿和紧贴其后的较小第二切齿。'},
      cheekteeth:{center:[-1.600,.301,.045],width:.69,height:.41,yaw:-.21,pitch:-.055,hint:'左颊已打开教学观察窗。看前方切齿与后方上下两列颊齿，中间的齿隙没有牙齿。'}
    },
    sources:[{"title":"瓦伦西亚大学自然史博物馆 · 欧洲兔头骨 MUVHNZD0403","url":"https://sketchfab.com/3d-models/european-rabbit-oryctolagus-cuniculus-4ed327d1da38496a8b4b21a09c35ea57"},
      {title:'密歇根大学 Animal Diversity Web · 穴兔的形态与生境',url:'https://animaldiversity.org/accounts/Oryctolagus_cuniculus/'},
      {title:'Harcourt-Brown · The rabbit consultation and clinical techniques（腹腔图 3.3–3.5）',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7158343/'},
      {title:'INHAND · 兔的上唇裂、触须、消化与泌尿生殖系统',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8544166/'},
      {title:'密歇根州立大学推广部 · 正常兔齿列与上颌小切齿',url:'https://www.canr.msu.edu/uploads/219/38708/Domestic_Rabbit_Dentition_x_Dr_Jay_Hreiz_0001.pdf'},
      {title:'克里特自然史博物馆 · 野生穴兔头面近照（形态参考）',url:'https://www.ecovalue-crete.eu/el/museum/photo-archive/selection/images/nhmc.image.6136'},
      {title:'非妊娠雌兔生殖道的超声与组织观察',url:'https://pubmed.ncbi.nlm.nih.gov/37667999/'}
    ],
    parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();
