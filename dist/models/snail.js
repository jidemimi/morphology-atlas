// Original procedural reconstruction of an adult, typically dextral garden snail.
(() => {
  'use strict';
  const parts = [
    {id:'hindgut',name:'胃、肠与直肠',english:'Stomach, intestine and rectum',system:'消化',location:'胃接在嗉囊后方，肠在内脏团内弯曲后折向前，直肠沿外套腔右侧走向呼吸孔附近的肛门。',role:'食物在胃中与消化腺的分泌物混合，肠吸收营养并将残渣送到肛门。',observe:'从嗉囊末端沿粉褐色胃和肠前进，找到折回到右侧外套膜缘的末段。'},
    {id:'kidney',name:'肾与输尿管',english:'Kidney and ureter',system:'排泄',location:'单一肾位于外套腔后部、心脏旁；回折的输尿管沿直肠附近向前。',role:'肾参与代谢废物的排出和水盐调节，排泄物经输尿管送至外套膜缘的排泄口。',observe:'在肺顶后端寻找褶皱的淡赭色肾，跟随较细的回折管到呼吸孔附近。'},
    { id: 'shell', name: '螺壳与壳口', system: '支持与保护', location: '背部的螺壳包裹内脏。最外侧的体螺层宽大，开口处可见浅色壳唇。', role: '外套膜形成螺壳，保护柔软组织。动物生长时从壳口边缘添加新的壳物质。', observe: '正对壳顶，从最小的螺层顺着接缝向外追踪；旋转到壳口方向可见成体加厚并反折的唇缘。' },
    { id: 'foot', name: '头与腹足', system: '运动', location: '宽而扁平的腹足位于身体腹面，向前连接具触角的头部，向后逐渐收尖。', role: '腹足肌肉产生传递的收缩波，配合黏液使身体沿基底爬行。', observe: '稍微转到下方看平坦的足底，沿体侧能看到足缘与颈背上不同的表面纹理。' },
    { id: 'tentacles', name: '触角与眼', system: '感觉', location: '头部有两对可伸缩的触角，后上方的一对较长，末端各有一只眼。', role: '长触角参与视觉等感知，前下方的一对短触角帮助感知邻近的基底和食物。', observe: '先找出黑色眼点，再向头部前下方寻找较短的另一对触角。' },
    { id: 'pore', name: '外套膜缘与呼吸孔', system: '呼吸', location: '外套膜边缘在壳口围成一圈，呼吸孔开在动物右侧。', role: '呼吸孔可开闭，使空气进入或离开外套腔肺。', observe: '从头部右侧向壳口下缘看，可见带隆起边缘的小开口。位置按蜗牛自身的左右描述。' },
    { id: 'lung', name: '外套腔肺', system: '呼吸', location: '位于体螺层前部、外套膜覆盖的腔内，靠呼吸孔与外界相通。', role: '空气进入外套腔，腔顶富于血管的组织承担气体交换；含氧血淋巴经肺血管流向心房。', observe: '内部视图用半透明薄壁标出含气空间，并以分支纹路强调腔顶的血管。' },
    { id: 'heart', name: '心脏', system: '循环', location: '位于外套腔后部附近、与肾相邻的围心腔内。', role: '心房接收来自肺部的血淋巴，再由心室将其泵入动脉。', observe: '沿肺顶部较粗的血管向后看，找到相连的心房与心室。' },
    { id: 'gland', name: '消化腺', system: '消化', location: '分叶的消化腺占据内脏团的大部分，随内脏团盘入后方的螺层。', role: '消化腺向消化道提供分泌物，也参与营养物质的吸收和储存。', observe: '从壳顶方向查看盘曲的赭色组织，追踪其由体螺层向内逐渐变细的走向。' },
    { id: 'foregut', name: '食管与嗉囊', system: '消化', location: '食管由头部向后走行，在进入内脏团前局部扩张为嗉囊。', role: '食管输送食物，膨大的嗉囊可暂时储存摄入的食物。', observe: '从头端沿细长管道向后看，可见逐渐膨大的嗉囊及其变细的后段。' }
  ];

  function build(T) {
    const outer = new T.Group(), inner = new T.Group(), tau = 2 * Math.PI;
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const lerp = (a, b, t) => a + (b - a) * t;
    const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    const paint = (color, roughness, opacity = 1, vertexColors = false) => {
      const material = new T.MeshPhysicalMaterial({
        color, vertexColors, roughness, metalness: 0, clearcoat: .23, clearcoatRoughness: .36,
        side: T.DoubleSide, transparent: opacity < 1, opacity, depthWrite: opacity >= 1
      });
      material.forceSinglePass = true;
      return material;
    };
    function tissue() {
      const vertices = [], indices = [], colors = [];
      function patch(rows, cols, fn, tint) {
        const first = vertices.length / 3;
        for (let i = 0; i <= rows; i++) {
          for (let j = 0; j <= cols; j++) {
            const u = i / rows, v = j / cols;
            const p = fn(u, v);
            vertices.push(p.x, p.y, p.z);
            if (tint) {
              const c = tint(u, v);
              colors.push(c.r, c.g, c.b);
            }
          }
        }
        for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
          const a = first + i * (cols + 1) + j, b = a + cols + 1;
          indices.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }
      function tube(curve, width, steps = 24, sides = 9) {
        const frames = []; let n;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const d = curve(Math.min(1, t + .0002)).sub(curve(Math.max(0, t - .0002))).normalize();
          const ref = n || (Math.abs(d.y) < .9 ? V(0, 1, 0) : V(0, 0, 1));
          n = ref.clone().addScaledVector(d, -ref.dot(d)).normalize();
          frames.push([curve(t), n, d.clone().cross(n)]);
        }
        patch(steps, sides, (t, v) => {
          const [p, a, b] = frames[Math.round(t * steps)], w = width(t);
          return p.clone().addScaledVector(a, w * Math.cos(v * tau)).addScaledVector(b, w * Math.sin(v * tau));
        });
      }
      function finish(parent, id, material, order = 0) {
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
        if (colors.length) g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
        g.setIndex(indices);
        g.computeVertexNormals();
        g.computeBoundingSphere();
        const m = new T.Mesh(g, material);
        m.userData.part = id; m.name = id; m.renderOrder = order; parent.add(m);
        return m;
      }
      return { patch, tube, finish };
    }

    // The observer on the apical side (+Z) sees clockwise growth. The terminal
    // cross-section remains open and carries the reflected lip of an adult.
    const endAngle = -.34, turns = 4.55;
    function whorl(t, b, thickness = 1, ridges = false) {
      const a = endAngle + (1 - t) * turns * tau;
      const scale = Math.exp(-(1 - t) * turns * tau * .148);
      const growth = ridges ? 1 + .0034 * Math.cos(615 * t + .36 * Math.sin(3 * b))
        + .0014 * Math.cos(1049 * t + .9 * b) : 1;
      const aperture = Math.exp(-(((1-t)/.035)**2));
      const crossR = (.756+.052*aperture) * thickness * growth;
      const crossZ = (.86+.045*aperture) * thickness * growth;
      const r = scale * (.99 + crossR * Math.cos(b));
      const suture=Math.exp(-(((b-2.49)/.21)**2));
      const z = .78 - .99 * scale ** .77 + scale * (crossZ*Math.sin(b)-.045*suture);
      const y = r * Math.sin(a);
      // The shell axis points slightly dorsally, as on a crawling animal.
      return V(-.45 + r * Math.cos(a), .16 + .966 * y + .258 * z, -.10 - .258 * y + .966 * z);
    }
    const coat = tissue(), reflected = tissue(), throat = tissue();
    const ochre = new T.Color('#936e42'), flax = new T.Color('#cfb683'), chestnut = new T.Color('#34281f');
    coat.patch(494, 74, (t, v) => whorl(t, v * tau, 1, true), (t, v) => {
      const b = v * tau;
      const offset = .054 * Math.sin(t * 27) + .024 * Math.sin(t * 70);
      let band = 0;
      for (const [center, width] of [[.32,.18],[1.23,.16],[2.12,.12],[4.81,.21],[5.53,.14]]) {
        const dist = Math.abs(Math.atan2(Math.sin(b - center - offset), Math.cos(b - center - offset)));
        band = Math.max(band, 1 - smooth((dist - .025) / width));
      }
      const growth = Math.sin(292 * t + .84 * Math.sin(b * 1.4) + 1.36 * Math.sin(t * 46 + b * .9));
      const mottling = .5 + .5 * Math.sin(t * 133 + 2.1 * Math.cos(b * 3 + t * 34));
      const flames = .5+.5*Math.sin(98*t+2.9*Math.sin(35*t+1.2*Math.sin(b))+
        1.7*Math.sin(2*b+32*t)+.7*Math.cos(6*b-25*t));
      const lastWhorl=smooth((t-.74)/.20);
      const pigment=Math.min(1,.51*band+.69*smooth((flames-.28)/.57)+.11*(1-mottling));
      const c=ochre.clone().lerp(flax,.12+.17*mottling).lerp(chestnut,.15+.78*pigment);
      const growthMark=smooth((growth-.30)/.68)*(.18+.82*mottling)*(.33+.67*lastWhorl);
      return c.lerp(flax,.58*growthMark);
    });
    reflected.patch(9,120,(u,v)=>whorl(.99912+.00088*u,v*tau,1.002+.019*Math.sin(Math.PI*u)));
    throat.patch(10, 92, (u, v) => {
      const rim = whorl(1 - .010 * u, v * tau, 1 - .16 * u);
      return rim;
    });
    const shellMesh = coat.finish(outer, 'shell', paint(0xffffff, .52, 1, true));
    // Fine accretion lines and interrupted patches follow the growth coordinate.
    // A data texture keeps the model deterministic and usable without the DOM.
    const texWidth = 1536, texHeight = 160, pixels = new Uint8Array(texWidth * texHeight * 4);
    for (let y=0; y<texHeight; y++) for (let x=0; x<texWidth; x++) {
      const a=tau*y/texHeight, t=x/texWidth;
      const fine=.5+.5*Math.sin(x*.72 + 1.2*Math.sin(3*a+t*20)+.7*Math.sin(x*.09+a));
      const mottled=.5+.5*Math.sin(x*.13+2.5*Math.sin(a*3+t*28)+1.6*Math.cos(t*97+a));
      const interrupted=smooth((mottled-.41)/.55) * (.48+.52*Math.sin(a*3+t*13)**2);
      const n=Math.sin(x*89.7+y*21.17)*918.9;
      const flecks=.5+.5*Math.sin(x*.31+3.4*Math.cos(a*7+x*.025)+2.6*Math.sin(a*13-x*.044));
      const intensity=.93-.19*fine**4-.31*interrupted-.16*smooth((flecks-.61)/.32)+.041*(n-Math.floor(n));
      const k=4*(y*texWidth+x);
      pixels[k]=Math.round(255*intensity); pixels[k+1]=pixels[k]; pixels[k+2]=pixels[k]; pixels[k+3]=255;
    }
    const texture=new T.DataTexture(pixels,texWidth,texHeight,T.RGBAFormat);
    texture.wrapT=T.RepeatWrapping; texture.magFilter=T.LinearFilter; texture.minFilter=T.LinearFilter;
    texture.needsUpdate=true;
    const uv=[];
    for (let i=0;i<=494;i++) for(let j=0;j<=74;j++) uv.push(i/494,j/74);
    shellMesh.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    shellMesh.material.map=texture;
    shellMesh.material.bumpMap=texture; shellMesh.material.bumpScale=.005;
    reflected.finish(outer, 'shell', paint('#cfbe9b', .41));
    throat.finish(outer, 'shell', paint('#756349', .67));

    // Cross-sections for the creeping sole, tail, neck and head of the animal.
    const stations = [
      [-2.15,.012,.024],[-1.96,.118,.15],[-1.65,.213,.26],[-1.23,.35,.38],
      [-.75,.436,.55],[-.15,.468,.67],[.47,.445,.63],[.87,.367,.64],
      [1.17,.325,.72],[1.42,.313,.74],[1.59,.273,.58],[1.73,.18,.36],[1.81,.012,.05]
    ];
    function profile(x, which) {
      let i = 0;
      while (i < stations.length - 2 && x > stations[i + 1][0]) i++;
      const prev = stations[Math.max(0, i - 1)], a = stations[i], b = stations[i + 1];
      const next = stations[Math.min(stations.length - 1, i + 2)];
      const h = b[0] - a[0], t = (x - a[0]) / h;
      const m0 = h * (b[which] - prev[which]) / (b[0] - prev[0]);
      const m1 = h * (next[which] - a[which]) / (next[0] - a[0]);
      return (2*t**3-3*t*t+1)*a[which] + (t**3-2*t*t+t)*m0
        + (-2*t**3+3*t*t)*b[which] + (t**3-t*t)*m1;
    }
    function pebble(u,v){
      const x=u*39+.67*Math.sin(tau*v*2+4*u),y=v*25+.71*Math.sin(13*u);
      const ix=Math.floor(x),iy=Math.floor(y);
      let near=9,next=9;
      for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
        const col=ix+i,row=((iy+j)%25+25)%25;
        const rand=Math.sin(col*92.17+row*39.81)*1049.77;
        const rand2=Math.sin(col*37.59+row*122.14)*1093.21;
        const dx=col+.18+.64*(rand-Math.floor(rand))-x;
        const dy=iy+j+.18+.64*(rand2-Math.floor(rand2))-y;
        const d=dx*dx+dy*dy;
        if(d<near){next=near;near=d;}else if(d<next){next=d;}
      }
      return smooth((Math.sqrt(next)-Math.sqrt(near))/.42);
    }
    function footAt(u, v) {
      const x = lerp(stations[0][0], stations[stations.length - 1][0], u);
      const a = v * tau, q = Math.sin(a), w = profile(x, 1), h = profile(x, 2);
      const relief = q>0?.020*pebble(u,v)*Math.min(1,w/.17):0;
      const skirt = .075*Math.exp(-Math.abs(q)*7)*Math.sin(Math.PI*u)**.65;
      const z = (w * (1 - .21 * Math.max(0, q)) + relief + skirt) * Math.cos(a);
      const y = -.71 + (q > 0 ? (h + relief) * q ** .83 : -.105 * (-q) ** .43 * Math.min(1, w/.19));
      return V(x, y, z + .035 * Math.sin(3.5 * u));
    }
    const body = tissue(), edge = tissue();
    const skin = new T.Color('#746e5c'), shadow = new T.Color('#47453a'), golden = new T.Color('#b8aa83');
    body.patch(230,88,footAt,(u,v)=>{
      const b = tau * v, q = Math.sin(b), peb = pebble(u, v);
      if (q < 0) return golden.clone().lerp(skin, .26 + .10 * Math.cos(20 * Math.PI * u));
      const paleBack = Math.exp(-22 * (b - Math.PI/2) ** 2) * smooth((u - .63) / .19);
      return shadow.clone().lerp(skin,.13+.78*peb).lerp(golden,
        .10*peb+.24*paleBack+.10*Math.exp(-q*12));
    });
    for (const v of [.012,.488]) {
      edge.tube(t => footAt(t, v), t => .008 + .018 * Math.sin(Math.PI * t) ** .55, 106, 6);
    }
    body.finish(outer, 'foot', paint(0xffffff, .57, 1, true));
    edge.finish(outer, 'foot', paint('#979171', .53));
    // The anterior mantle and visceral mass fill the aperture in a crawling snail.
    const mantle=tissue();
    function mantleAt(u,v){
      const a=tau*v, upper=whorl(.9993,a,.987);
      const lower=V(.46+.63*Math.cos(a),-.47+.085*Math.cos(a),-.035+.365*Math.sin(a));
      const p=upper.clone().lerp(lower,u);
      p.x += .07*Math.sin(Math.PI*u); p.y += .015*Math.cos(11*a)*Math.sin(Math.PI*u);
      p.z += .095*Math.sin(a)*Math.sin(Math.PI*u);
      return p;
    }
    // Curve the mantle collar over the dark throat, meeting the inner shell lip.
    mantle.patch(12,96,(u,v)=>{
      const a=tau*v;
      return whorl(.995+.0043*u,a,.921+.066*u+.041*Math.sin(Math.PI*u));
    },(u,v)=>skin.clone().lerp(golden,.19+.085*pebble(.02*u,v)));
    mantle.patch(40,96,mantleAt,(u,v)=>skin.clone().lerp(golden,.10+.10*pebble(u,v)+.12*(1-u)));
    mantle.finish(outer,'pore',paint(0xffffff,.51,1,true));

    const stalks = tissue(), eyes = tissue();
    for (const side of [-1,1]) {
      function eyestalk(t) {
        return V(1.36+(.52+.071*side)*t+.14*t*t,
          -.135+(.65-.095*side)*t+.115*Math.sin(t*Math.PI)-.067*(1-t)**4,
          side*(.16+(.36+.04*side)*t+.065*Math.sin(Math.PI*t)-.050*(1-t)**4));
      }
      stalks.tube(eyestalk, t => (.073 - .052*t+.028*Math.exp(-(((t-.944)/.076)**2)))*Math.sqrt(Math.max(0,1-Math.max(0,(t-.97)/.03)**2)), 44, 14);
      const eye = eyestalk(.975);
      eyes.patch(12, 17, (u,v) => {
        const a = .001 + u*(Math.PI-.002), b=v*tau;
        return eye.clone().add(V(.025+.029*Math.sin(a)*Math.cos(b), .014+.029*Math.cos(a),
          side*(.019+.028*Math.sin(a)*Math.sin(b))));
      });
      stalks.tube(t => V(1.55 + .43*t, -.35 + .23*t - .038*t*t,
        side * (.205 + .29*t + .04*t*t)), t => (.050-.033*t+.008*Math.sin(Math.PI*t))*(1-t**30), 30, 10);
    }
    stalks.finish(outer,'tentacles',paint('#696857',.49));
    eyes.finish(outer, 'tentacles', paint('#201e18', .27));

    // A small recessed opening is viewed on the anatomical right (animal faces +X).
    const breathingRim = tissue(), recessed = tissue();
    function poreAt(b, scale) {
      const p=mantleAt(.62+.128*scale*Math.sin(b),.22+.030*scale*Math.cos(b));
      return p.add(V(.002, .001, .009));
    }
    breathingRim.tube(t => poreAt(t*tau,1), () => .010, 48, 9);
    recessed.patch(8, 42, (u,v) => {
      return poreAt(tau*v, Math.max(.0001,u));
    });
    breathingRim.finish(outer, 'pore', paint('#aca184', .52));
    recessed.finish(outer, 'pore', paint('#332d23', .85));

    const gland = tissue();
    const liverDeep = new T.Color('#836437'), liverTan = new T.Color('#b89a58');
    gland.patch(215, 48, (u,v) => {
      const t = lerp(.18,.931,u), b = v*tau;
      const lobed = .64 + .063*Math.sin(47*t + 2.1*Math.sin(b*3))
        + .045*Math.cos(b*7 + 17*t);
      return whorl(t,b,lobed);
    }, (u,v) => liverDeep.clone().lerp(liverTan, .32 + .29*Math.sin(75*u+3*Math.sin(v*tau*4))
      + .13*Math.cos(v*tau*7+u*9)));
    gland.finish(inner, 'gland', paint(0xffffff,.69,1,true));

    const lungs = tissue(), vessels = tissue();
    function lungAt(u,v,top=true) {
      const t = lerp(.905,.989,u), b = lerp(-.97,1.63,v);
      const cushion = Math.sin(Math.PI*u) ** .7 * Math.sin(Math.PI*v) ** .7;
      return whorl(t,b, .43 + (top ? .38 : -.14) * cushion);
    }
    lungs.patch(35,26,(u,v)=>lungAt(u,v,true));
    lungs.patch(35,26,(u,v)=>lungAt(u,v,false));
    const veinAt = u => .55 + .09*Math.sin(u*Math.PI);
    vessels.tube(u=>lungAt(u,veinAt(u)), u=>.018+.014*(1-u), 42,9);
    for(let i=1;i<=8;i++) {
      const u=i/10;
      for(const side of [-1,1]) {
        vessels.tube(s=>{
          const d=u+.11*s;
          return lungAt(d,lerp(veinAt(u), side>0 ? .91 : .12,s));
        },s=>.011*(1-.62*s),16,6);
      }
    }
    lungs.finish(inner,'lung',paint('#c09ca2',.62,.52),2);
    vessels.finish(inner,'lung',paint('#aa6d7a',.42),1);

    const heart = tissue();
    const join = lungAt(.008,veinAt(.008));
    function chamber(start,end,width,asym) {
      const delta=end.clone().sub(start), ref=V(0,0,1);
      const axis=delta.clone().normalize(), n=ref.clone().cross(axis).normalize(), c=axis.clone().cross(n).normalize();
      heart.patch(18,24,(u,v)=>{
        const p=start.clone().addScaledVector(delta,u);
        const r=.009 + width*Math.sin(Math.PI*u)**.60*(1+asym*(u-.5));
        return p.addScaledVector(n,r*Math.cos(v*tau)).addScaledVector(c,.86*r*Math.sin(v*tau));
      });
    }
    const neck=join.clone().add(V(.11,-.075,-.055));
    const end=neck.clone().add(V(.17,-.106,-.052));
    chamber(join,neck,.058,-.25);
    chamber(neck,end,.10,.45);
    heart.tube(t=>end.clone().add(V(.11*t,-.07*t,-.035*t)), t=>.023-.012*t,14,8);
    heart.finish(inner,'heart',paint('#af584e',.42));

    const foregut = tissue();
    const esophagus=new T.CatmullRomCurve3([
      V(1.62,-.43,.035),V(1.31,-.32,.01),V(.99,-.28,.013),
      V(.67,-.19,.011),V(.38,-.115,-.02),V(.12,.03,-.09),
      V(-.13,.15,-.15),V(-.31,.18,-.12)
    ]);
    foregut.tube(t=>esophagus.getPointAt(t),
      t=>.038 + .116*Math.exp(-(((t-.52)/.18)**2)) + .019*Math.sin(Math.PI*t),72,16);
    foregut.finish(inner,'foregut',paint('#c38a6c',.56));
    const gut=tissue(),nephron=tissue();
    const lumen=(packet,points,width,steps)=>{
      const path=new T.CatmullRomCurve3(points);
      packet.tube(t=>path.getPointAt(t),width,steps,12);
    };
    const mantleEdge=t=>lungAt(t,.91,true).add(V(.012,-.018,.012));
    const hindStart=mantleEdge(.03),nearVent=mantleEdge(.97);
    lumen(gut,[V(-.31,.18,-.12),V(-.47,.23,-.14),V(-.56,.32,-.15),
      whorl(.862,2.17,.44),whorl(.88,1.02,.59),whorl(.89,.88,.64),hindStart],
      t=>.035+.063*Math.exp(-(((t-.15)/.11)**2)),65);
    gut.tube(mantleEdge,t=>.035-.009*t,41,12);
    lumen(gut,[nearVent,V(.60,-.16,.35),V(.71,-.261,.39)],t=>.026-.008*t,23);
    const renal=t=>lungAt(.018+.28*t,.52+.13*t,true).add(V(-.032,-.036,-.014));
    const renalStart=renal(0),renalEnd=renal(1),broadAxis=V(0,.05,.019);
    nephron.patch(38,22,(u,v)=>{
      const r=Math.sin(Math.PI*u)**.54*(1+.12*Math.cos(u*13*Math.PI));
      return renal(u).addScaledVector(broadAxis,r*Math.sin(v*tau)).add(V(.068*r*Math.cos(v*tau),0,-.025*r*Math.cos(v*tau)));
    });
    const duct=t=>lungAt(t,.82,true).add(V(.006,-.020,-.009));
    lumen(nephron,[renalEnd,renal(.63).add(V(-.053,0,.002)),renalStart.clone().add(V(-.018,.004,.014)),duct(.015)],t=>.014,29);
    nephron.tube(duct,t=>.015-.002*t,46,9);
    lumen(nephron,[duct(1),V(.61,-.16,.324),V(.704,-.261,.379)],t=>.013-.005*t,22);
    gut.finish(inner,'hindgut',paint('#bc8778',.48));nephron.finish(inner,'kidney',paint('#bd9b63',.58));
    return {outer,inner,center:[0,0,0],radius:2.45};
  }

  window.BIO_MODELS = window.BIO_MODELS || {};
  window.BIO_MODELS.snail = {
    name:'花园蜗牛',latin:'Cornu aspersum',category:'软体动物 · 腹足纲',
    habitat:'陆生，常见于潮湿的花园、灌丛和林缘，可在石块或植被下隐蔽。',
    summary:'小而紧密的壳顶逐圈扩展成圆鼓的体螺层。蜗牛伸展头足爬行时，两对触角探向前方，呼吸孔位于右侧的外套膜边缘。',
    note:'模型表现典型右旋成体。壳带的数目、斑纹和软体颜色存在个体差异；肺顶血管和内脏轮廓采用示意尺度。',
    sources:[{title:"Maritime Library · St Ives 花园蜗牛馆藏壳体三维模型",url:"https://sketchfab.com/3d-models/garden-snail-st-ives-ca0a9a2bbb5844eca60ad31b69f2c500"},
      
      {title:'卡内基自然历史博物馆 · 花园蜗牛鉴别',url:'https://carnegiemnh.org/mollusks/cornu-aspersum/'},
      {title:'加拿大食品检验局 · 欧洲花园蜗牛档案',url:'https://inspection.canada.ca/en/plant-health/invasive-species/nematodes-snails-and-others/european-brown-garden-snail/fact-sheet'},
      {title:'兰德大学 Richard Fox · 花园蜗牛的比较解剖',url:'https://lanwebs.lander.edu/faculty/rsfox/invertebrates/helix.html'},
      {title:'加州大学农业与自然资源部 · 花园蜗牛解剖教学',url:'https://ucanr.edu/sites/default/files/2020-04/323005.pdf'}
    ],
    parts,build
  };
})();
