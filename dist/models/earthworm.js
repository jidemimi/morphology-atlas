(() => {
  "use strict";
  const parts=[
    ["wall","体壁与体节","体表与气体交换","由头端至尾端的环形体节","湿润的体表可进行气体交换，体壁肌肉协同体腔液驱动蠕动。","背部比腹面颜色深，前端较尖，尾端较平。放大可沿横沟辨认相邻体节。"],
    ["mouth","围口节与口前叶","摄食","前端第一体节附近","口前叶越过口部，接触土壤并辅助取食，食物从下方的口进入。","旋转到尖圆的头端腹面，找到口前叶遮住的暗色口裂。"],
    ["clitellum","环带","生殖","成体前段约第32～37节的背侧与体侧","分泌形成卵茧等所需的物质。","色泽较浅的鞍形隆起从背侧覆盖两侧；翻至腹面能看到覆盖范围的变化。"],
    ["setae","刚毛","运动","大多数体节腹侧和腹外侧，通常每节四对","刚毛抵住土壤，在蠕动时提供局部支点。","从腹面观察成对的短毛。模型放大并选绘若干体节的刚毛。"],
    ["pharynx","咽与食管","消化","口后、身体前段的中轴","咽的肌肉摄入食物，较细的食管向后连接嗉囊。","从口沿膨大的咽向后看，食管被数对环绕的血管夹在中央。"],
    ["crop","嗉囊","消化","食管之后，约在第15～16体节","薄壁囊状部位暂存摄入的有机碎屑及土壤颗粒。","前后对照两个膨大部，先到达的较浅色囊体是嗉囊。"],
    ["gizzard","砂囊","消化","紧接嗉囊，约在第17～18体节","强健肌层配合吞入的砂粒研磨食物。","隔离后观察收窄的两端以及壁外表示肌层方向的纹理。"],
    ["intestine","肠与肛门","消化","约从第19体节开始，延伸至身体末端","完成消化和吸收，残余物经末端肛门排出。","沿管道追踪至尾端。在剖面中比较肠、背血管和腹神经索的相对位置。"],
    ["vessels","背、腹血管","循环","消化道背面与腹面各有一条纵向大血管","封闭的血管系统输送含氧血液及营养物质。","背血管沿肠背面前行，腹血管在肠下方。前部的弧形血管将两者相连。"],
    ["arches","主动脉弓","循环","前段围绕食管的五对弧形血管","收缩时将血液从背血管输送到腹血管。","从前向后数左右成对的弓，两侧在食管背、腹两面与纵向血管连接。"],
    ["nerve","脑神经节与腹神经索","神经","咽背侧的成对神经节向两侧下绕，接腹面纵索","接收感觉信息，并通过各节神经支配肌肉。","找到咽两侧环行的两条神经，再比较腹神经索与其上方的腹血管。"],
    ["nephridia","后肾管","排泄","体腔中多个体节成对分布","纤毛漏斗收集体腔液，盘曲小管参与重吸收与排泄。","在放大的代表体节内追踪浅绿色漏斗和盘管。细管转向体壁的一端开口于体外。"],
    ["vesicles","贮精囊与受精囊","生殖","前段，成对分布于食管周围","贮精囊容纳自身成熟中的精细胞，受精囊贮存交配时获得的精子。","较大的浅色分叶囊是贮精囊，前段细小圆囊是受精囊。"],
    ["gonads","精巢、卵巢与生殖管","生殖","前部体腔，位于环带之前","同一个体产生雌雄配子，经各自的生殖管输出。","较小的精巢位于前方，卵巢更靠后。为清楚显示，腺体和导管经放大。"]
  ].map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  const exterior=new Set(["wall","mouth","clitellum","setae"]);
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),groups={},batches={};
    const V=(x,y,z)=>new T.Vector3(x,y,z),C=value=>new T.Color(value),tau=2*Math.PI;
    const mix=(a,b,t)=>C(a).lerp(C(b),Math.min(1,Math.max(0,t)));
    for(const p of parts){const g=new T.Group();g.name=p.name;g.userData.part=p.id;(exterior.has(p.id)?outer:inner).add(g);groups[p.id]=g;}
    function grid(id,rows,cols,at,wrap=true){
      const batch=batches[id]||(batches[id]={p:[],c:[],indices:[]});
      const off=batch.p.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
        const [q,color]=at(i/rows,j/(wrap?cols:cols-1)),c=color.isColor?color:C(color);
        batch.p.push(q.x,q.y,q.z);batch.c.push(c.r,c.g,c.b);
      }
      for(let i=0;i<rows;i++)for(let j=0;j<(wrap?cols:cols-1);j++){
        const a=off+i*cols+j,b=off+i*cols+(j+1)%cols;
        batch.indices.push(a,b,b+cols,a,b+cols,a+cols);
      }
    }
    function bend(id,points,radius,color,steps=16,sides=8){
      const path=new T.CatmullRomCurve3(points),frames=path.computeFrenetFrames(steps,false);
      const rings=Array.from({length:steps+1},(_,i)=>path.getPointAt(i/steps));
      grid(id,steps,sides,(u,v)=>{const i=Math.round(u*steps),angle=tau*v,r=typeof radius==="number"?radius:radius(u);
        const p=rings[i].clone().addScaledVector(frames.normals[i],Math.cos(angle)*r).addScaledVector(frames.binormals[i],Math.sin(angle)*r);
        return [p,typeof color==="function"?color(u,v):color];});
    }
    function oval(id,c,s,color,axes){
      grid(id,11,21,(u,v)=>{const lat=Math.PI*u,lon=tau*v,dx=s[0]*Math.sin(lat)*Math.cos(lon),dy=s[1]*Math.cos(lat),dz=s[2]*Math.sin(lat)*Math.sin(lon);
        const p=axes?c.clone().addScaledVector(axes[0],dx).addScaledVector(axes[1],dy).addScaledVector(axes[2],dz):V(c.x+dx,c.y+dy,c.z+dz);
        return [p,typeof color==="function"?color(u,v):color];});
    }
    function finish(roughness={}){
      for(const [id,b] of Object.entries(batches)){
        const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(b.p,3));geo.setAttribute("color",new T.Float32BufferAttribute(b.c,3));geo.setIndex(b.indices);geo.computeVertexNormals();
        const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:roughness[id]??.69,side:T.DoubleSide}));
        mesh.userData.part=id;groups[id].add(mesh);
      }
      return {outer,inner,center:[0,0,0],radius:2.45};
    }

    // Serial positions are anchored to arc length, so ducts do not detach on bends.
    const spine=new T.CatmullRomCurve3([[-1.95,.84,.20],[-1.56,.73,.20],[-1.22,.32,.12],[-.78,-.02,-.03],[-.22,-.03,-.07],[.30,.30,-.02],[.94,.59,.01],[1.50,.52,.025],[1.80,.08,.06],[1.61,-.40,.055],[1.10,-.64,.04],[.60,-.72,-.025],[.29,-.99,-.06],[.43,-1.25,-.04],[.89,-1.36,-.02]].map(a=>V(...a)));
    const count=122;
    const centers={},basis={};
    const limit=u=>Math.max(0,Math.min(1,u));
    function frame(u){u=limit(u);if(!basis[u]){
      // All tissues follow the same local extension and contraction of the body.
      const travel=u+.018*Math.sin(Math.PI*u)*Math.sin(tau*u*1.35-.48);
      const t=spine.getTangentAt(travel),side=V(-t.y,t.x,0).normalize();
      basis[u]=[side,t.clone().cross(side).normalize(),t];centers[u]=spine.getPointAt(travel);
    }return basis[u];}
    function center(u,l=0,d=0){u=limit(u);const b=frame(u);return centers[u].clone().addScaledVector(b[0],l).addScaledVector(b[1],d);}
    const rad=u=>(.125+.018*Math.sin(Math.PI*u)-.026*u+.014*Math.exp(-(((u-.94)/.046)**2))
      -.010*Math.sin(2.8*Math.PI*u-.25))*Math.min(1,.21+u*28,Math.sqrt(Math.max(0,(1-u)/.025)));
    const flatten=u=>.93-.18*u*u-.24*Math.exp(-(((u-.945)/.073)**2));
    const ring=(u,a,r=rad(u))=>center(u,r*Math.cos(a),r*flatten(u)*Math.sin(a));
    grid("wall",count*8,48,(u,v)=>{
      const a=tau*v,k=(u*count+.023*Math.sin(2*a+14*u)+1)%1,dorsal=.5+.5*Math.sin(a);
      const dist=Math.min(k,1-k),furrow=Math.exp(-(dist**2)/.009);
      const warm=.40+.40*Math.sin(5*u+1.1)+.11*Math.sin(11*u);
      let col=mix(0xd4ad97,0x673c43,dorsal**.87*(.62+.34*warm));
      col.lerp(C(0x6f4445),.14*furrow+.13*Math.exp(-((1-dorsal)**2)/.00028)*Math.sin(Math.PI*u));
      col.lerp(C(0xcb7e71),.075*(.5+.5*Math.sin(u*311+Math.cos(a*3))));
      const relief=1-(.030+.013*Math.cos(8*u))*furrow+.008*Math.sin(tau*k)*Math.sin(a)**2;
      return [ring(u,a,rad(u)*relief),col];});
    const c0=31/count,c1=37/count;
    grid("clitellum",32,43,(t,v)=>{const u=c0+(c1-c0)*t,a=(-.29+1.58*v)*Math.PI,swell=Math.sin(Math.PI*t)**.39,edge=Math.sin(Math.PI*v)**.30;
      const papilla=.5+.5*Math.sin(77*t+2*Math.sin(a))*Math.cos(19*a+.8*Math.sin(t*31));
      return [ring(u,a,rad(u)-.005+(.029+.0025*papilla)*swell*edge),
        mix(0x9d6d60,0xd3a182,.20+.35*swell+.12*Math.cos(a)+.08*papilla)];},false);
    // Only a representative set of bristles is enlarged, in four bilateral pairs.
    for(let seg=3;seg<count-1;seg+=2){let u=(seg+.55)/count;for(const side of [-1,1])for(const a0 of [-.24,-.34,-1.00,-1.10]){
      const a=side===1?a0:Math.PI-a0,r=rad(u);
      // The raised saddle covers the lateral rows, but the ventral rows are free.
      if(u>=c0&&u<=c1&&a0>-.9)continue;
      bend("setae",[ring(u,a,r*.95),ring(u+.0006,a,r+.012),ring(u+.0015,a,r+.017)],t=>.0038*(1-.86*t),0xb99f71,3,4);}}
    function localOval(id,u,ds,ls,zs,l,d,color){const b=frame(u);oval(id,center(u,l,d),[ls,zs,ds],color,b);}
    // The overhanging prostomium sits dorsal to the opening, not on the centre line.
    localOval("mouth",.003,.062,.035,.023,0,.013,0xa65d52);
    localOval("mouth",.0015,.021,.026,.011,0,-.015,0x54292e);
    bend("mouth",[center(.002,-.026,-.015),center(.001,0,-.026),center(.002,.026,-.015)],
      t=>.005+.002*Math.sin(Math.PI*t),0xb96e5f,16,7);
    function tract(id,start,end,r,color,d=0){
      const n=Math.max(15,Math.ceil((end-start)*210));
      grid(id,n,16,(t,w)=>{const u=start+(end-start)*t,a=w*tau,R=typeof r==="function"?r(t):r;
        return [center(u,Math.cos(a)*R,(typeof d==="function"?d(t):d)+Math.sin(a)*R*.88),typeof color==="function"?color(t,w):color];});}
    const cropStart=14/count,gizzardStart=16/count,intestineStart=18/count;
    const intestinalRadius=t=>(.064-.017*t)*Math.min(1,.48+t*30,.17+(1-t)*18);
    tract("pharynx",.002,cropStart,t=>.016+.059*Math.exp(-((t-.245)**2)/.017)*(1-t)+.008*t,0xbe8b73,-.01);
    tract("crop",cropStart,gizzardStart,t=>.024+.002*t+.047*Math.sin(Math.PI*t)**.65,0xc7a077,t=>-.01*(1-t));
    tract("gizzard",gizzardStart,intestineStart,t=>.026+(intestinalRadius(0)-.026)*t+.053*Math.sin(Math.PI*t)**.55,(t,w)=>mix(0x9e7260,0xd6aa82,.43+.21*Math.cos(t*40)+.09*Math.cos(w*tau)),0);
    // The opened preparation shows a continuous, slender axial tract behind the foregut.
    grid("intestine",232,24,(t,v)=>{
      const u=intestineStart+(.998-intestineStart)*t,a=tau*v;
      const groove=(.5+.5*Math.cos(tau*u*count))**5;
      const r=intestinalRadius(t)*(1-.051*groove+.040*Math.sin(12*t+.4));
      const offset=.007*Math.sin(11*t)*Math.sin(Math.PI*t);
      return [center(u,offset+r*(1+.07*Math.sin(17*t))*Math.cos(a),r*.82*Math.sin(a)),
        mix(0x825d43,0xb99268,.42+.12*Math.sin(34*t+.6*Math.cos(a))-.13*groove)];
    });
    for(const [off,r0,col] of [[.084,.011,0xa14044],[-.079,.008,0xaa5655]]){
      tract("vessels",.022,.980,t=>r0*(1-.36*t),col,t=>{
        const u=.022+.958*t;return Math.sign(off)*Math.min(Math.abs(off)*(1-.34*t),rad(u)*flatten(u)*.78);});}
    for(let j=0;j<5;j++)for(const side of [-1,1]){let u=(6.8+j)/count;
      bend("arches",[center(u,0,.084),center(u,.060*side,.058),center(u+.001,.078*side,0),center(u+.002,.052*side,-.058),center(u+.002,0,-.079)],.010,0xae5150,17);}
    for(const side of [-1,1]){localOval("nerve",.020,.026,.026,.018,side*.022,.064,0xe5c366);
      bend("nerve",[center(.020,side*.021,.064),center(.023,side*.060,.018),center(.027,side*.054,-.051),center(.030,0,-.088)],.0068,0xd5ad53,14);}
    tract("nerve",.030,.983,.0057,0xdcbc62,t=>{const u=.030+.953*t;return -Math.min(.094*(1-.39*t),rad(u)*flatten(u)*.86);});
    for(let j=5;j<count-3;j+=3){let u=j/count,z=-.094*(1-.39*u);
      localOval("nerve",u,.014,.011,.008,0,z,0xe7c563);
      for(const s of [-1,1])bend("nerve",[center(u,0,z),center(u+.001,s*.025,z+.004),center(u+.003,s*.063,z+.018)],.0026,0xe0bd65,6,4);}
    for(let j of [19,20,21,22,23,27,28,29,47,48,68,69,89,90,103])for(const s of [-1,1]){
      const u=j/count,p=[];for(let i=0;i<24;i++){const q=i/23,a=q*tau*2.1;p.push(center(u+q*.0054,s*(.072+.018*Math.cos(a)),-.030+.025*Math.sin(a)));}
      const base=center(u-.002,s*.060,-.027);bend("nephridia",[base,...p,center(u+.006,s*.11,-.038)],.0038,0x80a18a,31,5);
      grid("nephridia",3,9,(t,v)=>{const a=tau*v,r=.004+.008*t;return [center(u-.002-t*.0012,s*.060+r*Math.cos(a),-.027+r*Math.sin(a)),0xa9c3a0];});}
    for(const s of [-1,1]){
      for(const j of [9,11,12]){const u=(j-.35)/count;for(let n=0;n<3;n++)localOval("vesicles",u+n*.0011,.022,.024,.020,s*(.054+n*.007),.026+.009*Math.cos(n*2),0xdfc69b);}
      for(const j of [9.1,10.1]){const u=j/count;localOval("vesicles",u,.014,.014,.014,s*.083,-.025,0xd3a078);
        bend("vesicles",[center(u,s*.083,-.025),center(u,s*.091,-.048),center(u,s*.098,-.063)],.0038,0xca9674,6);}
      for(const j of [10,11]){const u=(j-.5)/count;localOval("gonads",u,.012,.013,.012,s*.042,-.036,0xe9bf71);}
      bend("gonads",[center(10/count,s*.044,-.037),center(11/count,s*.047,-.043),center(13/count,s*.065,-.052),center(14.5/count,s*.083,-.070)],.0048,0xe0b776,18);
      localOval("gonads",12.6/count,.020,.014,.012,s*.047,-.042,0xd48a6e);
      bend("gonads",[center(12.8/count,s*.050,-.044),center(13.1/count,s*.060,-.056),center(13.6/count,s*.075,-.080)],.0048,0xd79777,10);}
    return finish({wall:.35,clitellum:.40});
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  const summary="背深腹浅的成熟蚯蚓，前段环带呈鞍形。沿头端食管找到五对主动脉弓，再将肠、腹血管和腹神经索分开观察。";
  window.BIO_MODELS.earthworm={name:"普通蚯蚓",latin:"Lumbricus terrestris",category:"环节动物 · 正蚓科",habitat:"温带湿润土壤中，常利用深的垂直洞穴，夜间可到地表采食枯落物。",summary,description:summary,
    note:"以性成熟个体示意。体节数和体形会随个体与伸缩状态变化。环带依本种常见节位绘制，后肾管、神经支和刚毛选取代表节段，微小结构经放大。气体通过湿润体壁交换。",view:{azimuth:.08,elevation:.10},
    sources:[{title:"Peter Falkingham · 蚯蚓属实物解剖三维模型",url:"https://sketchfab.com/3d-models/earthworm-dissection-2022-462e7650899c404aa04fd0b4cdb2940b"},
      
      {title:"Csuzdi 与 Zicsi · Earthworms of Hungary，第 189 页，普通蚯蚓器官节位",url:"https://zenodo.org/records/4309820"},
      {title:"William Paterson University · 蚯蚓解剖与器官关系",url:"https://press.wpunj.edu/animalphysiologylabmanual/chapter/dissection/"},
      {title:"James 等 · 正蚓标本的形态、体节与环带鉴别",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3012069/"},
      {title:"NOAA 馆藏 · 普通蚯蚓外部鉴别图",url:"https://repository.library.noaa.gov/view/noaa/38582/noaa_38582_DS1.pdf"},
      {title:"佛罗里达大学 IFAS · 蚯蚓体壁、刚毛与生态",url:"https://ask.ifas.ufl.edu/publication/IN946"}],parts,build};
})();
