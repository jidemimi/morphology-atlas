/* Pantherophis guttatus. A single arc-length coordinate carries the scale
   maps, ribs and paired viscera around the same two turns. +l is animal left. */
(() => {
  'use strict';
  const rows=[
    ['skin','背鳞与鞍斑','体表','覆盖背部、体侧及逐渐变细的尾部。','角质鳞片帮助保护体表。底色和深浅相间的斑纹能打散身体的轮廓。','沿背正中数一数黑边红褐斑。再转向侧面，辨认两排大斑之间的小斑。'],
    ['belly','腹鳞与尾下鳞','体表与运动','从下颌后方沿腹面延伸至尾尖。','宽大的腹鳞与肌肉协同，利用接触面的摩擦力推进身体。','从腹面看黑白相间的棋盘格。泄殖孔之后，宽腹鳞换成左右成对的尾下鳞。'],
    ['head','头盾与唇鳞','体表','从吻端到收窄的颈部，唇鳞分列口裂上下。','头部较大的角质鳞片覆盖并保护头部组织，吻端小孔是外鼻孔。','从上方看头背深色的矛头状纹路，再转到头侧，沿眼后斜纹观察浅色唇鳞。'],
    ['eyes','眼与透明眼鳞','感觉','左右各一只，位于头侧靠前的位置。','眼感受光线。透明眼鳞覆盖角膜前方，保护眼球并随蜕皮更新。','放大看圆形瞳孔与铜色虹膜。与豹纹守宫对照，蛇没有可眨动的眼睑。'],
    ['tongue','分叉舌','感觉','舌体从吻端的唇隙伸出，末端分为两支。','吐信时采集化学物质，缩回后把样本送往口腔顶部的犁鼻器开口附近。','比较两支舌尖的位置。左右同时采样有助于辨别化学线索的方向。'],
    ['brain','脑与嗅球','神经','在两眼之间及其后方的颅腔内。','整合来自嗅觉、视觉及其他感官的信息，调节运动。','在头颅前端辨认两枚嗅球，沿脑的后端追向脊髓。'],
    ['spine','脊柱与脊髓','支持与神经','沿身体背侧延伸，脊髓位于椎管内。','许多相邻椎骨之间的小幅活动叠加成大幅弯曲，脊髓传递神经信号。','沿着背正中追踪两处转弯。图中简化了椎节，不能据此计数。'],
    ['ribs','肋骨','支持与运动','成对从躯干椎骨向体侧和腹侧弯曲。','参与支撑体壁和呼吸运动，腹侧没有胸骨将两侧肋骨连在一起。','从腹面观察左右肋骨间的空隙。这里只间隔显示部分肋骨，以便看清内脏。'],
    ['trachea','气管','呼吸','由口底的声门附近沿颈部向尾侧延伸。','维持空气进出肺部的通道，软骨支撑管壁。','沿着带浅色环纹的气管向后看，在心脏附近接到右肺。'],
    ['lung','右肺与后部气囊','呼吸','右肺沿体腔偏背侧向后伸展，后段较薄。','前段富含血管，参与气体交换。后段以储存和移动空气为主。','前段带有细小血管，后段逐渐变浅。玉米蛇以右肺呼吸，左肺高度退化。'],
    ['heart','心脏与动脉','循环','位于身体前段，靠近肺的前端，在肝的前方。','左右心房接收回流血液，内部有分隔的心室将血液泵向肺和身体。','找出心室前方成对的心房。靠近头的一端有弯向背侧的血管。'],
    ['liver','肝','消化与代谢','在心脏后方，沿体腔纵向延伸。','参与营养代谢并生成胆汁。','沿红褐色长肝向后找胆囊，两者之间隔着一段明显的距离。'],
    ['esophagus','食管','消化','从咽向后沿气管和肺的一侧延伸，到达胃。','管壁可扩张，吞咽时把整块食物运向胃。','追踪这条细长的管，注意它在肺与肝旁经过。'],
    ['stomach','胃','消化','接续食管，胃体较宽，末端向幽门收窄。','贮留食物，胃壁肌肉和消化液共同分解食物。','模型呈未明显充盈的细长胃。比较胃的头端与肝的尾端。'],
    ['gallbladder','胆囊与胆管','消化','在胃的幽门附近，与肝的尾端分开。','储存、浓缩胆汁，进食后将胆汁排入小肠，帮助脂肪消化。','寻找胃后端旁的小绿囊，再与紧靠肝叶的守宫胆囊对照。'],
    ['pancreas','脾与胰','免疫与消化','位于胆囊附近和小肠起始段旁。','脾参与免疫及血细胞的处理，胰分泌消化酶和调节血糖的激素。','看深紫色的脾与浅黄色的胰如何紧靠在一起。'],
    ['intestine','小肠与后肠','消化','由胃的幽门延续至泄殖腔。','小肠继续消化并吸收营养，后肠回收水分并运送残渣。','比较前段起伏的肠袢和靠近泄殖腔较直的后肠。'],
    ['ovaries','卵巢与输卵管','生殖','在肾的前方，位于肠道两侧，右侧较靠近头。','卵巢内有发育中的卵泡，排出的卵由输卵管接纳并运送。','以头尾方向为准，比较两列淡黄色卵泡的起始位置。'],
    ['kidney','肾与输尿管','泌尿','左右肾位于体腔后段偏背侧，右肾比左肾更靠近头。','肾排出含氮废物并调节水盐平衡，输尿管把排泄物送向泄殖腔。','从背侧看两条分叶的肾，沿着弯曲的脊柱比较先后，避免用屏幕左右判断。'],
    ['cloaca','泄殖腔','消化与泌尿生殖','腹面泄殖孔内侧，位于躯干与尾的交界。','接受来自后肠、泌尿道和生殖道的内容物。','顺着后肠和两侧细管找到汇合处，在它后方是逐渐收细的尾。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),P=Math.PI,TAU=2*P,V=(...a)=>new T.Vector3(...a),up=V(0,1,0);
    const clamp=(x)=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
    const mat=(color,p={})=>new T.MeshStandardMaterial({color,roughness:.56,side:T.DoubleSide,...p});
    function draw(group,id,g,m){
      const o=new T.Mesh(g,m);o.userData.part=id;group.add(o);return o;
    }
    function grid(n,m,f){
      const pos=[],uv=[],ix=[];
      for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
        const p=f(i/n,j/m);pos.push(p.x,p.y,p.z);uv.push(i/n,j/m);
        const k=i*(m+1)+j;
        if(i<n&&j<m)ix.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
    }
    const curve=new T.CatmullRomCurve3([
      [-1.50,.417,1.22],[-.99,.423,1.05],[-.65,.327,.993],[-.18,.19,1.019],[.55,.156,1.112],
      [1.20,.155,1.009],[1.593,.154,.647],[1.54,.156,.174],[1.08,.16,-.13],[.42,.16,-.114],
      [-.45,.155,.234],[-1.18,.154,.336],[-1.668,.15,.092],[-1.81,.141,-.384],
      [-1.58,.132,-.866],[-.96,.123,-1.022],[-.167,.100,-.851],[.58,.070,-.731],[1.13,.042,-.921],[1.61,.025,-1.22],[1.972,.008,-1.30]
    ].map(p=>V(...p)));
    curve.arcLengthDivisions=1400;
    const frames=new Map();
    function frame(t){
      if(!frames.has(t)){
        const x=curve.getTangentAt(t),l=x.clone().cross(up).normalize(),y=l.clone().cross(x);
        frames.set(t,{x,l,y,c:curve.getPointAt(t)});
      }return frames.get(t);
    }
    function at(t,h=0,l=0){
      const f=frame(t);return f.c.clone().addScaledVector(f.y,h).addScaledVector(f.l,l);
    }
    function ring(t,h,l,a,ry,rz){
      return at(t,h+Math.cos(a)*ry,l+Math.sin(a)*rz);
    }
    const white=mat(0xf3d3a8),charcoal=mat(0x261813),rust=mat(0x88401d),copper=mat(0x73360e,{roughness:.37});
    function bead(group,id,m,p,s){
      const [t,h,l]=p,f=frame(t),o=draw(group,id,new T.SphereGeometry(1,24,16),m);
      o.position.copy(at(t,h,l));o.scale.set(...s);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.x,f.y,f.l));return o;
    }
    // Width and depth are interpolated separately to obtain a broad crown,
    // blunt snout, pinched neck, flat ventral plates and a fine pointed tail.
    const profile=[[0,.005,.005],[.0006,.047,.031],[.002,.072,.048],[.005,.086,.061],
      [.012,.111,.081],[.019,.137,.096],[.027,.145,.093],[.035,.121,.090],
      [.043,.102,.090],[.055,.103,.094],[.094,.124,.112],[.18,.149,.137],[.34,.167,.148],
      [.59,.159,.143],[.74,.145,.124],[.802,.119,.102],[.855,.091,.078],[.93,.049,.044],[.989,.016,.015],[1,.001,.001]];
    function dimensions(t){
      let i=1;while(i<profile.length-1&&t>profile[i][0])i++;
      const a=profile[i-1],b=profile[i],p=profile[Math.max(i-2,0)],q=profile[Math.min(i+1,profile.length-1)],d=b[0]-a[0],u=(t-a[0])/d;
      return [1,2].map(k=>lerp(a[k],b[k],u*u*(3-2*u))+u*(u-1)*d*((u-1)*(b[k]-p[k])/(b[0]-p[0])+u*(q[k]-a[k])/(q[0]-a[0])));
    }
    const hd=.047,vent=.847;
    function shell(t,a){
      const [w,h]=dimensions(t),c=Math.cos(a),s=Math.sin(a),head=1-smooth(.028,hd,t);
      const lip=Math.exp(-(((Math.abs(a)-1.91-.08*Math.cos(100*t))/.053)**2))*head;
      const top=c>0?c+.25*head*c*(1-c*c):Math.max(c,-.83+.05*head);
      const width=w*(1-.20*c*head+.055*(1-head)*c*c)-.005*lip;
      const brow=.009*Math.exp(-(((t-.015)/.0055)**2+((Math.abs(a)-.94)/.46)**2));
      return at(t,top*h,width*s+brow*s);
    }
    // Each scale gets a dark leading edge and a rounded axial highlight.
    // The white throat joins irregular ventral checkers and paired subcaudals.
    function atlas(head){
      const W=head?816:4096,H=head?672:576;
      const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')};
      const ctx=canvas(),height=canvas(),im=ctx.createImageData(W,H),rel=height.createImageData(W,H);
      const frac=x=>x-Math.floor(x),noise=x=>frac(Math.sin(15.76*x+7.71)*41561.285);
      for(let i=0;i<W;i++){
        const u=(i+.5)/W,t=head?u*hd:lerp(hd,1,u);
        const saddle=(t-hd)*40+.087*Math.sin(t*37)+.112*Math.sin(t*82);
        const r=t<vent?(t-hd)*270:216+(t-vent)*405;
        for(let j=0;j<H;j++){
          const a=((j+.5)/H-.5)*TAU,b=Math.abs(a),k=(j*W+i)*4;
          let dark=0,red=0,pale=0,grain=0,relief=.5;
          if(head&&u<.86+.058*Math.sin(4*a)){
            const apex=.245+.30*Math.min(1,b);
            let d=Math.max(apex-u,Math.abs(b-.76)-.46-.52*(.68-u));
            d=Math.min(d,Math.max(.322-u,Math.abs(b-1.36-.81*(u-.31))-.135));
            if(u<.24)d=Math.min(d,Math.abs(b-1.33)-.061);
            red=1-smooth(-.021,.01,d);dark=1-smooth(.016,.061,Math.abs(d+.021));
            pale=smooth(1.44,1.60,b);
            const lip=1.91+.08*Math.cos(100*t);
            const labial=Math.abs(frac(u*(b<lip?10:14)+.38*Math.sin(b*1.9))-.5);
            const plate=Math.abs(frac(u*5.2+.26*Math.cos(b*4))-.5);
            const seam=Math.max(smooth(.465,.5,plate),smooth(.465,.5,Math.abs(frac(b*1.55+u*.18)-.5)));
            const split=b>1.53?Math.max(smooth(.416,.497,labial),1-smooth(.01,.058,Math.abs(b-1.53))):seam*.55;
            const lipLine=(1-smooth(.016,.052,Math.abs(b-lip)))*(1-smooth(.66,.78,u));
            dark=Math.max(dark,split*(1-smooth(2.23,2.63,b))*.76,lipLine);
            relief=.61-.23*split-.36*lipLine;grain=5*Math.cos(u*42+b*9)-22*Math.exp(-(((u-.31)/.125)**2+((b-1.34)/.38)**2));
          }else if(b>2.26){
            const p=frac(r),col=Math.floor(2.52+a*.927*2);
            const patch=noise(Math.floor(r*.51)+col*73);
            const checks=t>vent?(Math.abs(b-2.71)<.143?1:0):smooth(.39,.51,patch);
            pale=1;dark=checks*(1-smooth(2.99,3.15,b))*.96;
            relief=.61-.47*smooth(.83,1,p)-(t>vent?.4*smooth(3.08,3.14,b):0);
            grain=6*Math.sin(5*p)-12*smooth(.905,1,p);
          }else{
            const y=a*6,band=Math.floor(y+.5),dv=y-band,du=frac(r*.92+.5*band-.48*dv*dv);
            const scale=Math.max(Math.abs(dv)*2,Math.abs(du-.5)*2);
            relief=.22+.43*Math.sqrt(Math.max(0,1-scale*scale))+.13*du;
            grain=17*(noise(band*17+Math.floor(r*.92+.5*band-.48*dv*dv))-.5)-36*smooth(.83,1,scale)+8*du;
            const ang=b+.058*Math.sin(t*231+a*4)+.061*Math.cos(t*573+a)+.07*Math.sin(t*86);
            const x=Math.abs(frac(saddle+.063*Math.sin(3*a+t*45)+.012*Math.cos(15*a+t*245))-.5);
            const dx=x-.264-.062*ang*ang+.024*Math.sin(175*t),dy=(ang-.93-.101*Math.cos(t*63))*.47;
            const d=Math.max(dx,dy)+Math.max(0,.21-Math.abs(dx-dy))**2/.84;
            const side=Math.hypot((frac(saddle+.5+.06*Math.sin(5*a))-.5)*1.40, (ang-1.46)*.62)-.238+.031*Math.cos(120*t);
            const flank=Math.hypot((frac(saddle)-.5)*1.46,(ang-2.04)*.72)-.175;
            const edge=Math.min(d,side,flank);
            red=1-smooth(-.015,.005,edge);dark=1-smooth(.021,.045,Math.abs(edge-.016));
            pale=smooth(1.48,2.37,b)*.84;
          }
          const shade=grain+5*Math.sin(142*t+2*a)+4*Math.sin(t*343-7*a)+3.4*Math.sin(i*.69+j*.82)+3*Math.cos(i*3-j*6);
          im.data[k]=lerp(lerp(lerp(199,142,red),226,pale),45,dark)+shade;
          im.data[k+1]=lerp(lerp(lerp(113,43,red),196,pale),23,dark)+shade;
          im.data[k+2]=lerp(lerp(lerp(60,22,red),159,pale),17,dark)+shade;
          rel.data[k]=rel.data[k+1]=rel.data[k+2]=255*relief;
          im.data[k+3]=rel.data[k+3]=255;
        }
      }
      ctx.putImageData(im,0,0);height.putImageData(rel,0,0);
      const map=new T.CanvasTexture(ctx.canvas),bumpMap=new T.CanvasTexture(height.canvas);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
      return mat(0xffffff,{map,bumpMap,bumpScale:head?.0035:.0048,roughness:head?.53:.54,envMapIntensity:.49});
    }
    const coat=atlas(false),face=atlas(true);
    function skin(id,a,b,n,m){
      const head=id==='head',g=grid(n,m,(u,v)=>shell(head?hd*u:lerp(hd,1,u),lerp(a,b,v)));
      const uv=g.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setY(i,.5-lerp(a,b,uv.getY(i))/TAU);
      draw(outer,id,g,head?face:coat);
    }
    skin('head',-P,P,125,112);
    skin('skin',-2.26,2.26,980,69);
    for(const side of [-1,1])skin('belly',side<0?-P:2.26,side<0?-2.26:P,980,15);

    // Eyes and nostrils follow the broadening side walls of the snout.
    for(const s of [-1,1]){
      bead(outer,'eyes',charcoal,[.015,.020,s*.104],[.040,.039,.028]);
      bead(outer,'eyes',copper,[.0147,.020,s*.111],[.036,.035,.023]);
      bead(outer,'eyes',mat(0x170f0b,{roughness:.21}),[.0144,.020,s*.125],[.024,.024,.013]);
      bead(outer,'eyes',white,[.0135,.033,s*.134],[.0028,.0028,.002]);
      bead(outer,'head',rust,[.005,.013,s*.078],[.014,.009,.006]);
      bead(outer,'head',charcoal,[.0047,.015,s*.081],[.009,.006,.004]);
    }
    function line(group,id,m,points,r,n=28){
      draw(group,id,new T.TubeGeometry(new T.CatmullRomCurve3(points),n,r,9,false),m);
    }
    const f=frame(0),tip=(x,h,l)=>at(0,h,l).addScaledVector(f.x,-x),purple=mat(0x653044);
    line(outer,'tongue',purple,[tip(-.018,-.025,0),tip(.069,-.031,0),tip(.124,-.017,.005)],.009);
    for(const s of [-1,1]){
      draw(outer,'tongue',grid(23,10,(u,v)=>tip(.122+.142*u,-.017+.025*Math.sin(u*3)+.005*(1-u)*Math.cos(TAU*v),.005+s*(.005+.043*u*u)+.005*(1-u)*Math.sin(TAU*v))),purple);
    }
    const bone=mat(0xc7b28b),nerve=mat(0xe5b490),artery=mat(0xa63029),venous=mat(0x475f80),tube=mat(0xca8064),gold=mat(0xdfac61);
    function spindle(id,m,a,b,h,l,ry,rz,power=.42,scallop=0,n=42){
      draw(inner,id,grid(n,18,(u,v)=>{
        const r=Math.pow(Math.max(0,Math.sin(P*u)),power)*(1-scallop*Math.pow(Math.cos(10*P*u),6));
        return ring(lerp(a,b,u),h,l,TAU*v,ry*r,rz*r);
      }),m);
    }
    // Densify in local arc coordinates first. Interpolating the long ducts in
    // world space would shortcut the inside of a tight turn.
    function pipe(id,m,r,p,n=42){
      const pts=[at(...p[0])];
      for(let i=1;i<p.length;i++){
        const a=p[i-1],b=p[i],k=Math.max(1,Math.ceil(Math.abs(a[0]-b[0])/.005));
        for(let j=1;j<=k;j++)pts.push(at(...a.map((v,d)=>lerp(v,b[d],j/k))));
      }
      line(inner,id,m,pts,r,n);
    }
    for(const s of [-1,1]){
      bead(inner,'brain',nerve,[.013,.027,s*.017],[.036,.015,.012]);
      bead(inner,'brain',mat(0xc57f70),[.019,.030,s*.026],[.049,.032,.028]);
      bead(inner,'brain',nerve,[.024,.025,s*.025],[.028,.019,.022]);
    }
    spindle('brain',nerve,.024,.034,.033,0,.024,.022);
    const back=t=>dimensions(t)[1]*.61;
    const ribs=[],indices=[];
    for(let k=0;k<64;k++){
      const t=.05+k*.0124,[w,h]=dimensions(t);
      for(const s of [-1,1]){
        const pts=Array.from({length:9},(_,i)=>{
          const a=.176+i*.257;
          return at(t+.005*(i/8)**1.6,h*(.756*Math.cos(a)-.032),s*w*.835*Math.sin(a));
        });
        const rib=new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.005,6,false);
        const start=ribs.length/3;
        ribs.push(...rib.attributes.position.array);for(const j of rib.index.array)indices.push(start+j);
        rib.dispose();
      }
    }
    const skeleton=new T.BufferGeometry();skeleton.setAttribute('position',new T.Float32BufferAttribute(ribs,3));skeleton.setIndex(indices);skeleton.computeVertexNormals();
    draw(inner,'ribs',skeleton,bone);
    draw(inner,'spine',grid(980,12,(u,v)=>{
      const t=lerp(.029,.998,u),r=dimensions(t)[1]*(.109+.025*Math.sin(322*P*u));
      return ring(t,back(t),0,TAU*v,r,r*1.31);
    }),bone);
    const trachea=mat(0xd6c9ac);
    draw(inner,'trachea',grid(308,16,(u,v)=>{
      const r=.019+.003*Math.sin(104*P*u);
      return ring(lerp(.021,.203,u),-.033+.062*smooth(.59,.90,u),-.032,TAU*v,r,r);
    }),trachea);
    spindle('lung',mat(0xb45967),.19,.33,.029,-.052,.039,.056,.36,.035,78);
    spindle('lung',mat(0xcd8f86),.321,.447,.027,-.054,.035,.043,.30);
    pipe('lung',artery,.004,[[.195,.024,-.076],[.239,.053,-.093],[.283,.05,-.094],[.324,.037,-.082]]);
    for(let j=0;j<10;j++){
      const t=.21+j*.0103;
      pipe('lung',artery,.002,[[t,.05,-.09],[t+.003,.057,-.078],[t+.008,.063,-.057]],8);
    }
    spindle('heart',mat(0x97262d),.17,.205,-.029,.002,.051,.064,.64);
    for(const s of [-1,1]){
      bead(inner,'heart',s<0?venous:artery,[.173,-.027,s*.037],[.072,.036,.037]);
      pipe('heart',s<0?venous:artery,.010,[[.186,-.066,s*.019],[.171,-.064,s*.017],[.160,-.036,s*.044],[.169,.018,s*.059],[.193,.035,s*.035]]);
    }
    spindle('liver',mat(0x863b30),.220,.377,-.042,-.005,.053,.100,.54);
    spindle('esophagus',tube,.02,.389,.009,.043,.019,.023,.09,0,104);
    spindle('stomach',mat(0xb56d50),.367,.51,-.027,.036,.067,.072,.48,.024,70);
    const green=mat(0x657c43);
    spindle('gallbladder',green,.496,.519,-.051,-.043,.031,.038,.56);
    pipe('gallbladder',green,.006,[[.51,-.032,-.039],[.52,-.017,-.028],[.529,-.009,.011]]);
    spindle('pancreas',gold,.511,.538,.009,-.041,.027,.039,.44,.12);
    bead(inner,'pancreas',mat(0x713245),[.518,.032,-.049],[.059,.028,.03]);
    const gut=Array.from({length:72},(_,i)=>[.502+i*.0031,-.032-.017*Math.sin(i*P/4),.042*Math.cos(i*P/4)]);
    line(inner,'intestine',mat(0xcc856a),gut.map(q=>at(...q)),.032,220);
    spindle('intestine',tube,.716,.838,-.037,0,.040,.045,.2);
    for(const s of [-1,1]){
      const a=s<0?.56:.626,k=s<0?.731:.763;
      spindle('ovaries',mat(0xd68458),a,a+.080,.01,s*.077,.015,.023);
      for(let j=0;j<10;j++)bead(inner,'ovaries',gold,[a+.005+j*.0076,.024+.013*Math.sin(j*4),s*(.078+.012*Math.cos(j*5))],[.031,.022,.023]);
      pipe('ovaries',mat(0xe2b796),.009,[[a,.024,s*.088],[a+.04,-.013,s*.102],[a+.09,-.048,s*.092],[.78,-.037,s*.08],[.84,-.026,s*.028]],90);
      spindle('kidney',mat(0x893940),k,s<0?.811:.826,.020,s*.055,.041,.042,.30,.145,105);
      pipe('kidney',white,.006,[[k+.021,.014,s*.017],[.80,.004,s*.017],[.835,-.019,s*.012]]);
    }
    spindle('cloaca',mat(0xac6964),.828,.85,-.035,0,.036,.054);
    return {outer,inner,center:[0,.15,0],radius:2.4};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.cornsnake={
    name:'玉米蛇',latin:'Pantherophis guttatus',category:'脊索动物 · 爬行纲',
    habitat:'北美东南部及邻近地区的林缘、草地、农田和灌丛。',view:{azimuth:-.20,elevation:.95},
    summary:'红褐色鞍斑、黑白格腹面和头顶的矛头纹是野生型玉米蛇的醒目标记。从头部顺着弯曲的脊柱向后，能看到细长的内脏和前后错位的左右肾。',
    note:'野生型成年雌蛇的教学建模。器官位置参照玉米蛇解剖与超声研究，沿弯曲中线排列。示意少量肋骨与卵泡，鳞数、血管分支和肠袢作了简化。',
    sources:[
      {title:'弗吉尼亚爬虫学会 · 玉米蛇形态、鳞列与斑纹',url:'https://www.virginiaherpetologicalsociety.com/reptiles/snakes/corn-snake/'},
      {title:'Martins 等 · 玉米蛇表面三维重建，图 4B 与视频 S2',url:'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0126740'},
      {title:'拉夫拉斯联邦大学 · 玉米蛇内脏定位解剖与超声研究',url:'https://repositorio.ufla.br/items/1ace4ff2-3f99-474c-9f25-85b7a6849e79'},
      {title:'默克兽医手册 · 爬行动物内脏排列与肺',url:'https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/overview-of-reptiles'},
      {title:'悉尼大学兽医继续教育中心 · 雌蛇内脏位置图',url:'https://www.cve.edu.au/common/Uploaded%20files/CT/CnT-No-5819-Issue-299-June2020.pdf#page=2'}
    ],parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();
