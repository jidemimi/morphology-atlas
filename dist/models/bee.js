(() => {
  "use strict";
  const parts = [
    {id:"head",name:"头部",system:"体表",location:"身体前端，复眼之间",role:"容纳脑并承载视觉、嗅觉及取食器官。",observe:"自上方查看，头顶还排列着三枚小单眼；它们和左右两枚大复眼的形态不同。"},
    {id:"eyes",name:"复眼",system:"感觉",location:"头部两侧",role:"许多小眼共同接收视觉信息，帮助工蜂飞行和访花。",observe:"放大深色眼面，观察密集的小眼单位。工蜂左右复眼在头顶彼此分开。"},
    {id:"antennae",name:"触角",system:"感觉",location:"前额上成对伸出",role:"感受气味、接触等外界信号。",observe:"从柄节追到明显的转折点，再观察由多个短节组成的鞭部。"},
    {id:"mouth",name:"口器",system:"摄食",location:"头部下方",role:"上颚可操作物料，伸出的舌和周围结构协同采集液体食物。",observe:"转向头部下方，分辨较短的两片上颚和较长的褐色舌部。"},
    {id:"thorax",name:"胸部",system:"运动",location:"头腹之间的多毛区域",role:"承载三对足、两对翅及飞行肌。",observe:"胸背覆盖黄褐色毛。绕向两侧可找到翅基，下方则有三对足的着生点。"},
    {id:"forewings",name:"前翅",system:"飞行",location:"胸部两侧，后翅前方",role:"振动时与同侧后翅配合，产生飞行所需的空气动力。",observe:"前翅较长，翅脉在透明翅膜上围成多个翅室。旋转到背面比较左右两翅。"},
    {id:"hindwings",name:"后翅",system:"飞行",location:"前翅之后，基部位于后胸",role:"飞行时前缘小钩可与前翅后缘扣合，让同侧两片翅协调运动。",observe:"倾斜视角，找出较短窄的后翅。前缘小钩经放大、减数绘制。"},
    {id:"legs",name:"步足",system:"运动",location:"三对足依次连在胸部腹面",role:"支撑、行走和梳理身体，也参与采集花粉。",observe:"从前向后数三对足，逐节追踪粗壮的腿节、胫节与分节的跗节。"},
    {id:"basket",name:"花粉篮",system:"采集",location:"左右后足胫节的外侧",role:"光滑的承托面和边缘刚毛共同固定采集到的花粉团。",observe:"找到后足中段的宽扁结构，沿侧缘观察向内弯的长毛。本标本展示空篮。"},
    {id:"abdomen",name:"腹部",system:"体表",location:"胸部之后，末端逐渐收窄",role:"分节的外骨骼包围消化、循环等内部器官。",observe:"观察前后相接的背板、褐色带纹和段后缘的浅色细毛。体色在个体间会变化。"},
    {id:"crop",name:"蜜囊",system:"消化",location:"食管末端，腹部前方",role:"暂存采集的花蜜。蜜囊可以把内容物送回口部，也可经前胃送往中肠。",observe:"在剖面中沿头胸间的细食管向后，找到琥珀色膨大囊和通往中肠的收窄处。"},
    {id:"midgut",name:"中肠",system:"消化",location:"前胃之后、后肠之前",role:"参与食物消化与营养吸收。",observe:"找到蜜囊后方弯曲、表面具环纹的肠段，再追踪到较细的后肠。"},
    {id:"hindgut",name:"后肠",system:"消化",location:"腹部后半部，连接中肠和肛门",role:"回收部分水分和溶质，直肠暂存排泄物。",observe:"沿细而弯曲的回肠追向腹端，辨认末端的膨大直肠。"},
    {id:"vessel",name:"背血管",system:"循环",location:"腹部背侧，向前延伸入胸部和头部",role:"腹部的心脏推动血淋巴沿主动脉向前流动。",observe:"观察位于消化道上方的一列相连膨大及其向前延伸的较细管段。"},
    {id:"tracheae",name:"气管",system:"呼吸",location:"自体侧向胸腹各处延伸",role:"将气门与体内组织相连，使气体经分支管道交换。",observe:"蓝绿色细支沿纵向干管分出。仅绘主要分支，颜色用于和血管区分。"}
  ];
  parts.push(...[
    ["nerves","脑与腹神经索","神经","头囊内及胸腹部腹侧","脑整合复眼和触角传来的信息，腹神经索把各神经节与附肢相连。","从两侧视叶沿黄色神经下绕食管，再查看胸腹的膨大神经节。"],
    ["tubules","马氏管","排泄","中肠与后肠交界处及其周围的腹腔","从血淋巴中转移废物与离子，通到肠道。","追踪迂回的浅色细管，一端接到中、后肠交界；仅选绘部分管道。"],
    ["ovaries","工蜂卵巢与输卵管","生殖","腹腔两侧","工蜂有发育受限的卵巢，通常不产卵，特定群体条件下卵巢可能活化。","隔离后观察两侧细小的卵巢管和向腹端合流的输卵管。"],
    ["sting","毒囊与螫针","防御","工蜂腹部末端，直肠腹侧","毒囊储存分泌物，螫刺器用于防御。","由较浅的囊体向后追踪与腹端相连的深色针状部位。"],
    ["muscles","胸部飞行肌","运动","中胸为主、翅基之间","纵走和背腹走向的肌群协同改变胸部形状，驱动拍翅。","对照两侧棕红色肌块和肌束表面的长纹，观察食管从其间穿过。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})));

  function build(T) {
    const outer = new T.Group(), inner = new T.Group(), groups = {};
    const inside = new Set(["crop","midgut","hindgut","vessel","tracheae","nerves","tubules","ovaries","sting","muscles"]);
    for (const part of parts) {
      const group = new T.Group();
      group.name = part.name;
      group.userData.part = part.id;
      (inside.has(part.id) ? inner : outer).add(group);
      groups[part.id] = group;
    }
    const V = (x,y,z) => new T.Vector3(x,y,z);
    const tau = 2*Math.PI, upright = V(0,1,0);
    const sph = new T.SphereGeometry(1,24,16);
    function mat(color,opts = {}) { return new T.MeshStandardMaterial({color,roughness:0.66,...opts}); }
    const chest = mat(0x735333), amber = mat(0x9b632c), dark = mat(0x382c27), black = mat(0x29282a);
    const foot = mat(0x78502e), straw = mat(0xb28c55), hair = mat(0xd6ae73), hairDark = mat(0xa17a45);
    const licorice = mat(0x28272c,{roughness:0.31}), corset = mat(0x5c422e);
    const iris = mat(0xffffff,{vertexColors:true,flatShading:true,roughness:0.37,metalness:0.09});
    const membrane = new T.MeshPhysicalMaterial({color:0xe4dfd3,roughness:.32,iridescence:.14,
      iridescenceThicknessRange:[110,250],transparent:true,opacity:.31,
      depthWrite:false,side:T.DoubleSide});
    const vein = mat(0x756751), costal = mat(0x624f3f), basketSkin = mat(0x714a2e,{roughness:0.39});
    const honey = mat(0xe4a84c,{roughness:0.4}), duct = mat(0xe3c28a);
    const gastric = mat(0xca8760), gutRing = mat(0xdba17b), gut = mat(0xc99c81);
    const heartSkin = mat(0xc77369), air = mat(0x64a9a7);

    function add(id,geo,skin) {
      const m = new T.Mesh(geo,skin);
      m.userData.part = id; groups[id].add(m); return m;
    }
    function oval(id,center,radii,skin,rot) {
      const m=add(id,sph,skin);
      m.position.copy(center); m.scale.copy(radii);
      if(rot) m.rotation.set(...rot);
      return m;
    }
    function tube(id,coords,r,skin,segments=16,sides=7, taper) {
      const path = new T.CatmullRomCurve3(coords);
      const geo = new T.TubeGeometry(path,segments,r,sides,false);
      if (taper) {
        const attr=geo.attributes.position, v=V(0,0,0);
        for(let i=0;i<=segments;i++) {
          const t=i/segments, p=path.getPointAt(t), k=taper(t);
          for(let j=0;j<=sides;j++){
            const n=i*(sides+1)+j;
            v.fromBufferAttribute(attr,n).sub(p).multiplyScalar(k).add(p);
            attr.setXYZ(n,v.x,v.y,v.z);
          }
        }
        geo.computeVertexNormals();
      }
      return add(id,geo,skin);
    }
    function grid(id,nu,nv,fn,skin,shade) {
      const positions=[], colors=[], index=[];
      for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){
        const u=i/nu,v=j/nv,p=fn(u,v);
        positions.push(p.x,p.y,p.z);
        if(shade){const c=shade(u,v);colors.push(c.r,c.g,c.b);}
        if(i<nu&&j<nv){const a=i*(nv+1)+j,b=a+nv+1;index.push(a,a+1,b,b,a+1,b+1);}
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
      if(shade)g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
      g.setIndex(index);g.computeVertexNormals();return add(id,g,skin);
    }
    const instances = (id,base,skin,transforms) => {
      if(!transforms.length) return;
      const mesh=new T.InstancedMesh(base,skin,transforms.length);
      const transform=new T.Matrix4(),rotation=new T.Quaternion();
      transforms.forEach(({p,d,l,r},i)=>{
        rotation.setFromUnitVectors(upright,d);
        transform.compose(p.clone().addScaledVector(d,l/2),rotation,V(r,l,r));
        mesh.setMatrixAt(i,transform);
      });
      mesh.instanceMatrix.needsUpdate=true; mesh.computeBoundingSphere();
      mesh.userData.part=id; groups[id].add(mesh);
    };
    // Coordinates run from the head (−X) to the abdomen (+X), Y is dorsal.
    const headAt=V(-1.18,0.01,0), thoraxAt=V(-0.40,0.12,0);
    // The worker's broad upper face narrows toward the mandibles.
    const capsule=new T.SphereGeometry(1,44,32);
    const vertex=capsule.attributes.position;
    for(let k=0;k<vertex.count;k++){
      const x=vertex.getX(k),y=vertex.getY(k),z=vertex.getZ(k);
      const chin=Math.max(0,-y);
      vertex.setXYZ(k,x*(1-.12*chin)-.11*chin,y,z*(1-.39*chin+.045*Math.max(0,y)));
    }
    capsule.computeVertexNormals();
    const face=add("head",capsule,dark);face.position.copy(headAt);face.scale.set(.46,.49,.465);
    oval("thorax",thoraxAt,V(0.67,0.55,0.52),chest);
    oval("thorax",V(-0.055,0.25,0),V(0.35,0.31,0.405),corset);
    oval("thorax",V(0.17,0.06,0),V(0.27,0.32,0.33),dark);
    const cone = new T.ConeGeometry(1,1,4,1,false);
    let seed=365;
    function rand() {seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
    function coat(id,center,axes,count,hairLength, skip) {
      const light=[], shade=[];
      for(let i=0;i<count;i++){
        const y=1-2*(i+0.5)/count, a=i*2.399963+0.06*(rand()-0.5);
        const w=Math.sqrt(1-y*y), x=w*Math.cos(a), z=w*Math.sin(a);
        if(skip && skip(x,y,z))continue;
        const p=V(center.x+axes.x*x,center.y+axes.y*y,center.z+axes.z*z);
        const normal=V(x/axes.x,y/axes.y,z/axes.z).normalize();
        const d=normal.add(V(0.60+0.15*rand(),-0.18,0.17*(rand()-0.5))).normalize();
        const l=hairLength*(0.43+0.73*rand()), r=0.0044+0.0029*rand();
        const arr=rand()>0.33?light:shade;
        arr.push({p,d,l,r});
        if(i%5===0) arr.push({p:p.clone().addScaledVector(d,l*0.45),
          d:d.clone().add(V(0.30,0.30,0.25)).normalize(),l:l*0.43,r:r*0.5});
      }
      instances(id,cone,hair,light);instances(id,cone,hairDark,shade);
    }
    coat("thorax",thoraxAt,V(0.665,0.545,0.515),3450,0.135,(x,y)=>x>0.54&&y>0.12);
    coat("head",headAt,V(0.452,0.48,0.449),620,0.064,(_x,y,z)=>Math.abs(z)>0.59||y< -0.53);

    // Use an actual triangulated eye surface; differences in facet inclination
    // and colour survive magnification without relying on a remote image map.
    const eyeBase=new T.Color(0x28262b),eyeTint=new T.Color(0x534347);
    for(const sign of [-1,1]){
      const g=new T.IcosahedronGeometry(1,7);
      const attr=g.attributes.position,col=[];
      for(let i=0;i<attr.count;i+=3){
        const c=eyeBase.clone().lerp(eyeTint,0.1+0.53*rand());
        for(let j=0;j<3;j++)col.push(c.r,c.g,c.b);
      }
      g.setAttribute("color",new T.Float32BufferAttribute(col,3));
      const eye=add("eyes",g,iris);eye.position.set(-1.335,0.118,sign*0.362);
      eye.scale.set(0.275,0.36,0.136);eye.rotation.z=-0.30;eye.rotation.y=-sign*0.40;
      const socket=V(-1.54,0.193,0.17*sign),elbow=V(-1.74,0.60,0.285*sign);
      oval("antennae",socket,V(0.055,0.048,0.044),amber);
      tube("antennae",[socket,V(-1.68,0.34,0.225*sign),elbow],0.031,dark,14,8);
      const tip=V(-2.16,0.64,0.45*sign);
      const feeler=new T.CatmullRomCurve3([elbow,V(-1.82,0.69,0.33*sign),V(-2.00,0.72,0.389*sign),tip]);
      tube("antennae",feeler.points,0.026,black,24,8,t=>1-0.44*t);
      for(let j=1;j<=9;j++){
        const p=feeler.getPointAt(j/10),rad=0.027-0.009*j/10;
        oval("antennae",p,V(rad*0.70,rad,rad),corset);
      }
      oval("mouth",V(-1.45,-0.27,0.14*sign),V(0.185,0.110,0.076),corset,[0,0,0.39]);
      tube("mouth",[V(-1.39,-0.26,0.065*sign),V(-1.49,-0.41,0.095*sign),
        V(-1.65,-0.48,0.06*sign)],0.036,amber,12,7,t=>1-0.55*t);
    }
    for(const v of [[-1.34,0.421,0],[-1.23,0.433,0.13],[-1.23,0.433,-0.13]])
      oval("head",V(...v),V(0.046,0.032,0.042),licorice);
    tube("mouth",[V(-1.42,-0.31,0),V(-1.54,-0.46,0),V(-1.72,-0.55,0),
      V(-1.81,-0.55,0)],0.026,mat(0x945737),18,8,t=>1-0.45*t);
    oval("mouth",V(-1.815,-0.55,0),V(0.034,0.022,0.021),mat(0xb2774e));

    // Six visible abdominal segments taper independently at their posterior
    // margins; both pigment and a narrow fringe follow those margins.
    const shell=mat(0xffffff,{roughness:.47,vertexColors:true,side:T.DoubleSide});
    const stripes=[0x976331,0xa26d36,0x966337,0x755539,0x514034,0x40372e];
    const radii=[0.17,0.39,0.53,0.55,0.50,0.37,0.025];
    const knots=[0.16,0.44,0.79,1.15,1.48,1.76,2.00];
    const yAt=x=>0.078+0.060*Math.sin((x-0.16)*2.25)-0.078*(x-0.16);
    const tipColor=new T.Color(0x382d28), pale=new T.Color(0xb19870);
    const fringe=[];
    for(let ring=0;ring<6;ring++){
      const baseColor=new T.Color(stripes[ring]);
      function shellPoint(u,v){
        const dx=knots[ring+1]-knots[ring],x=knots[ring]+dx*u;
        const m0=(radii[ring+1]-radii[Math.max(0,ring-1)])/
          (knots[ring+1]-knots[Math.max(0,ring-1)]);
        const m1=(radii[Math.min(6,ring+2)]-radii[ring])/
          (knots[Math.min(6,ring+2)]-knots[ring]);
        const rad=(1-u)**2*((1+2*u)*radii[ring]+u*m0*dx)+
          u*u*((3-2*u)*radii[ring+1]+(u-1)*m1*dx);
        const a=tau*v,back=Math.cos(a),shoulder=.5+.5*back;
        const lip=.012*shoulder*Math.sin(Math.PI*u**3);
        return V(x+.07*shoulder*Math.sin(Math.PI*x/2),yAt(x)+(rad+lip)*back*(back<0?.77:.95),(rad+lip)*Math.sin(a));
      }
      grid("abdomen",18,48,shellPoint,shell,(u,v)=>{
        const dorsal=.5+.5*Math.cos(tau*v);
        const transition=Math.max(0,Math.min(1,(u-.35-.18*(1-dorsal))/.31));
        const darken=transition*transition*(3-2*transition);
        const c=baseColor.clone().lerp(tipColor,.86*darken);
        c.lerp(pale,(.20+.23*(1-dorsal))*Math.exp(-((u-.903)**2)/.0026));
        return c.multiplyScalar(.79+.19*dorsal+.035*Math.sin(tau*v*3+u*4+ring));
      });
      if(ring>0&&ring<5)for(let j=0;j<88;j++){
        const v=(j+0.15*rand())/88,p=shellPoint(0.90+0.08*rand(),v),a=tau*v;
        fringe.push({p,d:V(0.70,0.64*Math.cos(a),0.66*Math.sin(a)).normalize(),
          l:0.024+0.019*rand(),r:0.0045});
      }
    }
    instances("abdomen",cone,hair,fringe);
    oval("abdomen",V(1.996,yAt(2),0),V(0.025,0.025,0.022),dark);

    for(const s of [-1,1]){
      // Coordinates represent the individual coxa, femur, tibia and tarsus.
      const layout=[
        [[-0.78,-0.13,0.27],[-0.96,-0.29,0.40],[-1.19,-0.54,0.54],[-1.09,-0.91,0.76],[-1.45,-1.03,0.88]],
        [[-0.45,-0.21,0.32],[-0.43,-0.34,0.49],[-0.49,-0.67,0.75],[-0.29,-0.94,1.06],[-0.59,-1.06,1.18]],
        [[-0.05,-0.15,0.29],[0.12,-0.31,0.43],[0.55,-0.44,0.65],[0.82,-0.91,0.82],[0.47,-1.19,0.99]]
      ];
      for(let k=0;k<3;k++){
        const [base,coxa,knee,ankle,toes]=layout[k].map(([x,y,z])=>V(x,y,z*s));
        const step=(s>0?[-.12,.13,-.06]:[.13,-.10,.12])[k];
        knee.x+=step*.28;ankle.x+=step*.75;toes.x+=step;
        ankle.z+=s*(k-1)*.052;toes.z+=s*(k-1)*.081;
        // Rounded articulations prevent open tube ends at the bends of the leg.
        oval("legs",coxa,V(.064,.060,.057),dark);
        tube("legs",[base,coxa,knee],k===2?0.080:0.060,dark,15,9,t=>0.67+0.53*Math.sin(Math.PI*t));
        oval("legs",knee,V(0.065,0.059,0.060),foot);
        oval("legs",ankle,k===2?V(.070,.059,.056):V(.054,.055,.054),foot);
        if(k<2){
          const bow=knee.clone().lerp(ankle,.53).add(V(k===0?.021:.028,-.006,s*.009));
          tube("legs",[knee,bow,ankle],.047,foot,14,10,t=>.78+.21*t+.19*Math.sin(Math.PI*t));
          const shin=new T.CatmullRomCurve3([knee,bow,ankle]);
          for(let j=0;j<7;j++){
            const root=shin.getPointAt(.27+.10*j).add(V(.006,0,s*.039));
            tube("legs",[root,root.clone().add(V(.010,-.016,s*.020)),
              root.clone().add(V(.019,-.042,s*.029))],.0042,hairDark,4,4,t=>1-.88*t);
          }
        } else {
          // Concave lateral face of each polished tibia, fringed by stiff setae.
          const dir=ankle.clone().sub(knee).normalize(), across=V(-dir.y,dir.x,0).normalize();
          function tibia(u,v,inside=false){
            const q=2*v-1, width=.036+.070*Math.sin(Math.PI*u)**.83+.046*u;
            const edge=.019+.025*Math.sin(Math.PI*u);
            const outward=edge-(inside?.072:.031)*Math.sqrt(Math.max(0,1-q*q));
            return knee.clone().lerp(ankle,u).addScaledVector(across,width*q)
              .add(V(0,0,s*outward));
          }
          const basin=mat(0x68452e,{side:T.DoubleSide,roughness:.32});
          grid('basket',26,20,tibia,basin);
          grid('basket',26,20,(u,v)=>tibia(u,1-v,true),basketSkin);
          for(const end of [0,1])grid('basket',2,20,(t,v)=>tibia(end,v).lerp(tibia(end,v,true),t),basin);
          for(const edge of [0,1])for(let j=1;j<=12;j++){
            const u=j/14+0.02,p=tibia(u,edge), toward=(edge===0?1:-1);
            const mid=p.clone().addScaledVector(across,toward*0.010).add(V(0,0,s*0.050));
            const end=p.clone().addScaledVector(across,toward*0.060).addScaledVector(dir,0.030).add(V(0,0,s*0.079));
            tube("basket",[p,mid,end],0.0045,straw,5,4,t=>1-0.83*t);
          }
        }
        const path=new T.CatmullRomCurve3([ankle,ankle.clone().lerp(toes,0.45).add(V(0,-0.034,0)),toes]);
        for(let j=0;j<5;j++){
          const t0=j===0?0:0.43+(j-1)*0.1425,t1=j===0?0.43:0.43+j*0.1425;
          const broad=j===0&&k===2,w=(k===2?.052:.034)*(j===0?1:.66-.055*j);
          const end=path.getPointAt(t1);
          tube("legs",[path.getPointAt(t0),path.getPointAt((t0+t1)/2),end],
            w,j===0?foot:dark,8,8,t=>1-.26*t+(broad?.16:.09)*Math.sin(Math.PI*t));
          oval("legs",end,V(.76*w,.76*w,.76*w),dark);
        }
        for(const v of [-1,1]) tube("legs",[toes,toes.clone().add(V(-0.052,0.002,v*0.026)),
          toes.clone().add(V(-0.071,0.034,v*0.034))],0.010,dark,5,5,t=>1-0.75*t);
      }
      for(const fore of [false,true]){
        const name=fore?"forewings":"hindwings";
        const origin=fore?V(-0.63,0.42,0.33*s):V(-0.19,0.36,0.36*s);
        const reach=fore?V(0.98,0.93,1.64*s):V(1.13,0.57,1.10*s);
        const chord=V(0.91,-0.32,-0.25*s).normalize();
        function wing(u,v){
          const fan=Math.sin(Math.PI*(.003+.996*u))**.60;
          const breadth=(fore?.82:.67)*fan*(.46+.98*u);
          const camber=Math.sin(Math.PI*v)*fan;
          return origin.clone().addScaledVector(reach,u).addScaledVector(chord,(v-.37)*breadth)
            .add(V(-.20*fan+.06*u*u,.095*fan*(1-.48*v)+.061*camber-.066*u**3,s*.048*camber));
        }
        const membraneMesh=grid(name,36,10,wing,membrane);
        membraneMesh.renderOrder=1;
        function veinLine(nodes,radius,skin=vein){
          tube(name,nodes.map(([u,v])=>wing(u,v)),radius,skin,Math.max(7,3*nodes.length),5,
            t=>1-0.27*t);
        }
        const steps=Array.from({length:10},(_,i)=>i/9);
        veinLine(steps.map(u=>[u,0]),fore?0.016:0.012,costal);
        veinLine(steps.map(u=>[u,1]),fore?0.008:0.006);
        veinLine([[0,0.3],[0.22,0.20],[0.43,0.14],[0.68,0.12],[0.87,0.21],[0.98,0.34]],0.009);
        veinLine([[0.02,0.54],[0.24,0.48],[0.43,0.43],[0.60,0.39],[0.73,0.40],[0.90,0.60]],0.009);
        veinLine([[0.08,0.66],[0.25,0.70],[0.43,0.69],[0.63,0.81],[0.73,0.94]],0.008);
        if(fore){
          veinLine([[0.38,0.16],[0.42,0.29],[0.43,0.43]],0.008);
          veinLine([[0.53,0.42],[0.57,0.23],[0.63,0.13]],0.007);
          veinLine([[0.65,0.39],[0.71,0.25],[0.74,0.13]],0.007);
          veinLine([[0.34,0.46],[0.32,0.60],[0.33,0.70]],0.008);
          veinLine([[0.57,0.40],[0.53,0.55],[0.52,0.73]],0.008);
        }else for(let j=0;j<6;j++){
          const p=wing(0.21+0.052*j,0);
          tube(name,[p,p.clone().add(V(-0.024,0.021,0.007*s)),
            p.clone().add(V(-0.031,0.008,0.013*s))],0.0046,costal,5,4);
        }
        oval(name,origin,V(0.118,0.075,0.065),amber);
      }
    }

    // Compartments of the gut are connected by geometry so the user can trace
    // their order. All digestive structures lie below the dorsal vessel.
    tube("crop",[V(-1.52,-0.22,0),V(-1.22,-0.06,0),V(-0.70,0.075,0),V(-0.13,0.08,0),
      V(0.24,0.08,0),V(0.47,0.055,0)],0.034,duct,32,8);
    oval("crop",V(0.55,0.065,0),V(0.31,0.20,0.22),honey,[0,0,-0.08]);
    oval("crop",V(0.795,0.018,0.018),V(0.102,0.1,0.092),duct);
    const gutPath=new T.CatmullRomCurve3([V(0.80,0.032,0.023),V(1.00,0.14,0.028),
      V(1.28,0.091,0.050),V(1.41,-0.077,0.053),V(1.26,-0.20,0.057),V(1.09,-0.188,0.064)]);
    tube("midgut",gutPath.points,0.119,gastric,40,13,t=>0.65+0.33*Math.sin(Math.PI*t));
    const ringGeo=new T.TorusGeometry(1,0.065,5,22);
    for(let j=1;j<15;j++){
      const t=j/15,p=gutPath.getPointAt(t),along=gutPath.getTangentAt(t);
      const ring=add("midgut",ringGeo,gutRing);
      ring.position.copy(p);ring.quaternion.setFromUnitVectors(V(0,0,1),along);
      ring.scale.setScalar(0.119*(0.65+0.33*Math.sin(Math.PI*t)));
    }
    tube("hindgut",[V(1.09,-0.188,0.064),V(0.99,-0.225,0.044),V(1.11,-0.277,-0.066),
      V(1.38,-0.218,-0.061),V(1.51,-0.085,-0.051),V(1.65,-0.113,-0.012)],0.043,gut,32,8);
    oval("hindgut",V(1.66,-0.14,-0.01),V(0.20,0.102,0.115),gut,[0,0,-0.13]);
    tube("hindgut",[V(1.78,-0.15,-0.01),V(1.90,-0.125,0),V(1.986,-0.10,0)],0.041,gut,13,7,t=>1-0.60*t);

    const back=[
      V(1.83,0.12,0),V(1.62,0.28,0),V(1.36,0.405,0),V(1.08,0.474,0),
      V(0.83,0.445,0),V(0.56,0.357,0),V(0.25,0.205,0),
      V(-0.03,0.22,0),V(-0.42,0.31,0),V(-0.86,0.235,0),V(-1.27,0.19,0)];
    tube("vessel",back,0.028,heartSkin,44,8);
    const dorsal=new T.CatmullRomCurve3(back.slice(0,7));
    for(let i=0;i<5;i++){
      const t=0.10+0.185*i,p=dorsal.getPointAt(t),m=oval("vessel",p,V(0.041,0.125,0.045),heartSkin);
      m.quaternion.setFromUnitVectors(upright,dorsal.getTangentAt(t));
    }
    for(const s of [-1,1]){
      const main=[V(-1.16,0.037,0.19*s),V(-0.76,0.074,0.23*s),V(-0.38,0.049,0.31*s),
        V(0.07,0.028,0.18*s),V(0.42,0.035,0.245*s),V(0.85,-0.015,0.30*s),
        V(1.32,-0.03,0.29*s),V(1.74,-0.096,0.14*s)];
      tube("tracheae",main,0.023,air,40,7);
      for(let j=1;j<7;j++){
        const p=main[j], high=p.clone().add(V(-0.08,0.12,-0.064*s)), low=p.clone().add(V(0.065,-0.11,-0.042*s));
        tube("tracheae",[p,p.clone().lerp(high,0.45),high,high.clone().add(V(-0.082,0.044,-0.054*s))],0.016,air,9,6,t=>1-0.57*t);
        tube("tracheae",[p,p.clone().lerp(low,0.53),low,low.clone().add(V(0.055,-0.053,-0.042*s))],0.013,air,9,6,t=>1-0.60*t);
        tube("tracheae",[high,high.clone().add(V(0.036,0.045,-0.053*s)),
          high.clone().add(V(0.080,0.068,-0.084*s))],0.009,air,7,5,t=>1-0.60*t);
      }
    }
    const neural=mat(0xdab366),renal=mat(0x91b397),ovarian=mat(0xd8a27b),fiber=mat(0xb7715b),ribs=mat(0xd79774);
    const nerveAxis=[V(-1.37,-.08,0),V(-.97,-.16,0),V(-.48,-.22,0),V(-.05,-.13,0),V(.29,-.106,0),V(.66,-.22,0),V(1.1,-.32,0),V(1.50,-.27,0),V(1.72,-.22,0)];
    tube("nerves",nerveAxis,.014,neural,42);
    for(const p of nerveAxis.slice(1,-1))oval("nerves",p,V(.061,.026,.041),neural);
    for(const s of [-1,1]){
      oval("nerves",V(-1.36,.115,.071*s),V(.112,.115,.104),neural);
      tube("nerves",[V(-1.39,.10,.073*s),V(-1.35,.012,.094*s),V(-1.37,-.08,0)],.016,neural,11);
      tube("nerves",[V(-1.38,.11,.08*s),V(-1.38,.09,.19*s),V(-1.36,.061,.28*s)],.025,neural,10);
      for(let j=1;j<7;j++){const p=nerveAxis[j];tube("nerves",[p,p.clone().add(V(.022,.012,.06*s)),p.clone().add(V(.065,.045,.13*s))],.007,neural,8,5);}
      for(let j=0;j<5;j++){const curve=[V(1.09,-.188,.064)];for(let k=0;k<14;k++){const t=k/13,w=t*8+j*1.2;curve.push(V(1.08+.38*t+.075*Math.sin(w),-.174+.12*t+.072*Math.cos(w+j),s*(.11+.074*Math.cos(w*.75))));}
        tube("tubules",curve,.0081,renal,33,6);}
      for(let j=0;j<3;j++)tube("ovaries",[V(.88+.044*j,.18,.16*s),V(1.05,.17+.018*j,.19*s),V(1.25,.075,.20*s),V(1.38,.002,.16*s)],.012,ovarian,18);
      tube("ovaries",[V(1.38,.002,.16*s),V(1.53,-.13,.135*s),V(1.68,-.21,.067*s),V(1.74,-.23,0)],.015,ovarian,13);
      oval("muscles",V(-.48,.12,.135*s),V(.29,.19,.12),fiber);
      oval("muscles",V(-.33,.087,.235*s),V(.105,.23,.073),fiber,[0,0,-.18]);
      for(let j=0;j<5;j++)tube("muscles",[V(-.70,.15+.012*j,.14*s),V(-.50,.24+.011*j,.17*s),V(-.30,.16+.012*j,.14*s)],.0062,ribs,10,5);
    }
    oval("sting",V(1.56,-.21,.079),V(.108,.042,.044),mat(0xd9ba8c));
    tube("sting",[V(1.60,-.22,.071),V(1.74,-.244,.044),V(1.86,-.20,.010),V(1.99,-.128,0)],.016,mat(0x755b49),17,7,t=>1-.84*t);
    return {outer,inner,center:[0,0,0],radius:2.45};
  }

  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.bee={
    name:"西方蜜蜂",latin:"Apis mellifera",category:"昆虫",
    habitat:"群居于蜂巢中，工蜂在周边的开花植物间访花采集。",
    summary:"以成年工蜂为原型。追踪后足的花粉篮，再切开腹部，观察暂存花蜜的蜜囊如何接入消化道。",
    note:"模型放大展示毫米至厘米尺度的工蜂形态。体毛、小眼、翅钩与气管作减数示意；内部颜色用于区分器官，翅脉不作为亚种鉴别图。",
    sources:[{title:"ETAIN / Arno Thielens · 成年西方蜜蜂工蜂 CT",url:"https://sketchfab.com/3d-models/western-honeybee-adult-worker-ct-scan-ee629bd30e4a47899de1b30b9b71c905"},
      
      {title:"佛罗里达大学 IFAS · 西方蜜蜂",url:"https://ask.ifas.ufl.edu/publication/in1005"},
      {title:"阿肯色大学推广部 · 蜜蜂内部和外部解剖",url:"https://www.uaex.uada.edu/farm-ranch/special-programs/beekeeping/about-honey-bees.aspx"},
      {title:"亚利桑那州立大学 · 工蜂解剖图",url:"https://askabiologist.asu.edu/honey-bee-anatomy"},
      {title:"工蜂腹部器官的显微 CT 重建",url:"https://doi.org/10.3390/insects13060556"},
      {title:"工蜂前后翅的耦合结构与功能",url:"https://www.sciencedirect.com/science/article/pii/S002219101930191X"}
    ],parts,build
  };
})();
