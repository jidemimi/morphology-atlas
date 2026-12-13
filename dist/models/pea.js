/* Garden pea, whole plant with a newly opened flower and pods at two stages. */
(() => {
  'use strict';
  const rows=[
    ['stem','主茎、叶轴与花梗','营养器官','细茎在每个节处发出叶轴；开花节的叶腋另伸出花梗。','支撑叶片和花果，内部的输导组织连通地下与地上部分。','从地面附近向上追踪主茎，观察复叶在不同的节上互生。'],
    ['stipules','大托叶','营养器官','每片复叶基部有一对显眼的叶状托叶，靠近茎，基部边缘有齿。','保护年轻的节和芽，展开的绿色托叶也进行光合作用。','从主茎的节向两旁找较宽的托叶，再向外找叶轴上的小叶。'],
    ['leaflets','成对小叶与叶脉','营养器官','椭圆形小叶成对排列在叶轴左右，叶片上有中脉和分支侧脉。','叶片吸收光能进行光合作用，叶脉供应水并运走有机物。','选择一片复叶，沿中轴数一至两对小叶，再观察末端卷须。'],
    ['tendrils','分枝卷须','攀援','在复叶远离主茎的一端，细枝向外延伸，末端可呈卷曲状。','卷须接触支持物后能够缠绕，帮助软茎攀援。','注意卷须从叶轴远端继续伸出，与紧邻主茎的托叶区分。'],
    ['calyx','花萼与五枚萼齿','花被','五枚萼片基部相连成杯状，萼齿围住花瓣的基部，幼果基部仍可见残萼。','花蕾时期保护里面的花器官。','从花朵背面观察绿色萼杯以及伸出的五枚尖齿。'],
    ['banner','旗瓣','花被','蝶形花冠后上方有一枚宽大的旗瓣。','构成醒目的花部展示，有助于吸引访花昆虫。','从正面辨认最大的单枚花瓣，近看浅紫红色的放射状脉纹。'],
    ['wings','两枚翼瓣','花被','花冠中央的左右两侧各有一枚翼瓣，位于旗瓣之前、龙骨瓣外侧。','与龙骨瓣相配合，形成访花昆虫接触的花冠结构。','比较左右成对的深色翼瓣，再找到它们之间较浅的龙骨瓣。'],
    ['keel','两枚龙骨瓣','花被','两枚下方花瓣相互贴合，形状像小船，在翼瓣之间包住蕊部。','包被雄蕊和雌蕊。','由前下方看收束的船形尖端，转入内部模式定位其中的花药。'],
    ['stamens','二体雄蕊与花药','生殖','花冠内共有十枚雄蕊，其中九枚花丝下部合生，另一枚靠旗瓣侧游离。','花药形成并释放花粉。','单独显示后观察围绕子房的花丝鞘和前端十枚小花药。'],
    ['pistil','雌蕊与子房','生殖','单枚雌蕊包在蕊部中央，子房向前接弯曲花柱和顶端柱头。','柱头接受花粉；受精后子房发育为荚果，胚珠发育为种子。','沿子房到柱头追踪，再比较较低节上已经伸长的荚果。'],
    ['pod','荚果与果瓣','果实','细长荚果由一个子房发育，两条缝线沿长轴延伸；成熟后可沿缝线裂为两瓣。','包被正在发育的种子，成熟开裂有助于释放种子。','左侧展示完整青荚，右侧将一片果瓣翻开，便于观察种子与荚壁的关系。'],
    ['seeds','种子与种皮','种子','数枚近球形种子沿荚内腹缝线排列，种柄把种子和胎座相连。','种皮包护胚；种子在适宜条件下萌发，形成新植株。','从缝线追到展开后错落在两瓣上的种子。中间一粒局部揭去种皮，可见内部子叶。'],
    ['cotyledons','两片肥厚子叶','胚','一粒种子内部的大部分空间被两片相对贴合的子叶占据。','储藏供胚萌发和早期生长利用的养分。','选中子叶后只看局部放大的剖示种子，辨认中间分隔两半的接合面。'],
    ['embryo','胚轴、胚根与胚芽','胚','小型胚轴位于两片子叶之间靠近种脐的一侧，两端连接胚根与胚芽。','萌发时胚根发育为根，胚芽继续形成地上枝叶。','单独显示被放大的胚轴，区分较尖的胚根和顶端的小胚芽。'],
    ['roots','主根与侧根','营养器官','主根自茎基向下延伸，两侧生出多级、较细的侧根。','固定植株，吸收土壤中的水和无机盐。','从较粗的主根找到一级侧根，再观察细根上的局部膨大。'],
    ['nodules','根瘤','共生结构','着生在主根和侧根上，可呈不规则而短小、略分枝的瘤体。','与根瘤菌共生时，细菌进行生物固氮；植株向其提供碳源。','放大根系的局部结节，与延伸为细长末端的新侧根区分。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),B=new Map(),TAU=Math.PI*2,PI=Math.PI;
    const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=n=>new T.Color(n),lerp=(a,b,t)=>a+(b-a)*t;
    rows.forEach(([id])=>B.set(id,{p:[],c:[],i:[]}));
    let flowerPose=null;
    let state=12577;const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
    function shell(id,n,k,at,palette){
      const b=B.get(id),base=b.p.length/3,ids=[];
      const write=(u,a)=>{
        const p=at(u,a),c=typeof palette==='function'?palette(u,a):palette;
        if(flowerPose)p.sub(flowerPose.anchor).applyQuaternion(flowerPose.rotation).add(flowerPose.anchor);
        b.p.push(p.x,p.y,p.z);b.c.push(c.r,c.g,c.b);
      };
      write(0,0);for(let i=1;i<n;i++)for(let j=0;j<k;j++)write(i/n,TAU*j/k);write(1,0);
      const end=1+(n-1)*k;
      for(let j=0;j<k;j++){
        const next=(j+1)%k;ids.push(0,1+j,1+next);
        for(let i=0;i<n-2;i++){const start=1+i*k;ids.push(start+j,start+k+j,start+next,start+next,start+k+j,start+k+next);}
        ids.push(end,end-k+next,end-k+j);
      }
      const a=V(),d=V(),e=V(),origin=V().fromArray(b.p,3*base);let vol=0;
      for(let i=0;i<ids.length;i+=3){a.fromArray(b.p,3*(base+ids[i])).sub(origin);d.fromArray(b.p,3*(base+ids[i+1])).sub(origin);e.fromArray(b.p,3*(base+ids[i+2])).sub(origin);vol+=a.dot(d.cross(e));}
      for(let i=0;i<ids.length;i+=3)b.i.push(base+ids[i],base+ids[i+(vol<0?2:1)],base+ids[i+(vol<0?1:2)]);
    }
    function tube(id,pts,r,dye,n=16,k=8){
      const path=new T.CatmullRomCurve3(pts),f=path.computeFrenetFrames(n,false);
      shell(id,n,k,(t,a)=>{const p=path.getPointAt(t),i=Math.round(t*n);if(i===0||i===n)return p;
        const u=t*(r.length-1),j=Math.min(r.length-2,Math.floor(u)),w=lerp(r[j],r[j+1],u-j);
        return p.addScaledVector(f.normals[i],w*Math.cos(a)).addScaledVector(f.binormals[i],w*Math.sin(a));},dye);
    }
    function ellipse(id,p,rx,ry,rz,dye,n=16){
      shell(id,n,2*n,(t,a)=>V(p.x+rx*Math.sin(PI*t)*Math.cos(a),p.y-ry*Math.cos(PI*t),p.z+rz*Math.sin(PI*t)*Math.sin(a)),dye);
    }
    // A double surface with lenticular cross-section. All leaflet and petal edges close.
    function blade(id,base,tip,span,normal,width,curl,thick,col,kind){
      const forward=tip.clone().sub(base),side=span.clone().normalize(),up=normal.clone().normalize();
      const outline=t=>{
        if(kind==='banner')return Math.sin(PI*t**1.37)**.61*(.56+.74*t);
        return Math.max(0,Math.sin(PI*t))**(kind==='stipules'?.76:.70)*(kind==='stipules'?1.39-.76*t:1.02-.07*t);
      };
      const middle=t=>base.clone().addScaledVector(forward,t).addScaledVector(up,curl*Math.sin(PI*t));
      function shape(t,v,face){
        const q=Math.sin(PI*t),w=width*outline(t),rib=kind==='stipules'?.060*Math.cos(39*t)*Math.max(0,1-2*t):0;
        const x=middle(t).addScaledVector(side,v*w*(1+rib));
        if(kind==='banner')x.addScaledVector(up,width*q*(.22*v*v-.15*Math.exp(-23*v*v)+.06*v*Math.sin(5*t)));
        if(kind==='stipules')x.addScaledVector(forward,-.22*Math.abs(v)**1.5*Math.exp(-((t-.17)**2)/.032)*q);
        if(kind==='leaflets')x.addScaledVector(up,.19*width*v*q*Math.sin(2.7*t+base.x*5));
        x.addScaledVector(up,(.12*width*v*v+.035*width*Math.sin(3*t+v*2))*q+face*thick*q*Math.sqrt(Math.max(0,1-v*v)));
        return x;
      }
      shell(id,22,20,(t,a)=>shape(t,Math.cos(a),Math.sign(Math.sin(a))),col);
      if(kind==='leaflets'||kind==='stipules'){
        const pale=C(0xa9c080),center=Array.from({length:8},(_,i)=>shape(i/7,0,1));
        tube(id,center,[.006,.003,.0006],pale,16,6);
        for(const s of [-1,1])for(let j=0;j<5;j++){
          const t=.15+j*.12;
          tube(id,[shape(t,0,1),shape(t+.045,s*.46,1),shape(t+.090,s*.83,1)],[.0027,.0019,.0004],pale,6,5);
        }
      }
      return shape;
    }
    const stem=C(0x668c52),bright=C(0x89a45f),root=C(0xc1a281),vein=C(0xb7b589);
    const nodes=[V(.02,-1.02,0),V(.12,-.67,.04),V(-.12,-.24,.02),V(.07,.18,.02),V(-.08,.58,-.015),V(.10,.96,.01),V(.015,1.35,-.04),V(.13,1.63,-.03)];
    tube('stem',nodes,[.030,.036,.031,.027,.020,.007],stem,65,12);
    const green=(t,a)=>C(0x477b61).lerp(C(0x8ba56f),.32+.18*t+.17*Math.cos(a*2)+.06*Math.sin(PI*6*t+a));
    const wrap=(t,a)=>C(0x567e61).lerp(C(0x9ab27c),.32+.14*t+.16*Math.cos(2*a));
    function growLeaf(o,side,scale,depth,stage){
      const direction=V(side*.82,.48,depth).normalize(),across=V(-direction.z,0,direction.x).normalize();
      const length=.90*scale,tip=o.clone().addScaledVector(direction,length).add(V(0,-.13*scale,0));
      const axis=new T.QuadraticBezierCurve3(o,o.clone().addScaledVector(direction,length*.46).add(V(0,.11*scale,0)),tip);
      // Sample the same quadratic axis as the leaflet attachments.
      tube('stem',Array.from({length:11},(_,i)=>axis.getPoint(i/10)),[.015*scale,.012*scale,.006*scale],bright,24,8);
      for(const sign of [-1,1]){
        const aim=V(side*(.24+.04*sign),.37,depth*.16+sign*.17).multiplyScalar(scale);
        const base=o.clone(),dest=o.clone().add(aim);
        const face=V(sign*.13,.32,1),span=V(side*.80,-.42,sign*.21);
        blade('stipules',base,dest,span,face,.157*scale,.047*scale,.007*scale,wrap,'stipules');
      }
      for(let j=0;j<(stage===1?1:2);j++)for(const sign of [-1,1]){
        const t=.34+j*.32,base=axis.getPoint(t),length=.42*scale*(1-.10*j);
        const dir=direction.clone().multiplyScalar(.42).addScaledVector(across,sign*.60)
          .add(V(sign*side*.22,.36-(stage%2)*.14,sign*.22)).normalize();
        const dest=base.clone().addScaledVector(dir,length);
        const face=V(sign*.17,.66,1).normalize(),span=face.clone().cross(dir).normalize();
        blade('leaflets',base,dest,span,face,(.119+.02*(1-j))*scale,.047*scale,.006*scale,green,'leaflets');
      }
      const fork=tip.clone().addScaledVector(direction,.160*scale);
      tube('tendrils',[tip,tip.clone().lerp(fork,.53).add(V(0,.017*scale,0)),fork],[.008,.006,.004],bright,9,7);
      for(const sign of [-1,1]){
        const pts=[fork],coil=V(side*.06,1,sign*.18).normalize(),ac=V(side,.02,.12).normalize(),depthAxis=coil.clone().cross(ac).normalize();
        for(let i=1;i<=19;i++){
          const t=i/19,a=t*TAU*(1.35+.18*stage),r=.043*scale*Math.sin(t*PI*.55),delay=t*t;
          pts.push(fork.clone().addScaledVector(direction,(.07+.09*sign)*t*scale)
            .addScaledVector(ac,sign*t*.1*scale+Math.sin(a)*r).addScaledVector(coil,t*.25*scale).addScaledVector(depthAxis,(1-Math.cos(a))*r*delay));
        }
        tube('tendrils',pts,[.005*scale,.004*scale,.001],bright,29,6);
      }
    }
    for(let i=1;i<7;i++)growLeaf(nodes[i],i%2===0?-1:1,[0,.75,.93,1.14,1.05,.92,.68][i],i%3===0?.40:-.24,i);
    function sepal(origin,scale){
      ellipse('calyx',origin,.077*scale,.064*scale,.067*scale,C(0x729052),12);
      for(let j=0;j<5;j++){
        const a=TAU*j/5+.13,base=origin.clone().add(V(Math.cos(a)*.04*scale,Math.sin(a)*.04*scale,.012*scale));
        const direction=V(Math.cos(a)*.087,Math.sin(a)*.083,.093).multiplyScalar(scale);
        blade('calyx',base,base.clone().add(direction),V(-Math.sin(a),Math.cos(a),0),V(0,0,1),
          .022*scale,.008*scale,.008*scale,C(0x6f9356),'sepal');
      }
    }
    function flower(o,scale,yaw,pitch){
      flowerPose={anchor:o,rotation:new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,-.09*yaw,'YXZ'))};
      sepal(o,scale);const local=(x,y,z)=>o.clone().add(V(x,y,z).multiplyScalar(scale));
      const petalBase=local(0,0,.032),flagColor=(t,a)=>C(0xc680a5).lerp(C(0xf6ced8),.34+.46*t+.12*Math.cos(4*a+t*3));
      const flag=blade('banner',petalBase,local(-.017,.350,.050),V(1,0,-.02),V(0,-.16,1),.244*scale,-.088*scale,.009*scale,flagColor,'banner');
      for(let k=-4;k<=4;k++){const frac=k/5;
        tube('banner',[flag(.10,frac*.14,1),flag(.32,frac*.48,1),flag(.62,frac*.77,1),flag(.82,frac*.91,1)],[.0028*scale,.0026*scale,.0004],C(0xb67897),12,5);}
      for(const s of [-1,1]){
        const base=local(s*.020,-.004,.040),tip=local(s*.184,-.137,.272);
        blade('wings',base,tip,V(s*.8,.67,-.12),V(s*.17,.19,1),.099*scale,-.035*scale,.010*scale,
          (t,a)=>C(0x794c85).lerp(C(0xd497ae),.22+.43*t+.09*Math.cos(2*a)),'wing');
        blade('keel',local(s*.022,-.010,.047),local(s*.014,-.134,.292),V(s*.97,.06,-.11),V(s*.31,-.60,.72),
          .041*scale,.021*scale,.008*scale,C(0xd7bace),'keel');
      }
      const start=local(0,0,.025),sheathEnd=local(0,-.042,.152);
      // A section of the fused nine filaments, leaving an opening underneath the standard.
      shell('stamens',15,38,(t,a)=>{
        const phase=Math.sin(a)*2.32,mid=start.clone().lerp(sheathEnd,t),rad=(.027+.011*t)*scale*(.89+.11*Math.cos(a));
        if(t===0||t===1)return mid.add(V(0,-rad,0));
        return mid.add(V(Math.sin(phase)*rad,-Math.cos(phase)*rad,0));},C(0xe2cfab));
      for(let j=0;j<10;j++){
        const a=(j<9?(j-4)*.55:PI),r=.033,base=local(r*Math.sin(a),-.005-r*Math.cos(a),j===9?.035:.126),
          tip=local((r+.004)*Math.sin(a),-.054-.029*Math.cos(a),.199+.011*Math.cos(a));
        tube('stamens',[base,base.clone().lerp(tip,.56).add(V(0,-.022*scale,0)),tip],[.0042*scale,.0037*scale,.0028*scale],C(0xe7d6ad),9,6);
        ellipse('stamens',tip,.008*scale,.007*scale,.011*scale,C(0xe5b65a),8);
      }
      tube('pistil',[local(0,-.004,.028),local(0,-.025,.091),local(0,-.058,.179),local(.010,-.047,.204),local(.012,-.025,.211)],
        [.012*scale,.022*scale,.011*scale,.007*scale,.005*scale],C(0xa0ad65),17,10);
      ellipse('pistil',local(.012,-.025,.211),.008*scale,.008*scale,.007*scale,C(0xb9ba73),8);
      flowerPose=null;
    }
    const bloom=V(.43,1.35,.17);tube('stem',[nodes[5],V(.30,1.14,.01),V(.49,1.42,.05),bloom],[.016,.012,.009],stem,22,8);flower(bloom,1.22,.64,.20);
    const flower2=V(-.24,1.64,-.06);tube('stem',[nodes[6],V(-.12,1.61,-.10),flower2],[.009,.009,.006],stem,16,7);flower(flower2,.78,-.83,.44);
    function makePod(o,end,open){
      const axis=end.clone().sub(o),unit=axis.clone().normalize(),front=V(0,0,1),side=front.clone().cross(unit).normalize();
      const center=t=>o.clone().addScaledVector(axis,t).addScaledVector(side,.085*Math.sin(PI*t));
      const dim=t=>Math.pow(Math.max(0,Math.sin(PI*t)),.59);
      const width=t=>(open?.140:.127)*dim(t);
      const depth=t=>(open?.095:.114)*dim(t)*(.98+.049*Math.cos((t-.185)*TAU/.159));
      const openingAngle=t=>-(1.43+.47*Math.sin(PI*t)+.33*t*t);
      const podColor=(t,a)=>{
        const fibers=.035*Math.cos(21*a+2.3*Math.sin(5*t))+.025*Math.sin(11*a+13*t);
        return open?C(0x879540).lerp(C(0xbac566),.37+.22*Math.cos(a)+fibers):
          C(0x527a31).lerp(C(0xa2b95c),.38+.19*t+.17*Math.cos(a)+fibers);
      };
      for(const face of [-1,1]){
        const flap=(t,v,layer)=>{
          const w=width(t),h=depth(t),d=Math.sqrt(Math.max(0,1-v*v)),hinge=center(t).addScaledVector(side,w);
          const offset=side.clone().multiplyScalar((v-1)*w).addScaledVector(front,face*h*d*(layer>0?1:.82));
          if(face>0&&open)offset.applyAxisAngle(unit,openingAngle(t));
          return hinge.add(offset);
        };
        shell('pod',58,42,(t,a)=>flap(t,Math.cos(a),Math.sin(a)),podColor);
        for(const v of [-.955,.955]){
          const seam=Array.from({length:11},(_,i)=>flap(.018+.964*i/10,v,1));
          tube('pod',seam,[.002,.007,.005,.001],open?vein:bright,22,7);
        }
      }
      // The upper seam bears the seeds on short funicles.
      for(let i=0;i<5;i++){
        const t=.185+.159*i,p=center(t).addScaledVector(side,.008),r=(open?.076:.070)*(.91+.1*Math.sin(PI*t));
        const hinge=center(t).addScaledVector(side,width(t)),turned=open&&i%2===1;
        const stemBase=hinge.clone().addScaledVector(side,-.011).addScaledVector(front,turned?.011:-.011);
        if(turned){
          p.sub(hinge).applyAxisAngle(unit,openingAngle(t)).add(hinge);
          stemBase.sub(hinge).applyAxisAngle(unit,openingAngle(t)).add(hinge);
        }
        tube('seeds',[stemBase,stemBase.clone().lerp(p,.5).addScaledVector(unit,-.015),p],[.009,.009,.006],C(0xb7be7f),9,6);
        const seedCol=(u,a)=>C(0x86a440).lerp(C(0xc2cf76),.36+.18*Math.cos(a)+.16*u+.035*Math.sin(11*a+19*u));
        if(open&&i===2){
          const radius=r*1.04;
          for(const sign of [-1,1]){
            shell('cotyledons',22,34,(u,a)=>{const lat=-Math.cos(PI*u),ring=Math.sin(PI*u),x=ring*Math.cos(a),z=ring*Math.sin(a);
              return p.clone().addScaledVector(side,radius*x*.94).addScaledVector(unit,radius*lat).addScaledVector(front,sign*radius*(.08+.86*(z+ring)/2));},
              (u,a)=>C(0xb2bc68).lerp(C(0xe1cd83),.43+.26*Math.sin(a)));
          }
          // The remaining coat at the rear of this seed forms a closed thin lens.
          shell('seeds',20,34,(u,a)=>{const lat=-Math.cos(PI*u),ring=Math.sin(PI*u),v=Math.cos(a);
            return p.clone().addScaledVector(side,radius*ring*v).addScaledVector(unit,lat*radius)
              .addScaledVector(front,-radius*(.09+.85*ring*Math.sqrt(Math.max(0,1-v*v))*(Math.sin(a)<0?.95:1)));},seedCol);
          const e=p.clone().addScaledVector(side,.063).addScaledVector(front,.012);
          tube('embryo',[e.clone().addScaledVector(unit,.042),e,e.clone().addScaledVector(unit,-.028).addScaledVector(side,-.016)],
            [.002,.010,.006],C(0xe0ac62),12,8);
          ellipse('embryo',e.clone().addScaledVector(unit,-.028).addScaledVector(side,-.017),.010,.013,.006,C(0xc1b362),8);
        }else{
          const attachment=stemBase.clone().sub(p).normalize();
          const cross=attachment.clone().cross(unit).normalize();
          const pole=attachment.clone().cross(cross).normalize();
          shell('seeds',25,48,(u,a)=>{
            const lat=-Math.cos(PI*u),ring=Math.sin(PI*u),x=ring*Math.cos(a),z=ring*Math.sin(a);
            const hilum=x>0?Math.exp(-18*lat*lat-48*z*z):0;
            const uneven=1+.026*Math.sin(3*a+i)*ring*ring+.014*Math.cos(5*a-4*u)*ring;
            return p.clone().addScaledVector(attachment,r*(.92*x-.092*hilum))
              .addScaledVector(pole,r*1.03*lat).addScaledVector(cross,r*.91*z*uneven);
          },seedCol);
        }
      }
      const tip=end.clone().addScaledVector(unit,.049).addScaledVector(side,.019);
      tube('pod',[center(.98),end,tip],[.011,.008,.001],open?vein:bright,7,6);
    }
    const closed=V(-.72,.96,.15),opened=V(.78,.64,.29);
    tube('stem',[nodes[4],V(-.38,.91,.10),V(-.68,1.05,.12),closed],[.017,.014,.011],stem,23,9);
    tube('stem',[nodes[3],V(.38,.49,.15),V(.72,.76,.26),opened],[.019,.015,.012],stem,23,9);
    sepal(closed,.74);sepal(opened,.82);makePod(closed,V(-1.11,.055,.25),false);makePod(opened,V(.97,-.43,.34),true);
    const trunk=[nodes[0],V(-.02,-1.20,.025),V(.046,-1.37,.025),V(.009,-1.61,.079),V(.092,-1.84,.089),V(.055,-2.02,.099)];
    const primary=new T.CatmullRomCurve3(trunk);
    tube('roots',trunk,[.037,.030,.024,.018,.010,.002],root,43,11);
    for(let i=0;i<13;i++){
      const q=.11+i*.053,sg=i%2?1:-1,angle=i*2.21,L=.40*(1-.38*q)+rand()*.12;
      const p=primary.getPointAt(q),dir=V(sg*(.7+.2*rand()),-.55-.27*rand(),.42*Math.sin(angle)).normalize();
      const pts=[p,p.clone().addScaledVector(dir,L*.37).add(V(.02,.037,0)),p.clone().addScaledVector(dir,L*.72),p.clone().addScaledVector(dir,L).add(V(-.03,-.073,0))];
      const branch=new T.CatmullRomCurve3(pts);
      tube('roots',pts,[.013,.010,.006,.001],root,17,7);
      for(let j=0;j<4;j++){
        const s=.23+j*.17,base=branch.getPointAt(s),tip=base.clone().add(V(sg*(.044+.05*rand()),-.08-.071*rand(),(rand()-.5)*.094));
        tube('roots',[base,base.clone().lerp(tip,.46).add(V(sg*.019,0,.012)),tip],[.005,.003,.0007],root,7,6);
      }
      if(i<9){const q=pts[1];for(let j=0;j<2+i%2;j++){
        const k=q.clone().add(V(sg*j*.013,.01*Math.sin(j+i),.01+.009*j));
        ellipse('nodules',k,.023+rand()*.012,.028+rand()*.018,.020+rand()*.009,C(0xc69c84),10);
      }}
    }
    const internal=new Set(['stamens','pistil','cotyledons','embryo','seeds']);
    for(const [id] of rows){const b=B.get(id),geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(b.p,3));geometry.setAttribute('color',new T.Float32BufferAttribute(b.c,3));geometry.setIndex(b.i);geometry.computeVertexNormals();
      const m=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.79,side:T.DoubleSide}));m.userData.part=id;
      if(id==='seeds'||id==='cotyledons'||id==='embryo')m.userData.surfaceVisible=true;
      (internal.has(id)?inner:outer).add(m);
    }
    return {outer,inner,center:[0,-.03,0],radius:2.5};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.pea={name:'豌豆',latin:'Pisum sativum',category:'豆科 · 豌豆',view:{azimuth:.12,elevation:.08},
    habitat:'一年生栽培作物。茎细弱，借叶轴末端的分枝卷须攀援，地下为主根和多级侧根。',
    summary:'沿茎从成对大托叶找到小叶和卷须。比较高处的蝶形花与完整青荚，再沿展开的荚果缝线寻找两侧的种子。',
    note:'采用农业与植物志常用学名 Pisum sativum；Kew 同时以 Lathyrus oleraceus 收录。用一株开花结果的栽培材料作教学示意。右荚人为展开，一粒种子局部揭去种皮并放大胚轴，根瘤和花蕊细节为辨认适当放大。',
    sources:[{title:'floraZia · 同种整荚与开荚三维标本',url:'https://sketchfab.com/3d-models/cc0-green-peas-pisum-sativum-05908c8d65fa47eda081f96bdb35e07a'},
      {title:'英国皇家植物园邱园 · 豌豆及其叶、花和果实',url:'https://www.kew.org/plants/pea'},
      {title:'日本国际农林水产业研究中心 · Pisum sativum 形态记录',url:'https://www.jircas.go.jp/en/database/thaivege/085'},
      {title:'邱园 Plants of the World Online · 豌豆的名称、托叶与二体雄蕊',url:'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:501912-1/general-information'},
      {title:'美国农业部自然资源保护局 · 豌豆的根系与共生固氮',url:'https://www.nrcs.usda.gov/plantmaterials/nypmctn13507.pdf'}],
    parts:rows.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),build};
})();
