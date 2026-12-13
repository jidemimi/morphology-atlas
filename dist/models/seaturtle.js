/* Adult green sea turtle. Head is -X, dorsal +Y and the animal's left is +Z. */
(() => {
  'use strict';
  const records=[
    ['carapace','背甲与骨性壳缘','Carapace','骨骼与保护','背甲覆盖躯干背侧，两侧经甲桥接腹甲。','骨板与脊椎及肋骨共同形成保护结构，外覆角质盾片。','从侧面看低拱形背甲。角质盾片的边界与深层骨板接缝并不重合。'],
    ['vertebrals','五枚椎盾','Vertebral scutes','甲壳','背甲正中，从颈盾之后延至尾端边缘之前。','角质盾片保护甲面，排列可用于物种辨认。','从上方沿中线数五枚大盾，成年绿海龟背甲没有突起的纵向龙骨。'],
    ['costals','四对肋盾','Costal scutes','甲壳','椎盾两旁、缘盾以内。','成对盾片保护背甲两侧，数量和接触关系是辨种特征。','在同一侧从前向后数四枚。最前的肋盾与正前方小颈盾之间隔着其他盾片。'],
    ['marginals','颈盾与成对缘盾','Nuchal and marginal scutes','甲壳','小颈盾居背甲最前端的正中，两侧为沿甲缘延伸的缘盾。','保护甲壳周缘。','先找颈后的单枚颈盾，再沿任一边缘向尾部数。本标本每侧绘十二枚缘盾。'],
    ['plastron','腹甲与甲桥','Plastron and bridges','甲壳','浅色腹甲覆盖体腹面，经左右甲桥与背甲相连。','保护腹面的心脏和其他内脏，同时给四肢留下活动空间。','翻到腹面，沿中缝比较成对腹甲盾；在两鳍之间的甲桥可找到四枚无孔的下缘盾。'],
    ['skin','颈、软皮与短尾','Neck, skin and tail','体表','颈伸出背甲前缘，四肢与短尾根部由较柔软的皮肤相连。','颈部皮肤可随头部活动伸展；成体雌龟尾通常比雄龟的短。','从腹侧找颈侧皱褶，再转到后方找两后鳍之间的短尾。'],
    ['head','头部鳞片','Head scales','体表','上、侧面较大的鳞片覆盖钝圆的头部，浅色鳞缝在眼后仍清晰。','保护头部。鳞片花纹有个体差异。','观察眼后形状各异的鳞片，比较深色鳞片和浅黄褐色鳞缝。'],
    ['prefrontals','一对前额鳞','Paired prefrontal scales','体表与辨种','位于头顶前部、两眼之间偏前。','构成头部角质覆盖，也是辨认绿海龟的可靠外部特征。','由喙沿头顶正中向后看，最醒目的一对纵向前额鳞左右并列。'],
    ['beak','角质喙与外鼻孔','Rhamphotheca and nares','采食与呼吸','上下颌前端为钝圆的角质喙，吻端背外侧是一对外鼻孔。','喙缘切取食物，下颌的细锯缘有助于剪切海草、藻类。','从前外侧观察圆钝的吻与闭合的喙缘，鼻孔位于口裂上方。'],
    ['eyes','眼、瞳孔与眼睑','Eyes and eyelids','感觉','两眼位于头部两侧的眼眶中。','接收视觉信息，眼睑保护角膜。','绕到侧前方观察深色瞳孔、虹膜和紧贴眼球的上、下眼睑。'],
    ['foreflippers','长前鳍与爪','Foreflippers and claws','运动','一对长而扁的前鳍由背甲前外侧伸出。','前鳍在水下划动，提供主要推进力。','比较较厚的前缘和逐渐变薄的后缘；在近前缘可见一枚短爪。'],
    ['hindflippers','短后鳍','Hind flippers','运动','位于背甲后部两侧，较前鳍短而宽。','游泳时协助转向；雌龟产卵时还用后鳍挖掘卵室。','从背后对比较短的桨形后鳍和细长的前鳍。'],
    ['frame','脊柱、肋与肩带','Vertebrae, ribs and shoulder girdle','骨骼','躯干脊椎与背甲内面联系，肋骨向两侧伸展，肩带位于骨性甲壳以内。','骨骼支撑体轴并为鳍肢提供支点。','隔离后，沿颈椎到背甲下的躯干段，再看前部通向左右前鳍的肩带。'],
    ['brain','脑与脊髓','Brain and spinal cord','神经','脑在头部背侧颅腔内，向后经延髓接入脊髓。','整合感觉并协调四肢、内脏等活动。','从背面比较成对大脑半球、视叶和后方继续沿中线伸展的脊髓。'],
    ['salt','泪腺型盐腺','Lacrimal salt glands','渗透调节','在眼球的背内侧，左右各一，导管通向眼周。','排出过量盐分，帮助海龟维持体液盐水平衡。','隔离比较左右分叶腺体，追踪通向眼周的短导管。'],
    ['airway','气管与支气管','Trachea and bronchi','呼吸','气管位于颈部，在躯干前部分为通向成对肺的支气管。','在换气时把空气输送到左右肺。','由气管环纹向后追至分叉，再看各肺内延伸的一支支气管，其管壁有成列的开口。'],
    ['lungs','背甲下的左右肺','Paired dorsal lungs','呼吸','左右肺位于体腔背侧，沿背甲内面从肩带后方延向躯干后部。','肺内细分的气体交换空间与血液交换氧及二氧化碳。绿海龟须浮到水面呼吸。','从背面看沿体轴展开的左右肺，转到侧面比较其与心、肝的高低。局部剖开可见示意性放大的肺内含气间隙。'],
    ['heart','心脏与大血管','Heart and major vessels','循环','心脏居体腔前部偏腹侧，左右肝叶在其两旁。','左右心房向单一、内部部分分隔的心室送血，流出道连接肺循环和体循环。','从腹面辨认成对心房和较厚的心室，追踪向左右弯行的大血管。'],
    ['liver','肝与胆囊','Liver and gallbladder','消化与代谢','宽大的左右肝叶在体腔前部，绿色胆囊邻右肝叶。','肝参与营养代谢并产生胆汁；胆囊储存胆汁并经胆管向十二指肠排出。','先辨认心两侧的深褐肝叶，旋到龟体右侧找胆囊。'],
    ['stomach','食管与胃','Oesophagus and stomach','消化','食管沿颈部通向位于龟体左侧的胃；幽门接十二指肠。','食管运送食物，胃暂存并开始消化食物。','隔离后沿长食管向后，追至左侧弯曲扩大的胃体和逐渐变细的幽门。'],
    ['smallgut','小肠','Small intestine','消化','幽门接十二指肠，后续小肠在体腔中盘曲。','吸收消化产物并将内容物送入大肠。','由胃出口追至十二指肠，再沿连续肠袢到回肠与大肠交界。'],
    ['colon','大肠、直肠与泄殖腔','Colon, rectum and cloaca','消化与排出','承接回肠的近端大肠较宽，远端直肠通至骨盆内的泄殖腔。','成年绿海龟摄食海草或藻类，后肠微生物发酵有助于利用植物纤维。','比较小肠末端与宽大的近端大肠，再向后追踪直肠与泄殖腔。'],
    ['renal','肾、输尿管与膀胱','Kidneys, ureters and bladder','泌尿','成对肾位于后段体腔背侧，输尿管开入泄殖腔，膀胱经膀胱颈与其相通。','肾参与排泄和体液调节，膀胱储存尿液。','从背后比较两枚分叶的肾。沿输尿管追到泄殖腔，再寻找腹侧较薄的膀胱。'],
    ['reproductive','卵巢与输卵管','Ovaries and oviducts','生殖','左右卵巢在肾的腹侧附近，两侧输卵管向后开入泄殖腔。','卵巢形成卵母细胞，输卵管参与卵的输送和形成。','找两簇大小不等的卵泡，再比较相邻的浅色输卵管。标本未表现壳卵。']
  ];
  const parts=records.map(([id,name,english,system,location,role,observe])=>({id,name,english,system,location,role,observe}));
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),pi=Math.PI,tau=2*pi;
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),mix=(a,b,t)=>a+(b-a)*t;
    const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
    const hash=(a,b,c=0)=>{let h=Math.imul(a+43,374761393)+Math.imul(b+79,668265263)+Math.imul(c+71,144269503);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;};
    function noise(x,y,k=0){
      const a=Math.floor(x),b=Math.floor(y),u=smooth(0,1,x-a),v=smooth(0,1,y-b);
      return mix(mix(hash(a,b,k),hash(a+1,b,k),u),mix(hash(a,b+1,k),hash(a+1,b+1,k),u),v);
    }
    function profile(rows,t){
      let j=0;while(j<rows.length-2&&t>rows[j+1][0])j++;
      const a=rows[j],b=rows[j+1],p=rows[Math.max(0,j-1)],q=rows[Math.min(rows.length-1,j+2)],dx=b[0]-a[0],h=clamp((t-a[0])/dx);
      return a.slice(1).map((value,n)=>{const k=n+1;return (2*h**3-3*h*h+1)*value+(h**3-2*h*h+h)*(b[k]-p[k])*dx/(b[0]-p[0])
        +(-2*h**3+3*h*h)*b[k]+(h**3-h*h)*(q[k]-value)*dx/(q[0]-a[0]);});
    }
    const meshes=new Map();
    function patch(id,rows,cols,shape,tint,omit){
      if(!meshes.has(id))meshes.set(id,{pos:[],idx:[],rgb:[]});const b=meshes.get(id),start=b.pos.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
        const u=i/rows,v=j/cols,p=shape(u,v),c=typeof tint==='function'?tint(u,v,p):C(tint);
        b.pos.push(p.x,p.y,p.z);b.rgb.push(c.r,c.g,c.b);
        if(i<rows&&j<cols&&!(omit&&omit((i+.5)/rows,(j+.5)/cols))){const k=start+i*(cols+1)+j;b.idx.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);}
      }
    }
    function ellipsoid(id,p,rx,ry,rz,tint,options={}){
      patch(id,options.rows||18,options.cols||32,(u,v)=>{const t=pi*u,a=tau*v,k=Math.sin(t),x=Math.cos(t);
        const warp=options.warp?options.warp(x,a,k):[0,0,0];
        return V(p[0]+rx*x+warp[0],p[1]+ry*k*Math.cos(a)+warp[1],p[2]+rz*k*Math.sin(a)+warp[2]);},tint);
    }
    function tube(id,points,radii,tint,steps=32,sides=12){
      const path=new T.CatmullRomCurve3(points.map(p=>Array.isArray(p)?V(...p):p)),frames=[];let last;
      for(let i=0;i<=steps;i++){const t=i/steps,d=path.getTangent(t),n=last||((Math.abs(d.y)>.86)?V(0,0,1):V(0,1,0));
        const up=n.clone().addScaledVector(d,-n.dot(d)).normalize(),side=d.clone().cross(up).normalize();last=up;
        const si=t*(radii.length-1),j=Math.min(radii.length-2,Math.floor(si));
        const pair=v=>Array.isArray(v)?v:[v,v],a=pair(radii[j]),b=pair(radii[j+1]);
        frames.push([path.getPoint(t),up,side,mix(a[0],b[0],si-j),mix(a[1],b[1],si-j)]);}
      const sample=(i,v,k=1)=>{const [p,up,sd,h,w]=frames[i],a=v*tau;return p.clone().addScaledVector(up,k*h*Math.cos(a)).addScaledVector(sd,k*w*Math.sin(a));};
      patch(id,steps,sides,(u,v)=>sample(Math.round(u*steps),v),tint);
      for(const end of [0,1])patch(id,1,sides,(u,v)=>sample(end*steps,v,end?1-u:u),tint);
    }
    function cut(poly,nx,ny,c){
      const result=[];
      for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=a[0]*nx+a[1]*ny-c,db=b[0]*nx+b[1]*ny-c;
        if(da<=1e-10)result.push(a);if((da<0)!==(db<0)){const t=da/(da-db);result.push([mix(a[0],b[0],t),mix(a[1],b[1],t)]);}}
      return result;
    }
    function cells(outline,seeds){
      return seeds.map(([x,y],i)=>{let p=outline;
        for(let j=0;j<seeds.length&&p.length;j++)if(i!==j){const [xx,yy]=seeds[j],a=xx-x,b=yy-y;p=cut(p,a,b,(xx*xx+yy*yy-x*x-y*y)/2);}
        return p;});
    }
    // Populate a clipped polygon by radial strips. Every perimeter vertex is
    // retained, so adjacent polygons share the same curved seam on the shell.
    function polygon(id,poly,center,shape,tint,spacing=.037,rows=20){
      const edge=[];
      for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const n=Math.max(1,Math.ceil(len/spacing));for(let j=0;j<n;j++)edge.push([mix(a[0],b[0],j/n),mix(a[1],b[1],j/n)]);}
      const n=edge.length;
      const at=(u,v)=>{const e=edge[Math.round(v*n)%n];return [mix(center[0],e[0],u),mix(center[1],e[1],u)];};
      patch(id,rows,n,(u,v)=>{const a=at(u,v);return shape(a[0],a[1],u);},(u,v,p)=>{const a=at(u,v);return tint(a[0],a[1],u,p);});
    }
    const rng=(x,z)=>Math.hypot((x-.14)/1.395,z/(.958-.135*((x-.14)/1.395)));
    const shellPoint=(x,z,dy=0)=>{const r=rng(x,z);return V(x,.008-.026*(x-.14)/1.395+.49*Math.max(0,1-r*r)**.65+dy,z);};
    const ring=(a,r=1)=>{const xr=-r*Math.cos(a);return [.14+1.395*xr,(.958-.135*xr)*r*Math.sin(a)];};
    const ept=(a,r,dy=0)=>{const [x,z]=ring(a,r);return shellPoint(x,z,dy);};
    patch('carapace',35,120,(u,v)=>ept(v*tau,u,-.008),0x514c35);
    patch('carapace',12,120,(u,v)=>{const a=v*tau,r=1-.026*u,p=ept(a,1,-.008);const [x,z]=ring(a,r);return V(x,p.y-.053*Math.sin(u*pi/2),z);},
      (u,v)=>C(0x786649).lerp(C(0xb7a269),u*.68));
    patch('carapace',26,120,(u,v)=>{const [x,z]=ring(v*tau,u*.974);return V(x,.008-.026*(x-.14)/1.395+.440*Math.max(0,1-u*u)**.65-.061,z);},0xb4a37d);
    const outline=Array.from({length:144},(_,i)=>ring(i*tau/144,.862));
    const dorsalSeeds=[[-.86,0],[-.40,0],[.06,0],[.53,0],[1.004,0]];
    for(const sign of [-1,1])for(const [x,z]of [[-.65,.435],[-.12,.585],[.405,.537],[.887,.37]])dorsalSeeds.push([x,z*sign]);
    const plates=cells(outline,dorsalSeeds);
    function shellTint(x,z,r,cx,cz,k,margin=false){
      const side=Math.sign(cz)||1,ox=cx+(margin?.055:.18),oz=cz+side*(margin?.015:.095),
        px=x-ox,pz=z-oz,ang=Math.atan2(pz,px),dist=Math.hypot(px,pz);
      const drift=1.3*noise(6*x+2.1,6*z+5,k)+.36*noise(14*x,14*z,k);
      // Brush-like pigment bands fan from an eccentric growth focus. Noise in
      // angular coordinates breaks their lengths instead of stamping a star.
      const ax=Math.cos(ang),az=Math.sin(ang),bands=noise(8.8*ax+drift,8.8*az+dist*.95,k+17);
      const striae=noise(21*ax+drift*1.7+dist*2,21*az+dist*1.3,k+3);
      const cloud=.58*noise(x*7,z*7,k)+.28*noise(x*16,z*16,k)+.14*noise(41*x,41*z,k);
      const amber=clamp(.24+.48*(bands-.42)+.62*(cloud-.39)+.14*striae+.18*(hash(k,7)-.5));
      const c=C(margin?0x504d36:0x3b4334).lerp(C(margin?0xa18651:0x8b774b),amber)
        .lerp(C(0xc09c65),.54*smooth(.47,.87,bands)*smooth(.22,.77,cloud)*(.30+.70*striae));
      const lines=noise(3*ax+drift*.46,72*dist+drift,k+31);
      const growth=Math.cos(30*r+.63*Math.sin(3*ang)+.55*cloud);
      c.multiplyScalar(.85+.23*cloud+.09*lines+.045*growth*smooth(.21,.75,r));
      return c.lerp(C(0xaa9569),.31*smooth(.942,.972,r)*(1-smooth(.972,.994,r)))
        .lerp(C(0x403b2c),.74*smooth(.970,1,r));
    }
    plates.forEach((p,i)=>{const [cx,cz]=dorsalSeeds[i],center=[cx+.058*(i%2?1:-1),cz-.029*Math.sign(cz)];
      polygon(i<5?'vertebrals':'costals',p,center,(x,z,r)=>{
        const band=.0017*Math.cos(30*r+.47*Math.sin(17*x+3*z))*smooth(.27,.84,r);
        return shellPoint(x,z,.002+.014*(1-r*r)+.004*(1-smooth(.93,1,r))+band);
      },
        (x,z,r)=>shellTint(x,z,r,center[0]+.02,center[1]+.012,i),.030,29);});
    // The single nuchal spans the anterior midline. The first costals therefore
    // do not border it. The final marginal pair meets at the caudal midline.
    const cervical=.203,intervals=[[-cervical,cervical]];
    for(const side of [-1,1])for(let i=0;i<12;i++)intervals.push([side*(cervical+(pi-cervical)*i/12),side*(cervical+(pi-cervical)*(i+1)/12)]);
    intervals.forEach(([a,b],k)=>{const mid=(a+b)/2,center=ring(mid,.925),poly=[];
      for(let j=0;j<=7;j++)poly.push(ring(mix(a,b,j/7),.862));for(let j=7;j>=0;j--)poly.push(ring(mix(a,b,j/7),.999));
      polygon('marginals',poly,center,(x,z,r)=>shellPoint(x,z,.0025+.004*(1-r*r)),
        (x,z,r)=>shellTint(x,z,r,center[0]+.023,center[1]+.025*Math.sign(center[1]),k+20,true),.021,12);});
    // The pale plastron follows the girdles more closely than the carapace and
    // leaves broad axillary and inguinal openings for the moving flippers.
    const bellyRows=[[0,-1.17,.004],[.07,-1.07,.35],[.18,-.82,.52],[.31,-.52,.63],[.51,.02,.73],
      [.67,.46,.693],[.81,.82,.53],[.92,1.06,.40],[1,1.17,.005]];
    const bellyAt=(u,w,dy=0)=>{const [x,wide]=profile(bellyRows,u),z=w*wide;
      return V(x,-.276+.088*w*w*smooth(0,.13,u)*(1-smooth(.88,1,u))+.051*(2*u-1)**2
        +.098*Math.exp(-((u/.123)**2))+.079*Math.exp(-(((1-u)/.143)**2))+dy,z);};
    const bellyBase=(u,v,p)=>C(0xc6ad79).lerp(C(0xede0ae),.53+.24*noise(p.x*5,p.z*6,41));
    patch('plastron',60,46,(u,v)=>bellyAt(u,2*v-1),bellyBase);
    const plastralStops=[0,.112,.262,.385,.638,.826,1];
    for(let j=0;j<6;j++)for(const side of [-1,1]){
      patch('plastron',16,22,(u,v)=>{const lateral=v*.982+.006;
        const line=(k,l)=>plastralStops[k]+(k===0||k===6?0:(k%2?.035:-.027)*l*l);
        const t=mix(line(j,lateral),line(j+1,lateral),.006+.988*u);
        return bellyAt(t,side*lateral,-.0034-.0029*Math.sin(pi*u)*Math.sin(pi*v));},
      (u,v,p)=>{const c=bellyBase(u,v,p),edge=Math.min(u,1-u,v,1-v);return c.lerp(C(0xac9665),.52*(1-smooth(0,.045,edge)));});
    }
    for(const s of [-1,1]){
      const bridgeAt=(u,v)=>{const x=mix(-.69,.73,u)+.085*(2*u-1)*Math.sin(pi*v),r=.980,xx=(x-.14)/1.395;
        const z=(.958-.135*xx)*Math.sqrt(Math.max(0,r*r-xx*xx));let lo=0,hi=1;
        for(let i=0;i<13;i++){const m=(lo+hi)/2;if(profile(bellyRows,m)[0]<x)lo=m;else hi=m;}
        const edge=bellyAt((lo+hi)/2,s);return V(x,mix(edge.y-.001,-.031,v)+.015*Math.sin(pi*v),s*mix(Math.abs(edge.z),z,v));};
      patch('plastron',56,13,bridgeAt,0xba9e6d);
      for(let j=0;j<4;j++)patch('plastron',13,14,(u,v)=>{const p=bridgeAt((j+.009+.981*u)/4,v);p.z+=s*.003;return p;},
        (u,v)=>C(0xc8af7b).lerp(C(0xe1cb95),.53+.17*Math.sin(pi*u)).lerp(C(0x8b7955),.55*(1-smooth(0,.05,Math.min(u,1-u,v,1-v)))));
    }
    // Soft flank runs uninterrupted from the inward-turned shell edge to the
    // ventral skin, including the axillary and inguinal openings.
    patch('skin',24,132,(u,v)=>{
      const a=tau*v,t=(1-Math.cos(a))*.5,side=Math.sign(Math.sin(a))||1,edge=bellyAt(t,side);
      const top=ept(a,1);top.y-=.048;
      const p=top.lerp(edge,u);p.z*=1-.061*Math.sin(pi*u);
      p.y-=.018*Math.sin(pi*u);return p;
    },(u,v,p)=>C(0x817956).lerp(C(0xcbb78a),.25+.30*u+.22*noise(19*p.x,18*p.z,48)));
    const pebbled=(p,k)=>noise(p.x*16+p.z*4,p.y*20,p.z>0?k+1:k)*.65+noise(p.x*39,p.z*31,k)*.35;
    ellipsoid('skin',[.15,-.075,0],1.273,.135,.776,(u,v,p)=>C(0xa3986d).lerp(C(0xc8bf91),.34+.35*pebbled(p,8)),
      {rows:35,cols:66});
    const neckAt=(u,v)=>{const a=v*tau,w=mix(.222,.145,u),fold=.0048*Math.sin(36*u+3.2*Math.cos(a)+1.7*Math.sin(6*u))*(.5+.5*Math.cos(a)**2);
      return V(-1.04-.475*u,.007+.116*u+(.143-.022*u+fold)*Math.cos(a),(w+fold)*Math.sin(a));};
    patch('skin',50,64,neckAt,(u,v,p)=>{
      const a=tau*v,mottle=pebbled(p,4),crease=.5+.5*Math.sin(36*u+3.2*Math.cos(a)+1.7*Math.sin(6*u));
      return C(0x5f6649).lerp(C(0xc9bb90),.17+.22*(1-Math.cos(a))+.30*mottle)
        .multiplyScalar(.93+.08*crease);});
    tube('skin',[[1.04,-.128,0],[1.28,-.115,.008],[1.48,-.091,.018],[1.60,-.085,.037],[1.63,-.081,.045]],
      [[.081,.105],[.077,.093],[.040,.05],[.016,.021],[.003,.004]],0xa79a70,28,22);
    const headProfile=[[0,.108,0,0],[.048,.120,.082,.062],[.14,.130,.134,.099],
      [.34,.159,.171,.131],[.55,.170,.197,.150],[.72,.169,.193,.154],[.86,.157,.167,.134],[1,.142,.114,.101]];
    const muzzleX=-2.034,headLen=.630;
    function headAt(u,a,raise=0){
      const [y,w,h]=profile(headProfile,u),b=Math.sin(a),c=Math.cos(a),x=muzzleX+headLen*u;
      const front=clamp(u/.048),round=Math.sqrt(front);
      const eye=Math.exp(-(((u-.373)/.128)**2+((Math.abs(a)-1.07)/.296)**2));
      const nost=Math.exp(-(((u-.080)/.027)**2+((Math.abs(a)-.82)/.148)**2));
      const jawY=.108+.027*smooth(.05,.40,u),mouth=Math.exp(-(((y+h*c-jawY)/.0055)**2))*(1-smooth(.31,.44,u));
      const cap=round;
      // Merge all rings of the horn at a single anterior pole; the free
      // edge and naris relief taper with the transverse radius.
      const hh=u<.048?.062*round*(.953+.047*front):h;
      const ww=u<.048?.082*round*(.940+.060*front):w;
      const lift=raise*cap;
      return V(x-raise*(1-front)**2,y+(hh+lift-.016*eye-.016*nost-.006*mouth*cap)*c,(ww+lift-.019*eye-.015*nost-.007*mouth*cap)*b);
    }
    const headBase=(u,v,p)=>C(0xac9d70).lerp(C(0xe1ce9e),.46+.24*(1-smooth(.025,.23,p.y))+.10*pebbled(p,13));
    patch('head',132,118,(u,v)=>headAt(u*u,(2*v-1)*pi),headBase);
    // Scales are a fitted tessellation of the actual skull. The two named
    // prefrontals share their long medial edge and lie rostral to the orbit.
    const headSeeds=[[.592,0],[.817,0],[.082,0]];
    for(const s of [-1,1]){
      headSeeds.push([.302,s*.074],[.115,s*.242],[.493,s*.223],[.730,s*.176],[.851,s*.328],
        [.256,s*.354],[.466,s*.414],[.652,s*.365],[.745,s*.503],[.505,s*.553],[.332,s*.546],
        [.179,s*.518],[.900,s*.509],[.870,s*.112]);
    }
    const headDomain=[[.028,-.603],[.926,-.603],[.926,.603],[.028,.603]],headPolys=cells(headDomain,headSeeds);
    headPolys.forEach((poly,i)=>{const center=headSeeds[i],id=Math.abs(Math.abs(center[1])-.074)<.0001?'prefrontals':'head';
      polygon(id,poly,center,(u,b,r)=>{const inset=.983,base=mix(center[0],u,inset),w=mix(center[1],b,inset);
        const uc=base+.010*Math.sin(16*base+9*w)+.005*Math.sin(32*w-11*base),
          a=(w+.008*Math.sin(18*base+13*w)+.004*Math.sin(27*w-9*base))/.254;
        return headAt(uc,a,.0011+.0019*(1-r*r));},(u,b,r,p)=>{
          const side=smooth(.33,.62,Math.abs(b)),light=.15+.42*noise(16*u+1.7,5*b+3.5,i)+.18*noise(39*u,21*b,i);
          const c=C(0x3c4331).lerp(C(0x756343),light).lerp(C(0xa28c62),.25*side);
          return c.multiplyScalar(.84+.22*noise(26*u,25*b,i)+.12*noise(56*u,37*b,3)).lerp(C(0xc7ba92),.61*smooth(.90,1,r));},.022,17);
    });
    // The rostral keratin sheath wraps the same closed skull, with a dark
    // curved mouth edge, minute serrations of the lower jaw and inset nares.
    function billMax(a){return .123+.219*(1-Math.cos(a))*.5+.086*Math.sin(a)**2;}
    patch('beak',96,156,(t,v)=>{const u=t*t, a=(2*v-1)*pi,p=headAt(u*billMax(a),a,.0042);
      const q=u*billMax(a),line=.108+.027*smooth(.05,.40,q)+.0014*Math.sin(366*q)*smooth(.03,.09,q);
      const edge=Math.exp(-(((p.y-line)/.0042)**2));p.z*=1-.030*edge;p.y-=.001*edge*smooth(0,.006,q);return p;},
      (t0,v,p)=>{const u=t0*t0, a=(2*v-1)*pi,t=u*billMax(a),e=.108+.027*smooth(.05,.40,t)+.0014*Math.sin(366*t)*smooth(.03,.09,t),d=p.y-e;
        const n=Math.hypot((t-.080)/.030,(Math.abs(a)-.82)/.16);
        return C(0xc7b07e).lerp(C(0x7b7653),.45*smooth(.002,.088,d)+.13*noise(41*t,8*a,45)*smooth(0,.02,t))
          .lerp(C(0x413a2b),.93*Math.exp(-((d/.006)**2))).lerp(C(0x302e23),1-smooth(.36,.98,n));});
    for(const s of [-1,1]){
      const globe=(u,v,lift=0)=>{const arc=Math.sin(pi*u)**.75,xx=.375+(2*u-1)*.082;
        const a=s*(1.19+(2*v-1)*.218*arc+.022*(2*u-1));return headAt(xx,a,.004+.013*arc*Math.sin(pi*v)+lift);};
      patch('eyes',42,26,globe,(u,v,p)=>{const x=(u-.5)*2,y=(v-.5)*1.44*Math.sin(pi*u)**.75,r=Math.hypot(x,y);
        return C(0x5c5235).lerp(C(0xb0924e),.23+.10*Math.sin(22*Math.atan2(y,x)+2*r)).lerp(C(0x121910),1-smooth(.48,.58,r))
          .lerp(C(0xc9d3b6),.79*(1-smooth(.28,1,Math.hypot((x+.20)/.12,(y+.20)/.085))));});
      for(const sign of [-1,1])patch('eyes',46,10,(u,v)=>{const w=Math.sin(pi*u)**.75,a=1.19+sign*(.218+.091*v)*w+.022*(2*u-1);
        return headAt(.375+(2*u-1)*(.082+.005*v),s*a,.005*(1-v)+.005*Math.sin(pi*v)*w-.001*v);},(u,v)=>C(0x625b3c).lerp(C(0xb6a77c),.68*v));
    }
    // Long foreflippers and shorter hindflippers have a thick leading edge,
    // thin trailing edge, asymmetric cant, a continuous tip, and ventral skin.
    const flipperSeeds=[];
    for(let i=0;i<14;i++)for(let j=-3;j<=3;j++)flipperSeeds.push([(i+.46+.23*(hash(i,j,1)-.5))/14,(j+.37*(i%2)+.39*(hash(i,j,2)-.5))*.163]);
    function flipperSkin(u,v,side){
      const a=tau*v,top=Math.cos(a),chord=Math.sin(a),y=chord*.49,noiseU=u+.011*Math.sin(18*u+4*y);
      let nearest=Infinity,next=Infinity,index=0;
      for(let i=Math.max(0,Math.floor(u*14)-1)*7;i<Math.min(14,Math.floor(u*14)+2)*7;i++){
        const [x,z]=flipperSeeds[i],dist=((noiseU-x)*1.24)**2+((y-z)*.44)**2;
        if(dist<nearest){next=nearest;nearest=dist;index=i;}else if(dist<next)next=dist;
      }
      const seam=1-smooth(.00004,.00032,next-nearest),t=hash(index,side,7),grain=noise(54*u,21*y,24);
      const c=C(0x52533a).lerp(C(0x9b8754),.33+.42*t+.13*grain).lerp(C(0xb9ae85),.62*seam);
      return c.lerp(C(0xd3c89a),.84*(1-smooth(-.32,.38,top))).multiplyScalar(.91+.16*grain);
    }
    for(const s of [-1,1])for(const fore of [true,false]){
      const id=fore?'foreflippers':'hindflippers';
      const rows=fore?[[0,-.754,-.077,.621,.170,.076],[.13,-.852,-.070,.835,.173,.080],
        [.34,-.906,-.132,1.107,.235,.072],[.53,-.817,-.171,1.392,.234,.055],[.71,-.626,-.198,1.620,.202,.041],
        [.86,-.454,-.181,1.808,.156,.032],[.935,-.368,-.167,1.894,.122,.022],
        [.976,-.325,-.161,1.928,.086,.014],[.992,-.309,-.159,1.941,.050,.007],[1,-.303,-.157,1.947,.0015,.001]]: 
        [[0,.824,-.116,.526,.154,.065],[.22,1.065,-.161,.685,.175,.060],[.51,1.305,-.198,.849,.185,.052],
         [.74,1.480,-.219,.906,.137,.039],[.90,1.582,-.218,.907,.080,.025],[1,1.668,-.199,.854,.006,.005]];
      const at=(u,a)=>{const [x,y,z,w,h]=profile(rows,u),cs=Math.cos(a),sn=Math.sin(a);
        const forward=fore?-.83:-.40, dz=fore?.53:.916;
        // On the power stroke the upper arm first moves out from the shoulder,
        // then the distal, flatter part twists relative to the muscular wrist.
        const stroke=(fore?(s>0?-.39:.29):s*.065)*smooth(.045,1,u);
        const twist=(fore?(s>0?.65:-.44):s*.19)*smooth(.16,.88,u);
        const shoulder=fore?Math.sin(pi*u)**.8:0;
        const ox=w*sn*(1+(fore?.16:.07)*Math.sin(pi*u)-.15*Math.max(0,-sn)*shoulder);
        const dy=h*cs*(1+(fore?.51:.36)*sn)+(fore?.050:.021)*(1-sn*sn)*Math.sin(pi*u);
        const chord=ox*Math.cos(twist)-dy*Math.sin(twist),lift=dy*Math.cos(twist)+ox*Math.sin(twist);
        const reach=fore?-.12*Math.sin(pi*u)+(s<0?-.09*u:0):0;
        return V(x+forward*chord+reach,y+lift+stroke,s*(z+dz*chord));};
      patch(id,132,82,(u,v)=>at(u,tau*v),(u,v)=>flipperSkin(u,v,s));
      for(const end of [0,1])patch(id,1,82,(u,v)=>{
        const mid=at(end,0).lerp(at(end,pi),.5);return mid.lerp(at(end,tau*v),u);},0x897c51);
      const claw=at(fore?.435:.51,1.34);tube(id,[claw.toArray(),[claw.x-.017,claw.y+.006,claw.z+s*.014],[claw.x-.035,claw.y-.003,claw.z+s*.021]],
        [.014,.009,.0012],0xab8f5c,9,10);
    }
    const bone=(u,v,p)=>C(0xc3ae87).lerp(C(0xe6d3a7),.32+.35*noise(p.x*11,p.z*10,74));
    const osteo=(a,b,c,r)=>tube('frame',[a,b,c],[r,r*.78,r*.85],bone,12,10);
    for(let i=0;i<18;i++){const x=-1.53+i*.142,h=x< -1.07?.155:.24+.108*Math.sin(pi*clamp((x+1.07)/2.28));
      ellipsoid('frame',[x,h,0],.078,.033,.040,bone,{rows:9,cols:14});}
    for(const s of [-1,1]){
      for(let j=0;j<8;j++){
        const x=-.796+j*.241,span=.845*Math.sqrt(Math.max(.12,1-((x-.11)/1.42)**2));
        const pts=[0,.24,.50,.75,1].map(f=>{const z=span*f,xx=x+.072*Math.sin(f*pi/1.4)*(1-(j-3)/8);
          const p=shellPoint(xx,s*z,-.069);return p.toArray();});
        tube('frame',pts,[[.009,.018],[.018,.044],[.017,.051],[.013,.044],[.006,.021]],bone,24,10);
      }
      const shoulder=[-.76,-.078,s*.51];
      osteo([-.69,.218,s*.44],[-.728,.075,s*.488],shoulder,.036);
      osteo([-.924,-.148,s*.17],[-.85,-.112,s*.344],shoulder,.030);
      osteo([-.272,-.169,s*.255],[-.501,-.13,s*.37],shoulder,.047);
      osteo(shoulder,[-.82,-.08,s*.669],[-.888,-.098,s*.890],.047);
      for(const k of [-1,1])osteo([-.88,-.10,s*.88],[-.90+k*.046,-.118,s*.989],[-.905+k*.040,-.141,s*1.12],.025);
      for(let k=0;k<5;k++){const w=(k-2)*.047,l=1.31+.25*Math.sin(pi*(k+.6)/5);
        osteo([-.91+w,-.138,s*1.10],[-.885+w,-.166,s*1.275],[-.748+w,-.191,s*l],.012);}
      osteo([.715,.132,s*.286],[.771,-.034,s*.37],[.837,-.095,s*.495],.034);
      osteo([.804,-.150,s*.122],[.818,-.128,s*.324],[.837,-.095,s*.495],.038);
      osteo([.837,-.095,s*.495],[.972,-.13,s*.62],[1.098,-.165,s*.73],.039);
    }
    const nervous=(u,v,p)=>C(0xc8aa7b).lerp(C(0xe0c797),.25+.32*noise(p.x*20,p.z*19,3));
    for(const s of [-1,1]){
      ellipsoid('brain',[-1.662,.194,s*.027],.058,.033,.031,nervous);
      ellipsoid('brain',[-1.587,.194,s*.027],.031,.023,.024,nervous);
      tube('brain',[[-1.695,.194,s*.022],[-1.740,.193,s*.021],[-1.776,.188,s*.017]],[.011,.009,.012],nervous,13);
    }
    ellipsoid('brain',[-1.555,.187,0],.025,.021,.032,nervous);
    tube('brain',[[-1.565,.184,0],[-1.471,.159,0],[-1.243,.159,0],[-.922,.267,0],[-.42,.321,0],[.09,.336,0],[.59,.30,0],[1.02,.239,0],[1.29,.153,0]],
      [.016,.014,.012,.010,.010,.009,.005],nervous,58,10);
    for(const s of [-1,1]){
      ellipsoid('salt',[-1.705,.210,s*.110],.083,.038,.040,(u,v,p)=>C(0xbb8167).lerp(C(0xe1ad88),.34+.30*noise(p.x*145,p.y*141,7)),
        {rows:22,cols:29,warp:(x,a,r)=>[0,.005*r*Math.sin(12*x+3*Math.cos(a)),s*x*.014]});
      tube('salt',[[-1.720,.211,s*.121],[-1.755,.217,s*.136],[-1.786,.216,s*.146]],[.007,.005,.002],0xe4b394,13,8);
    }
    const trachea=[[-1.822,.109,0],[-1.570,.089,-.003],[-1.358,.069,0],[-1.145,.062,0],[-.951,.065,0],[-.805,.062,0]];
    tube('airway',trachea,[.024,.026,.028,.032,.034,.035],0xb8a08b,60,19);
    const trachealPath=new T.CatmullRomCurve3(trachea.map(p=>V(...p)));
    for(let i=0;i<28;i++){const u=(i+.5)/28,p=trachealPath.getPoint(u),d=trachealPath.getTangent(u),n=V(0,1,0).cross(d).normalize(),h=d.clone().cross(n).normalize(),r=.024+.011*u;
      const ringPath=Array.from({length:13},(_,k)=>{const a=k*tau/12;return p.clone().addScaledVector(h,Math.cos(a)*r).addScaledVector(n,Math.sin(a)*r);});
      tube('airway',ringPath,[.0024,.0024],0xd5bda2,13,5);}
    for(const s of [-1,1]){
      const lungTint=(u,v,p)=>{const x=p.x*26,z=p.z*26,cell=Math.abs(Math.sin(x+.72*Math.sin(1.51*z))*Math.cos(z*.86+.4*Math.sin(x*1.7)));
        return C(0x875558).lerp(C(0xce968b),.14+.40*cell+.13*noise(6*x,5*z,18));};
      const lungRows=[[0,-.83,.139,.315,.005,.006],[.11,-.647,.190,.362,.083,.125],[.30,-.28,.225,.406,.107,.208],
        [.53,.16,.235,.412,.111,.229],[.72,.505,.219,.405,.095,.197],[.88,.798,.172,.348,.078,.132],[1,1.005,.125,.282,.004,.007]];
      patch('lungs',66,52,(u,v)=>{const [x,y,z,h,w]=profile(lungRows,u),a=tau*v;
        const f=1+.025*Math.sin(35*u+1.4*Math.cos(a));return V(x,y+h*f*Math.cos(a),s*(z+w*f*Math.sin(a)));},lungTint);
      for(const end of [0,1])patch('lungs',1,52,(r,v)=>{
        const [x,y,z,h,w]=profile(lungRows,end),a=tau*v,f=1+.025*Math.sin(35*end+1.4*Math.cos(a));
        return V(x,y+r*h*f*Math.cos(a),s*(z+r*w*f*Math.sin(a)));},lungTint);
      tube('airway',[trachea.at(-1),[-.710,.077,s*.120],[-.561,.113,s*.255]],
        [.029,.027,.024],0xcdac91,20,15);
      // An unbranched intrapulmonary bronchus opens through a series of
      // ostia into the surrounding sponge. There is no mammalian bronchial tree.
      const bronchus=(u,v,scale)=>{const x=mix(-.561,.823,u),r=mix(.024,.011,u)*scale,a=tau*v,
        cy=.113+.059*Math.sin(pi*u)**.68,cz=.255+.110*Math.sin(pi*u)**.70+.052*u;
        return V(x,cy+r*Math.cos(a),s*(cz+r*Math.sin(a)));};
      const hole=(u,v)=>{const n=u*12,k=Math.floor(n),phase=n-k;
        return k>0&&k<11&&phase>.20&&phase<.64&&((v>.09&&v<.30)||(v>.64&&v<.84));};
      for(const wall of [1,.76])patch('airway',108,32,(u,v)=>bronchus(u,v,wall),wall===1?0xd1b394:0x8d6a64,hole);
      // The illustrative air spaces are connected to one longitudinal channel.
      // Their septa join at irregular angles; a section can intercept a closed
      // peripheral profile, a pocket opening, or the communicating main lumen.
      const nx=74,ny=21,nz=25,layer=ny*nz,total=nx*layer;
      const airwayField=new Float32Array(total),world=new Float32Array(3*total);
      const centers=Array.from({length:13},(_,i)=>.115+.061*i+.012*(hash(i,s,11)-.5));
      const targets=[[.47,-.38],[.53,.20],[.16,.60],[-.31,.57],[-.39,-.46]];
      for(let i=0;i<nx;i++){
        const t=.066+.872*i/(nx-1),[x,y,z,h,w]=profile(lungRows,t);
        const bronT=clamp((x+.561)/1.384),by=(.113+.059*Math.sin(pi*bronT)**.68-y)/h,
          bz=(.255+.110*Math.sin(pi*bronT)**.70+.052*bronT-z)/w;
        for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){
          const yy=mix(-.94,.94,j/(ny-1)),zz=mix(-.94,.94,k/(nz-1)),id=i*layer+j*nz+k;
          world.set([x,y+h*yy,s*(z+w*zz)],id*3);
          let val=Math.hypot((yy-by)/.162,(zz-bz)/.125)-1;
          const closest=Math.round((t-.115)/.061);
          for(let n=Math.max(0,closest-1);n<=Math.min(12,closest+1);n++)for(let b=0;b<targets.length;b++){
            const cy=targets[b][0]+.13*(hash(n,b,32)-.5),cz=targets[b][1]+.17*(hash(n,b,33)-.5);
            const dy=cy-by,dz=cz-bz,len=dy*dy+dz*dz;
            const a=clamp(((yy-by)*dy+(zz-bz)*dz)/len),rad=.103+.095*a+.045*Math.sin(pi*a);
            const offset=.017*Math.sin(1.7*n+b*1.8)*a;
            const dt=(t-centers[n]-offset)/(.025+.008*hash(n,b,19));
            val=Math.min(val,Math.sqrt(dt*dt+((yy-by-a*dy)/rad)**2+((zz-bz-a*dz)/rad)**2)-1);
          }
          // Retain a parenchymal layer beneath the outer lung surface.
          val=Math.max(val,(Math.hypot(yy,zz)-.88)*6);
          if(i===0||i===nx-1||j===0||j===ny-1||k===0||k===nz-1)val=Math.max(.25,val);
          airwayField[id]=val;
        }
      }
      const bfr=meshes.get('lungs'),cache=new Map(),corners=[0,layer,nz,layer+nz,1,layer+1,nz+1,layer+nz+1],
        tetrahedra=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
      function junction(a,b){
        if(a>b)[a,b]=[b,a];const key=a*total+b;if(cache.has(key))return cache.get(key);
        const f=airwayField[a]/(airwayField[a]-airwayField[b]),i=bfr.pos.length/3;
        const x=mix(world[a*3],world[b*3],f),y=mix(world[a*3+1],world[b*3+1],f),z=mix(world[a*3+2],world[b*3+2],f);
        const c=C(0x744c50).lerp(C(0xab736c),.27+.36*noise(28*x,32*z,71));
        bfr.pos.push(x,y,z);bfr.rgb.push(c.r,c.g,c.b);cache.set(key,i);return i;
      }
      function face(a,b,c,inside){
        const p=bfr.pos,i=3*a,j=3*b,k=3*c,m=3*inside,
          ux=p[j]-p[i],uy=p[j+1]-p[i+1],uz=p[j+2]-p[i+2],vx=p[k]-p[i],vy=p[k+1]-p[i+1],vz=p[k+2]-p[i+2];
        const orient=(uy*vz-uz*vy)*(world[m]-p[i])+(uz*vx-ux*vz)*(world[m+1]-p[i+1])+(ux*vy-uy*vx)*(world[m+2]-p[i+2]);
        if(orient>=0)bfr.idx.push(a,b,c);else bfr.idx.push(a,c,b);
      }
      for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++)for(let k=0;k<nz-1;k++){
        const start=i*layer+j*nz+k,ids=corners.map(q=>q+start),inside=airwayField[ids[0]]<0;
        if(ids.every(q=>(airwayField[q]<0)===inside))continue;
        for(const tet of tetrahedra){
          const ins=[],outs=[];for(const n of tet)(airwayField[ids[n]]<0?ins:outs).push(ids[n]);
          if(!ins.length||!outs.length)continue;
          if(ins.length===2){const a=junction(ins[0],outs[0]),b=junction(ins[0],outs[1]),c=junction(ins[1],outs[1]),d=junction(ins[1],outs[0]);
            face(a,b,c,ins[0]);face(a,c,d,ins[1]);}
          else{const odd=ins.length===1?ins:outs,other=ins.length===1?outs:ins,v=other.map(q=>junction(odd[0],q));face(v[0],v[1],v[2],ins[0]);}
        }
      }
    }
    const cardiac=(u,v,p)=>C(0x9b534f).lerp(C(0xc17b6f),.19+.30*noise(p.x*23,p.z*22,2));
    ellipsoid('heart',[-.638,-.062,0],.161,.103,.139,cardiac,{rows:27,cols:40,
      warp:(x,a,k)=>[0,-.040*x+.007*k*Math.sin(2*a),.012*x]});
    for(const s of [-1,1]){
      ellipsoid('heart',[-.696,.002,s*.103],.093,.058,.065,(u,v,p)=>C(0x8d5459).lerp(C(0xae7171),.25+.26*noise(p.x*26,p.z*22,2)));
      tube('heart',[[-.684,-.016,s*.022],[-.785,.007,s*.045],[-.807,.030,s*.103],[-.726,.080,s*.143],[-.482,.115,s*.095],[-.253,.137,s*.035]],
        [.030,.029,.025,.024,.021,.014],0xb96253,35,13);
      tube('heart',[[-.689,-.004,0],[-.763,.024,0],[-.728,.056,s*.122],[-.560,.104,s*.268]],
        [.026,.025,.018,.010],0x817e92,22,11);
    }
    tube('heart',[[-.267,.136,0],[.015,.156,0],[.402,.156,0],[.75,.142,0],[1.01,.126,0]],[.020,.018,.014,.010,.006],0xab6150,34);
    const liverTint=(u,v,p)=>C(0x785248).lerp(C(0xa8725a),.24+.29*noise(p.x*12,p.z*11,12));
    for(const s of [-1,1]){
      const rr=s>0?.335:.388;
      ellipsoid('liver',[-.300,-.080,s*.277],rr,.107,.222,liverTint,{rows:32,cols:45,warp:(x,a,r)=>[
        .047*r*Math.cos(a),.042*x-.017*r*Math.sin(a),s*(.029*x+.029*r*Math.cos(a))]});
    }
    tube('liver',[[-.402,-.084,-.118],[-.396,-.114,0],[-.384,-.089,.111]],[[.047,.075],[.045,.083],[.040,.073]],liverTint,18);
    ellipsoid('liver',[-.132,-.117,-.431],.106,.034,.052,0x8f9862,{warp:(x,a,r)=>[0,-.025*x,0]});
    tube('liver',[[-.198,-.111,-.43],[-.147,-.099,-.375],[-.110,-.074,-.295],[-.062,-.072,-.204]],[.012,.009,.008,.006],0xa89e6f,18,8);
    const gutTint=(base,light,k)=>(u,v,p)=>C(base).lerp(C(light),.34+.23*noise(18*p.x+3*p.y,16*p.z,k)+.12*Math.sin(v*tau));
    const stomachTint=gutTint(0xb68071,0xd7a18b,4);
    const pyl=[.02,-.081,.155];
    tube('stomach',[[-1.834,.122,.007],[-1.62,.123,.031],[-1.395,.112,.031],[-1.15,.103,.029],[-.884,.073,.086],[-.666,.006,.193],
      [-.517,-.019,.357],[-.355,-.038,.501],[-.113,-.033,.592],[.141,-.021,.585],[.335,-.031,.502],[.373,-.056,.346],[.274,-.079,.235],pyl],
      [[.028,.030],[.039,.039],[.046,.045],[.045,.048],[.044,.053],[.050,.060],[.070,.085],[.095,.112],
       [.108,.135],[.122,.134],[.108,.117],[.074,.081],[.049,.056],[.041,.043]],stomachTint,94,31);
    const ileum=[.604,-.110,-.084],smallPts=[pyl,[-.111,-.080,-.008],[-.098,-.073,-.179],[.060,-.084,-.279],[.213,-.092,-.372],[.401,-.084,-.508],
      [.589,-.067,-.481],[.680,-.071,-.364],[.568,-.083,-.299],[.332,-.101,-.285],[.136,-.126,-.192],[.123,-.123,-.072],[.285,-.119,-.020],
      [.417,-.115,.063],[.452,-.108,.187],[.575,-.093,.242],[.701,-.092,.160],[.693,-.117,.047],ileum];
    tube('smallgut',smallPts,[[.044,.048],[.045,.050],[.047,.050],[.041,.043],[.038,.040],[.032,.036]],
      gutTint(0xb68b77,0xd6ac8c,9),140,19);
    tube('colon',[ileum,[.665,-.100,-.140],[.785,-.059,-.203],[.913,-.028,-.166],[.979,-.028,-.051],
      [.916,-.021,.066],[.734,-.020,.083],[.583,-.005,.042],[.471,.009,-.047],[.308,.009,-.120],[.217,.008,-.064],[.241,-.008,.066],
      [.359,-.012,.145],[.54,-.012,.172],[.770,-.028,.154],[.955,-.048,.105],[1.134,-.070,.047],[1.302,-.096,.022],[1.46,-.102,.016]],
      [[.036,.04],[.089,.117],[.102,.113],[.080,.093],[.074,.087],[.059,.064],[.049,.052],[.045,.045],[.034,.039]],
      gutTint(0x9c7967,0xb69a77,1),147,23);
    for(const s of [-1,1]){
      ellipsoid('renal',[.930,.087,s*.263],.237,.081,.103,(u,v,p)=>C(0x855953).lerp(C(0xb0806b),.20+.45*noise(39*p.x,44*p.z,6)),
        {rows:30,cols:38,warp:(x,a,r)=>[.012*r*Math.cos(3*a),.009*r*Math.cos(19*x+2*Math.sin(a)),s*(.020*r*Math.sin(19*x)+.017*x)]});
      tube('renal',[[.879,.047,s*.224],[.990,.024,s*.21],[1.086,.001,s*.167],[1.219,-.044,s*.113],[1.35,-.089,s*.046]],
        [.012,.010,.009,.008,.006],0xd0b48f,22,9);
      for(let k=0;k<10;k++){const t=k/9,x=.696+t*.293,z=s*(.335+.024*Math.sin(k*2.4)),r=.019+.021*hash(k,s,50);
        ellipsoid('reproductive',[x,.002+.016*Math.sin(k*1.7),z],r,r*.90,r*1.09,(u,v)=>C(0xe0b86a).lerp(C(0xe9ce88),.21+.20*Math.cos(tau*v)),{rows:11,cols:16});}
      tube('reproductive',[[.61,.024,s*.39],[.698,-.010,s*.412],[.759,-.015,s*.456],[.828,-.018,s*.396],[.90,-.030,s*.402],
        [1.024,-.043,s*.306],[1.136,-.061,s*.215],[1.272,-.087,s*.116],[1.366,-.095,s*.048]],
        [.018,.024,.026,.023,.019,.012,.008],0xccaa8e,46,11);
    }
    ellipsoid('renal',[1.054,-.148,0],.139,.049,.132,0xcbbc95,{rows:16,cols:29,warp:(x,a,r)=>[0,-.005*r*Math.cos(3*a),0]});
    tube('renal',[[1.128,-.143,0],[1.211,-.124,0],[1.333,-.099,.003]],[.033,.021,.012],0xc2ac8b,18,10);
    // A continuous, deterministic pigment map crosses cell boundaries. Small
    // olive flecks and intermittent ochre streaks soften the broader growth
    // figures. Texture coordinates are actual positions, not radial fan UVs.
    const width=640,height=448,bytes=new Uint8Array(width*height*4);
    for(let j=0;j<height;j++)for(let i=0;i<width;i++){
      const x=i/width*2.85-1.27,z=j/height*2.02-1.01;
      const flow=.45*Math.sin(2.4*x-3.7*z)+.21*Math.cos(5.6*x+1.4*z);
      const n=.53*noise(5*x+flow,5*z+1.4*flow,54)+.30*noise(17*x-4*z,12*z+8*x,51)+.17*noise(44*x,36*z,26);
      const vein=noise(18*x+7*z+flow,41*z-20*x+2*flow,81);
      const speck=noise(103*x,93*z,72),gold=smooth(.61,.80,n+vein*.11);
      const cool=smooth(.36,.58,n)*.31;
      const value=clamp(.68+.32*n+.105*(speck-.5)+.080*(vein-.5));
      const dst=(j*width+i)*4;bytes[dst]=Math.min(255,255*value+20*gold-10*cool);
      bytes[dst+1]=Math.min(255,255*value+6*gold+7*cool);bytes[dst+2]=Math.min(255,255*value-9*gold+8*cool);bytes[dst+3]=255;
    }
    const marbling=new T.DataTexture(bytes,width,height);marbling.colorSpace=T.SRGBColorSpace;
    marbling.magFilter=T.LinearFilter;marbling.minFilter=T.LinearMipMapLinearFilter;marbling.generateMipmaps=true;marbling.needsUpdate=true;
    for(const [i,id] of parts.map(p=>p.id).entries()){
      const b=meshes.get(id),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3));g.setIndex(b.idx);g.computeVertexNormals();g.computeBoundingSphere();
      const material=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:id==='eyes'?.32:i<5?.53:.68,side:T.DoubleSide});
      if(i<5&&id!=='plastron'){
        const uv=[];for(let j=0;j<b.pos.length;j+=3)uv.push((b.pos[j]+1.27)/2.85,(b.pos[j+2]+1.01)/2.02);
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));material.map=marbling;
      }
      const m=new T.Mesh(g,material);m.name=id;m.userData.part=id;(i<12?outer:inner).add(m);
    }
    return {outer,inner,center:[-.12,.045,0],radius:2.36};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.seaturtle={name:'绿海龟',english:'Green sea turtle',latin:'Chelonia mydas',category:'爬行动物 · 海龟科',
    habitat:'分布于热带和亚热带海洋。许多成龟在浅海的海草床或藻场觅食。',
    summary:'沿光滑背甲数四对肋盾，翻到甲下，比较紧贴背部的成对长肺和靠近腹面的心脏。',
    note:'原创成年雌龟游泳姿态。盾片按典型排列建模，颜色和纹理为个体示意。内部器官依解剖位置重建，小肠袢、骨骼和血管分支有所简化。部分结构经加粗，色彩用于辨认。',
    sources:[{"title":"Digital Life · 幼年绿海龟三维重建","url":"https://sketchfab.com/3d-models/model-72b-juvenile-green-sea-turtle-c90a930f8b2a4cc8bc516742a0df01d9"},
      {title:'美国鱼类及野生动物管理局 · 绿海龟实物照片与辨识特征',url:'https://www.fws.gov/species/green-sea-turtle-chelonia-mydas'},
      {title:'联合国粮农组织 · 绿海龟物种鉴别：头鳞、背甲盾片与喙缘',url:'https://www.fao.org/4/y4162e/y4162e73.pdf#page=8'},
      {title:'美国国家海洋和大气管理局 · 海龟外部标志与绿海龟脏器解剖图',url:'https://www.aoml.noaa.gov/general/graphics/lib/turtles.htm'},
      {title:'Jeanette Wyneken · The Anatomy of Sea Turtles，NOAA 解剖图谱',url:'https://repository.library.noaa.gov/view/noaa/8502'},
      {title:'绿海龟经腹甲的体腔超声实测与脏器定位',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6500861/'}],
    view:{azimuth:-.62,elevation:.64},parts,build};
})();

