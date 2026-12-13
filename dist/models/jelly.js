// Adult medusa. All geometry is generated locally from original parametric surfaces.
(() => {
  'use strict';

  const parts = [
    { id:'mouth', name:'口与垂唇', english:'Mouth and manubrium', system:'摄食', location:'伞下正中，四条口腕之间。短垂唇由胃底向下伸出。', role:'食物从口经短腔进入胃，未消化的残渣也由同一开口排出。', observe:'从伞下寻找四角形的口缘，再从侧面看它向上接入中央胃腔。' },
    { id:'filaments', name:'胃丝', english:'Gastric filaments', system:'消化', location:'胃囊底壁、生殖腺弯曲内缘附近。', role:'短小的丝状组织伸入腔内，接触食物并参与消化。', observe:'在四个胃囊中辨认浅金色细丝，和较粗的粉红色马蹄形生殖腺比较。模型放大并减少了细丝。' },
    { id: 'bell', name: '伞体', system: '体壁与运动', location: '身体上方宽阔的圆盘，中央隆起，向边缘逐渐变薄。', role: '胶质中胶层使伞体具有弹性。伞下的肌肉收缩把水向后推出，伞体随后回弹。', observe: '从侧面看伞顶和伞缘的厚薄差，再从上方透过伞面寻找四个弯曲的生殖腺。' },
    { id: 'tentacles', name: '伞缘触手', system: '摄食与防御', location: '成排生在伞缘，是一圈短而纤细的附属物。', role: '触手上的刺细胞能帮助捕获小型浮游动物。', observe: '沿圆盘边缘转动模型，比较短密的触手与中央宽阔的口腕。' },
    { id: 'arms', name: '口腕', system: '摄食', location: '四条口腕从伞下中央口的四角向外、向下伸展。', role: '腕上的纤毛和沟槽把食物输送到口。腕缘呈褶皱状。', observe: '从下方寻找四条带状口腕的共同起点，转到侧面可见皱褶和纵向沟槽。' },
    { id: 'rhopalia', name: '缘感器', system: '感觉', location: '伞缘八个间隔排列的缺刻内，藏在小罩状组织下。', role: '感觉棍内的平衡石参与重力感知，缘感器也参与伞体节律性收缩的协调。', observe: '沿伞缘寻找八处小缺刻，末端的浅琥珀色小棒标示缘感器，显示尺寸已放大。' },
    { id: 'stomach', name: '胃与胃囊', system: '消化循环', location: '伞下中央的口通向扁平的胃，胃腔向四个方向扩展为胃囊。', role: '胃腔接受并消化食物，胃囊与分布在伞内的管道相通。', observe: '在内部视图中认出半透明的四叶腔隙；每个胃囊的口侧底壁附近都有一个生殖腺。' },
    { id: 'gonads', name: '生殖腺', system: '生殖', location: '四个胃囊的底壁上各有一条弯曲的生殖腺，开口朝向伞心。', role: '成体在这里产生配子。透过透明伞体可以看到其特征性的马蹄形。', observe: '从伞顶数出四个桃红色的弯环，再从侧面观察它们与胃囊底壁的位置。' },
    { id: 'radial', name: '辐管', system: '消化循环', location: '从胃区向周边延伸，穿过伞体并接入伞缘的环管。', role: '借助纤毛驱动的液流，胃循环系统把消化产物输送到身体各处。', observe: '追踪一根直达伞缘的管道，再找一条在途中分支的辐管。活体的分支图案存在个体差异。' },
    { id: 'ring', name: '环管', system: '消化循环', location: '紧贴伞缘内侧，环绕整个圆盘，与辐管的末端相接。', role: '连通靠近伞缘的各支管道，使胃循环腔在周边保持连续。', observe: '沿内部视图最外圈的青绿色细管转一周，观察辐管末端汇入的位置。' }
  ];

  function build(T) {
    const tau = Math.PI * 2;
    const outer = new T.Group(), inner = new T.Group();
    const vector = (x, y, z) => new T.Vector3(x, y, z);
    const polar = (r, a, y) => vector(r * Math.cos(a), y, r * Math.sin(a));
    const mix = (a, b, t) => a + (b - a) * t;
    const gel = (color, opacity, clearcoat = 0.22, vertexColors = false) => {
      const material = new T.MeshPhysicalMaterial({
        color, opacity, transparent: opacity < 1, depthWrite: opacity >= 1,
        side: T.DoubleSide, roughness: 0.37, metalness: 0, clearcoat,
        clearcoatRoughness: 0.31, vertexColors
      });
      material.forceSinglePass = true;
      return material;
    };

    // Disconnected surfaces with the same tissue and material share one indexed mesh.
    function batch() {
      const position = [], colors = [], indices = [];
      function grid(rows, columns, point, tint) {
        const start = position.length / 3;
        for (let i = 0; i <= rows; i++) {
          for (let j = 0; j <= columns; j++) {
            const u = i / rows, v = j / columns;
            const p = point(u, v);
            position.push(p.x, p.y, p.z);
            if (tint) {
              const c = tint(u, v);
              colors.push(c.r, c.g, c.b);
            }
          }
        }
        for (let i = 0; i < rows; i++) {
          for (let j = 0; j < columns; j++) {
            const a = start + i * (columns + 1) + j, b = a + columns + 1;
            indices.push(a, a + 1, b, b, a + 1, b + 1);
          }
        }
      }
      function strand(steps, sides, curve, width) {
        const frames = [];
        let prevNormal;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const tangent = curve(Math.min(1, t + .0003)).sub(curve(Math.max(0, t - .0003))).normalize();
          const ref = prevNormal || (Math.abs(tangent.y) < .88 ? vector(0, 1, 0) : vector(1, 0, 0));
          const normal = ref.clone().addScaledVector(tangent, -ref.dot(tangent)).normalize();
          const binormal = tangent.clone().cross(normal).normalize();
          frames.push({ center: curve(t), normal, binormal });
          prevNormal = normal;
        }
        grid(steps, sides, (t, v) => {
          const f = frames[Math.round(t * steps)], a = tau * v;
          const w = width(t);
          return f.center.clone().addScaledVector(f.normal, w * Math.cos(a))
            .addScaledVector(f.binormal, w * Math.sin(a));
        });
      }
      function finish(group, part, material, order = 0) {
        const geometry = new T.BufferGeometry();
        geometry.setAttribute('position', new T.Float32BufferAttribute(position, 3));
        if (colors.length) geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
        geometry.setIndex(indices);
        geometry.computeVertexNormals();
        geometry.computeBoundingSphere();
        const mesh = new T.Mesh(geometry, material);
        mesh.name = part;
        mesh.userData.part = part;
        mesh.renderOrder = order;
        group.add(mesh);
      }
      return { grid, strand, finish };
    }

    const rimRadius = 2.04;
    const rimWave = a => .046*Math.cos(8*a)+.041*Math.sin(3*a+.8)+.033*Math.cos(a-.35);
    function rimShape(s,a){
      const notch=(.5+.5*Math.cos(8*a))**13;
      return rimRadius*s*(1-.046*notch*s**9+(.023*Math.sin(2*a+.47)+.012*Math.cos(5*a-.8))*s**3);
    }
    const skirt=(s,a)=>rimWave(a)*s**4+.014*Math.cos(16*a-.12)*s**7
      -.083*s**10*(.62+.38*Math.sin(4*a+.31)**2);
    function bellPoint(u, a, underside = false) {
      const p = Math.max(.0001, u) * Math.PI / 2;
      const s = Math.sin(p), c = Math.max(0, Math.cos(p));
      const r=rimShape(s,a);
      const y=.26+(underside?.46*c**1.15:.93*c**.81)+skirt(s,a);
      return polar(r,a,y);
    }
    const top = batch(), lining = batch(), rim = batch();
    const celadon = new T.Color('#d8f7f1'), lavender = new T.Color('#b2bce3');
    const central = new T.Color('#f5f4ff');
    top.grid(36, 144, (u, v) => bellPoint(u, tau * v), (u, v) => {
      const a = v * tau;
      const c = central.clone().lerp(celadon, .23 + .65 * u);
      return c.lerp(lavender, .05 + .21 * u * (.5 + .5 * Math.cos(a * 8 + u * .7)));
    });
    lining.grid(22, 120, (u, v) => bellPoint(u, tau * v, true));
    rim.strand(280,7,t=>bellPoint(1,t*tau),t=>.011+.004*Math.cos(8*t*tau)**2);
    const mesoglea=gel(0xffffff,.26,.48,true);
    mesoglea.roughness=.20;mesoglea.clearcoatRoughness=.17;mesoglea.ior=1.36;
    top.finish(outer,'bell',mesoglea,4);
    lining.finish(outer,'bell',gel('#bdd5d8',.16),3);
    rim.finish(outer,'bell',gel('#c2c5d8',.64),5);

    const threads = batch(), senses = batch();
    for (let i = 0; i < 192; i++) {
      const a = (i + .5) * tau / 192;
      // Sensory clubs occupy notches on eight axes, interrupting the tentacle fringe.
      if (Math.cos(8 * a) > .978) continue;
      const origin = bellPoint(.992, a);
      const length = .17 + .14 * (.5 + .5 * Math.sin(i * 1.773))
        + .045 * Math.sin(a * 5 + .6);
      threads.strand(11, 5, t => {
        const flare = (.045 + .042 * Math.sin(i * 2.145)) * Math.sin(t * 2.5) + .013 * t;
        const drift = t * (.023 * Math.sin(i * 1.319 + 4 * t) + .012 * Math.sin(t * 7 + a));
        return origin.clone().add(vector(flare * Math.cos(a) - drift * Math.sin(a),
          -length * t, flare * Math.sin(a) + drift * Math.cos(a)));
      }, t => .009 * (1 - .93 * t));
    }
    for (let i = 0; i < 8; i++) {
      const a = i * tau / 8, root = bellPoint(.985, a, true);
      senses.strand(12, 9, t => root.clone().add(polar(.055 * t, a, -.084 * t)),
        t => .010 + .026 * Math.exp(-((t - .76) ** 2) / .036) - .008 * t ** 12);
    }
    threads.finish(outer, 'tentacles', gel('#b4cdd3', .84), 1);
    senses.finish(outer, 'rhopalia', gel('#d6a262', .93), 2);

    // A concave, folded lamella forms each oral arm. The two lip margins fold
    // independently while remaining anchored to the central ciliated groove.
    const arms = batch(), lips = batch();
    const armPale = new T.Color('#fee0d7'), armDeep = new T.Color('#c58ca6');
    for (let i = 0; i < 4; i++) {
      const angle = i * Math.PI / 2, phase = i * 1.71;
      function arm(t, side) {
        const a = angle + .29 * Math.sin(3.8 * t + phase) * t + .32 * t;
        // Leave the four corners of the mouth clear instead of intersecting all
        // four lamellae at their roots.
        const radius = .174 + (.29 + .065 * Math.sin(phase)) * t
          + .18 * Math.sin(t * Math.PI);
        const w = (.064 * (1 - t) + (.214+.030*Math.cos(phase))*Math.sin(t*Math.PI)**.65+.025)
          * (1 - .86 * t ** 6);
        const fold=Math.sin(16*Math.PI*t+phase+2.2*side+.65*Math.sin(t*7))+
          .34*Math.sin(29*Math.PI*t+side*2+phase);
        const twist=.61*Math.sin(t*4.2+phase)+.67*t;
        const edge = Math.abs(side) ** 1.55;
        const across = side * w * (1 + .12 * edge * fold);
        const raisedLip=edge*(w*.42+.035*fold*Math.sin(t*Math.PI));
        const radial = radius + across * Math.sin(twist) + raisedLip * Math.cos(twist);
        const tangential = across * Math.cos(twist) - raisedLip * Math.sin(twist);
        const y = .56 - (1.79 + .15 * Math.sin(phase + .6)) * t
          - .055 * Math.sin(t * Math.PI) + .013 * edge * fold * Math.sin(t * Math.PI);
        return vector(radial*Math.cos(a)-tangential*Math.sin(a)+.28*t*t,
          y+.11*Math.cos(phase)*t**2,
          radial*Math.sin(a)+tangential*Math.cos(a)-.14*t**1.7);
      }
      arms.grid(148,24,(u,v)=>arm(u,2*v-1),(u,v)=>{
        const side = Math.abs(2 * v - 1);
        return armPale.clone().lerp(armDeep, .07 + .39 * side ** 2 + .13 * Math.sin(8 * Math.PI * u + phase) ** 2);
      });
      for (const side of [-1, 1]) {
        lips.strand(148,5,t=>arm(t,side),t=>.007*(1-.8*t));
      }
    }
    arms.finish(outer,'arms',gel(0xffffff,.67,.23,true),1);
    lips.finish(outer, 'arms', gel('#c995a8', .79), 2);

    // Four gastric pouches are equidistant about the stomach. Each C-shaped
    // gonadal ridge curves around its pouch with the open sector facing inward.
    const pouch = batch(), stomachCore = batch(), gonads = batch();
    const gonadTint = new T.Color('#d67581'), gonadLight = new T.Color('#f7b49f');
    function local(a, r, tangent, y) {
      return vector(r * Math.cos(a) - tangent * Math.sin(a), y,
        r * Math.sin(a) + tangent * Math.cos(a));
    }
    function innerY(r) {
      const c = Math.sqrt(Math.max(0, 1 - (r / rimRadius) ** 2));
      return .26 + .46 * c ** 1.15;
    }
    stomachCore.grid(24, 72, (u, v) => {
      const p = .001 + u * (Math.PI - .002), a = v * tau;
      const r = (.32 - .025 * Math.cos(4 * a)) * Math.sin(p);
      return polar(r, a, .704 + .055 * Math.cos(p));
    });
    for (let i = 0; i < 4; i++) {
      const a = (i + .5) * Math.PI / 2;
      pouch.grid(26, 52, (u, v) => {
        const p = .001 + u * (Math.PI - .002), b = v * tau;
        const r = .55 + .427 * Math.sin(p) * Math.cos(b);
        const tangent = .335 * Math.sin(p) * Math.sin(b) * (1 + .17 * Math.cos(b));
        return local(a, r, tangent, innerY(Math.hypot(r, tangent)) + .075 + .082 * Math.cos(p));
      });
      gonads.grid(80, 14, (u, v) => {
        const phi = mix(-2.56, 2.56, u), b = tau * v;
        const taper = .32 + .68 * Math.sin(Math.PI * u) ** .38;
        const corrugation = 1 + .095 * Math.cos(23 * Math.PI * u);
        const width = .069 * taper * corrugation;
        const r = .547 + (.298 + width * Math.cos(b)) * Math.cos(phi);
        const tangent = (.235 + width * Math.cos(b)) * Math.sin(phi);
        return local(a, r, tangent, innerY(Math.hypot(r, tangent)) + .042
          + .043 * taper * Math.sin(b) + .006 * Math.sin(23 * Math.PI * u));
      }, (u, v) => gonadTint.clone().lerp(gonadLight,
        .24 + .34 * (.5 + .5 * Math.cos(23 * Math.PI * u)) + .12 * Math.sin(v * tau)));
    }
    stomachCore.finish(inner, 'stomach', gel('#b4cfda', .67), 1);
    pouch.finish(inner, 'stomach', gel('#b6abcf', .34), 2);
    gonads.finish(inner, 'gonads', gel(0xffffff, 1, .34, true));
    const lip=batch(), fringes=batch();
    const mouthAt=(t,a)=>polar((.135+.039*Math.cos(4*a))*(1+.28*Math.sin(Math.PI*t)),a,
      .488+.202*t-.018*Math.cos(4*a)*(1-t));
    lip.grid(24,72,(u,v)=>mouthAt(u,v*tau));
    lip.strand(80,8,v=>mouthAt(0,v*tau),()=>.014);
    lip.finish(inner,'mouth',gel('#ac86a1',.91),1);
    for(let k=0;k<4;k++) for(let j=0;j<24;j++){
      const a=(k+.5)*Math.PI/2, phi=mix(-2.45,2.45,(j+.5)/24);
      const r=.547+.22*Math.cos(phi),s=.159*Math.sin(phi), y=innerY(Math.hypot(r,s))+.073;
      fringes.strand(10,5,t=>local(a,r-.041*Math.cos(phi)*t+.009*Math.sin(4*t+j)*t,
        s-.032*Math.sin(phi)*t+.008*Math.sin(j+3*t)*t,y+.053*Math.sin(1.45*t)),t=>.0074*(1-.83*t));
    }
    fringes.finish(inner,'filaments',gel('#cfa766',.92),1);

    const canals = batch(), circular = batch();
    const ringEnd = .980;
    function canalPoint(u, a) {
      return polar(rimShape(u,a),a,innerY(rimRadius*u)+.032+skirt(u,a));
    }
    for (let i = 0; i < 16; i++) {
      const a = i * tau / 16;
      const branched = i % 2 === 0, betweenPouches = i % 4 === 0;
      const start = branched ? (betweenPouches ? .134 : .46) : .314;
      const drift = (t) => .012 * Math.sin(Math.PI * t) * Math.sin(a * 3 + t * 4);
      const trunk = t => canalPoint(mix(start, ringEnd, t), a + drift(t));
      canals.strand(33, 6, trunk, t => (branched ? .014 : .010) * (1 - .27 * t));
      if (!branched) continue;
      for (const sign of [-1, 1]) {
        const forkAt = betweenPouches ? .52 : .61;
        const phaseOffset = drift((forkAt - start) / (ringEnd - start));
        function branchAngle(t) {
          return a + phaseOffset * (1 - t) + sign * (.205 + .016 * Math.sin(a * 3))
            * Math.sin(t * Math.PI / 2);
        }
        const fork = t => canalPoint(mix(forkAt, ringEnd, t), branchAngle(t));
        canals.strand(22, 6, fork, t => .0109 - .0039 * t);
        const fork2 = .78, angle2 = branchAngle((fork2 - forkAt) / (ringEnd - forkAt));
        canals.strand(16, 5, t => canalPoint(mix(fork2, ringEnd, t),
          mix(angle2, a + sign * .114, t)), t => .0078 - .0026 * t);
      }
    }
    circular.strand(256, 8, t => canalPoint(ringEnd, tau * t), () => .018);
    canals.finish(inner,'radial',gel('#9aafbf',.72),1);
    circular.finish(inner,'ring',gel('#93a8b9',.79),1);

    for (const group of [outer, inner]) {
      group.rotation.set(.42, -.09, .085, 'XYZ');
    }
    return { outer, inner, center: [0, 0, 0], radius: 2.45 };
  }

  window.BIO_MODELS = window.BIO_MODELS || {};
  window.BIO_MODELS.jelly = {
    name: '海月水母', latin: 'Aurelia aurita', category: '刺胞动物 · 钵水母纲',
    habitat: '北大西洋沿岸等海域。成体漂游在沿海水体，也可进入港湾和河口。',
    summary: '从伞顶望去，四枚马蹄形生殖腺透过胶质伞体显现。翻到下方，四条褶皱的口腕围绕口部伸展，伞缘则密生细短触手。',
    note: '示意成体水母型。通道颜色用于区分组织，细管和缘感器有所加粗；活体的体色、个体姿态和辐管分支可有差异。',
    sources: [{title:"邓迪大学博物馆 · 海月水母 Blaschka 玻璃模型微 CT",url:"https://sketchfab.com/3d-models/blaschka-glass-model-of-moon-jellyfish-0640443120fe4dbaad45e5ab77b5ea72"},
      
      {title:'兰德大学 Richard Fox · 垂唇、胃囊与胃丝的位置',url:'https://lanwebs.lander.edu/faculty/rsfox/invertebrates/aurelia.html'},
      { title: '英国海洋生物协会 MarLIN · 海月水母物种档案', url: 'https://www.marlin.ac.uk/species/detail/2089' },
      { title: '史密森尼环境研究中心 · 海月水母属形态与分布', url: 'https://invasions.si.edu/nemesis/species_summary/-265' },
      { title: 'Frontiers in Physics · 海月水母胃循环管网的形态发生', url: 'https://doi.org/10.3389/fphy.2022.966327' }
    ],
    parts, build
  };
})();
