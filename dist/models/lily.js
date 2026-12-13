(() => {
  "use strict";

  const parts = [
    { id: "tepals", name: "花被片", system: "花被", location: "花的最外层，分为内、外两轮", role: "在花蕾中包裹花部，开放后形成醒目的白色喇叭口。", observe: "从花口数出六片，每轮三片。转到侧面，观察贴合成筒的基部和向外翻卷的尖端。" },
    { id: "filaments", name: "花丝", system: "雄蕊", location: "花被内侧，围绕中央花柱", role: "支撑花药，让释放花粉的位置伸向花口。", observe: "沿一条淡色花丝追到顶端。六枚雄蕊各有一条花丝和一个花药。" },
    { id: "anthers", name: "花药", system: "雄蕊", location: "六条花丝的顶端", role: "产生花粉，成熟时开裂并释放花粉粒。", observe: "金黄色长条横接在花丝上；放大可见成对的药瓣和表面的颗粒。花粉颗粒为放大示意。" },
    { id: "stigma", name: "柱头", system: "雌蕊", location: "花中央，花柱最前端", role: "承接花粉；合适的花粉在这里萌发。", observe: "正对花口，辨认三个相连的浅绿色裂瓣，再与四周细长的花药作比较。" },
    { id: "style", name: "花柱", system: "雌蕊", location: "柱头和子房之间", role: "连接柱头与子房，为花粉管向胚珠生长提供通道。", observe: "中央只有一支花柱。沿它向后看，会到达花基部较粗的子房。" },
    { id: "ovary", name: "子房", system: "雌蕊", location: "花柱基部，位于花被和雄蕊的着生处上方", role: "围护胚珠，受精后可以发育成果实。", observe: "在剖面中观察子房壁以内的隔膜。三个心皮合生，其内部分成三个子房室。" },
    { id: "placenta", name: "中轴胎座", system: "雌蕊", location: "三个子房室交会的中央", role: "着生并连接胚珠。", observe: "从花口方向看中轴周围的三间空腔，再从侧方观察胚珠沿轴附着的位置。" },
    { id: "ovules", name: "胚珠", system: "雌蕊", location: "子房室内，沿中央胎座分布", role: "内部含雌配子体，受精后可发育为种子。", observe: "剖面中的浅黄色小体是胚珠；每室仅绘若干枚，便于观察它们与胎座的连接。" },
    { id: "leaves", name: "叶片", system: "营养器官", location: "花下方的茎上", role: "展开叶面吸收光能，进行光合作用。", observe: "转到侧面，观察狭长叶片向两端变窄、纵向叶脉沿叶面延伸的形态。" },
    { id: "stem", name: "茎与花梗", system: "营养器官", location: "茎段向上延续至花的基部", role: "支撑叶片和花，承担水及同化物的运输。", observe: "顺着绿色茎段向上，辨认花梗转向花口的弯曲处。" }
  ];
  parts.push(...[
    ["locules","花粉囊（较幼花药示意）","雄蕊","一枚选绘花药内部，每个药瓣内有两个纵向囊室","花粉在花粉囊内发育，成熟过程中相邻囊室之间的隔壁可退化。","隔离后观察两瓣内合计四条长囊。这里用一枚较幼花药的示意，对照旁边散粉的花药。"],
    ["pollen","花粉粒（局部样本）","繁殖","附着在一枚开放花药的表面","花粉携带雄配子体，可在适宜柱头上萌发。","单独显示并放大，观察长椭圆体、单条萌发沟与网状表面。粒径和外壁纹饰为放大示意。"],
    ["nectary","花被基部蜜腺沟","吸引传粉者","六片花被的内面，沿基部中线","在花部深处提供花蜜。","从一片花被的基部向上追踪浅绿纵沟，再隔离比较六处蜜腺的位置。"],
    ["vascular","茎中维管束","运输","花下方短茎的基本组织之中","木质部输送水和矿质，韧皮部运送糖等有机物。","顺茎轴观察分散排列的几组平行维管束，颜色区分同一束中的两类组织。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})));

  function build(T) {
    const outer = new T.Group();
    const inner = new T.Group();
    const groups = {};
    const reproductiveSurface = new Set(["filaments", "anthers", "stigma", "style","pollen","nectary"]);
    for (const part of parts) {
      const group = new T.Group();
      group.name = part.name;
      group.userData.part = part.id;
      if (reproductiveSurface.has(part.id)) group.userData.surfaceVisible = true;
      const inside = reproductiveSurface.has(part.id) || ["placenta", "ovules","locules","vascular"].includes(part.id);
      (inside ? inner : outer).add(group);
      groups[part.id] = group;
    }

    const vec = (x, y, z) => new T.Vector3(x, y, z);
    const tau = Math.PI * 2;
    const origin = vec(-0.14, -0.41, -0.34);
    const axis = vec(-0.55, 0.29, 0.82).normalize();
    const right = vec(1, 0, 0).addScaledVector(axis, -axis.x).normalize();
    const up = new T.Vector3().crossVectors(axis, right).normalize();
    function local(x, y, h) {
      return origin.clone().addScaledVector(right, x).addScaledVector(up, y).addScaledVector(axis, h);
    }
    function radial(angle, radius, height) {
      return local(Math.cos(angle) * radius, Math.sin(angle) * radius, height);
    }
    function material(color, options = {}) {
      return new T.MeshStandardMaterial({ color, roughness: 0.67, side: T.DoubleSide, ...options });
    }
    const colored = material(0xffffff, { vertexColors: true });
    const tepalSurface=material(0xffffff,{vertexColors:true,roughness:.58});
    const stemSkin = material(0x587746);
    const leafMidrib = material(0x93a961);
    const filamentSkin = material(0xe7e5ae);
    const styleSkin = material(0xcdcd89);
    const pollenGold = material(0xdc982c);
    const pollenAmber = material(0x985218);
    const stigmaSkin = material(0xb4bb74);
    const fruitSkin = material(0x8ea660);
    const septumSkin = material(0xe2db9e);
    const placentaSkin = material(0xc5c985);
    const ovuleSkin = material(0xf2d695);
    const sphere = new T.SphereGeometry(1, 16, 12);

    function add(part, geometry, surface) {
      const mesh = new T.Mesh(geometry, surface);
      mesh.userData.part = part;
      groups[part].add(mesh);
      return mesh;
    }
    function ellipsoid(part, point, scale, surface, basis) {
      const mesh = add(part, sphere, surface);
      mesh.position.copy(point);
      mesh.scale.copy(scale);
      if (basis) mesh.quaternion.copy(basis);
      return mesh;
    }
    function sampleCurve(evaluate, count) {
      return Array.from({ length: count }, (_, index) => evaluate(index / (count - 1)));
    }
    function tube(part, points, radius, surface, segments = 25, sides = 7) {
      const curve = new T.CatmullRomCurve3(points);
      return add(part, new T.TubeGeometry(curve, segments, radius, sides, false), surface);
    }
    function sheet(part, lengthSteps, widthSteps, pointAt, colorAt, surface = colored) {
      const position = [];
      const color = [];
      const indices = [];
      for (let i = 0; i <= lengthSteps; i++) {
        for (let j = 0; j <= widthSteps; j++) {
          const u = i / lengthSteps, v = j / widthSteps;
          const p = pointAt(u, v);
          position.push(p.x, p.y, p.z);
          if (colorAt) {
            const c = colorAt(u, v);
            color.push(c.r, c.g, c.b);
          }
          if (i < lengthSteps && j < widthSteps) {
            const a = i * (widthSteps + 1) + j;
            const b = a + widthSteps + 1;
            indices.push(a, b, a + 1, b, b + 1, a + 1);
          }
        }
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(position, 3));
      if (colorAt) geo.setAttribute("color", new T.Float32BufferAttribute(color, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      if(part==='tepals'){
        // The pale green abaxial rib protrudes from the outside of a thick
        // tepal base; the inner surface stays ivory. Join both at the free lip.
        const normal=geo.getAttribute('normal'),stride=widthSteps+1,count=normal.count;
        const upperIndices=indices.slice(),underColor=new T.Color(),ribColor=new T.Color(0xb1bc83);
        for(let i=0;i<count;i++){
          const u=Math.floor(i/stride)/lengthSteps,q=2*(i%stride)/widthSteps-1;
          const rib=Math.exp(-20*q*q)*(1-u)**1.65;
          const thick=.003+.007*(1-u)+.026*rib;
          position.push(position[i*3]-thick*normal.getX(i),position[i*3+1]-thick*normal.getY(i),position[i*3+2]-thick*normal.getZ(i));
          underColor.fromArray(color,i*3).lerp(ribColor,.52*rib);
          color.push(underColor.r,underColor.g,underColor.b);
        }
        for(let i=0;i<upperIndices.length;i+=3)indices.push(count+upperIndices[i],count+upperIndices[i+2],count+upperIndices[i+1]);
        const edge=(a,b)=>indices.push(b,a,a+count,b,a+count,b+count);
        for(let i=0;i<lengthSteps;i++){edge(i*stride,(i+1)*stride);edge((i+1)*stride+widthSteps,i*stride+widthSteps);}
        for(let j=0;j<widthSteps;j++){edge(j+1,j);edge(count-stride+j,count-stride+j+1);}
        geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
        geo.setAttribute('color',new T.Float32BufferAttribute(color,3));geo.setIndex(indices);
        // The reverse surface doubled the vertex count. Reusing the one-sided
        // normal buffer left the entire outer whorl with undefined normals.
        geo.deleteAttribute('normal');
        geo.computeVertexNormals();
      }
      return add(part, geo, surface);
    }

    // Overlapping free tepals form the apparent trumpet. Curvature, folds and
    // pigmentation are continuous along each blade, including its recurved tip.
    const ivory = new T.Color(0xfffbf2), blush = new T.Color(0xeedcda);
    const throat = new T.Color(0xaabc77), vein = new T.Color(0xc6cb9c);
    for (let i = 0; i < 6; i++) {
      const innerWhorl = i % 2 === 0;
      const baseAngle = (i / 6) * tau + 0.16;
      const length = [1.00, 0.98, 1.025, 1.00, 0.975, 1.02][i];
      function blade(u, v) {
        const q = 2 * v - 1;
        const bell = Math.sin(Math.PI * (0.055 + 0.94 * u));
        const recurved = T.MathUtils.smoothstep(u,.70,1);
        const radius = 0.106 + 0.21*u + 1.25*u**2.72 + (innerWhorl ? 0 : .036+.046*bell);
        const width = 0.029 + (0.19 + 0.70 * u) * bell ** 0.65 * (innerWhorl ? 1.16 : 0.96);
        const tipFold = (.18+.11*Math.cos(i*2.14))*recurved*recurved;
        const height = (2.40 * u - (0.56+.07*Math.sin(i*2.7)) * u ** 7 - tipFold) * length + (innerWhorl ? 0.02 : 0);
        const longitudinalPleats = 0.014 * Math.cos(15*q + 0.65*Math.sin(5*u)) +
          0.005 * Math.cos(32*q - 0.8*u);
        const radialFold = ((0.035 + 0.064 * u) * (1 - q * q) + longitudinalPleats) * bell;
        const edgeWave = 0.028 * Math.abs(q) ** 4 * u * Math.sin(15 * u + i * 1.2 + 1.8 * q);
        const curl = 0.15 * q * q * bell * (0.4 + u);
        const flare=T.MathUtils.smoothstep(u,.58,.94);
        const theta=baseAngle+(.032+.078*flare)*Math.sin(2.3*u+i)*u+(.06*q+.041*Math.sin(i+1))*u**3;
        const along=radius+radialFold+edgeWave;
        // Stagger both whorls through the throat. Only the recurved tips separate.
        const tubular=1-T.MathUtils.smoothstep(u,.61,.90);
        const halfAngle=T.MathUtils.lerp(innerWhorl?.636:.616,Math.atan2(width,along),flare);
        const curvedAngle=theta+halfAngle*q;
        const x=T.MathUtils.lerp(Math.cos(theta)*along-Math.sin(theta)*width*q,Math.cos(curvedAngle)*along,tubular);
        const y=T.MathUtils.lerp(Math.sin(theta)*along+Math.cos(theta)*width*q,Math.sin(curvedAngle)*along,tubular);
        return local(x,y,height+curl);
      }
      function shade(u, v) {
        const q = 2 * v - 1;
        const c = ivory.clone().lerp(throat, 0.88 * Math.exp(-5.2 * u));
        c.lerp(blush, Math.min(0.43, (0.17 + 0.29 * u) * Math.abs(q) ** 2));
        const midrib=(innerWhorl?.40:.67)*Math.exp(-1.45*u)*Math.exp(-65*q*q);
        c.lerp(vein,midrib);
        const fineLines = (0.5 + 0.5 * Math.cos(37 * q + 1.8 * Math.sin(u * 4))) ** 9;
        return c.multiplyScalar(1 - 0.054 * fineLines * Math.sin(Math.PI * u));
      }
      sheet("tepals", 80, 42, blade, shade,tepalSurface);
      const channel=material(0xb0b66f);
      for(const v of [.475,.525])tube("nectary",sampleCurve(t=>{
        const u=.034+.31*t;
        return blade(u,v).addScaledVector(right,-.008*Math.cos(baseAngle)).addScaledVector(up,-.008*Math.sin(baseAngle));
      },12),.0067,channel,15,5);
    }

    // Subtle faceting and longitudinal veins are useful landmarks on the leaves.
    const stemPoints = [vec(-0.30,-2.18,-0.48), vec(-0.29,-1.69,-0.50),
      vec(-0.27,-1.11,-0.52), vec(-0.22,-0.71,-0.48), origin.clone(), local(0,0,0.12)];
    const stemPath = new T.CatmullRomCurve3(stemPoints);
    tube("stem", stemPoints, 0.067, stemSkin, 40, 14);
    const xylem=material(0xc29c6e),phloem=material(0xb4bd75);
    for(let j=0;j<13;j++){
      const a=j*2.399963,r=.048*Math.sqrt((j+.5)/13);
      for(const [off,skin] of [[-.0038,xylem],[.0038,phloem]]){
        const points=sampleCurve(t=>{const p=stemPath.getPoint(t*.90);
          return p.add(vec((r+off)*Math.cos(a),0,(r+off)*Math.sin(a)));},15);
        tube("vascular",points,.0035,skin,22,5);}
    }
    const darkLeaf = new T.Color(0x416c4d), lightLeaf = new T.Color(0x759355);
    [
      [0.05,1.18,1.05,.134,.30],[0.12,3.34,1.12,.143,.43],
      [0.18,5.43,1.23,.139,.38],[0.24,0.26,1.24,.144,.39],
      [0.32,2.45,.99,.128,.35],[0.38,4.69,1.05,.134,.36],
      [0.46,.68,.89,.119,.32],[0.52,2.77,.91,.122,.36],
      [0.58,4.98,.79,.110,.29],[0.66,.01,.68,.095,.25]
    ].forEach(([t, angle, reach, halfWidth, rise]) => {
      const anchor = stemPath.getPoint(t);
      const dir = vec(Math.cos(angle),0,Math.sin(angle));
      const side = vec(-Math.sin(angle), 0.22, Math.cos(angle)).normalize();
      function blade(u, v) {
        const q = 2 * v - 1;
        const envelope = Math.sin(Math.PI * (0.025 + 0.97 * u)) ** 0.85;
        return anchor.clone().addScaledVector(dir, reach * u)
          .addScaledVector(side, q * halfWidth * envelope)
          .add(vec(0,rise*u+(0.20+.040*Math.cos(angle))*Math.sin(Math.PI*u)-.18*u**3
            -.06*q*q*envelope+.065*q*envelope*Math.sin(2.7*u+angle),0));
      }
      sheet("leaves", 24, 10, blade, (u,v) => {
        const middle = 1 - Math.abs(v * 2 - 1);
        return darkLeaf.clone().lerp(lightLeaf, 0.12 + 0.47 * middle + 0.18 * u);
      });
      tube("leaves", sampleCurve(u => blade(0.025 + 0.9 * u, 0.5).add(vec(0,.0025,0)), 22),
        0.005, leafMidrib, 26, 6);
    });

    const alignWithAxis = new T.Quaternion().setFromUnitVectors(vec(0,1,0), axis);
    const flowerBase = local(0,0,0.045);
    ellipsoid("stem", flowerBase, vec(0.155,0.12,0.155), stemSkin, alignWithAxis);

    // The outside wall belongs to the cuttable surface. Separate radial septa
    // and two rows of axile ovules in each locule remain behind that wall.
    function ovaryRadius(u, a) {
      return (0.105 + 0.105 * Math.sin(Math.PI * u) ** 0.6) * (1 + 0.095 * Math.cos(3 * a));
    }
    sheet("ovary", 28, 54, (u, v) => radial(tau * v, ovaryRadius(u, tau * v), 0.06 + 0.58 * u),
      null, fruitSkin);
    for (const h of [0.06, 0.64]) {
      sheet("ovary", 3, 48, (u,v) => radial(v * tau, 0.001 + u * ovaryRadius(h < 0.1 ? 0 : 1,v * tau),h),
        null, fruitSkin);
    }
    const internalSepta = new T.Group();
    internalSepta.userData.part = "ovary";
    internalSepta.name = "子房的隔膜";
    inner.add(internalSepta);
    const axisLength = sampleCurve(t => local(0,0,0.08 + 0.53*t), 8);
    tube("placenta", axisLength, 0.030, placentaSkin, 16, 9);
    const ovuleTransforms = [];
    for (let chamber = 0; chamber < 3; chamber++) {
      const angle = chamber * tau / 3 + 0.18;
      const septum = sheet("ovary", 21, 4, (u,v) => radial(angle, v * ovaryRadius(u,angle) * 0.965,
        0.07 + 0.55 * u), null, septumSkin);
      internalSepta.add(septum);
      for (let row = 0; row < 2; row++) {
        const dir = angle + (row === 0 ? 0.64 : 1.45);
        for (let n = 0; n < 6; n++) {
          const h = 0.14 + n * 0.077 + row * 0.009;
          const radius = 0.078 + 0.014 * Math.sin(n * Math.PI / 5);
          tube("placenta", [radial(dir,0.028,h - 0.008),radial(dir,0.050,h),
            radial(dir,radius,h + 0.014)], 0.008, placentaSkin, 4, 5);
          ovuleTransforms.push({ point: radial(dir,radius + 0.017,h + 0.016),
            scale: vec(0.026,0.038,0.029), rotation: alignWithAxis });
        }
      }
    }
    function instances(part, geo, skin, transforms) {
      const mesh = new T.InstancedMesh(geo, skin, transforms.length);
      const matrix = new T.Matrix4();
      transforms.forEach(({point,scale,rotation},i) => {
        matrix.compose(point,rotation,scale);
        mesh.setMatrixAt(i,matrix);
      });
      mesh.userData.part = part;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      groups[part].add(mesh);
    }
    instances("ovules", sphere, ovuleSkin, ovuleTransforms);

    // Long common style and three stigma lobes; the stigmatic surface lies
    // slightly beyond the ring of anthers along the floral axis.
    function stylePoint(u) { return local(-0.055*u*u,0.05*u + 0.11*u*u,0.625 + 1.395*u); }
    tube("style", sampleCurve(stylePoint,10), 0.035, styleSkin, 29, 10);
    const stigmaCenter = stylePoint(1);
    ellipsoid("stigma", stigmaCenter, vec(0.105,0.062,0.103), stigmaSkin, alignWithAxis);
    for (let j = 0; j < 3; j++) {
      const a = 0.23 + j*tau/3;
      const offset = right.clone().multiplyScalar(0.071 * Math.cos(a)).addScaledVector(up,0.071*Math.sin(a));
      ellipsoid("stigma",stigmaCenter.clone().add(offset).addScaledVector(axis,0.025),
        vec(0.085,0.056,0.083),stigmaSkin,alignWithAxis);
    }

    // Paired, gently bowed pollen sacs sit transversely on the filament tips.
    // Deterministic grain positions keep the same specimen on every reload.
    const grains = [];
    const identity = new T.Quaternion();
    const sacColor = new T.Color(0xca7a22), sacLight = new T.Color(0xe5aa47);
    for (let i = 0; i < 6; i++) {
      const a = i * tau / 6 + 0.60;
      const h = [1.76,1.67,1.83,1.74,1.79,1.69][i];
      const rEnd = [0.46,0.36,0.44,0.39,0.34,0.45][i];
      function filamentPoint(u) {
        const r = 0.135 + (rEnd-0.135) * (0.25*u + 0.75*u*u);
        const theta = a - 0.115 * Math.sin(Math.PI*u);
        return radial(theta,r,0.13 + (h-0.13)*u).addScaledVector(up,0.16*u*u).addScaledVector(right,-.06*u*u);
      }
      tube("filaments",sampleCurve(filamentPoint,14),0.024,filamentSkin,30,9);
      const base = filamentPoint(1);
      const tangent = right.clone().multiplyScalar(-Math.sin(a)).addScaledVector(up,Math.cos(a));
      const outward = right.clone().multiplyScalar(Math.cos(a)).addScaledVector(up,Math.sin(a));
      const long = tangent.clone().multiplyScalar(0.87).addScaledVector(axis,0.36)
        .addScaledVector(outward, i % 2 ? 0.24 : -0.19).normalize();
      const normal = axis.clone().addScaledVector(long,-axis.dot(long)).normalize();
      const across = new T.Vector3().crossVectors(long,normal).normalize();
      function sacPoint(u, side, phi, expand = 0) {
        const t = 2*u - 1;
        const crossSection = 0.008 + 0.041 * Math.sin(Math.PI*u) ** 0.52;
        return base.clone().addScaledVector(long,0.25*t)
          .addScaledVector(normal,0.015 + 0.076*t*t + (crossSection+expand)*Math.cos(phi))
          .addScaledVector(across,side*0.032 + (crossSection*0.72+expand)*Math.sin(phi));
      }
      for (const side of [-1,1]) {
        sheet("anthers",24,12,(u,v) => sacPoint(u,side,tau*v),
          (u,v) => sacColor.clone().lerp(sacLight,0.32 + 0.30 * Math.cos(tau*v) + 0.12*Math.sin(u*15)**2));
        if(i===5)for(const half of [-1,1]){
          const points=sampleCurve(u=>{const t=.10+.80*u,edge=.008+.041*Math.sin(Math.PI*t)**.52;
            return sacPoint(t,side,0).addScaledVector(normal,-edge+half*.015);},13);
          tube("locules",points,.012,material(half===1?0xd79643:0xb8753d),17,7);
        }
        for (let n = 0; i!==5 && n < 31; n++) {
          const u = 0.065 + (n+0.3)/32 * 0.88;
          const phi = (n*2.39996 + 0.3*i + 0.22*side) % tau;
          const size = 0.008 + 0.0045 * (0.5+0.5*Math.sin(13.6*n+i));
          grains.push({point:sacPoint(u,side,phi,0.004), scale:vec(size,size*0.81,size), rotation:identity});
        }
      }
      tube("anthers",sampleCurve(u => sacPoint(u,0,0,0.001),12),0.007,pollenAmber,16,5);
      if(i===1){
        const c=sacPoint(.46,1,.73,.017);
        sheet("pollen",36,64,(u,v)=>{const a=v*tau,sw=Math.sin(u*Math.PI),groove=Math.exp(-((a-Math.PI)**2)/.048)*sw**.6;
          const relief=.00055*(Math.cos(u*45+2*Math.sin(a*9))+Math.cos(a*26+1.3*Math.sin(u*22)))*(1-groove);
          return c.clone().addScaledVector(long,.029*Math.cos(u*Math.PI)).addScaledVector(normal,(.016-.004*groove+relief)*sw*Math.cos(a))
            .addScaledVector(across,(.016-.004*groove+relief)*sw*Math.sin(a));
        },(u,v)=>{const a=v*tau,net=Math.max(Math.cos(u*45+2*Math.sin(a*9)),Math.cos(a*26+1.3*Math.sin(u*22)));
          return new T.Color(0xbc7229).lerp(new T.Color(0xf0ba59),Math.max(0,.45+.44*net));});
      }
    }
    instances("anthers",new T.IcosahedronGeometry(1,0),pollenGold,grains);

    return { outer, inner, center: [0,0,0], radius: 2.45 };
  }

  window.BIO_MODELS = window.BIO_MODELS || {};
  window.BIO_MODELS.lily = {
    name: "麝香百合", latin: "Lilium longiflorum", category: "被子植物",
    habitat: "原生于西北太平洋岛屿，包括日本南部、台湾及菲律宾北部。",
    summary: "六片乳白色花被围出喇叭形花口。循中央花柱向花基观察，可以看见三室子房及沿中轴排列的胚珠。",
    note: "截取花梢、一朵花及短茎叶，地下鳞茎和根系超出标本范围。组织按教学需要放大、减数。一枚花药以较幼阶段显示四个花粉囊，另一枚附一粒放大的花粉样本；其余花药示意散粉阶段。",
    sources: [
      {title:"RoyalMix · 同种麝香百合植株与花部三维模型",url:"https://free3d.com/3d-model/easter-lily-4279.html"},
      {title:"floraZia · 近缘台湾百合三维标本，参照花口卷曲与花蕊姿态",url:"https://sketchfab.com/3d-models/cc0-taiwan-lily-lilium-formosanum-7bd37dfa1f0246e5a60749a007082a82"},
      {title:"Cell Image Library · 麝香百合花粉扫描电子显微镜图",url:"https://www.cellimagelibrary.org/images/40354"},
      { title: "北卡罗来纳州立大学 · 麝香百合", url: "https://plants.ces.ncsu.edu/plants/lilium-longiflorum/" },
      { title: "英国皇家植物园邱园 · 物种与自然分布", url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:537642-1" },
      { title: "Flora of China · 百合属", url: "https://www.iplant.cn/foc/pdf/Lilium.pdf" },
      { title: "悉尼皇家植物园 PlantNET · 百合属花部形态", url: "https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?lvl=gn&name=Lilium&page=nswfl" }
    ],
    view:{azimuth:.23,elevation:.13},parts, build
  };
})();
