/* Standing adult emperor penguin. Rostral direction is -X; +Y points up. */
(() => {
  'use strict';
  const records=[
    ['plumage','体羽与耳侧斑','体表','头顶和喉部为黑色，头后两侧各有黄色耳斑。上胸的浅黄逐渐过渡到乳白色腹面。','密生的羽毛和羽下绒毛有助于保温。背深腹浅的配色有利于在水中隐蔽。','转向侧面，从黑色头罩的下缘找到耳斑。耳斑是彩色羽毛，耳孔藏在羽下。'],
    ['bill','喙与鼻孔','摄食与嗅觉','狭长的喙位于头前，下喙两侧各有橙粉色长斑，上喙两侧开有狭长的外鼻孔。','喙用来抓取鱼、磷虾和头足类等猎物。盐腺产生的高盐液体也可经鼻孔流出。','从侧面看下喙的彩色斑，再沿上喙追到略向下弯的喙尖。'],
    ['eyes','眼与眼睑','视觉','两眼分别嵌在黑色头羽两侧，靠近喙基部。','眼睛接收光线，帮助帝企鹅在水下发现并追踪猎物。','让头部转到侧面，观察深色虹膜环绕的瞳孔和上下眼睑。'],
    ['wings','鳍状翼','游泳','一对扁平而坚实的翼从肩部向后下方伸展，外侧较深，内侧较浅。','帝企鹅靠双翼在水中上下拍动产生推进力。翼部骨骼和关节适于承受水的阻力。','从正面看翼的厚度，再转到侧面观察较宽的翼面。和原鸽对照，留意翼尖处羽毛长度的差异。'],
    ['feet','蹼足与趾爪','运动','足位于躯干下方。每足三枚朝前的大趾之间有蹼，内侧还有一枚小趾。','脚爪帮助在冰面上获得抓地力。雄鸟孵卵时让卵停在脚背上，以腹部的育儿褶覆盖。','由下方观察趾间的薄蹼和向前伸出的爪尖。'],
    ['tail','尾羽','运动','一束坚挺的短尾羽从躯干后下方伸出，与双足相邻。','尾部在游动中辅助调整方向，站立或后仰时也可帮助支撑身体。','从背面看尾羽如何叠成楔形，再转到侧面观察尾尖和脚掌的相对高度。'],
    ['brain','脑与脊髓','神经','大脑左右半球位于眼后方，小脑在后下方，脊髓沿背侧下行。','脑整合感官信息，协调捕食、游泳和身体平衡。脊髓传递脑与身体之间的信号。','由背面观察小脑上的横向纹理，沿着较细的脊髓向下追踪。'],
    ['salt','眶上盐腺','渗透调节','左右眼眶上方各有一条盐腺，细导管向前通往鼻腔。','摄食时进入体内的部分多余盐分经盐腺浓缩，形成的高盐液由鼻道排出。','从头顶俯视，找到脑前方两侧细长的腺体，再追踪朝向喙基的导管。'],
    ['airway','气管与支气管','呼吸','气管由咽喉沿颈部下行，在胸腔上部经分支通向两肺。','气道连接鼻腔、口咽与肺。帝企鹅返回水面后，空气经这条通道进出。','比较有横向软骨环的气管和旁边较柔软的食管，在末端寻找左右分支。'],
    ['lungs','肺','呼吸','两肺位于胸腔靠背的一侧，分居脊柱左右，与肋骨相邻。','肺内的微细气体通道与血液进行气体交换。潜水时肺的体积变化比气囊小。','从背部观察两肺的轮廓，比较它们与外侧浅色气囊的位置和形状。'],
    ['air','气囊','通气','薄壁气囊从肺向颈部、胸部及腹部伸展。这里显示几个代表区域。','气囊帮助推动气流经过肺。潜水时水压增大，气囊被压缩，一部分气体移入肺内。','从侧面找半透明的长囊，切换到单独显示，比较胸部和腹部各囊所占的空间。'],
    ['keel','胸骨龙骨突与胸肌','运动','胸骨腹侧正中形成突出的骨嵴，左右两侧附着发达的胸肌。','龙骨突为驱动翼运动的肌肉提供附着面。强壮的胸肌帮助帝企鹅在水中拍动双翼。','从胸前看胸肌分列骨嵴两侧的关系，再转到侧面观察骨嵴的高度。'],
    ['heart','心脏与大血管','循环','心脏位于两肺前方、胸骨后方，上端连接大血管，心尖靠近两片肝叶。','四腔心脏把血液送往肺和全身。潜水时调节心率和各器官的血流有助于分配有限的氧。','从腹面找到两肝叶上方的心尖，再沿心底向上观察弯曲的大血管。'],
    ['esophagus','食管','消化','食管从咽部沿颈部延伸，在心脏靠背的一侧进入胃。','肌肉收缩推动整吞的猎物下行。亲鸟喂雏时，贮存在胃里的食物经食管返回口中。','对照原鸽的食管与嗉囊，观察帝企鹅颈段食管的连续走向。'],
    ['liver','肝与胆囊','消化与代谢','左右肝叶位于心脏下方，绿色的胆囊靠近两叶之间。','肝参与营养物质的转化和储存，产生的胆汁可以在胆囊暂存，帮助消化脂肪。','转到肝的背面，找两片深红肝叶间露出的细长胆囊。'],
    ['stomach','胃','消化','食管在肝叶的深面接入胃，胃向骨盆方向斜行，下部通向十二指肠。','胃暂存食物，分泌消化液并通过肌肉收缩混合食物。育雏时它还能容纳带回给雏鸟的食物。','沿食管向下找到胃的入口，转动模型观察胃与肝和肠袢的前后关系。'],
    ['pancreas','胰与十二指肠','消化','胃出口之后是折返的十二指肠，较浅色的胰组织位于两段肠管之间。','胰产生消化酶并分泌调节血糖的激素。食物进入十二指肠后继续被消化。','从胃下部沿肠管转弯，找到两支之间细长的胰。'],
    ['gut','肠与泄殖腔','消化','腹腔下部排列着折返的肠袢，后肠向尾侧通入泄殖腔。','肠吸收养分和水分。泄殖腔接纳消化道、泌尿道和生殖道的排出物。','肠袢按代表性走向绘出，单独显示后可沿肠管找到末端稍宽的泄殖腔。'],
    ['renal','肾与输尿管','泌尿','分叶的成对肾脏紧贴骨盆背壁，细小的输尿管沿脊柱两侧汇入泄殖腔。','肾脏排出含氮废物并调节体内的水和盐。眶上盐腺也参与排盐。','从背面找到肺下方的两排肾叶，再沿着细管追到泄殖腔。'],
    ['gonad','睾丸与输精管','生殖','本标本示意成年雄鸟，一对睾丸在肾的上部附近，输精管向泄殖腔延伸。','睾丸产生精子并分泌性激素。其大小会随繁殖周期变化。','从背侧稍微转向一旁，找肾前方颜色较浅的两枚睾丸。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),TAU=2*Math.PI,V=(...p)=>new T.Vector3(...p),C=c=>new T.Color(c);
    const clip=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t,soft=(a,b,t)=>{t=clip((t-a)/(b-a));return t*t*(3-2*t);};
    let seed=40239;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const outside=new Set(records.slice(0,6).map(r=>r[0]));
    function mesh(id,g,color,options={}){
      const o=new T.Mesh(g,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.72,...options}));
      o.userData.part=id;(outside.has(id)?outer:inner).add(o);return o;
    }
    const unit=new T.SphereGeometry(1,28,18);
    function oval(id,c,p,r,ang=0,options={}){
      const o=mesh(id,unit,c,options);o.position.set(...p);o.scale.set(...r);o.rotation.z=ang;return o;
    }
    function tube(id,c,points,r,n=20,k=10){
      return mesh(id,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),n,r,k),c);
    }
    function grid(id,c,n,m,fn,options={},tint){
      const pts=[],uv=[],colors=[],tri=[];
      for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
        const u=i/n,v=j/m,q=fn(u,v);pts.push(...q);uv.push(u,v);
        if(tint)colors.push(...tint(u,v,q).toArray());
        if(i<n&&j<m){const k=i*(m+1)+j;tri.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);}
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if(tint)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(tri);g.computeVertexNormals();
      const p=g.attributes.position,b=g.attributes.normal;
      for(let i=0;i<=n;i++){
        const k=i*(m+1),a=V().fromBufferAttribute(p,k),d=V().fromBufferAttribute(p,k+m);
        if(a.distanceToSquared(d)>1e-10)continue;
        const avg=V().fromBufferAttribute(b,k).add(V().fromBufferAttribute(b,k+m)).normalize();
        for(const j of [k,k+m])b.setXYZ(j,avg.x,avg.y,avg.z);
      }
      return mesh(id,g,c,{vertexColors:!!tint,...options});
    }
    // Cubic interpolation of measured-in-model section stations; widths are radii.
    function interp(st,x){
      let i=0;while(i<st.length-2&&x>st[i+1][0])i++;
      const a=st[i],b=st[i+1],p=st[Math.max(0,i-1)],q=st[Math.min(i+2,st.length-1)],h=b[0]-a[0],t=clip((x-a[0])/h);
      return a.slice(1).map((v,j)=>{const k=j+1;return mix(v,b[k],t*t*(3-2*t))+h*t*(1-t)*((1-t)*(b[k]-p[k])/(b[0]-p[0])-t*(q[k]-v)/(q[0]-a[0]));});
    }
    function spindle(id,c,rows,options={}){
      const a=rows[0][0],b=rows.at(-1)[0];
      return grid(id,c,38,24,(u,v)=>{const y=mix(a,b,u),[x,z,r,w]=interp(rows,y);return [x+r*Math.cos(TAU*v),y,z+w*Math.sin(TAU*v)];},options);
    }
    // One continuous outline from the rump to the crown.
    const profile=[
      [-1.779,.092,.005,.004],[-1.76,.088,.215,.220],[-1.702,.097,.341,.331],[-1.593,.112,.451,.410],[-1.33,.104,.564,.491],
      [-1,.057,.66,.547],[-.58,.009,.704,.568],[-.15,-.019,.697,.554],[.26,-.063,.641,.52],[.55,-.103,.55,.457],
      [.79,-.10,.455,.398],[1.04,-.13,.346,.322],[1.23,-.17,.299,.277],[1.40,-.21,.306,.253],
      [1.55,-.238,.324,.258],[1.66,-.24,.30,.24],[1.758,-.227,.236,.199],[1.817,-.212,.153,.134],[1.84,-.21,.087,.078],[1.85,-.21,.004,.004]];
    const yAt=u=>mix(-1.77,1.85,u),headOffset=y=>soft(.88,1.68,y)*.063;
    const coat=document.createElement('canvas'),W=coat.width=1392,H=coat.height=1392,ctx=coat.getContext('2d'),map=ctx.createImageData(W,H);
    for(let j=0;j<H;j++){
      const v=1-(j+.5)/H,angle=TAU*v,ca=Math.cos(angle),sa=Math.sin(angle);
      for(let i=0;i<W;i++){
        const y=yAt((i+.5)/W),wave=.005*Math.sin(y*78+4*sa)+.003*Math.sin(y*142+13*sa);
        const grain=rand()-.5,a=ca+wave+.018*grain;
        const cut=.137+.097*Math.cos(y*3.26+.32)-.15*soft(.17,.88,y)+.129*soft(.88,1.17,y);
        const hood=1.067+.11*soft(-.99,-.18,a)+.064*soft(-.43,.06,a)+.011*Math.sin(7*a+sa*.09);
        const pale=(1-soft(cut-.022,cut+.022,a))*(1-soft(hood-.012,hood+.012,y+.018*grain));
        const patch=(1-soft(.94,1.04,((a-.065-(y-1.263)*1.15)/(.32+.198*soft(1.08,1.445,y)))**2+((y-1.286+.009*grain)/.212)**2))*soft(.92,1.12,y);
        const white=Math.max(pale,patch),amber=clip(soft(.596,1.39,y)*.86+.17*patch+.12*patch*soft(1.27,1.48,y)),flank=soft(-.84,.26,a);
        const grey=soft(1.25,.62,y)*(.65+.35*flank),shade=grain*13+2.6*Math.sin(290*angle+y*7)*Math.sin(217*angle-13*y);
        const k=4*(j*W+i);
        map.data[k]=mix(23+35*grey,240+10*amber-7*flank,white)+shade;
        map.data[k+1]=mix(27+36*grey,239-51*amber**3-5*flank,white)+shade;
        map.data[k+2]=mix(35+40*grey,227-161*amber-2*flank,white)+shade;
        map.data[k+3]=255;
      }
    }
    ctx.putImageData(map,0,0);
    for(const dark of [false,true]){
      ctx.strokeStyle=dark?'rgba(13,24,38,.081)':'rgba(252,248,240,.068)';ctx.lineWidth=.74;ctx.beginPath();
      for(let i=0;i<113000;i++){
        const x=rand()*W,y=rand()*H,l=2+rand()*7,d=.39*Math.cos(y*TAU/H)*Math.sin(x*8/W)+.15*(rand()-.5);
        ctx.moveTo(x,y);ctx.quadraticCurveTo(x-l*.54,y+d*l*.33,x-l,y+l*d);
      }ctx.stroke();
    }
    const featherMap=new T.CanvasTexture(coat);featherMap.colorSpace=T.SRGBColorSpace;featherMap.wrapT=T.RepeatWrapping;featherMap.anisotropy=4;
    grid('plumage',0xffffff,220,142,(u,v)=>{
      const y=yAt(u),[x,r,w]=interp(profile,y),a=TAU*v;
      const apron=Math.exp(-(((y+1.67)/.12)**2))*(1-soft(-.96,.09,Math.cos(a)));
      return [x+r*Math.cos(a)-.054*apron,y-.046*apron,headOffset(y)+w*Math.sin(a)];
    },{map:featherMap,roughness:.81});
    const beak=t=>[-.396-.543*t,1.51+.043*t-.105*t**4,.055+.079*t];
    const billShape=[[0,.109,.116,.067],[.22,.099,.092,.06],[.38,.072,.063,.047],[.69,.049,.052,.042],[.9,.031,.042,.032],[.975,.018,.026,.012],[1,.002,.003,.001]];
    grid('bill',0xffffff,91,88,(u,v)=>{
      const [w,h,d]=interp(billShape,u),[x,y,z]=beak(u),a=TAU*v,c=Math.cos(a);
      return [x+.17*w*Math.sin(a),y+(c>0?h:d)*c,z+w*Math.sin(a)*(1-.082*Math.exp(-(c*c)/.009))];
    },{roughness:.51},(u,v)=>{
      const t=Math.cos(TAU*v),orange=soft(.22,.34,u)*(1-soft(.79,.944,u))*soft(.05,.16,-t)*(1-soft(.80,.94,-t));
      return C(0x1b1e27).lerp(C(0x50494a),.58*Math.abs(t)*soft(.25,.56,u)).lerp(C(0xe98565),orange).lerp(C(0x0d0e15),1-soft(.012,.066,Math.abs(t)));
    });
    for(const s of [-1,1]){
      const naris=Array.from({length:7},(_,j)=>{const u=.337+j*.014,[x,y,z]=beak(u),[w,h]=interp(billShape,u);return [x+s*.14*w,y+h*.54,z+s*.837*w];});
      tube('bill',0x101017,naris,.0049,12,6);
      const eye=(dx,dy)=>{
        const y=1.586+dy,x=-.396+dx,[cx,r,w]=interp(profile,y);
        return [x,y,headOffset(y)+s*w*Math.sqrt(Math.max(0,1-((x-cx)/r)**2))];
      };
      const orbit=(r,a)=>{
        const p=eye(.049*r*Math.cos(a),.035*r*Math.sin(a)+.006*r*Math.cos(a));
        p[2]+=s*(.012*(1-r*r)+.003);return p;
      };
      grid('eyes',0xffffff,22,49,(u,v)=>orbit(u,TAU*v),{roughness:.23},(u,v)=>{
        const grain=.24*Math.cos(TAU*v*19)+.24*Math.sin(TAU*v*31);
        return C(0x0b0b0b).lerp(C(0x684a38),(.69+grain)*soft(.50,.56,u)*(1-soft(.82,1,u)));
      });
      for(const k of [-1,1])tube('eyes',k<0?0x373134:0x2a282e,Array.from({length:15},(_,i)=>orbit(.99,k*i*Math.PI/14)),.006,22,7);
      oval('eyes',0xe6eff0,orbit(.48,2.13),[.005,.004,.005]);
      const wing=[[-.994,.345,.001,.001,.636],[-.939,.316,.044,.012,.646],[-.772,.212,.100,.023,.683],[-.48,.096,.154,.035,.699],
        [-.138,-.05,.175,.046,.675],[.19,-.148,.197,.059,.592],[.403,-.168,.173,.073,.492],[.548,-.139,.119,.078,.401],[.635,-.145,.005,.006,.331]];
      grid('wings',0xffffff,102,62,(u,v)=>{
        const y=mix(-.994,.635,u),[x,r,d,z]=interp(wing,y),a=TAU*v;
        return [x+r*Math.cos(a)+.077*s*(1-u),y+.045*s*(1-u),s*(z+d*Math.sin(a)*(1-.32*Math.cos(a))+.05*s*(1-u))];
      },{roughness:.74},(u,v)=>{
        const a=TAU*v,edge=1-soft(-.16,.04,Math.sin(a)-.28*Math.cos(a));
        return C(0x292e36).lerp(C(0x525763),.39*u+.06*Math.sin(7*a+2*u)+.042*Math.sin(16*a-11*u)).lerp(C(0xe7e3d7),edge*(1-soft(.70,.99,u)));
      });
      const legZ=s*.215;
      spindle('feet',0x33313a,[[-1.921,.132,legZ,.104,.086],[-1.856,.157,legZ,.143,.122],[-1.733,.196,legZ,.128,.125],[-1.55,.198,legZ,.099,.093]]);
      const foot=(k,u)=>{
        const span=k*.148+s*.081,extend=.492-.068*Math.abs(k)+s*.032;
        return [.163-extend*u,-1.848-.046*u,legZ+span*u];
      };
      for(let k=-1;k<=1;k++){
        const path=Array.from({length:7},(_,j)=>foot(k,j/6));
        tube('feet',0x403e45,path,.037,21,11);
        for(let j=2;j<=12;j++){
          const [x,y,z]=foot(k,j/13);oval('feet',j%2?0x49464a:0x444248,[x,y+.015,z],[.021,.026,.039]);
        }
        grid('feet',0x4a4543,21,14,(u,v)=>{
          const [x,y,z]=foot(k,.956+u*.284),r=.035*(1-u**1.65);
          return [x,y+.008-.04*u**2+r*Math.cos(TAU*v),z+.79*r*Math.sin(TAU*v)];
        },{roughness:.56});
        if(k<1)grid('feet',0x393942,18,16,(u,v)=>{
          const t=.048+(.968-.113*Math.sin(v*Math.PI))*u,a=foot(k,t),b=foot(k+1,t);
          return [mix(a[0],b[0],v),a[1]+.008-.017*Math.sin(v*Math.PI)*u,mix(a[2],b[2],v)];
        });
      }
      tube('feet',0x393942,[[.184,-1.817,legZ],[.256,-1.85,legZ-.077*s],[.311,-1.871,legZ-.098*s]],.024);
    }
    for(let i=-7;i<=7;i++){
      const q=i/7;
      grid('tail',i%2?0x353841:0x2a2e34,29,12,(u,v)=>{
        const w=.047*Math.sin(Math.PI*u)**.56;
        return [.265+u*(.617-.139*q*q),-1.265-u*(.655-.141*q*q)-.123*Math.abs(q)+w*.18*Math.cos(TAU*v),q*(.189+.033*u)+w*Math.sin(TAU*v)];
      });
    }
    // The major thoracic organs fit between the keel in front and the axial column.
    const bone=0xdcc6a1,air={transparent:true,opacity:.32,depthWrite:false},muscle={transparent:true,opacity:.44,depthWrite:false};
    for(const s of [-1,1]){
      oval('brain',0xc58d84,[-.197,1.615,.059+s*.062],[.124,.098,.076],.12);
      oval('brain',0xd4a081,[-.093,1.516,.058+s*.037],[.075,.067,.053]);
      for(let j=0;j<4;j++)tube('brain',0xa86f69,[[-.289+j*.048,1.636,.06+s*.119],[-.237+j*.040,1.69,.06+s*.093],[-.209+j*.032,1.71,.06+s*.054]],.005,12,6);
      const z=.057+s*.141;
      spindle('salt',0xd5ad67,[[1.621,-.227,z,.006,.008],[1.676,-.28,z,.069,.029],[1.708,-.345,z,.078,.032],[1.723,-.389,z,.006,.007]]);
      tube('salt',0xd1c18a,[[-.363,1.69,z],[-.447,1.646,.058+s*.111],[-.505,1.589,.068+s*.069],[-.574,1.554,.091+s*.048]],.007);
    }
    for(let i=0;i<6;i++)oval('brain',0xdca594,[-.033-.026*Math.sin(i*.6),1.473+.018*i,.05],[.022,.012,.063+.016*Math.sin(i*.57)]);
    tube('brain',bone,[[-.093,1.524,.047],[.014,1.327,.025],[.053,1.085,.005],[.19,.83,0],[.349,.531,0],[.458,.164,0],[.507,-.266,0],[.511,-.759,0],[.47,-1.136,0],[.442,-1.39,0]],.025,60);
    const airway=[[-.398,1.464,.063],[-.342,1.353,.055],[-.321,1.133,.031],[-.287,.877,.003],[-.215,.608,-.017],[-.147,.414,-.013],[-.046,.279,0]];
    tube('airway',0xdbbca2,airway,.043,44,16);
    const trachea=new T.CatmullRomCurve3(airway.map(a=>V(...a)));
    for(let i=0;i<29;i++){
      const t=.03+i*.033,o=mesh('airway',new T.TorusGeometry(.043,.005,6,19),0xeddbbf);
      o.position.copy(trachea.getPointAt(t));o.quaternion.setFromUnitVectors(V(0,0,1),trachea.getTangentAt(t));
    }
    oval('airway',0xcf9c85,[-.035,.279,0],[.078,.062,.075]);
    for(const s of [-1,1]){
      tube('airway',0xe0c5a4,[[-.046,.279,0],[.044,.261,s*.081],[.146,.156,s*.123],[.257,.004,s*.145]],.034);
      spindle('lungs',0xb26461,[[-.479,.316,s*.17,.021,.035],[-.336,.325,s*.177,.128,.134],[-.118,.323,s*.167,.128,.145],[.145,.259,s*.159,.122,.132],[.361,.197,s*.166,.092,.101],[.452,.173,s*.162,.015,.02]]);
      for(let j=0;j<8;j++){
        const y=.287-.089*j,x=.235-.19*y;
        tube('lungs',0xc77a70,[[x+.074,y,s*.082],[x+.112,y-.018,s*.157],[x+.075,y-.058,s*.25],[x+.018,y-.091,s*.281]],.009,12,7);
      }
      spindle('air',0x88ced9,[[.28,.07,s*.229,.02,.019],[.508,.022,s*.20,.13,.077],[.747,-.015,s*.174,.098,.078],[.991,-.073,s*.115,.042,.035],[1.105,-.104,s*.08,.008,.008]],air);
      spindle('air',0x87c5d3,[[-.469,.056,s*.362,.032,.024],[-.213,.072,s*.401,.228,.087],[.075,.053,s*.383,.213,.086],[.32,.063,s*.321,.129,.066],[.391,.079,s*.241,.027,.022]],air);
      spindle('air',0x9ed9d0,[[-1.286,.146,s*.294,.027,.025],[-1.031,.141,s*.365,.16,.069],[-.747,.146,s*.40,.206,.082],[-.478,.144,s*.386,.185,.08],[-.263,.20,s*.337,.132,.061],[-.17,.219,s*.311,.022,.015]],air);
      spindle('keel',0xa45a53,[[-.635,-.487,s*.11,.024,.022],[-.444,-.485,s*.152,.079,.123],[-.087,-.482,s*.198,.095,.17],[.268,-.462,s*.184,.093,.167],[.553,-.403,s*.176,.082,.142],[.677,-.365,s*.175,.017,.015]],muscle);
    }
    spindle('keel',bone,[[-.668,-.49,0,.02,.007],[-.483,-.507,0,.104,.017],[-.121,-.549,0,.116,.021],[.313,-.523,0,.111,.022],[.51,-.479,0,.096,.020],[.587,-.433,0,.01,.01]]);
    spindle('heart',0xb04341,[[-.207,-.223,.03,.008,.009],[-.138,-.206,.028,.083,.091],[-.023,-.215,.025,.125,.12],[.083,-.219,.018,.15,.153],[.157,-.219,.011,.125,.111],[.201,-.221,0,.04,.036]]);
    for(const s of [-1,1]){
      oval('heart',0x993936,[-.215,.177,s*.065],[.087,.065,.074]);
      tube('heart',0x804949,[[-.247,.174,0],[-.334,.105,s*.052],[-.343,.034,s*.043],[-.311,-.054,s*.019],[-.263,-.153,.025]],.008,16,7);
      tube('heart',0x577f99,[[-.212,.126,s*.048],[-.142,.189,s*.099],[.027,.168,s*.145],[.153,.081,s*.163]],.018);
    }
    tube('heart',0xbe5548,[[-.244,.145,.019],[-.27,.255,.073],[-.161,.324,.086],[-.079,.261,.087],[-.041,.12,.059]],.026);
    tube('esophagus',0xb8776c,[[-.431,1.489,.064],[-.231,1.409,.092],[-.18,1.171,.101],[-.157,.802,.09],[-.047,.508,.096],[.013,.303,.035],[.052,.049,.008],[.047,-.189,-.018],[.03,-.369,-.075]],.052,54,14);
    for(const s of [-1,1]){
      const d=s===1?1:1.1;
      spindle('liver',s===1?0x863b35:0x7f3632,[[-.55*d,-.19,s*.142,.036,.029],[-.445*d,-.22,s*.148,.148,.115],[-.242,-.237,s*.181,.151,.157],[-.089,-.209,s*.226,.149,.127],[.009,-.177,s*.241,.113,.049],[.064,-.134,s*.254,.017,.012]]);
    }
    oval('liver',0x7f9043,[-.182,-.407,.016],[.055,.123,.046],-.26);
    spindle('stomach',0xd28978,[[-.986,-.113,.125,.031,.036],[-.936,-.112,.117,.133,.127],[-.774,-.105,.08,.187,.194],[-.612,-.071,-.037,.148,.155],[-.486,.004,-.103,.099,.11],[-.35,.025,-.08,.062,.059],[-.311,.042,-.058,.019,.019]]);
    const loop=[[-.145,-.921,.112],[-.197,-.936,.235],[-.218,-.825,.293],[-.235,-.653,.281],[-.201,-.573,.224],[-.135,-.637,.205],[-.084,-.817,.216],[-.047,-1.028,.121]];
    tube('pancreas',0xe3a47a,loop,.039,38,13);
    spindle('pancreas',0xe3bc72,[[-.896,-.131,.256,.01,.009],[-.744,-.166,.253,.04,.042],[-.657,-.192,.246,.028,.026],[-.625,-.207,.256,.009,.008]]);
    const gut=[loop.at(-1),[-.019,-1.086,-.012],[-.102,-1.017,-.202]];
    for(let i=0;i<7;i++){
      const s=i%2?1:-1,y=-.599-.117*i,z=-.24+.022*i,x=-.229+.037*i;
      gut.push([x,y,z+.118*s],[x-.046,y-.02,z],[x,y-.067,z-.119*s],[x+.091,y-.108,z-.129*s]);
    }
    gut.push([.144,-1.316,.005],[.229,-1.452,.023],[.29,-1.565,0]);
    tube('gut',0xc98f77,gut,.045,187,12);
    oval('gut',0xb37367,[.295,-1.554,0],[.099,.097,.086]);
    for(const s of [-1,1]){
      for(let j=0;j<3;j++)oval('renal',0x904a44,[.391-.015*j,-.583-j*.217,s*(.126+.019*j)],[.075,.14,.088],-.093);
      tube('renal',0xdbc495,[[.327,-.589,s*.157],[.305,-.898,s*.141],[.316,-1.17,s*.127],[.294,-1.419,s*.078],[.289,-1.521,s*.019]],.013,29);
      oval('gonad',0xe3c88b,[.258,-.581,s*.177],[.053,.09,.054],.23);
      tube('gonad',0xd0ac75,[[.252,-.61,s*.196],[.247,-.829,s*.17],[.264,-1.073,s*.108],[.245,-1.414,s*.067],[.264,-1.532,s*.025]],.009,31,7);
    }
    return {outer,inner,center:[0,-.025,0],radius:2.16};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.penguin={
    name:'帝企鹅',latin:'Aptenodytes forsteri',category:'脊索动物 · 鸟纲',habitat:'南极洲沿岸海冰及周边南大洋海域。',
    summary:'成年帝企鹅以鳍状翼在海中推进，回到海冰上直立行走。沿喙侧的橙粉色条纹找到鼻孔，再切换到内部，追踪眼眶上方盐腺的导管。',
    note:'成年雄鸟直立姿态的教学建模。体羽配色参考成年个体，气囊、肠袢与血管只显示代表性结构。器官位置综合企鹅解剖资料示意，未使用个体断层数据重建。',view:{azimuth:-.71,elevation:.095},
    sources:[
      {title:'邓迪大学达西·汤普森动物博物馆 · 帝企鹅剥制标本三维扫描 DUNUC 12091',url:'https://app.dundee.ac.uk/museum/collections/zoology/zoology3d/emperorpenguin/index.html'},
      {title:'密歇根大学动物多样性网 · 帝企鹅形态与习性',url:'https://animaldiversity.org/accounts/Aptenodytes_forsteri/'},
      {title:'澳大利亚南极计划 · 帝企鹅照片及保温适应',url:'https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/'},
      {title:'企鹅的潜水呼吸生理与呼吸系统断层重建',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11864836/'},
      {title:'新西兰保护部 · 企鹅器官位置与解剖图（跨物种参照）',url:'https://www.doc.govt.nz/globalassets/documents/science-and-technical/dsis65.pdf'},
      {title:'美国国家自然历史博物馆 · 企鹅盐腺窝与食性',url:'https://naturalhistory.si.edu/sites/default/files/media/file/2012-hauserman-poster.pdf'},
      {title:'海洋世界 · 企鹅翼、蹼足与尾羽的外形',url:'https://seaworld.org/animals/all-about/penguin/physical-characteristics/'}
    ],parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();
