/* Bufo bufo in a crouched posture. +Z is rostral; +Y is dorsal.
   The internal layers use the same landmarks as the skin. */
(() => {
  'use strict';
  const parts=[
    ['skin','皮肤与背部疣粒','Skin and dorsal warts','体壁与呼吸','背部和体侧布有大小不一的疣粒，腹部颜色较淡。','皮肤保护身体，其湿润表面还能与环境交换气体。','横向转动可看见疣粒在轮廓上形成起伏；比较背、腹面的质地。'],
    ['limbs','四肢与指趾','Limbs and digits','运动','前肢支撑肩部，粗壮后肢沿体侧折叠。','四肢支撑爬行与短跳。趾间的部分蹼有助于划水。','前肢数四指，后肢数五趾。沿后肢依次辨认向前折的膝与靠后的踝。'],
    ['eyes','眼与眼睑','Eyes and eyelids','感觉','两眼突出于头背两侧，眼睑包围眼球。','眼感知光和运动，有助于定位活动的猎物。','铜色虹膜中央有横置的椭圆形瞳孔。'],
    ['parotoids','耳后腺','Parotoid glands','体表与防御','眼后各有一条隆起的长椭圆形皮肤腺。','成群的皮肤腺体参与体表防御。','从背面观察眼后两条朝后外侧分开的粗长隆起，对比背部的小疣。'],
    ['tympana','鼓膜','Tympana','听觉','头部两侧，在眼后下方、耳后腺前下方。','鼓膜接收空气振动并向中耳传递。','侧视时寻找与周围皮肤近似的小圆盘。普通蟾蜍的鼓膜轮廓较隐约。'],
    ['mouth','口裂、舌与食道','Mouth, tongue and oesophagus','摄食','宽口裂横跨头端，舌附在口腔底前方，咽后以短食道接胃。','舌把小型猎物送入口腔，吞咽后食物经食道进入胃。','外观中沿唇缘查看宽口；切换到内部，从扁宽舌面向后找食道和胃的连接。'],
    ['lungs','肺与喉气道','Lungs and laryngeal airway','呼吸','喉与短气道连接左右肺囊。肺在躯干前部两侧，位于肝的背侧。','口咽运动将空气压入肺中。肺囊内壁形成小隔间以增加气体交换面积。','看左右肺囊前端的短分叉。腔壁纹路示意隔壁形成的网格。'],
    ['heart','心房、心室与动脉圆锥','Atria, ventricle and conus arteriosus','循环','胸腹腔前部中央，在肝前方，两肺之间。','两个心房将血液送入同一心室，心室通过动脉圆锥向动脉弓排血。','由前上方的两个薄壁心房追到较厚的心室和弯曲的流出道。'],
    ['liver','肝叶与胆囊','Liver and gallbladder','消化与代谢','宽大的肝叶位于体腔前部腹侧，胆囊藏在肝叶间。','肝参与代谢并产生胆汁，胆囊储存胆汁，胆汁经导管进入十二指肠。','从腹侧比较棕红色肝叶的自由缘，沿绿色胆囊寻找通向肠道的细管。'],
    ['stomach','胃与幽门','Stomach and pylorus','消化','体腔左侧，前端接食道，向后形成较宽的胃体，再弯向幽门。','胃暂存、搅拌食物并开始消化，再将内容物送入十二指肠。','面对蟾蜍时，动物自身的左侧在观察者右手边；沿较宽的胃找到细颈状幽门。'],
    ['gut','小肠与直肠','Small intestine and rectum','消化','十二指肠接于幽门，后接盘曲小肠，再由直肠通向骨盆间的泄殖腔。','小肠消化和吸收营养，直肠将残渣送至泄殖腔。','绕开腹侧肝叶，从幽门沿连续的管道追踪到较宽的末段。'],
    ['kidneys','肾与输尿管','Kidneys and ureters','泌尿','一对扁长的肾紧贴后躯干背壁，输尿管沿后方进入泄殖腔。','肾调节水盐平衡，尿液先经输尿管进入泄殖腔。','从背面比较成对的暗褐色肾，沿两条细输尿管验证它们的末端。'],
    ['bladder','膀胱与泄殖腔','Urinary bladder and cloaca','泌尿与消化末端','薄壁双叶膀胱位于后体腔腹侧，通过共同开口连到泄殖腔。','尿液可从泄殖腔进入膀胱暂存，膀胱参与水分回收。泄殖腔也是消化道末端的共同通道。','先找两叶半透明膀胱汇合的短颈，再找直肠和输尿管分别进入的后方小腔。'],
    ['brain','脑与脊髓','Brain and spinal cord','神经','脑位于两眼之间的颅腔内，脊髓沿躯干背侧中线向后走行。','脑和脊髓整合感觉并协调运动。','背面可见成对的大脑半球与视叶，后方的延髓延续为细长脊髓。']
  ].map(([id,name,english,system,location,role,observe])=>({id,name,english,system,location,role,observe}));

  function build(T){
    const outer=new T.Group(),inner=new T.Group(),tau=2*Math.PI,pi=Math.PI;
    const V=(x,y,z)=>new T.Vector3(x,y,z), col=h=>new T.Color(h), lerp=(a,b,t)=>a+(b-a)*t;
    const clamp=t=>Math.max(0,Math.min(1,t)),fade=t=>{t=clamp(t);return t*t*(3-2*t);};
    const hash=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n);};
    function noise(x,y,z){
      const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=fade(x-i),b=fade(y-j);
      const plane=l=>lerp(lerp(hash(i,j,l),hash(i+1,j,l),a),lerp(hash(i,j+1,l),hash(i+1,j+1,l),a),b);
      return lerp(plane(k),plane(k+1),fade(z-k));
    }
    function batch(){
      const pos=[],idx=[],rgb=[],uv=[];
      function patch(rows,cols,shape,tint){
        const start=pos.length/3;
        for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
          const u=i/rows,v=j/cols,p=shape(u,v);pos.push(p.x,p.y,p.z);uv.push(u,v);
          if(tint){const c=tint(u,v,p);rgb.push(c.r,c.g,c.b);}
          if(i<rows&&j<cols){const k=start+i*(cols+1)+j;idx.push(k,k+1,k+cols+1,k+cols+1,k+1,k+cols+2);}
        }
      }
      function draw(parent,id,color,options={}){
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(rgb.length)g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
        g.computeVertexNormals();g.computeBoundingSphere();
        const m=new T.Mesh(g,new T.MeshStandardMaterial({color,vertexColors:!!rgb.length,roughness:.59,side:T.DoubleSide,...options}));
        m.name=id;m.userData.part=id;parent.add(m);
      }
      return {patch,draw};
    }
    function sweep(target,points,sizes,steps=32,sides=14,tint){
      const c=new T.CatmullRomCurve3(points.map(p=>Array.isArray(p)?V(...p):p)), frames=[];
      let last;
      for(let i=0;i<=steps;i++){
        const t=i/steps,d=c.getTangent(t).normalize();
        const ref=last||(Math.abs(d.y)<.8?V(0,1,0).cross(d):V(1,0,0));
        const n=ref.clone().addScaledVector(d,-ref.dot(d)).normalize(),q=d.clone().cross(n).normalize();
        const f=t*(sizes.length-1),j=Math.min(Math.floor(f),sizes.length-2);
        const radius=k=>lerp(sizes[j][k],sizes[j+1][k],f-j);
        frames.push([c.getPoint(t),n,q,radius(0),radius(1)]); last=n;
      }
      target.patch(steps,sides,(t,v)=>{const [p,n,q,w,h]=frames[Math.round(t*steps)];
        return p.clone().addScaledVector(n,w*Math.cos(tau*v)).addScaledVector(q,h*Math.sin(tau*v));},tint);
      for(const end of [0,1]){
        const [p,n,q,w,h]=frames[end*steps];
        target.patch(1,sides,(u,v)=>{const r=end?1-u:u;
          return p.clone().addScaledVector(n,r*w*Math.cos(tau*v)).addScaledVector(q,r*h*Math.sin(tau*v));},tint);
      }
    }
    const tube=(b,points,width,steps=24,sides=9,tint)=>sweep(b,points,width.map(r=>[r,r]),steps,sides,tint);
    function oval(b,p,axis1,axis2,axis3,rows=17,cols=24,tint){
      b.patch(rows,cols,(u,v)=>{const a=u*pi,s=Math.sin(a);
        return p.clone().addScaledVector(axis1,s*Math.cos(v*tau)).addScaledVector(axis2,Math.cos(a)).addScaledVector(axis3,s*Math.sin(v*tau));},tint);
    }
    // Axial landmarks in model units: z, width, centre height, dorsal and ventral depth.
    const stations=[[-1.25,0,-.14,0,0],[-1.15,.35,-.10,.24,.21],[-.92,.60,-.035,.42,.31],
      [-.64,.77,.005,.54,.38],[-.26,.86,.012,.59,.41],[.08,.84,.035,.56,.42],[.37,.73,.068,.45,.41],
      [.57,.67,.105,.36,.36],[.79,.67,.135,.33,.31],[.99,.58,.15,.27,.25],[1.17,.42,.132,.176,.167],
      [1.30,.23,.11,.10,.095],[1.345,0,.103,0,0]];
    function section(z){
      let j=0;while(j<stations.length-2&&z>stations[j+1][0])j++;
      const p=stations[Math.max(0,j-1)],a=stations[j],b=stations[j+1],q=stations[Math.min(stations.length-1,j+2)];
      const dz=b[0]-a[0],t=clamp((z-a[0])/dz);
      const ring=[1,2,3,4].map(k=>(2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*(b[k]-p[k])*dz/(b[0]-p[0])
        +(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*(q[k]-a[k])*dz/(q[0]-a[0]));
      if(j===stations.length-2){
        const arc=Math.sqrt(Math.max(0,1-t*t)),blend=fade(t);
        for(const i of [0,2,3])ring[i]=lerp(ring[i],a[i+1]*arc,blend);
      }
      return ring;
    }
    function bodyAt(z,a){
      const [w,y,d,b]=section(z),h=Math.sin(a),x=Math.cos(a);
      const e=.91-.12*fade((z-.45)/.6),power=(v,r)=>Math.sign(v)*Math.abs(v)**r;
      const chin=Math.exp(-(((z-.960)/.285)**2))*Math.max(0,-h)*fade((1.345-z)/.05);
      const shoulder=Math.exp(-(((z-.345)/.26)**2))*Math.abs(x)**3;
      const flank=Math.exp(-(((z+.44)/.61)**2))*Math.abs(x)**2;
      const fold=flank*(.019*Math.sin(18*z+4.8*h)+.012*Math.sin(32*z+6.4*h));
      return V((w+.053*shoulder+fold)*power(x,e),y+(h>0?d:b)*power(h,.90)-.047*chin,z);
    }
    const brown=col(0x796849),olive=col(0x625e41),sand=col(0xb09465),belly=col(0xc5b99b),dark=col(0x484637);
    function pigment(u,v,p){
      const n=noise(3.2*p.x+8,3*p.y+4,3.4*p.z+13),q=noise(p.x*13,p.y*14+4,p.z*13);
      const coarse=noise(p.x*6+2,5*p.y+5,6*p.z+2),mottled=fade((.52*coarse+.28*q+.2*n-.42)/.25);
      const back=brown.clone().lerp(olive,.35+.3*n).lerp(sand,.47*q+.25*n)
        .lerp(dark,.67*mottled);
      return back.lerp(belly,fade((-.045-p.y)/.32)*(.79+.12*q)).multiplyScalar(.88+.18*q);
    }
    const texSize=192,data=new Uint8Array(texSize*texSize*4);
    for(let y=0;y<texSize;y++)for(let x=0;x<texSize;x++){
      const i=(y*texSize+x)*4,q=hash(x,y,9),a=x*tau/texSize,b=y*tau/texSize;
      const coarse=.50+.19*Math.sin(3*a+2*Math.sin(2*b))+.16*Math.cos(5*b-4*a+.9*Math.cos(3*b))+.13*Math.cos(7*a+4*b);
      const mottled=fade((coarse-.40)/.39),v=227+18*q-59*mottled-17*(q>.94);
      data.set([v+7*mottled,v+2*mottled,v-6*mottled,255],i);
    }
    const tex=new T.DataTexture(data,texSize,texSize,T.RGBAFormat);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,2);tex.generateMipmaps=true;tex.colorSpace=T.SRGBColorSpace;
    tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
    const skinMaterial={map:tex,bumpMap:tex,bumpScale:.0035,roughness:.82};
    const hide=batch(),warts=batch();
    hide.patch(158,100,(u,v)=>bodyAt(lerp(-1.25,1.345,.5-.5*Math.cos(pi*u)),v*tau),pigment);
    function blister(target,p,n,r,h,shade,rows=6,cols=10){
      const a=(Math.abs(n.z)<.83?V(0,0,1):V(0,1,0)).cross(n).normalize(),b=n.clone().cross(a);
      target.patch(rows,cols,(u,v)=>{const ring=r*Math.cos(u*pi/2)*(1+.08*Math.sin(3*tau*v));
        return p.clone().addScaledVector(a,ring*Math.cos(v*tau)).addScaledVector(b,ring*.83*Math.sin(v*tau))
          .addScaledVector(n,h*Math.sin(u*pi/2)-.18*h);},(u,v,pt)=>shade.clone().multiplyScalar(.86+.18*u+.045*Math.cos(tau*v+2)));
    }
    for(let j=0;j<22;j++)for(let k=0;k<23;k++){
      const z=lerp(-1.16,1.20,(j+.2+.61*hash(j,k,1))/22),a=lerp(-.30,pi+.3,(k+.14+.69*hash(k,j,2))/23);
      if(z>.58 && Math.sin(a)<.69)continue;
      const p=bodyAt(z,a),d=bodyAt(z+.001,a).sub(bodyAt(z-.001,a));
      const n=bodyAt(z,a+.001).sub(bodyAt(z,a-.001)).cross(d).normalize();
      const g=hash(k,j,4),r=(.015+.042*g*g)*(z>.66?.60:1);
      const wartTone=pigment(0,0,p).lerp(sand,.10+.21*g);
      blister(warts,p,n,r,r*(.35+.43*hash(k,j,7)),wartTone);
    }
    hide.draw(outer,'skin',0xffffff,skinMaterial);warts.draw(outer,'skin',0xffffff,skinMaterial);
    // Limb bends alternate from hip to knee, heel and folded foot. Digits are continuous tapered sweeps.
    const limbs=batch(),membrane=batch(),limbWarts=batch(),creases=batch();
    const limbPigment=(u,v,p)=>pigment(u,v,V(p.x,p.y+.285+.054*Math.sin(tau*v),p.z));
    for(const s of [-1,1]){
      const shift=s<0?.065:-.045;
      const xyz=(x,y,z)=>[s*x,y,z+shift], vec=(x,y,z)=>V(...xyz(x,y,z));
      sweep(limbs,[[s*.46,-.015,-.68],xyz(.73,-.017,-.56),xyz(.955,-.078,-.345),xyz(1.108,-.194,-.13),
        xyz(1.174,-.247,-.37),xyz(1.205,-.32,-.725),xyz(1.195,-.364,-1.07),xyz(1.244,-.393,-.914),xyz(1.40,-.424,-.59),xyz(1.422,-.432,-.543)],
        [[.095,.102],[.278,.265],[.293,.236],[.139,.116],[.187,.143],[.114,.091],[.051,.047],[.061,.041],[.103,.047],[.052,.020]],78,26,limbPigment);
      sweep(limbs,[[s*.53,.02,.37],xyz(.71,-.02,.39),xyz(.88,-.136,.23),xyz(.957,-.234,.20),
        xyz(.94,-.324,.40),xyz(.99,-.388,.61),xyz(1.035,-.418,.78),xyz(1.041,-.426,.818)],[[.088,.099],[.143,.154],[.145,.119],
        [.111,.095],[.104,.093],[.086,.068],[.10,.044],[.054,.023]],52,18,limbPigment);
      const hindRoots=[],hindTips=[];
      for(let k=0;k<5;k++){
        const d=(k-2)/2,root=vec(1.40+.086*d,-.428,-.59-.042*d);
        const len=[.25,.34,.46,.53,.39][k],angle=.48+.72*d;
        const tip=root.clone().add(V(s*len*Math.sin(angle),-.023,len*Math.cos(angle)));
        const mid=root.clone().lerp(tip,.58).add(V(s*.022,-.017,0));
        sweep(limbs,[root,mid,tip.clone().add(V(-s*.025,0,-.023)),tip],
          [[.042,.033],[.030,.024],[.023,.018],[.002,.002]],19,10,limbPigment);
        hindRoots.push(root);hindTips.push(tip);
      }
      for(let k=0;k<4;k++)membrane.patch(7,7,(u,v)=>{
        const start=hindRoots[k].clone().lerp(hindRoots[k+1],v),end=hindTips[k].clone().lerp(hindTips[k+1],v);
        return start.lerp(end,u*(.32-.15*Math.sin(pi*v))).add(V(0,-.009*Math.sin(pi*v),0));},limbPigment);
      for(let k=0;k<4;k++){
        const d=(k-1.5)/1.5,root=vec(1.034+.073*d,-.423,.785-.026*d),len=[.19,.29,.37,.285][k];
        const angle=.04+.87*d,tip=root.clone().add(V(s*len*Math.sin(angle),-.023,len*Math.cos(angle)));
        sweep(limbs,[root,root.clone().lerp(tip,.5).add(V(s*.012,-.01,0)),tip.clone().add(V(-s*.012,-.002,-.02)),tip],
          [[.032,.025],[.023,.019],[.019,.016],[.002,.002]],16,9,limbPigment);
      }
      for(let k=0;k<27;k++){
        const t=(k+.5)/27,h=hash(k,2,3),p=vec(.71+.34*t+.055*(h-.5),.192-.205*t,-.53+.39*t+.12*(hash(k,5,3)-.5));
        blister(limbWarts,p,V(s*.23,.95,.12).normalize(),.019+.010*h,.013+.007*h,limbPigment(0,0,p),5,8);
      }
      tube(creases,[xyz(.86,-.21,-.36),xyz(.968,-.25,-.39),xyz(1.10,-.28,-.45)], [.004,.012,.002],16,6);
    }
    limbs.draw(outer,'limbs',0xffffff,skinMaterial);membrane.draw(outer,'limbs',0xffffff,skinMaterial);
    limbWarts.draw(outer,'limbs',0xffffff,skinMaterial);creases.draw(outer,'limbs',0x665741);
    const eyes=batch(),lids=batch(),glands=batch(),glandPores=batch(),drums=batch(),lip=batch(),nostrils=batch();
    for(const sign of [-1,1]){
      const n=V(sign*.67,.235,.704).normalize(),h=V(sign*.724,0,-.69).normalize();
      const v=n.clone().cross(h);if(v.y<0)v.negate();v.normalize();
      const p=V(sign*.470,.402,.919);
      const at=(x,y,d)=>p.clone().addScaledVector(h,x).addScaledVector(v,y).addScaledVector(n,d);
      const basis=(x,y,z)=>[h.clone().multiplyScalar(x),v.clone().multiplyScalar(y),n.clone().multiplyScalar(z)];
      // Keep the pigmented orbital mound below the cornea even at the
      // lower lid. Both lid rims and the cornea now share a single edge.
      oval(lids,at(0,-.008,-.074),...basis(.195,.165,.129),28,50,pigment);
      eyes.patch(48,120,(u,w)=>{const a=w*tau,r=Math.sin(u*pi/2);
        return at(.146*r*Math.cos(a),.104*r*Math.sin(a),.080-.040*r*r);},(u,w)=>{
        const a=w*tau,r=Math.sin(u*pi/2),x=r*Math.cos(a),y=r*Math.sin(a);
        const f=.42+.20*Math.sin(a*29+u*6)+.14*Math.sin(a*49-2*u)+.12*Math.cos(3*u+a*11);
        const iris=col(0x703f24).lerp(col(0xe79446),clamp(f+.14*u)).lerp(col(0x493426),fade((u-.78)/.22));
        const pupil=Math.hypot(y,.035*Math.abs(x)**2)/(.202*Math.max(.005,1-(x/.77)**2)**.52);
        return iris.lerp(col(0x1a1b16),1-fade((pupil-.80)/.35));});
      const brow=(t,upper)=>{const a=t*pi;return at(.146*Math.cos(a),(.104*Math.sin(a))*(upper?1:-1),.040);};
      for(const up of [true,false]){
        const arc=Array.from({length:11},(_,i)=>brow(i/10,up));
        tube(lids,arc,up?[.006,.016,.019,.016,.006]:[.005,.009,.010,.009,.005],48,12,pigment);
        lids.patch(48,10,(t,f)=>{
          const a=t*pi,w=Math.sin(a),reach=(up?.046:.037)*f*w;
          return at((.146+.021*f)*Math.cos(a),(.104*w+reach)*(up?1:-1),
            .040+.007*Math.sin(pi*f)*w-.060*f**1.48);
        },pigment);
      }
      const surfaceSide=(z,a)=>bodyAt(z,sign>0?a:pi-a);
      // The ridge from the upper lid sweeps forward into the snout. A wide
      // base keeps this fold continuous with the cheek on oblique views.
      lids.patch(45,13,(u,v)=>{
        const z=lerp(.89,1.205,u),a=.94-.14*u+(2*v-1)*(.25-.095*u),base=surfaceSide(z,a);
        const n=V(sign*Math.cos(a),Math.sin(a),.22+.24*u).normalize();
        const orbit=fade((z-.963)/.091);
        return base.addScaledVector(n,.032*orbit*Math.sin(pi*v)**1.5*Math.sin(pi*u)**.58);
      },pigment);
      function earGland(t,w){
        const z=lerp(.735,.195,t),a=.62+.115*Math.cos(pi*t),base=surfaceSide(z,a);
        const sideV=surfaceSide(z,a+.002).sub(surfaceSide(z,a-.002)).normalize();
        const along=surfaceSide(z+.002,a).sub(surfaceSide(z-.002,a));
        const normal=sideV.clone().cross(along).multiplyScalar(sign).normalize();
        const f=Math.sin(pi*t)**.62,width=.142*f*(1-.22*t),groove=.006*Math.sin(19*t+5*w)*f;
        return base.addScaledVector(sideV,width*Math.cos(tau*w)).addScaledVector(normal,(.103+groove)*f*Math.sin(tau*w)-.011*f);
      }
      glands.patch(41,30,earGland,(u,w,pt)=>pigment(u,w,pt).lerp(sand,.26+.14*Math.sin(pi*u)));
      for(let k=0;k<36;k++){
        const u=.08+.84*hash(k,sign,2),w=.09+.30*hash(sign,k,3),base=earGland(u,w);
        const tangent=earGland(u+.001,w).sub(earGland(u-.001,w)).normalize(),across=earGland(u,w+.001).sub(earGland(u,w-.001)).normalize();
        const normal=tangent.clone().cross(across).normalize();
        if(normal.x*sign<0)normal.negate();
        blister(glandPores,base,normal,.009+.004*hash(k,4,7),.004,col(0x766546),4,7);
      }
      const drum=surfaceSide(.72,.072),dn=V(sign*.947,.10,.24).normalize(),dh=V(sign*.242,0,-.968).normalize(),dv=dn.clone().cross(dh);
      if(dv.y<0)dv.negate();
      drums.patch(18,48,(u,w)=>{
        const a=tau*w,r=u,xx=.098*r*Math.cos(a),yy=.075*r*Math.sin(a);
        return drum.clone().addScaledVector(dh,xx).addScaledVector(dv,yy)
          .addScaledVector(dn,.001+.004*(1-r*r)+.005*Math.exp(-(((r-.86)/.12)**2)));
      },(u,w,pt)=>pigment(u,w,pt).lerp(col(0x746349),.33+.21*Math.exp(-(((u-.85)/.12)**2))));
      const nose=surfaceSide(1.192,.77),nn=V(sign*.54,.52,.65).normalize(),nh=V(sign*.772,0,-.635).normalize();
      oval(nostrils,nose.clone().addScaledVector(nn,.008),nh.clone().multiplyScalar(.036),V(0,.013,0),
        nn.clone().multiplyScalar(.012),10,16);
    }
    const mouthEdge=Array.from({length:73},(_,i)=>{
      const q=(i-36)/36,t=1-q*q,z=lerp(.685,1.345,t),a=-.235-.08*Math.sin(t*pi)+.14*t;
      const p=bodyAt(z,q>0?a:pi-a);
      p.z+=.0018*t;
      return p;
    });
    tube(lip,mouthEdge,[.0006,.005,.006,.006,.005,.0006],120,10);
    eyes.draw(outer,'eyes',0xffffff,{roughness:.23});
    lids.draw(outer,'eyes',0xffffff,skinMaterial);glands.draw(outer,'parotoids',0xffffff,skinMaterial);
    glandPores.draw(outer,'parotoids',0xffffff,skinMaterial);drums.draw(outer,'tympana',0xffffff);
    lip.draw(outer,'mouth',0x554537);nostrils.draw(outer,'skin',0x584c3c);

    const pharynx=batch(),tongue=batch(),lungs=batch(),ridges=batch(),heart=batch(),arches=batch();
    const hepatic=batch(),bile=batch(),stomach=batch(),bowel=batch(),renal=batch(),ureters=batch(),bladder=batch(),cloaca=batch(),brain=batch();
    // The tongue attaches anteriorly and its free posterior edge rests on the floor of the mouth.
    tongue.patch(28,34,(u,v)=>{
      const a=v*tau,f=Math.sin(pi*u)**.55,z=1.16-.48*u;
      return V(.246*f*(.76+.29*u)*Math.cos(a),.067+.045*f*Math.sin(a)-.017*Math.cos(pi*u),z);
    },(u,v,p)=>col(0xb97472).lerp(col(0xca8a81),.26+.24*noise(24*p.x,15*p.y,21*p.z)));
    sweep(pharynx,[[0,.13,.85],[0,.147,.73],[.036,.149,.58],[.15,.115,.40],[.281,.087,.288]],
      [[.135,.044],[.205,.066],[.153,.066],[.105,.067],[.092,.074]],39,19);
    tongue.draw(inner,'mouth',0xffffff);pharynx.draw(inner,'mouth',0xc29485);
    tube(lungs,[[0,.104,.637],[0,.087,.518],[0,.108,.42]],[.052,.060,.055],20,12);
    for(const s of [-1,1]){
      const c=t=>V(s*(.337+.119*Math.sin(pi*t)),.143+.032*Math.sin(pi*t),.386-.847*t);
      const lungPoint=(t,a)=>{
        const f=Math.sin(pi*t)**.68, w=.151*f*(1+.13*Math.cos(2*a)),g=1+.018*Math.cos(8*a+3*t);
        return c(t).add(V(w*Math.cos(a)*g,.18*f*Math.sin(a)*g,0));};
      lungs.patch(42,38,(u,v)=>lungPoint(u,tau*v));
      sweep(lungs,[[0,.108,.42],[s*.133,.109,.406],[s*.25,.135,.378],[s*.355,.148,.34]],
        [[.042,.041],[.039,.036],[.036,.034],[.028,.026]],24,12);
      // Represent selected internal septa by a connected network immediately inside the sac wall.
      for(let j=0;j<8;j++)for(let k=0;k<9;k++){
        const u=.075+.098*j,a=tau*(k+.5*(j%2))/9;
        for(const sign of [-1,1]){
          const points=Array.from({length:5},(_,n)=>{const v=n/4,t=u+.098*v,p=lungPoint(t,a+sign*.5*v*tau/9);
            return c(t).lerp(p,.973);});
          tube(ridges,points,[.004,.0055,.004],7,5);
        }
      }
    }
    lungs.draw(inner,'lungs',0xb98c90,{transparent:true,opacity:.48,depthWrite:false,roughness:.42});
    ridges.draw(inner,'lungs',0xa46f77);
    for(const s of [-1,1]){
      oval(heart,V(s*.111,.079,.424),V(.103,0,0),V(s*.012,.081,.008),V(0,.005,.106),18,27,
        (u,v)=>col(s>0?0x98616c:0xa5666b).lerp(col(0xc78582),.2+.12*Math.cos(tau*v*6)*Math.sin(pi*u)));
      for(let j=0;j<3;j++)tube(arches,[[.006,.051,.477],[s*.096,.08,.486],[s*.194,.105,.47+.045*j],[s*(.245+.039*j),.15,.463+.06*j]],
        [.024,.024,.020,.012],23,8);
    }
    sweep(heart,[[0,.04,.412],[-.008,.003,.356],[.001,-.015,.29],[.023,-.016,.226]],
      [[.090,.074],[.139,.106],[.083,.072],[.004,.004]],29,26,(u,v)=>col(0xa34c55).lerp(col(0xc47775),.17+.17*Math.cos(8*tau*v)*Math.sin(pi*u)));
    tube(arches,[[.04,-.046,.328],[.071,-.026,.36],[.067,.021,.432],[.006,.051,.477]],[.035,.047,.040,.033],25,13);
    heart.draw(inner,'heart',0xffffff);arches.draw(inner,'heart',0xb36a68);
    const liverLobes=[
      [[-.13,-.05,.255],[-.24,-.082,.153],[-.34,-.116,-.034],[-.425,-.115,-.286]],
      [[.009,-.073,.243],[.049,-.145,.099],[.05,-.178,-.072],[.04,-.19,-.226]],
      [[.095,-.062,.235],[.197,-.101,.154],[.286,-.118,.001],[.324,-.124,-.18]]];
    for(let j=0;j<liverLobes.length;j++)sweep(hepatic,liverLobes[j],[[.06,.036],[.176,.089],[.165,.081],[.007,.008]],35,23,
      (u,v,p)=>col(0x864b47).lerp(col(0xae6861),.30+.24*noise(p.x*16,p.y*13,p.z*13)));
    sweep(bile,[[-.085,-.126,.08],[-.09,-.142,.01],[-.084,-.13,-.07],[-.065,-.113,-.10]],
      [[.005,.005],[.055,.042],[.045,.036],[.015,.013]],23,15);
    tube(bile,[[-.065,-.113,-.10],[.002,-.075,-.115],[.080,-.051,-.029],[.14,-.044,.016]],[.013,.012,.009,.009],25,8);
    hepatic.draw(inner,'liver',0xffffff);bile.draw(inner,'liver',0x7b9052);
    sweep(stomach,[[.281,.087,.288],[.349,.048,.160],[.405,.012,-.024],[.426,-.028,-.227],
      [.370,-.046,-.356],[.259,-.047,-.372],[.185,-.049,-.288]],[[.092,.074],[.133,.109],[.150,.116],[.140,.104],
      [.094,.075],[.061,.051],[.044,.041]],59,22,(u,v,p)=>col(0xb88475).lerp(col(0xd8aa95),.33+.22*Math.cos(v*tau*8)*Math.sin(pi*u)));
    stomach.draw(inner,'stomach',0xffffff);
    const loops=[[.185,-.049,-.288],[.134,-.050,-.136],[.14,-.044,.016],[.068,-.039,.073],[-.037,-.046,-.028],
      [-.167,-.074,-.134],[-.242,-.10,-.228],[-.183,-.15,-.339],[-.056,-.170,-.324],[.10,-.159,-.233],
      [.220,-.161,-.261],[.245,-.162,-.389],[.139,-.16,-.471],[-.013,-.153,-.442],[-.15,-.127,-.474],
      [-.189,-.105,-.581],[-.118,-.091,-.657],[-.025,-.058,-.708],[0,-.055,-.818],[.004,-.068,-.928]];
    tube(bowel,loops,[.043,.048,.050,.049,.045,.048,.054,.059,.066,.080,.083,.061],125,15);
    bowel.draw(inner,'gut',0xcf9c82);
    for(const s of [-1,1]){
      sweep(renal,[[s*.215,.281,.013],[s*.231,.281,-.165],[s*.221,.271,-.36],[s*.189,.228,-.55],[s*.15,.170,-.708]],
        [[.008,.007],[.078,.032],[.090,.038],[.069,.028],[.006,.006]],38,24,
        (u,v,p)=>col(0x794b49).lerp(col(0xa36c5a),.32+.16*Math.cos(15*pi*u+2*Math.sin(tau*v))+.12*noise(12*p.x,9*p.y,18*p.z)));
      tube(ureters,[[s*.270,.269,-.22],[s*.262,.246,-.432],[s*.205,.181,-.63],[s*.132,.10,-.765],[s*.041,-.021,-.902],[s*.016,-.064,-.945]],
        [.009,.013,.015,.015,.014,.010],33,8);
      sweep(bladder,[[s*.055,-.135,-.879],[s*.123,-.178,-.743],[s*.168,-.209,-.617],[s*.176,-.211,-.510]],
        [[.030,.022],[.118,.041],[.137,.045],[.004,.003]],31,20);
    }
    renal.draw(inner,'kidneys',0xffffff);ureters.draw(inner,'kidneys',0xc29f89);
    sweep(cloaca,[[.004,-.068,-.91],[.002,-.075,-.972],[0,-.106,-1.064],[0,-.155,-1.176]],
      [[.050,.043],[.061,.049],[.051,.038],[.021,.014]],26,13);
    tube(cloaca,[[0,-.075,-.952],[0,-.117,-.917],[0,-.147,-.87]],[.036,.041,.044],17,10);
    bladder.draw(inner,'bladder',0xdac9a2,{transparent:true,opacity:.61,depthWrite:false});cloaca.draw(inner,'bladder',0xb58d78);
    for(const s of [-1,1]){
      sweep(brain,[[s*.039,.305,.988],[s*.05,.301,.929],[s*.066,.304,.832],[s*.062,.302,.755]],
        [[.013,.015],[.041,.035],[.049,.041],[.026,.025]],20,12);
      oval(brain,V(s*.064,.291,.712),V(.057,0,0),V(0,.045,0),V(0,0,.071),13,18);
    }
    sweep(brain,[[0,.287,.704],[0,.277,.634],[0,.268,.55],[0,.273,.457],[0,.365,.16],[0,.424,-.175],[0,.398,-.45],[0,.297,-.79]],
      [[.044,.035],[.068,.040],[.046,.029],[.027,.024],[.026,.021],[.023,.018],[.014,.014],[.004,.004]],56,13);
    brain.draw(inner,'brain',0xd9bf94);
    return {outer,inner,center:[0,.03,0],radius:2.12};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.toad={name:'普通蟾蜍',english:'Common toad',latin:'Bufo bufo',category:'两栖动物 · 蟾蜍科',
    habitat:'欧洲多地的林地、草地和花园，成体多在陆地活动，繁殖季迁往池塘等水体。',
    summary:'从铜色眼睛向后可以找到成对的耳后腺。沿屈折的后肢辨认膝、踝和五趾，再到腹腔观察肺、心脏及通向泄殖腔的消化与泌尿通路。',
    note:'表现典型成体的静止姿态。外观依据普通蟾蜍物种资料，内脏依据无尾类共有解剖关系示意。疣粒、肺壁纹理及小血管的数量经过简化，器官颜色用于辨认。',
    sources:[{"title":"The Leavey Lab · 普通蟾蜍骨盆与后肢增强 CT 分割","url":"https://sketchfab.com/3d-models/bufo-bufo-dicect-frog-83d831417db843a1980d13e2f4680ec8"},{title:'Froglife · 普通蟾蜍的鉴别与生活史',url:'https://www.froglife.org/who-we-are/common-toad-2/'},
      {title:'荷兰自然生物多样性中心 · 普通蟾蜍的眼、鼓膜与皮肤',url:'https://reptiles-and-amphibians.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=98975'},
      {title:'NCERT 生物学教材 · 无尾两栖类的体腔器官及消化道',url:'https://ncert.nic.in/textbook/pdf/kebo107.pdf'},
      {title:'Journal of Morphology · 无尾类泄殖腔与膀胱的连通',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7898512/'}],
    view:{azimuth:.58,elevation:.35},parts,build};
})();
