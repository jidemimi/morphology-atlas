/* Octopus vulgaris. Original surfaces, articulated arms and folded gill lamellae. */
(() => {
  'use strict';
  const parts=[
    ['renal','肾囊、肾附肢与排泄孔','Renal sacs, appendages and openings','排泄','肾组织紧邻回心血管与鳃心，两侧肾囊通过肾乳头开入外套腔。','肾附肢及鳃心附肢参与形成和调节尿液，尿液经肾囊的开口进入外套腔。','在鳃轴靠中央的一侧找到半透明的小囊，囊内的分枝代表肾附肢；沿囊体向前追至排泄孔。'],
    ['tract','嗉囊、胃与肠','Crop, stomach and intestine','消化','食管从口球进入头部，向后接嗉囊、胃；肠折回至外套腔内的肛门。','嗉囊暂存食物，胃参与机械处理，肠将残余物送至靠近漏斗的肛门。','从腕冠中央的口出发，追踪长食管，辨认偏侧膨大的嗉囊及后方较厚的胃，再沿折返肠寻找墨管汇入点。'],
    ['caecum','盲囊与消化腺导管','Caecum and digestive gland ducts','消化','胃旁的卷曲盲囊与胃、肠和消化腺导管相连。','盲囊及其内部褶片参与食物分选和消化，消化腺经导管与消化道相通。','从内脏背侧寻找卷曲的浅金色小囊，沿细管追到赭色消化腺。'],
    ['mantle','外套膜','Mantle','体壁与运动','位于头部后方，呈可收缩的肌肉囊状。','外套膜主动收缩，把外套腔内的水向漏斗推出。皮肤色素细胞和可隆起的乳突使体色和质感可变。','从斜侧面区分后方的外套膜、眼部所在的头和前方的腕冠。'],
    ['arms','腕与腕间膜','Arms and web','运动与摄食','八条腕环绕口，近端由薄的腕间膜连接。','腕由多方向肌纤维支撑，可弯曲、扭转和承托身体。','沿任一条腕从腕根走到卷曲的腕尖，观察腕间膜在相邻两腕之间的凹缘。'],
    ['suckers','吸盘','Suckers','感觉与摄食','沿每条腕的口侧呈两纵列，靠近腕尖逐渐变小。','吸盘贴附物体并感知其表面与化学特征，参与探查和操持食物。','翻转到口面，或观察向上卷起的腕尖，可见浅色吸盘唇和中央凹陷。'],
    ['beak','口与喙','Mouth and beak','摄食','口在腕冠中央，两片角质喙位于口内。','腕把猎物送向口，喙咬取食物。','翻到腕的口侧，看八条腕环绕的口唇；只露出喙的尖端。'],
    ['eyes','眼','Eyes','感觉','头部的左右两侧各有一只眼。','眼参与观察环境、定位猎物和避开捕食者。','转到侧面，眼周皮褶围绕琥珀色虹膜，中央暗色狭缝是瞳孔。'],
    ['funnel','漏斗','Funnel','呼吸与运动','位于头部腹侧、靠近外套膜开口，出口可改变方向。','外套腔内的水经此排出，形成推进水流。','寻找向侧前方弯曲的短管，从末端看进其开口。'],
    ['gills','鳃','Gills','呼吸','外套腔两侧各有一鳃，鳃叶着生在较粗的轴上。','海水经外套腔流过鳃，与血液交换气体。','从一侧的鳃轴向两旁查看成列的薄鳃叶，再寻找另一侧的配对结构。'],
    ['hearts','鳃心与体心','Branchial and systemic hearts','循环','两枚鳃心邻近两侧鳃基部，单一体心位于内脏团内。','鳃心将缺氧血送往鳃，体心将经鳃充氧的血输往全身。','比较两个侧方的小鳃心和中央的体心，并沿示意血管观察它们同鳃的关系。'],
    ['digestive','消化腺','Digestive gland','消化','位于外套膜内，是内脏团中较大的实质性器官。','分泌消化相关物质，并参与营养吸收、加工和储存。','从剖面查看赭黄色腺体和其腹侧的深色细长墨囊。'],
    ['ink','墨囊','Ink sac','防御','墨囊贴近消化腺，墨管通向直肠末部。','储存墨汁，释放时墨汁可随外套腔水流从漏斗喷出。','沿深褐色囊体追踪变细的墨管，观察它与漏斗所在一侧的空间关系。']
  ].map(([id,name,english,system,location,role,observe])=>({id,name,english,system,location,role,observe}));
  function build(T) {
    const outer=new T.Group(),inner=new T.Group(),tau=2*Math.PI;
    const V=(x,y,z)=>new T.Vector3(x,y,z);
    const color=x=>new T.Color(x),mix=(a,b,t)=>a+(b-a)*t;
    function soft(t) {t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
    function hash(x,y,z) { const n=Math.sin(x*47.31+y*73.37+z*31.73)*43258.79;return n-Math.floor(n); }
    function noise(x,y,z) {
      const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
      const a=soft(x-i),b=soft(y-j),c=soft(z-k);
      const plane=l=>mix(mix(hash(i,j,l),hash(i+1,j,l),a),mix(hash(i,j+1,l),hash(i+1,j+1,l),a),b);
      return mix(plane(k),plane(k+1),c);
    }
    const curve=points=>new T.CatmullRomCurve3(points.map(p=>Array.isArray(p)?V(...p):p));
    function batch() {
      const xyz=[],indices=[],colors=[],uv=[];
      function surface(rows,cols,fn,tint) {
        const start=xyz.length/3;
        for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
          const u=i/rows,v=j/cols,p=fn(u,v);xyz.push(p.x,p.y,p.z);uv.push(u,v);
          if(tint){const c=tint(u,v,p);colors.push(c.r,c.g,c.b);}
        }
        for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
          const a=start+i*(cols+1)+j,b=a+cols+1;indices.push(a,a+1,b,b,a+1,b+1);
        }
      }
      function tube(path,width,steps=24,sides=9){
        const frames=[];let n;
        for(let i=0;i<=steps;i++){
          const t=i/steps,d=path(Math.min(1,t+.0002)).sub(path(Math.max(0,t-.0002))).normalize();
          const ref=n||(Math.abs(d.y)<.87?V(0,1,0):V(1,0,0));
          n=ref.clone().addScaledVector(d,-ref.dot(d)).normalize();
          frames.push([path(t),n,d.clone().cross(n)]);
        }
        surface(steps,sides,(t,v)=>{const [p,a,b]=frames[Math.round(t*steps)],w=width(t);
          return p.clone().addScaledVector(a,w*Math.cos(tau*v)).addScaledVector(b,w*Math.sin(tau*v));});
      }
      function draw(parent,part,hex,opts={}){
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
        g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
        const material=new T.MeshStandardMaterial({color:hex,roughness:.57,side:T.DoubleSide,vertexColors:!!colors.length,...opts});
        const mesh=new T.Mesh(g,material);mesh.name=part;mesh.userData.part=part;parent.add(mesh);return mesh;
      }
      return {surface,tube,draw};
    }
    function ellipsoid(target,p,a,b,c,rows=18,cols=26,tint){
      target.surface(rows,cols,(u,v)=>{const phi=.0001+u*(Math.PI-.0002),s=Math.sin(phi);
        return p.clone().addScaledVector(a,s*Math.cos(v*tau)).addScaledVector(b,Math.cos(phi)).addScaledVector(c,s*Math.sin(v*tau));},tint);
    }

    const rust=color('#794838'),copper=color('#ab7657'),moss=color('#624f40'),sand=color('#d2ad86');
    function skin(u,v,p){
      const coarse=noise(4*p.x+3,4*p.y-4,4*p.z+1), detail=noise(15*p.x+12,15*p.y,15*p.z);
      const field=noise(2.7*p.x+detail*.53,3.2*p.y-.51,2.9*p.z+1.6);
      return rust.clone().lerp(moss,.62*soft((coarse-.31)/.41)).lerp(copper,.69*detail)
        .lerp(sand,.72*soft((field+.26*detail-.57)/.32));
    }
    const pixels=new Uint8Array(256*128*4);
    for(let y=0;y<128;y++)for(let x=0;x<256;x++){
      const b=tau*y/128,n=noise(x*.089,5.2*Math.sin(b),5.2*Math.cos(b));
      const pigment=hash(x,y,17),cluster=soft((n-.32)/.38);
      const m=.96-.112*n-.14*cluster*soft((pigment-.62)/.34)-.045*hash(x>>1,y>>1,3);
      const k=(y*256+x)*4;
      pixels.set([Math.round(255*m),Math.round(254*m),Math.round(250*m),255],k);
    }
    const epidermis=new T.DataTexture(pixels,256,128,T.RGBAFormat);
    epidermis.wrapT=T.RepeatWrapping;epidermis.magFilter=T.LinearFilter;
    epidermis.minFilter=T.LinearMipmapLinearFilter;epidermis.generateMipmaps=true;epidermis.needsUpdate=true;
    const skinMaterial={map:epidermis,bumpMap:epidermis,bumpScale:.006,roughness:.52};
    const mantle=batch(),head=batch(),web=batch(),arms=batch(),cups=batch();
    function mantlePoint(t,v){
      const a=v*tau,s=Math.sin(Math.PI*t),terminal=(1-t)**.48;
      const w=.541*Math.sqrt(Math.max(0,1-((t-.39)/.61)**2));
      const yy=.21+.83*t,zz=-.15-.82*t+.041*Math.sin(t*Math.PI);
      const bump=.026*(noise(7*Math.cos(a)+3,12*t,7*Math.sin(a))-.45)
        +.009*Math.cos(a*12+t*20)*s;
      const shoulder=.055*Math.sin(Math.PI*t)**.8*(.8+.2*Math.cos(a*2));
      return V((w+shoulder+bump*terminal)*Math.cos(a),yy+.048*s*Math.cos(a*2+.5)+.085*w*Math.sin(a),
        zz+(.86*w+shoulder+bump*terminal)*Math.sin(a));
    }
    mantle.surface(62,88,mantlePoint,skin);
    head.surface(45,80,(t,v)=>{
      const a=v*tau,w=(.40+.13*Math.sin(Math.PI*t))*(1-.32*t);
      return V(w*Math.cos(a),-.17+.62*t+.024*Math.cos(a*2)*Math.sin(Math.PI*t),
        .104-.18*t+.79*w*Math.sin(a));
    },skin);
    for(let i=0;i<79;i++){
      const t=.06+.83*hash(i,11,3),a=hash(i,6,5),p=mantlePoint(t,a);
      const e=mantlePoint(t,a+.0001).sub(p).normalize(),f=mantlePoint(t+.0001,a).sub(p).normalize();
      const normal=f.clone().cross(e).normalize(),rad=.013+.021*hash(i,4,7),height=.012+.020*hash(i,7,1);
      mantle.surface(5,8,(u,v)=>p.clone().addScaledVector(e,rad*(1-u)**.73*Math.cos(v*tau))
        .addScaledVector(f,rad*(1-u)**.73*Math.sin(v*tau)).addScaledVector(normal,height*u-.003),skin);
    }
    mantle.draw(outer,'mantle',0xffffff,skinMaterial);head.draw(outer,'mantle',0xffffff,skinMaterial);
    const layouts=[
      [[1.11,.05,-.36],[1.53,-.06,-.39],[1.92,-.23,-.33],[2.11,-.39,-.24],[2.20,-.56,-.19]],
      [[1.10,-.12,-.36],[1.59,.06,-.32],[1.88,.29,-.12],[1.89,.44,.12],[1.71,.43,.18]],
      [[1.11,.19,-.36],[1.53,.25,-.39],[1.95,.07,-.41],[2.13,-.16,-.35],[2.09,-.30,-.26]],
      [[1.08,.08,-.38],[1.34,-.16,-.37],[1.58,-.32,-.21],[1.67,-.25,-.02],[1.53,-.13,-.02]],
      [[1.08,-.09,-.37],[1.5,-.21,-.33],[1.84,-.14,-.15],[1.91,.08,-.05],[1.77,.18,-.09]],
      [[1.09,.16,-.4],[1.53,.30,-.38],[1.74,.27,-.20],[1.64,.17,.005],[1.50,.11,-.04]],
      [[1.10,-.12,-.39],[1.52,-.25,-.37],[1.90,-.40,-.32],[2.10,-.56,-.24],[2.20,-.76,-.15]],
      [[1.07,-.05,-.34],[1.38,.10,-.32],[1.44,.27,-.085],[1.34,.28,.13],[1.22,.14,.085]]
    ];
    const angles=[.18,.91,1.70,2.52,3.29,4.06,4.84,5.55];
    // Exterior rim, orifice and acetabular roof profile in units of sucker radius.
    const suckerProfile=[[.60,-.22],[.92,.08],[1,.35],[.88,.46],[.59,.25],
      [.32,.06],[.24,-.06],[.33,-.25],[.47,-.40],[.35,-.49],[.16,-.28],[0,-.21]];
    const toWorld=(a,r,l,y)=>V(Math.sin(a)*r+Math.cos(a)*l,y,.04+Math.cos(a)*r-Math.sin(a)*l);
    const tracks=layouts.map((p,i)=>curve([[.16,0,-.035],[.41,.015*Math.sin(2*i),-.13],
      [.72,-.052*Math.cos(i),-.28],...p].map(([r,l,y])=>toWorld(angles[i],r,l,y))));
    // Transport an oral normal continuously around bent tips. Re-projecting
    // world down at every cross section flips the suckers at steep bends.
    const oralFrames=tracks.map(track=>{
      let down=V(0,-1,0);
      return Array.from({length:125},(_,j)=>{
        const d=track.getTangentAt(j/124);
        down=down.clone().addScaledVector(d,-down.dot(d)).normalize();
        return down;
      });
    });
    function armFrame(i,t) {
      const track=tracks[i],p=track.getPointAt(t),d=track.getTangentAt(t).normalize();
      const j=Math.min(123,Math.floor(124*t));
      const down=oralFrames[i][j].clone().lerp(oralFrames[i][j+1],124*t-j);
      down.addScaledVector(d,-down.dot(d)).normalize();
      const transverse=d.clone().cross(down).normalize();
      const twist=(i%2 ? 1 : -1)*(.14+.92*t+1.1*t**2*(.34+.66*Math.sin(i*2.18)**2));
      const face=down.clone().multiplyScalar(Math.cos(twist)).addScaledVector(transverse,Math.sin(twist));
      const side=d.clone().cross(face).normalize();
      return {p,d,face,side,w:.195*(1-t)**.74+.006};
    }
    for(let i=0;i<8;i++){
      const frames=Array.from({length:84},(_,j)=>armFrame(i,j/83));
      arms.surface(83,25,(t,v)=>{
        const f=frames[Math.round(t*83)],a=v*tau,oral=Math.cos(a);
        return f.p.clone().addScaledVector(f.face,f.w*oral*(oral>0?.69:.90))
          .addScaledVector(f.side,f.w*Math.sin(a)*(1+.085*oral));
      },(u,v,p)=>{const c=skin(u,v,p);return c.lerp(sand,.52*soft((Math.cos(v*tau)-.12)/.76));});
      // Each interbrachial web follows two differently posed muscles to its rim.
      // Sampling by length keeps the left and right insertions on their own arms.
      const adjacent=(i+1)%8,rows=26;
      const edges=[i,adjacent].map(k=>Array.from({length:rows+1},(_,j)=>{
        const distance=(.80+.09*Math.sin(k*1.3))*j/rows;
        const f=armFrame(k,distance/tracks[k].getLength());
        return f.p.clone().addScaledVector(f.face,-.61*f.w);
      }));
      web.surface(rows,24,(u,v)=>{
        const j=Math.round(u*rows),middle=Math.sin(Math.PI*v),p=edges[0][j].clone().lerp(edges[1][j],v);
        const fold=.024*Math.sin(3*Math.PI*v+.8*Math.sin(i))*middle*u;
        p.x*=1-.23*u*middle;p.z=.04+(p.z-.04)*(1-.23*u*middle);
        p.y+=fold-.068*middle*u;return p;
      },skin);
      for(let row=0;row<2;row++)for(let j=0;j<23;j++){
        const t=.12+.85*(1-(1-(j+.30*row)/23)**1.31),f=armFrame(i,t);
        const offset=(row?1:-1)*.40*f.w;
        const normal=f.face.clone().addScaledVector(f.side,(row?1:-1)*.30).normalize();
        const pos=f.p.clone().addScaledVector(f.face,.63*f.w).addScaledVector(f.side,offset);
        const across=f.d.clone().cross(normal).normalize();
        const spacing=.85*1.31/23*tracks[i].getLength()*(1-(j+.30*row)/23)**.31;
        const radius=Math.min(f.w*(.31+.055*Math.sin(Math.PI*t)),.446*spacing);
        cups.surface(suckerProfile.length-1,13,(u,v)=>{
          const [width,height]=suckerProfile[Math.round(u*(suckerProfile.length-1))];
          const r=radius*width,h=radius*height;
          return pos.clone().addScaledVector(across,r*Math.cos(v*tau)).addScaledVector(f.d,r*1.07*Math.sin(v*tau)).addScaledVector(normal,h);
        },(u,v,p)=>color(u<.18?'#9f7961':u<.46?'#d7b9a1':u<.90?'#825b50':'#ab846a').lerp(sand,.16*noise(15*p.x,16*p.y,15*p.z)));
      }
    }
    web.surface(13,64,(u,v)=>{
      const a=v*tau,r=.078+.24*u;return toWorld(a,r,0,-.182+.022*Math.cos(8*a)*u+.015*Math.sin(Math.PI*u));
    },(u,v,p)=>skin(u,v,p).lerp(sand,.47));
    web.draw(outer,'arms',0xffffff,skinMaterial);arms.draw(outer,'arms',0xffffff,skinMaterial);cups.draw(outer,'suckers',0xffffff);
    const beak=batch(),mouthRim=batch();
    mouthRim.tube(t=>toWorld(t*tau,.079,0,-.183),()=>.018,50,9);
    for(const sign of [-1,1])beak.surface(12,16,(u,v)=>{
      const b=tau*v,w=.056*(1-u)**.66;
      return V(w*Math.cos(b),-.165-.074*u, .038+sign*(.026-.036*u)+.47*w*Math.sin(b));
    });
    mouthRim.draw(outer,'beak',0x9b6857);beak.draw(outer,'beak',0x4b322b);
    const eyes=batch(),pupils=batch(),brows=batch(),orbitalPapillae=batch();
    for(const sign of [-1,1]){
      const n=V(sign*.73,.21,.65).normalize(),h=V(.65*sign,0,-.73).normalize(),v=n.clone().cross(h).normalize();
      if(v.y<0)v.negate();const center=V(sign*.318,.308,.221);
      ellipsoid(eyes,center,h.clone().multiplyScalar(.116),v.clone().multiplyScalar(.088),n.clone().multiplyScalar(.056),19,34,
        (u,w,p)=>color('#866b40').lerp(color('#bd9d5e'),.23+.38*noise(p.x*70,p.y*65,p.z*70)));
      ellipsoid(pupils,center.clone().addScaledVector(n,.052),h.clone().multiplyScalar(.079),v.clone().multiplyScalar(.018),n.clone().multiplyScalar(.009),11,26);
      // Wet lid edges lie on the curved globe. The wide outer folds turn into
      // the head, leaving a tapering aperture around the horizontal pupil.
      brows.surface(15,52,(t,w)=>{
        const a=tau*w,sa=Math.sin(a),ca=Math.cos(a);
        const ix=.097*ca,iy=(sa>0?.044:.038)*sa*Math.abs(sa)**.28;
        const front=.056*Math.sqrt(Math.max(0,1-(ix/.116)**2-(iy/.088)**2));
        const x=mix(ix,.177*ca,t),y=mix(iy,.141*sa,t);
        const depth=mix(front+.002,-.090,soft(t))+.006*Math.sin(Math.PI*t);
        return center.clone().addScaledVector(h,x).addScaledVector(v,y).addScaledVector(n,depth);
      },(t,w,p)=>skin(t,w,p).lerp(color('#725549'),.26*(1-t)));
      const base=center.clone().addScaledVector(v,.078).addScaledVector(n,-.035);
      orbitalPapillae.surface(15,24,(t,w)=>{
        const a=tau*w,rad=.082*(1-t)**.77*(1+.24*Math.sin(3*a+.6)*Math.sin(Math.PI*t));
        return base.clone().addScaledVector(h,rad*Math.cos(a)-.038*t*t)
          .addScaledVector(n,.61*rad*Math.sin(a)-.026*t).addScaledVector(v,.101*t);
      },skin);
    }
    eyes.draw(outer,'eyes',0xffffff,{roughness:.26});pupils.draw(outer,'eyes',0x251b17,{roughness:.22});
    brows.draw(outer,'eyes',0xffffff,skinMaterial);
    orbitalPapillae.draw(outer,'mantle',0xffffff,skinMaterial);
    const funnel=batch(),lumen=batch();
    const funnelPath=curve([[.20,.172,-.04],[.32,.146,.064],[.412,.128,.17],[.483,.145,.270]]);
    const funnelEnd=funnelPath.getPointAt(1),forward=funnelPath.getTangentAt(1),up=V(0,1,0);
    funnel.tube(t=>funnelPath.getPointAt(t),t=>.098-.035*t,29,22);
    const across=forward.clone().cross(up).normalize(),vertical=across.clone().cross(forward).normalize();
      lumen.surface(12,28,(u,v)=>{
        const r=.063*u+.006*Math.sin(Math.PI*u);
        return funnelEnd.clone().addScaledVector(across,Math.cos(v*tau)*r)
          .addScaledVector(vertical,Math.sin(v*tau)*r).addScaledVector(forward,-.046*(1-u)+.010*Math.sin(Math.PI*u));
      },u=>color(u>.78?'#d4a386':'#4d312b'));
    funnel.draw(outer,'funnel',0xbf8a70);lumen.draw(outer,'funnel',0xffffff);

    const gills=batch(),hearts=batch(),digest=batch(),ink=batch();
    for(const sign of [-1,1]){
      const axis=t=>V(sign*(.287+.034*Math.sin(Math.PI*t)),mix(.71,.30,t),mix(-.57,-.14,t));
      gills.tube(axis,t=>.014+.018*(1-t),28,10);
      for(let j=0;j<10;j++)for(const side of [-1,1]){
        const t=(j+.5)/10,p=axis(t),size=.050+.069*Math.sin(Math.PI*t)**.7;
        const tip=p.clone().add(V(sign*side*size,.044+.02*(1-t),.039*side));
        gills.surface(10,10,(u,v)=>{
          const c=p.clone().lerp(tip,u),w=.021*Math.sin(Math.PI*u)**.66;
          return c.add(V(.005*Math.sin(v*tau)*Math.sin(Math.PI*u),w*Math.cos(v*tau),.55*w*Math.sin(v*tau)));
        });
      }
      const bh=axis(0).add(V(0,.016,-.018));
      ellipsoid(hearts,bh,V(.072,0,0),V(.013,.081,-.019),V(0,.012,.054),17,20);
      hearts.tube(t=>bh.clone().lerp(V(sign*.115,.69,-.55),t).add(V(0,.037*Math.sin(t*Math.PI),0)),
        t=>.016+.007*(1-t),19,8);
    }
    hearts.surface(29,34,(u,v)=>{
      const a=v*tau,p=u*Math.PI,w=.136*Math.sin(p)**.7*(1-.16*Math.cos(2*a));
      return V(w*Math.cos(a),.655+.182*u,.016*Math.cos(p)-.562+.68*w*Math.sin(a));
    });
    hearts.tube(t=>V(.012,.817+.094*t,-.57-.065*t),t=>.030-.010*t,12,9);
    digest.surface(32,44,(u,v)=>{
      const a=v*tau,s=Math.sin(Math.PI*u),w=(.22+.07*(1-u))*s**.62;
      return V(-.021+w*Math.cos(a),.265+.54*u,-.145-.325*u+.75*w*Math.sin(a));
    },(u,v,p)=>color('#a36e3b').lerp(color('#c89351'),.24+.40*noise(16*p.x,16*p.y,16*p.z)));
    ink.surface(28,22,(u,v)=>{
      const a=v*tau,s=Math.sin(Math.PI*u),w=.065*s**.72*(1-.27*u);
      return V(.056+w*Math.cos(a),.305+.32*u,-.034-.187*u+.61*w*Math.sin(a));
    });
    ink.tube(t=>V(.055+.106*t,.31-.124*t,-.039+.086*t),t=>.014-.006*t,14,8);
    gills.draw(inner,'gills',0xb77d78);hearts.draw(inner,'hearts',0x974d53);
    digest.draw(inner,'digestive',0xffffff);ink.draw(inner,'ink',0x41303c);
    const tract=batch(),cecum=batch();
    const aliment=(b,pts,profile,steps=42)=>{
      const axis=curve(pts);
      b.tube(t=>axis.getPointAt(t),t=>{
        const f=t*(profile.length-1),i=Math.min(Math.floor(f),profile.length-2);
        return mix(profile[i],profile[i+1],soft(f-i));
      },steps,15);
    };
    aliment(tract,[[0,-.17,.038],[0,-.03,.012],[-.015,.21,-.016],[-.09,.37,-.19],[-.19,.50,-.34],
      [-.205,.63,-.52],[-.125,.77,-.665],[-.016,.81,-.695],[.073,.755,-.646]],
      [.044,.034,.025,.029,.043,.099,.073,.043,.060,.089,.060],74);
    aliment(tract,[[.073,.755,-.646],[.129,.708,-.559],[.16,.578,-.405],[.132,.421,-.187],
      [.12,.284,-.018],[.161,.186,.047],[.183,.169,.079]],[.048,.043,.038,.034,.032,.028,.021],51);
    const pouchAt=t=>{const a=.5+t*Math.PI*1.63,r=.038+.057*t;return V(.097+r*Math.cos(a),.805+.033*Math.sin(a),-.647+r*Math.sin(a));};
    cecum.tube(pouchAt,t=>.012+.035*Math.sin(Math.PI*t)**.63,45,15);
    for(let j=0;j<14;j++){
      const t=.10+.78*j/13,p=pouchAt(t),a=.5+t*Math.PI*1.63,w=.016+.017*Math.sin(Math.PI*t);
      cecum.tube(s=>p.clone().add(V(w*Math.cos(a)*Math.cos(Math.PI*s),w*1.12*Math.sin(Math.PI*s),
        w*Math.sin(a)*Math.cos(Math.PI*s))),()=>.0038,9,5);
    }
    for(const sign of [-1,1])aliment(cecum,[[sign*.10,.68,-.473],[sign*.076,.744,-.55],[.064,.776,-.621],[.087,.777,-.632]],[.018,.014,.013,.014],23);
    tract.draw(inner,'tract',0xc79785);cecum.draw(inner,'caecum',0xd5ae69);
    const sacs=batch(),renal=batch();
    for(const sign of [-1,1]){
      const axis=t=>V(sign*(.204+.032*Math.sin(Math.PI*t)),.686-.366*t,-.517+.359*t);
      const normal=V(1,0,0),across=V(0,.71,.71);
      sacs.surface(25,23,(t,v)=>{
        const a=tau*v,r=.059*Math.sin(Math.PI*t)**.71;
        return axis(t).addScaledVector(normal,r*Math.cos(a)).addScaledVector(across,.78*r*Math.sin(a));});
      renal.tube(axis,t=>.013-.004*t,29,8);
      for(let j=0;j<12;j++)for(const side of [-1,1]){
        const t=.15+.68*j/11,p=axis(t),f=.028*Math.sin(Math.PI*t);
        renal.tube(u=>p.clone().add(V(side*f*u,.016*u+.008*Math.sin(Math.PI*u),-.008*u)),
          u=>.002+.0055*Math.sin(Math.PI*u)**.6,9,6);
      }
      renal.tube(t=>axis(1).add(V(sign*.020*t,-.042*t,.049*t)),t=>.013-.004*t,11,8);
    }
    sacs.draw(inner,'renal',0xcfb29c,{transparent:true,opacity:.42,depthWrite:false});
    renal.draw(inner,'renal',0xab8d78);
    return {outer,inner,center:[0,.12,0],radius:2.45};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.octopus={
    name:'普通章鱼',english:'Common octopus',latin:'Octopus vulgaris',category:'软体动物 · 头足纲',
    habitat:'生活在地中海、东北大西洋等海域的近岸海底，常利用岩隙和洞穴藏身。',
    summary:'八条腕基部以膜相连，朝向口的一面各有两列吸盘。外套膜内的成对鳃、两枚鳃心和一枚体心共同维持呼吸与循环。',
    note:'成体教学示意。吸盘密度和鳃叶细部经过简化，皮肤呈现一种可能的静止花纹，腕的姿态可随行为连续变化。',
    sources:[{title:"Tramacere 等 · 普通章鱼吸盘组织学与磁共振三维重建，图 4",url:"https://journals.plos.org/plosone/article/figure?id=10.1371/journal.pone.0065074.g004"},
      {title:"Thalassa Patrimoni Subaquàtic · 普通章鱼水下摄影测量",url:"https://sketchfab.com/3d-models/octopus-vulgaris-9a306181bb8741d69b2053da556aeab5"},
      {title:'英国海洋生物协会 MarLIN · 普通章鱼',url:'https://www.marlin.ac.uk/species/detail/1117'},
      {title:'Frontiers in Physiology · 普通章鱼完整消化道及其位置关系',url:'https://doi.org/10.3389/fphys.2022.928013'},
      {title:'史密森尼海洋门户 · 头足动物形态与功能',url:'https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives'},
      {title:'联合国粮农组织 · 头足类物种目录',url:'https://www.fao.org/4/i3489e/i3489e.pdf'},
      {title:'头足类功能解剖学 · 普通章鱼消化系统解剖图',url:'https://phlconnect.ched.gov.ph/admin/uploads/add217938e07bb1fd8796e0315b88c10/2019BookHandbookOfPathogensAndDiseases.pdf'}],
    view:{azimuth:.42,elevation:.46},parts,build
  };
})();
