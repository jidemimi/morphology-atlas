/* Dionaea muscipula. Vegetative rosette. The two sides of each trap share one midrib. */
(()=>{
  'use strict';
  const rows=[
    ['traps','捕虫叶的两瓣','捕食','一片叶的远端沿中脉分成两瓣。这里同时展示张开的捕虫叶和一枚闭合的捕虫叶。','叶片在受到合适的机械刺激后可以迅速合拢，把小动物留在两瓣之间。','先找红色内表面，再把植株转过去找绿色外表面。两种颜色属于同一片叶。'],
    ['midrib','捕虫叶中脉','支撑','两瓣相接的长轴从叶柄顶端延伸到捕虫叶尖。','支撑两瓣并输送物质。闭合时两瓣绕中脉相向运动，叶面弯曲程度也会改变。','沿夹子底部略弯的浅绿色棱向外追踪，看看它如何连接两瓣。'],
    ['cilia','叶缘刺毛','捕食','两片叶瓣的外缘各排列一圈长刺毛。','捕虫叶开始闭合时，两排刺毛交错，形成留有缝隙的围栏。','比较张开与闭合时的两排长刺，观察末端怎样向内弯。'],
    ['triggers','触发毛','感应','在张开的捕虫叶上，每瓣内侧绘出三根分散的细毛，基部略粗。','弯曲刺激能引起电信号，短时间内积累足够的信号可触发闭合。','放大叶瓣的红色区域，找三角形排列的深色短毛，再与外缘一整排长刺比较。'],
    ['glands','消化腺','消化与吸收','分布在捕虫叶内表面。图中红色小点放大表示部分腺体。','猎物被封在两瓣间后，这些腺体参与分泌消化液和吸收释放的养分。','与触发毛相比，消化腺更矮、分布更密。试着只显示这一层。'],
    ['nectar','叶缘蜜腺','吸引','在长刺内侧靠近叶瓣边缘的窄带上，浅黄色小点代表蜜腺。','分泌物可以吸引小动物靠近捕虫叶。','沿黄绿色的边带观察，注意蜜腺和叶面中央消化腺的位置差别。'],
    ['leaves','翼状叶柄','营养器官','从莲座中心向外展开，绿色的叶柄两边扁平加宽，末端连着捕虫叶。','绿色部分进行光合作用并支撑远端的捕虫结构。','选一枚红色捕虫叶往回追踪，观察叶柄在接近捕虫叶时怎样收窄。'],
    ['veins','叶柄维管束','输导','纵向分布在翼状叶柄中，连接植株基部和捕虫叶。','木质部与韧皮部参与水、无机盐和有机物的运输。','切换到内部观察模式，追踪中间较长的主束和两旁较细的分支。'],
    ['branches','叶瓣支脉','输导','在捕虫叶中脉两侧呈扇状分布，延伸到叶瓣边缘附近。','连接捕虫叶的不同区域，输送水和其他物质。','进入内部模式，比较两瓣展开时和合拢时支脉的空间朝向。'],
    ['young','未展开的幼叶','生长','莲座中心可见颜色较浅、尚未完全展开的小叶。','随着叶片生长，叶柄伸展，远端的捕虫结构逐渐发育。','从上方向莲座中心看，比较幼叶和外围成熟叶的长度。'],
    ['bases','肉质叶基','营养器官','地表附近，叶柄下部浅色而肥厚，层叠包在短茎外。','保护中心的幼嫩组织，也能贮存养分。','从侧下方观察白色的层叠部分，再切换到内部看短茎。'],
    ['rhizome','地下短茎','营养器官','位于叶丛基部中央，外侧被肉质叶基包围，下部生根。','维持叶丛和根系之间的连接，新的叶片从生长端不断形成。','切换到内部模式，找到根上方的浅色短轴。'],
    ['bud','茎尖生长区','生长','在短茎上方，包在幼叶和肉质叶基内侧。','茎尖的分生组织产生新细胞，参与新叶的形成。','从幼叶向下寻找短茎顶部的浅绿色小圆顶，图中已放大。'],
    ['roots','不定根','营养器官','数条细长的根从短茎基部向下伸展，成熟段较深，生长端较浅。','固定植株并吸收水和无机盐。捕食可以补充贫瘠环境中供应有限的养分。','从短茎沿一条深色细根追到末端，对比根和叶柄的粗细。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),V=(...a)=>new T.Vector3(...a),C=x=>new T.Color(x);
    const {PI,sin,cos,pow,abs}=Math,tau=2*PI,Y=V(0,1,0);
    const buffers=new Map(rows.map(([key])=>[key,{points:[],colors:[],faces:[]}]));
    let seed=9137;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const clamp=x=>Math.max(0,Math.min(1,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
    // A ring sweep with single poles keeps the fine hairs, leaves and vascular
    // bundles closed. The winding is corrected once per connected component.
    function shell(id,n,k,at){
      const b=buffers.get(id),first=b.points.length/3,start=b.faces.length;
      function vertex(t,a){
        const [p,c]=at(t,a);b.points.push(p.x,p.y,p.z);b.colors.push(c.r,c.g,c.b);
      }
      vertex(0,0);
      for(let i=1;i<n;i++)for(let j=0;j<k;j++)vertex(i/n,j*tau/k);
      vertex(1,0);
      const last=first+1+(n-1)*k;
      for(let j=0;j<k;j++){
        const next=(j+1)%k;
        b.faces.push(first,first+1+next,first+1+j);
        for(let i=0;i<n-2;i++){
          const p=first+1+i*k;
          b.faces.push(p+j,p+next,p+k+j,p+next,p+k+next,p+k+j);
        }
        b.faces.push(last,last-k+j,last-k+next);
      }
      const origin=V().fromArray(b.points,first*3),a=V(),d=V(),e=V();
      let vol=0;
      for(let i=start;i<b.faces.length;i+=3){
        a.fromArray(b.points,b.faces[i]*3).sub(origin);
        d.fromArray(b.points,b.faces[i+1]*3).sub(origin);
        e.fromArray(b.points,b.faces[i+2]*3).sub(origin);
        vol+=a.dot(d.cross(e));
      }
      if(vol<0)for(let i=start;i<b.faces.length;i+=3){
        const t=b.faces[i];b.faces[i]=b.faces[i+2];b.faces[i+2]=t;
      }
    }
    function strand(id,path,n,k,r,col){
      const frame=[];
      for(let i=0;i<=n;i++){
        const t=i/n,p=path(t),dir=path(Math.min(1,t+.002)).sub(path(Math.max(0,t-.002))).normalize();
        const x=(i?frame[i-1].x.clone():(abs(dir.y)<.95?Y:V(1,0,0)).clone()).projectOnPlane(dir).normalize();
        frame.push({p,x,y:dir.clone().cross(x),size:i===0||i===n?0:r(t),color:col(t)});
      }
      shell(id,n,k,(t,a)=>{
        const f=frame[Math.round(t*n)];
        return [f.p.clone().addScaledVector(f.x,cos(a)*f.size).addScaledVector(f.y,sin(a)*f.size),f.color];
      });
    }
    function ovoid(id,p,w,h,d,col,axis=Y,n=10,k=14){
      const Q=new T.Quaternion().setFromUnitVectors(Y,axis);
      shell(id,n,k,(t,a)=>[V(w*sin(PI*t)*cos(a),-h*cos(PI*t),d*sin(PI*t)*sin(a)).applyQuaternion(Q).add(p),
        C(col).multiplyScalar(.72+.38*t+.022*cos(9*a))]);
    }
    const base=V(0,-.39,0);
    ovoid('rhizome',base,.129,.217,.124,0xe2c68c);
    ovoid('bud',base.clone().addScaledVector(Y,.205),.064,.076,.067,0xc5e367);
    for(let i=0;i<10;i++){
      const a=2.4*i,D=V(cos(a),0,sin(a)),L=V(-sin(a),0,cos(a));
      const length=.82+.58*rand(),span=.15+.43*rand();
      const root=t=>base.clone().addScaledVector(Y,-.124-length*t).addScaledVector(D,.054+span*(1-Math.exp(-t*3))+.047*sin(8*t+i)*t)
        .addScaledVector(L,.038*sin(10*t+i)+.13*t*sin(i*7)+.013*cos(23*t+i));
      strand('roots',root,55,9,t=>.019-.012*t+.0018*sin(t*21+i),t=>C(0x4a3024).lerp(C(0xe7cc91),smooth(.92,.975,t)).multiplyScalar(.79+.2*sin(t*30+i)));
    }
    for(let i=0;i<4;i++){
      const a=i*2.4,D=V(cos(a),0,sin(a)),L=V(-sin(a),0,cos(a));
      shell('young',26,16,(t,r)=>{
        const h=sin(PI*t),p=base.clone().addScaledVector(D,.04+.18*t*t+.041*h*cos(r)).addScaledVector(L,(.085-.01*i)*h*sin(r))
          .addScaledVector(Y,.094+(.63-.09*i)*t);
        return [p,C(0xe0da69).lerp(C(0x81a62a),.4*t+.4*cos(r)**2)];
      });
    }
    // Azimuth, projected span, rise, trap length, pitch, roll, opening and side sweep.
    const poses=[
      [-.08,1.11,.39,1.18,.28,-.75,.89,-.10],
      [3.08,1.15,.46,1.05,.09,.37,.86,.18],
      [-.77,1.12,1.06,1.06,.48,-.14,.99,.24],
      [-2.31,1.05,.91,1.00,.52,.54,.064,-.10],
      [.95,1.01,.12,1.10,.32,-.24,1.01,.12],
      [2.08,.99,.05,1.04,.17,.63,.77,-.24],
      [-1.76,.51,1.14,.91,1.22,-.76,.89,-.23]
    ];
    for(const [i,[a,span,rise,len,pitch,roll,opening,sweep]] of poses.entries()){
      const D=V(cos(a),0,sin(a)),L=V(-sin(a),0,cos(a)),fold=opening<.2;
      const axis=V(cos(a+sweep)*cos(pitch),sin(pitch),sin(a+sweep)*cos(pitch));
      const N=Y.clone().projectOnPlane(axis).normalize().applyAxisAngle(axis,-roll),side=axis.clone().cross(N);
      const axisAt=t=>base.clone().addScaledVector(D,.070+t*span).addScaledVector(Y,.058+rise*t+.098*sin(PI*t))
        .addScaledVector(L,sweep*t*t+.067*sin(PI*t+i)*sin(PI*t));
      const blade=(t,q,h=0)=>{
        const w=.025+(.23+.033*sin(i*4))*pow(Math.max(0,sin(PI*t)),.75)*(.73+.42*t);
        return axisAt(t).addScaledVector(L,w*q).addScaledVector(Y,.043*q*q*sin(PI*t)+h+.009*sin(6*PI*t+q+i)*q*q);
      };
      const baseP=axisAt(.03);
      ovoid('bases',baseP,.090,.191,.093,0xdde3a0,D.clone().multiplyScalar(.36).add(Y).normalize());
      shell('leaves',54,48,(t,r)=>{
        const q=cos(r),envelope=clamp(sin(PI*t)*24),h=(.012+.015*Math.exp(-q*q*43))*envelope;
        const p=blade(t,q*envelope,h*sin(r));
        const col=C(0x1f551a).lerp(C(0x94b331),.32+.16*sin(i+4*t)+.31*abs(q)**6+.18*Math.exp(-q*q*44));
        col.lerp(C(0xdfe48f),1-smooth(.02,.33,t));
        return [p,col.multiplyScalar((.7+.34*t)*(.96+.045*cos(q*68+sin(8*t))+.045*rand()))];
      });
      strand('veins',axisAt,32,8,t=>.013-.006*t,t=>C(0xdadb74));
      for(const s of [-1,1])for(let k=1;k<=3;k++){
        strand('veins',t=>blade(.05+.047*k+(.90-.055*k)*t,s*.28*k*pow(sin(t*PI),.48)),25,6,t=>.004-.002*t,t=>C(0xc8c458));
      }
      const hinge=axisAt(1);
      const spine=t=>hinge.clone().addScaledVector(axis,t*len).addScaledVector(N,-.062*len*sin(PI*t));
      strand('midrib',spine,46,12,t=>len*(.016+.011*(1-t)),t=>C(0x829932).lerp(C(0xcdda59),t));
      const aperture=opening+.044*sin(i);
      for(const s of [-1,1]){
        const sinA=sin(aperture),cosA=cos(aperture);
        const B=N.clone().multiplyScalar(cosA).addScaledVector(side,s*sinA);
        const normal=N.clone().multiplyScalar(sinA).addScaledVector(side,-s*cosA);
        const height=t=>pow(Math.max(0,4*t*(1-t)),.63)*(.47+.03*t)*len;
        const plate=(t,q,h=0)=>{
          const w=height(t);
          const bow=(fold?-.24:.16)*sin(PI*q)*w;
          return spine(t).addScaledVector(B,w*q).addScaledVector(normal,h+bow+.005*sin(24*tau*t+i)*q**5)
            .addScaledVector(axis,.18*w*(2*t-1)*q);
        };
        shell('traps',76,64,(t,r)=>{
          const q=.5-.5*cos(r),innerFace=sin(r)>0;
          const pos=plate(t,q,.012*sin(r)*clamp(12*height(t)));
          const band=smooth(.70,.89,q+.014*sin(t*43)+.024*sin(7*t+i))+.68*(1-smooth(0,.135,q));
          const edge=clamp(band+1-smooth(.04,.22,height(t)));
          const streak=sin(51*tau*t+q*8)+cos(t*66-3*q);
          const color=innerFace?C(0x63122a).lerp(C(0xcb4332),.4+.15*sin(PI*q)+.22*sin(7*t+i)+.074*streak)
            .lerp(C(0x8bac25),edge):C(0x346827).lerp(C(0x95b32c),q*.63+.095*streak);
          return [pos,color.multiplyScalar(.65+.29*q+.18*rand()+.02*streak)];
        });
        const spines=16;
        for(let j=0;j<spines;j++){
          const t=(j+(s>0?.76:.27))/spines,l=(.164+.071*rand())*len*(.66+.34*sin(PI*t));
          const anchor=plate(t,1).addScaledVector(B,-.014);
          const spineAt=u=>anchor.clone().addScaledVector(B,l*u).addScaledVector(axis,(t-.5)*u*len*.20)
            .addScaledVector(normal,l*(fold?.47:.34)*u**1.63);
          strand('cilia',spineAt,11,7,u=>len*(.010*pow(1-u,.92)+.0012),u=>C(0xa5b52c).lerp(C(0x8d2c14),smooth(.16,.93,u)));
          strand('branches',u=>plate(t+.083*(.5-t)*(1-u),u*.953),13,6,u=>(.005-.0032*u)*len,u=>C(0xebbf62));
          const spot=plate(t,.927,.005);
          ovoid('nectar',spot,.009,.006,.009,0xffdf77,normal,5,7);
        }
        // Tiny receptor and gland examples are enlarged only on exposed leaf faces.
        if(fold)continue;
        for(const [t,q] of [[.294,.37],[.53,.623],[.73,.341]]){
          const foot=plate(t,q,.011);
          ovoid('triggers',foot,.015,.014,.015,0x911f16,normal,7,8);
          strand('triggers',u=>foot.clone().addScaledVector(normal,len*.128*u).addScaledVector(B,len*.013*u*u).addScaledVector(axis,(t-.51)*.058*u),
            11,8,u=>len*(.0085-.007*u),u=>C(0x75131b).lerp(C(0x360e19),u));
        }
        for(let j=0;j<110;j++){
          const t=.096+.818*rand(),q=.15+rand()*.58,sz=(.003+.0045*rand())*len;
          const p=plate(t,q,.012*Math.sqrt(4*q*(1-q)));
          ovoid('glands',p,sz,.65*sz,sz,j%3?0xa2242a:0xe77449,normal,4,6);
        }
      }
    }
    const internal=new Set(['veins','branches','rhizome','bud']);
    for(const [id,buf] of buffers){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(buf.points,3));
      g.setAttribute('color',new T.Float32BufferAttribute(buf.colors,3));g.setIndex(buf.faces);g.computeVertexNormals();
      const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:id==='glands'||id==='nectar'?.42:.75}));
      m.userData.part=id;(internal.has(id)?inner:outer).add(m);
    }
    return {outer,inner,center:[0,.08,0],radius:2.62};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.flytrap={
    name:'捕蝇草',english:'Venus flytrap',latin:'Dionaea muscipula',category:'茅膏菜科 · 捕蝇草属',
    view:{azimuth:.17,elevation:.51},
    habitat:'原生于美国北卡罗来纳州和南卡罗来纳州的湿润、贫养分生境。',
    summary:'捕虫的夹子是叶片的一部分。找一枚张开的捕虫叶，数一数每瓣内侧的触发毛，再看看闭合时长刺怎样交错。',
    note:'营养生长期的教学模型。张开与闭合的捕虫叶用来对照形态。触发毛、腺体和生长区为便于观察做了放大，叶脉、根系和腺体疏密为示意，闭合叶内未另绘微小腺体和触发毛。',
    sources:[
      {title:'英国皇家植物园邱园 · 捕蝇草与原生环境',url:'https://www.kew.org/plants/venus-flytrap'},
      {title:'英国皇家园艺学会 · 莲座与捕虫叶',url:'https://www.rhs.org.uk/plants/5893/dionaea-muscipula/details'},
      {title:'得克萨斯大学奥斯汀分校 · 捕虫叶切片与三种表皮结构',url:'https://web.biosci.utexas.edu/mauseth/weblab/webchap9secretory/9.4-2.htm'},
      {title:'捕蝇草开合时的形态变化',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4091236/'},
      {title:'捕虫叶闭合和保留猎物期间的光合作用',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC2794070/'},
      {title:'Aaron.Churchill · 捕蝇草整株三维教学模型',url:'https://sketchfab.com/3d-models/venus-flytrap-low-poly-dfefd9983f47498390f47cab11fbc986'}
    ],
    parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build
  };
})();
