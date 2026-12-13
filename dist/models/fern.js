/* Dryopteris filix-mas, mature sporophyte with one emerging frond. Y is up. */
(() => {
  'use strict';
  const records=[
    ['stipes','叶柄','营养叶','从根状茎伸出，至第一对羽片以下的无叶段。','把叶片托举到林下光线较好的位置，并输送水分和有机物。','沿叶片向下追到柄基，比较基部密集的棕色鳞片和上段较光滑的禾秆色表面。'],
    ['rachis','叶轴','营养叶','叶柄向上延续在整个复叶中央，两侧着生羽片。','支撑羽片，连通整个复叶的输导组织。','从叶柄经过第一对羽片向上追踪，叶轴越靠近叶尖越细，上面有浅沟。'],
    ['pinnae','羽片与羽轴','营养叶','一回羽片成对或近对生于叶轴两侧，每一羽片有自己的短羽轴。','展开许多小羽片并将它们与叶轴相连。','先找到整片长圆披针形叶的轮廓，再看一回羽片如何向两侧斜伸。中部的羽片较长。'],
    ['pinnules','小羽片（选绘一枚能育羽片）','营养叶','在一回羽片的羽轴两侧，小羽片基部与羽轴狭合生。','扁而薄的叶肉捕获光能。成熟叶上部的一部分小羽片还能着生孢子囊群。','这枚羽片上的小羽片可单独观察，边缘可见钝锯齿，远端呈钝圆形。'],
    ['veins','分叉叶脉（局部）','输导','小羽片中央有中肋，两侧发出的侧脉向叶缘伸展并分叉。','在小羽片内部运送水和光合产物。','在选绘的小羽片上放大。注意侧脉分开后各自止于近叶缘，图中局部加粗了脉线。'],
    ['sori','孢子囊群','孢子繁殖','能育叶片上部的小羽片背面，中肋两侧各排一行，靠近中肋。','每个近圆形小点聚集有柄的孢子囊。孢子在囊内形成，成熟后散出。','把成熟叶翻到背面。对照浅色盖片覆盖的幼群与露出棕褐色孢子囊的较成熟囊群；小羽片顶端留有不育区。'],
    ['indusia','肾形囊群盖','孢子繁殖','在每个囊群表面，由肾形盖片凹缺一侧附着。','在孢子囊发育初期覆盖并保护囊群，边缘抬起后可露出成熟囊体。','拉近看盖片单侧的凹缺；不同小群的覆盖程度用来对照发育阶段。'],
    ['sporangia','有柄孢子囊与环带（局部）','孢子繁殖','位于选绘囊群内，细柄末端接一个囊体，囊壁上有一列加厚细胞构成的环带。','孢子母细胞经减数分裂形成孢子；成熟孢子囊干燥时，环带参与开裂和释放孢子。','单独显示两个相邻的孢子囊，沿囊壁找出不完全闭合的环带。囊壁和环带经放大。'],
    ['spores','囊内孢子（局部）','孢子繁殖','位于一个开口的示意孢子囊内部。','孢子可萌发为配子体，是蕨类生活史中孢子体和配子体之间的环节。','缩放至囊内少数孢子。数量和大小为辨认作了简化。'],
    ['crozier','拳卷幼叶','幼叶','从根状茎生长端附近伸出，叶尖和未展开的叶片仍卷曲。','幼叶逐步伸长、展开，形成具羽片的成熟复叶。','从侧面看卷曲的叶尖，再比较旁边已经伸展开的成熟叶。'],
    ['scales','根状茎及叶柄鳞片','保护结构','浅棕色薄鳞片密被根状茎生长端和叶柄基部，上部渐稀。','覆盖并保护新生组织。','从株丛下方放大，观察鳞片较宽的基部和逐渐变尖的膜质尖端。'],
    ['rhizome','根状茎','营养器官','株丛底部，横卧的茎在生长端附近集中长出叶并向下长根。','储存养分、维持多年生长，并连接根系和叶丛。','浅棕叶柄从较粗的深色茎向上伸出；真正的根更细，向下分枝。'],
    ['roots','不定根与侧根','吸收器官','自根状茎腹面、侧面长出，再分出更细的根。','吸收水和无机盐，固定植株。','由粗的根状茎向下追踪，区分直接生于茎上的不定根及生于其上的侧根。'],
    ['ground','根状茎基本组织','内部组织','位于根状茎表层以内，围绕分体中柱分布。','薄壁组织可储存养分，给输导组织提供支持。','在根状茎横剖面中观察较浅的基本组织，以及嵌在其中的一圈分体中柱。'],
    ['xylem','分体中柱中的木质部','输导组织','在根状茎每条分体中柱的中心。','输导水和无机盐，也有支持作用。','在横剖面认出位于每束中央的赭黄色木质部，再比较外侧韧皮部的位置。'],
    ['phloem','包围木质部的韧皮部','输导组织','在每条分体中柱内，从四周包围中央木质部。','运输糖等有机物，连通根状茎与其他活组织。','剖开后，偏绿的组织围住束心。这里选绘一段节间，省略了更远处的网状汇合。']
  ];
  const parts=records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe}));
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),G={};
    const internal=new Set(['ground','xylem','phloem','spores']);
    const exposed=new Set(['veins','sori','indusia','sporangia','spores']);
    for(const p of parts){
      const g=new T.Group();g.name=p.name;g.userData.part=p.id;
      if(exposed.has(p.id))g.userData.surfaceVisible=true;
      (internal.has(p.id)||exposed.has(p.id)?inner:outer).add(g);G[p.id]=g;
    }
    const PI=Math.PI,TAU=2*PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),up=V(0,1,0);
    const mix=(a,b,t)=>a+(b-a)*t,clip=x=>Math.max(0,Math.min(1,x));
    let seed=4939;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.79,side:T.DoubleSide,...extra});
    function mesh(id,geo,m){const o=new T.Mesh(geo,m);o.userData.part=id;G[id].add(o);return o;}
    function geometry(pos,ix,colors,uv){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);
      if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
    }
    function compose(origin,a,b,c){
      if(a.clone().cross(b).dot(c)<0)b=b.clone().negate();
      return new T.Matrix4().makeBasis(a,b,c).setPosition(origin);
    }
    const batches=new Map();
    function instance(id,geo,m,matrix,color){
      const key=id+':'+geo.uuid+':'+m.uuid;
      if(!batches.has(key))batches.set(key,{id,geo,m,items:[]});
      batches.get(key).items.push([matrix,color]);
    }
    const bead=new T.SphereGeometry(1,10,7);
    function ellipsoid(id,p,a,b,c,m,color){instance(id,bead,m,compose(p,a,b,c),color);}
    const pipes=new Map();
    // All stems and veins have capped cross-sections. Batching retains exact
    // contours for picking and the Z-plane section through a single tiny vein.
    function cord(id,points,radii,m,sides=8){
      const key=id+':'+m.uuid;if(!pipes.has(key))pipes.set(key,{id,m,pos:[],ix:[]});
      const {pos,ix}=pipes.get(key),off=pos.length/3;let a;
      for(let i=0;i<points.length;i++){
        const p=points[i],d=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize();
        if(!a)a=Math.abs(d.y)<.87?up.clone():V(0,0,1);a.addScaledVector(d,-d.dot(a)).normalize();
        const b=d.clone().cross(a),r=Array.isArray(radii)?radii[i]:radii;
        for(let j=0;j<sides;j++){const h=TAU*j/sides,q=p.clone().addScaledVector(a,r*Math.cos(h)).addScaledVector(b,r*Math.sin(h));pos.push(q.x,q.y,q.z);}
        if(i)for(let j=0;j<sides;j++){const l=off+(i-1)*sides+j,n=off+(i-1)*sides+(j+1)%sides;ix.push(l,n,l+sides,n,n+sides,l+sides);}
      }
      const end=off+(points.length-1)*sides;for(let j=1;j<sides-1;j++)ix.push(off,off+j+1,off+j,end,end+j,end+j+1);
    }
    const samples=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
    const axisM=mat(0x8c9b50),stipeM=mat(0x929259),rootM=mat(0x66503b),rootFine=mat(0x80694b);
    const veinM=mat(0x9aa768),secondaryVein=mat(0x91a16a);
    const white=mat(0xffffff),outlineM=mat(0x69503a);
    const leafTexture=(()=>{
      const cn=document.createElement('canvas');cn.width=256;cn.height=144;
      const ct=cn.getContext('2d');ct.fillStyle='#f0f0e9';ct.fillRect(0,0,256,144);
      for(let i=0;i<7600;i++){
        const x=rand()*256,y=rand()*144;ct.fillStyle=rand()<.5?'rgba(55,75,37,.073)':'rgba(255,255,240,.22)';
        ct.fillRect(x,y,.6+rand()*1.5,.4+rand());
      }
      const stroke=(pts,width,color)=>{ct.strokeStyle=color;ct.lineWidth=width;ct.beginPath();ct.moveTo(...pts[0]);for(const p of pts.slice(1))ct.lineTo(...p);ct.stroke();};
      stroke([[0,72],[249,72]],2.7,'rgba(255,251,198,.63)');
      for(const s of [-1,1])for(let j=0;j<7;j++){
        const x=20+28*j;stroke([[x,72],[x+12,72+20*s],[x+36,72+61*s]],1.25,'rgba(255,250,212,.68)');
        stroke([[x+12,72+20*s],[x+17,72+39*s],[x+25,72+64*s]],1.1,'rgba(255,252,221,.55)');
      }
      const tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
    })();
    const leafM=mat(0xffffff,{vertexColors:true,map:leafTexture,roughness:.81,emissive:0x1a260e,emissiveIntensity:.42});
    function bladeSurface(u,w,under,phase){
      const tip=Math.pow(Math.max(.00001,Math.sin(PI*Math.pow(u,.84))),.48);
      const tooth=.82+.18*(.5+.5*Math.cos(TAU*(u*5.8+phase+.10*Math.sign(w))))**2;
      const width=tip*tooth;
      return V(u,w*width+.065*Math.sin(PI*u),(.44*(1-w*w)-.16*w*w+.22*Math.sin(PI*u)*w)+(under?-.47:.47));
    }
    function bladeGeo(phase,detailed=false){
      const pos=[],color=[],uv=[],ix=[],N=detailed?20:16,cross=detailed?[-1,-.40,0,.40,1]:[-1,0,1],K=cross.length,M=(N+1)*K;
      for(let layer=0;layer<2;layer++)for(let j=0;j<=N;j++)for(const w of cross){
        const u=j/N,p=bladeSurface(u,w,!!layer,phase);pos.push(p.x,p.y,p.z);
        const col=C(layer?0xcfd9ab:0xe7edc3).multiplyScalar(.86+.08*Math.sin(PI*u)+.065*(1-Math.abs(w)));
        color.push(col.r,col.g,col.b);uv.push(u,.5+.5*w);
      }
      for(let j=0;j<N;j++)for(let k=0;k<K-1;k++){const a=j*K+k,b=a+K;ix.push(a,b,a+1,a+1,b,b+1,a+M,a+1+M,b+M,a+1+M,b+1+M,b+M);}
      for(let j=0;j<N;j++)for(const k of [0,K-1]){const a=j*K+k,b=a+K;if(k)ix.push(a,b,a+M,b,b+M,a+M);else ix.push(a,a+M,b,b,a+M,b+M);}
      for(const j of [0,N])for(let k=0;k<K-1;k++){const a=j*K+k;ix.push(a,a+1,a+M,a+1,a+M+1,a+M);}
      return geometry(pos,ix,color,uv);
    }
    const leaves=[bladeGeo(.14),bladeGeo(.47),bladeGeo(.74)],fertileLeaf=bladeGeo(.47,true);
    const cane=t=>V(-.38+.46*t,-1.055+.107*t+.022*Math.sin(PI*t),-.48+.96*t);
    const scaleM=mat(0xffffff,{vertexColors:true,roughness:.85});
    function scaleGeo(){
      const pos=[],ix=[],col=[];
      for(let i=0;i<=9;i++)for(const w of [-1,0,1]){
        const u=i/9,edge=Math.sin(PI*(.10+.90*u))**.73*(1-.54*u);
        pos.push(u,w*edge,.26*(1-Math.abs(w))+.38*u*u);
        const c=C(w===0?0xb38246:0x9a673c).lerp(C(0xc89757),u*.55);col.push(c.r,c.g,c.b);
      }
      for(let i=0;i<9;i++)for(let j=0;j<2;j++){const k=i*3+j;ix.push(k,k+3,k+1,k+1,k+3,k+4);}
      return geometry(pos,ix,col);
    }
    const scaleShape=scaleGeo();
    function flake(p,tip,normal,length,width){
      const dir=tip.clone().normalize(),w=normal.clone().cross(dir).normalize(),n=dir.clone().cross(w);
      instance('scales',scaleShape,scaleM,compose(p,dir.multiplyScalar(length),w.multiplyScalar(width),n.multiplyScalar(width*.56)),C(0xffffff).multiplyScalar(.76+.22*rand()));
    }
    const coverGeo=(()=>{
      const pos=[],ix=[],col=[],M=32,N=5,L=M*(N+1);
      for(let face=0;face<2;face++)for(let i=0;i<=N;i++)for(let j=0;j<M;j++){
        const u=i/N,a=TAU*j/M,d=Math.atan2(Math.sin(a-PI),Math.cos(a-PI));
        const r=u*(1-.84*Math.exp(-d*d/.195))*(1+.032*Math.cos(11*a+.8));
        pos.push(r*Math.cos(a),r*.79*Math.sin(a),.20*(1-u*u)+.17*u*Math.cos(a)+(face?-.08:.07));
        const c=C(face?0xab9368:0xe6d19a).multiplyScalar(.87+.12*u+.035*Math.sin(8*a));
        col.push(c.r,c.g,c.b);
      }
      for(let i=0;i<N;i++)for(let j=0;j<M;j++){
        const a=i*M+j,b=i*M+(j+1)%M,c=a+M,d=b+M;
        ix.push(a,c,b,b,c,d,a+L,b+L,c+L,b+L,d+L,c+L);
        if(i===N-1)ix.push(c,c+L,d,d,c+L,d+L);
      }
      return geometry(pos,ix,col);
    })();
    const coverM=mat(0xffffff,{vertexColors:true,emissive:0x362b16,emissiveIntensity:.22}),stalkM=mat(0xa97a40),annulusM=mat(0x8b582c);
    const capsuleM=mat(0xc69047),openCapsule=new T.SphereGeometry(1,21,15,PI*.33,PI*1.53);
    const foliage=[0x486937,0x587e43,0x73904e,0x638347,0x476a3d,0x617639,0x887448,0x9b784a];
    const dryAxis=mat(0x957b53);
    const fronds=[
      {angle:-1.15,reach:1.95,rise:2.08,arch:.66,width:.49,rows:17},
      {angle:1.13,reach:1.62,rise:2.42,arch:.41,width:.53,rows:18},
      {angle:-2.62,reach:1.02,rise:2.82,arch:.22,width:.47,rows:16},
      {angle:2.55,reach:1.37,rise:2.39,arch:.30,width:.46,rows:15},
      {angle:-.10,reach:1.43,rise:1.67,arch:.70,width:.39,rows:13},
      {angle:-2.01,reach:1.14,rise:1.24,arch:.62,width:.32,rows:12},
      {angle:.48,reach:1.62,rise:.83,arch:.86,width:.29,rows:12,senescent:true},
      {angle:-1.73,reach:1.72,rise:.94,arch:.92,width:.26,rows:11,senescent:true}
    ];
    function soriOn(p,a,b,n,len,width,j,k){
      // Local +n is adaxial. All receptacles and their indusia lie below the lamina.
      const out=n.clone().negate(),r=Math.min(.0072,len*.056,width*.34);
      for(const side of [-1,1])for(let c=0;c<3;c++){
        const s=.18+c*.18,w=side*.38,shape=bladeSurface(s,w,true,.47);
        const base=p.clone().addScaledVector(a,len*s).addScaledVector(b,width*shape.y).addScaledVector(n,.0036*shape.z-.0010);
        const age=(k+c+(side>0?1:0))%4,selector=j===2&&k===3&&side===1&&c===1;
        ellipsoid('sori',base,a.clone().multiplyScalar(r*1.20),b.clone().multiplyScalar(r),out.clone().multiplyScalar(r*.31),white,C(0x825735));
        if(!selector){
          for(let q=0;q<8;q++){
            const h=q*2.39996,reach=r*Math.sqrt((q+.35)/8)*.77;
            const at=base.clone().addScaledVector(a,reach*Math.cos(h)).addScaledVector(b,reach*Math.sin(h)).addScaledVector(out,r*.27);
            ellipsoid('sori',at,a.clone().multiplyScalar(.28*r),b.clone().multiplyScalar(.22*r),out.clone().multiplyScalar(.47*r),white,C(q%3?0xb27838:0xcc9956));
          }
        }else{
          for(const dd of [-1,1]){
            const foot=base.clone().addScaledVector(a,dd*r*.51),cap=foot.clone().addScaledVector(a,dd*r*.36).addScaledVector(out,r*1.38);
            cord('sporangia',[foot,foot.clone().lerp(cap,.52).addScaledVector(b,r*.12),cap],r*.12,stalkM,7);
            const ca=a.clone().multiplyScalar(r*.60),cb=b.clone().multiplyScalar(r*.43),cn=out.clone().multiplyScalar(r*.74);
            if(dd<0)ellipsoid('sporangia',cap,ca,cb,cn,capsuleM);
            else instance('sporangia',openCapsule,capsuleM,compose(cap,ca,cb,cn));
            const ridge=[];
            for(let t=0;t<=12;t++){
              const h=-1.06+t*4.65/12,at=cap.clone().addScaledVector(ca,.98*Math.cos(h)).addScaledVector(cn,.98*Math.sin(h));
              ridge.push(at);ellipsoid('sporangia',at,a.clone().multiplyScalar(r*.13),b.clone().multiplyScalar(r*.15),out.clone().multiplyScalar(r*.105),white,C(t%2?0xe1ae68:0xbe873f));
            }
            cord('sporangia',ridge,r*.078,annulusM,5);
            if(dd>0)for(let f=0;f<7;f++){
              const h=f*2.4,gr=r*(.12+.12*Math.sqrt(f/7)),at=cap.clone().addScaledVector(a,gr*Math.cos(h)).addScaledVector(b,gr*Math.sin(h)).addScaledVector(out,(f%3-1)*r*.12);
              ellipsoid('spores',at,a.clone().multiplyScalar(r*.13),b.clone().multiplyScalar(r*.11),out.clone().multiplyScalar(r*.10),white,C(0xc1a05a));
            }
          }
        }
        if(!selector){
          const tilt=age*.20,length=r*(1.23-age*.12),ca=a.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(out,Math.sin(tilt)),cn=out.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(a,-Math.sin(tilt));
          const at=base.clone().addScaledVector(a,age*r*.21).addScaledVector(out,r*(.70+age*.14));
          instance('indusia',coverGeo,coverM,compose(at,ca.multiplyScalar(length),b.clone().multiplyScalar(length),cn.multiplyScalar(r)),C(age<2?0xf3e4b4:0xdfc38f));
        }
      }
    }
    const webPosition=[],webColor=[],webIndices=[];
    for(const [fi,f] of fronds.entries()){
      const radial=V(Math.sin(f.angle),0,Math.cos(f.angle)),across=V(Math.cos(f.angle),0,-Math.sin(f.angle));
      const root=cane(.65+.04*Math.sin(fi*2)).addScaledVector(radial,.070);
      const P=t=>root.clone().addScaledVector(radial,.065+f.reach*(.11*t+.89*t**1.73))
        .addScaledVector(across,.095*Math.sin(PI*t+.33*fi)*t).addScaledVector(up,f.rise*(.25*t+.75*Math.sin(PI*.52*t))-f.arch*t**2.52);
      const D=t=>P(Math.min(1,t+.001)).sub(P(Math.max(0,t-.001))).normalize();
      const roll=[-.74,-.62,-.21,.36,.19,.47,-.46,.78][fi];
      const basis=t=>{const d=D(t),w=across.clone().addScaledVector(d,-across.dot(d)).normalize().applyAxisAngle(d,roll*(.73+.27*Math.sin(PI*t))+.13*Math.sin(4*t+fi*.92));return [d,w,d.clone().cross(w).normalize()];};
      const split=.21;
      cord('stipes',samples(13,t=>P(split*t)),samples(13,t=>mix(.027,.020,t)*(1-.05*fi)),f.senescent?dryAxis:stipeM,12);
      cord('rachis',samples(31,t=>P(split+t*(1-split))),samples(31,t=>mix(.020,.0026,t)*(1-.05*fi)),f.senescent?dryAxis:axisM,9);
      for(let i=0;i<20;i++){
        const t=.014+.52*rand()**2.35,phi=TAU*rand(),[d,w,n]=basis(t),face=w.clone().multiplyScalar(Math.cos(phi)).addScaledVector(n,Math.sin(phi));
        flake(P(t).addScaledVector(face,.022-.010*t),d.clone().multiplyScalar(.85).addScaledVector(face,.63),face,.052+.068*rand(),.007+.008*rand());
      }
      for(let j=0;j<f.rows;j++)for(const sign of [-1,1]){
        if(f.senescent&&(j+fi+sign)%4===0)continue;
        const u=(j+.20)/f.rows,t=split+.753*u+(sign>0?.0027:0),[d,w,n]=basis(t),base=P(t);
        const pk=f.width*(.37+.68*Math.sin(PI*(.05+.85*u))**.81)*(1-.89*u**3.00);
        const pAxis=w.clone().multiplyScalar(sign).addScaledVector(d,.23+.19*u).normalize();
        const bladeNormal=n.clone().applyAxisAngle(pAxis,sign*(.04+.11*Math.sin(j*.68+fi)));
        const axial=s=>base.clone().addScaledVector(pAxis,pk*s).addScaledVector(d,pk*.12*s*s).addScaledVector(bladeNormal,-pk*.083*s*s);
        cord('pinnae',samples(7,axial),samples(7,v=>(.0075*(1-u*.50))*(1-.82*v)),f.senescent?dryAxis:axisM,6);
        // The distal divisions coalesce around a narrow wing on the costa.
        const transverse=bladeNormal.clone().cross(pAxis).normalize(),baseIndex=webPosition.length/3;
        for(let i=0;i<=18;i++)for(const edge of [-1,0,1]){
          const v=i/18,ribbon=pk*(.019+.040*v)*Math.sin(PI*(.04+.96*v))**.56;
          const point=axial(v).addScaledVector(transverse,edge*ribbon).addScaledVector(bladeNormal,(1-edge*edge)*.002);
          webPosition.push(point.x,point.y,point.z);
          const color=C(foliage[fi]).multiplyScalar(edge?.94:1.09);webColor.push(color.r,color.g,color.b);
        }
        for(let i=0;i<18;i++)for(let k=0;k<2;k++){
          const n=baseIndex+i*3+k;webIndices.push(n,n+3,n+1,n+1,n+3,n+4);
        }
        const pairs=Math.max(3,Math.floor((fi===1?10:8)*(1-u*.40)*(pk/f.width)**.35));
        const chosen=fi===1&&j===11&&sign===1;
        for(let k=0;k<pairs;k++)for(const side of [-1,1]){
          if(f.senescent&&(j+2*k+side+fi)%5<2)continue;
          const v=(k+.44+(side>0?.14:0))/pairs*.96;
          const origin=axial(v),toTip=pAxis.clone().addScaledVector(d,.24*v).normalize();
          const transverse=bladeNormal.clone().cross(toTip).normalize();
          // Orient secondary pinnae towards the primary pinna tip. Each has
          // an adnate base, blunt apex, minute teeth and a curved double surface.
          const a=transverse.clone().multiplyScalar(side).addScaledVector(toTip,.36+.19*v).addScaledVector(bladeNormal,.08*Math.sin(j+3*v)).normalize();
          const b=bladeNormal.clone().cross(a).normalize(),n2=a.clone().cross(b).normalize();
          const len=pk*(.31-.157*v)*(.94+.15*Math.sin(PI*v)),width=Math.min(pk*.084*(1-.42*v),pk/(pairs*1.15));
          const phase=(j+k+(side>0?1:0))%3,thick=chosen?.0036:.0028;
          const shade=C(foliage[fi]).multiplyScalar(.82+.20*rand()+.11*u);
          instance(chosen?'pinnules':'pinnae',chosen?fertileLeaf:leaves[phase],leafM,compose(origin,a.clone().multiplyScalar(len),b.clone().multiplyScalar(width),n2.clone().multiplyScalar(thick)),shade);
          if(chosen&&k>0&&k<pairs-1){
            soriOn(origin,a,b,n2,len,width,side>0?2:1,k);
            function veinAt(s,offset,below=false){
              const q=bladeSurface(s,offset,below,.47);
              return origin.clone().addScaledVector(a,q.x*len).addScaledVector(b,q.y*width).addScaledVector(n2,q.z*thick+(below?-.00055:.00042));
            }
            for(const lower of [false,true]){
              cord('veins',samples(8,s=>veinAt(.04+.90*s,0,lower)),lower?.00094:.00064,veinM,5);
              for(let vv=0;vv<5;vv++)for(const ss of [-1,1]){
                const q=.10+vv*.145,split=veinAt(q+.054,.31*ss,lower);
                cord('veins',[veinAt(q,0,lower),split,veinAt(q+.145,.82*ss,lower)],lower?.00055:.00039,secondaryVein,4);
                cord('veins',[split,veinAt(q+.093,.84*ss,lower)],lower?.00044:.00032,secondaryVein,4);
              }
            }
          }
        }
        const terminal=pAxis.clone().addScaledVector(d,.18).normalize(),edge=bladeNormal.clone().cross(terminal).normalize();
        instance('pinnae',leaves[j%3],leafM,compose(axial(.914),terminal.multiplyScalar(.147*pk),edge.multiplyScalar(.029*pk),bladeNormal.clone().multiplyScalar(.0025)),C(foliage[fi]));
      }
      const [tipDir,tipAcross,tipNorm]=basis(.966);
      instance('pinnae',leaves[1],leafM,compose(P(.951),tipDir.multiplyScalar(.16),tipAcross.multiplyScalar(.018),tipNorm.multiplyScalar(.0025)),C(foliage[fi]));
    }
    mesh('pinnae',geometry(webPosition,webIndices,webColor),mat(0xffffff,{vertexColors:true}));
    const crozierM=mat(0x839254),budM=mat(0x94a768),budVein=mat(0xb3b579);
    const stemStart=cane(.79).add(V(.048,.035,.07)),curlCenter=V(.310,-.043,.528),startRadius=.175;
    const coil=t=>{
      const angle=PI-TAU*1.53*t,r=startRadius*(1-.88*t);
      return curlCenter.clone().add(V(r*Math.cos(angle),r*Math.sin(angle)*(1+.06*Math.sin(PI*2*t)),.026*t));
    };
    const crozierPath=new T.CatmullRomCurve3([stemStart,V(.116,-.77,.454),V(.153,-.51,.487),V(.122,-.274,.505),coil(0)]);
    cord('crozier',samples(23,t=>crozierPath.getPoint(t)),samples(23,t=>.029+.010*t),crozierM,10);
    cord('crozier',samples(61,coil),samples(61,t=>.040-.020*t),budM,12);
    for(let i=1;i<31;i++){
      const t=i/32,p=coil(t),along=coil(t+.001).sub(coil(t-.001)).normalize(),face=V(0,0,1),rad=along.clone().cross(face).normalize();
      for(const side of [-1,1]){
        const origin=p.clone().addScaledVector(face,side*(.031-.013*t));
        ellipsoid('crozier',origin,along.clone().multiplyScalar(.029-.010*t),rad.clone().multiplyScalar(.026-.013*t),face.clone().multiplyScalar(.012-.005*t),white,C(side>0?0x98a964:0x86975b));
        if(i%3===1&&t<.77)flake(origin,along.clone().multiplyScalar(.7).addScaledVector(rad,.60),face.clone().multiplyScalar(side),.027+.006*rand(),.0038);
      }
    }
    cord('crozier',samples(41,t=>coil(t).add(V(0,0,.038-.020*t))),.0027,budVein,5);
    for(let j=0;j<20;j++){
      const t=rand()*.93,p=crozierPath.getPoint(t),h=TAU*rand(),face=V(Math.cos(h),0,Math.sin(h));
      flake(p.addScaledVector(face,.029),V(.10*Math.cos(h),.87,.25*Math.sin(h)),face,.036+.022*rand(),.005+.003*rand());
    }
    const cross=V(.902,0,-.432),top=up;
    function skinAt(t,x,y){
      // Small irregular persistent leaf bases break up the barrel silhouette.
      const a=Math.atan2(y,x);
      const s=(.83+.15*Math.sin(PI*t)+.075*t)*(1+.036*Math.sin(t*TAU*2.2)
        +.046*Math.cos(7*a+6*t)*Math.sin(PI*t)+.033*Math.sin(7*TAU*t+2*a));
      return cane(t).addScaledVector(cross,x*s*.179).addScaledVector(top,y*s*.150);
    }
    function circle(cx,cy,rx,ry,n,phase=0){
      return Array.from({length:n},(_,i)=>{const a=TAU*i/n+phase;return new T.Vector2(cx+rx*Math.cos(a),cy+ry*Math.sin(a));});
    }
    // Each perforation in the ground tissue is kept in the same indexed mesh
    // as the outer boundary. A physical section therefore preserves six real
    // holes, each filled by a phloem sleeve and its central strand of xylem.
    function tissue(id,contours,cols,m,mapFn=skinAt){
      const pos=[],ix=[],loopOffsets=[],count=contours.reduce((a,b)=>a+b.length,0);
      let acc=0;for(const loop of contours){loopOffsets.push(acc);acc+=loop.length;}
      for(let i=0;i<=cols;i++)for(const loop of contours)for(const q of loop){const p=mapFn(i/cols,q.x,q.y);pos.push(...p.toArray());}
      for(let i=0;i<cols;i++)for(let z=0;z<contours.length;z++){
        const n=contours[z].length;
        for(let j=0;j<n;j++){const a=i*count+loopOffsets[z]+j,b=i*count+loopOffsets[z]+(j+1)%n;ix.push(a,b,a+count,b,b+count,a+count);}
      }
      const cap=T.ShapeUtils.triangulateShape(contours[0].map(q=>q.clone()),contours.slice(1).map(loop=>loop.map(q=>q.clone())));
      for(const [a,b,c] of cap)ix.push(c,b,a,a+cols*count,b+cols*count,c+cols*count);
      mesh(id,geometry(pos,ix),m);
    }
    const hull=circle(0,0,1,1,45);
    const barkM=mat(0x755139),tissueM=mat(0xc3a473,{transparent:true,opacity:.40,depthWrite:false}),phloemM=mat(0x91ac6c),xylemM=mat(0xc8924d);
    tissue('rhizome',[hull,circle(0,0,.908,.908,45).reverse()],26,barkM);
    const groundOutline=[circle(0,0,.905,.905,44)],bundles=[];
    for(let j=0;j<6;j++){
      const angle=TAU*j/6+.22,x=.60*Math.cos(angle),y=.59*Math.sin(angle);
      groundOutline.push(circle(x,y,.155,.157,16).reverse());bundles.push([x,y]);
    }
    tissue('ground',groundOutline,25,tissueM);
    for(const [x,y] of bundles){
      tissue('phloem',[circle(x,y,.153,.154,18),circle(x,y,.090,.087,16).reverse()],24,phloemM);
      tissue('xylem',[circle(x,y,.087,.084,16)],24,xylemM);
    }
    for(let j=0;j<51;j++){
      const t=.10+.86*rand(),a=TAU*rand(),normal=cross.clone().multiplyScalar(Math.cos(a)).addScaledVector(top,Math.sin(a));
      const p=skinAt(t,.98*Math.cos(a),.98*Math.sin(a));
      const tip=V(-.22+.22*rand(),.43+.32*rand(),-.63).addScaledVector(normal,.68).normalize();
      flake(p,tip,normal,.071+.066*rand(),.012+.014*rand());
    }
    // Old petiole bases persist on the upper and lateral surface.
    for(let j=0;j<8;j++){
      const t=.13+.73*j/8,h=.36+.28*Math.sin(j*1.8),side=j%2?1:-1,p=skinAt(t,side*.60,.68);
      const d=V(side*.37,.71,-h).normalize(),terminal=p.clone().addScaledVector(d,.082+.052*(.5+.5*Math.sin(j)));
      const bend=p.clone().lerp(terminal,.56).addScaledVector(cross,side*.008);
      cord('rhizome',[p,bend,terminal],[.045,.038,.025],outlineM,12);
      ellipsoid('rhizome',terminal,d.clone().multiplyScalar(.011),cross.clone().multiplyScalar(.026),
        V(0,.008,.023),white,C(0x906341));
    }
    for(let j=0;j<18;j++){
      const t=.04+.9*(j+.28*rand())/18,a=PI*(.94+.66*rand()),p=skinAt(t,.90*Math.cos(a),.93*Math.sin(a));
      const length=.46+.48*rand(),w=.17+.36*rand(),phi=TAU*rand(),dx=Math.cos(phi),dz=Math.sin(phi);
      const root=q=>p.clone().add(V(w*dx*q+.052*Math.sin(7*q+phi)*q,-length*(.18*q+.82*q**.8),w*dz*q+.046*Math.sin(6*q+phi)*q));
      cord('roots',samples(16,root),samples(16,q=>.015*(1-.90*q)),rootM,7);
      for(let k=0;k<3;k++){
        const at=root((4+3*k)/15),h=phi+1.05+rand()*2.3,l=.10+.14*rand();
        cord('roots',samples(6,q=>at.clone().add(V(l*q*Math.cos(h)+.016*Math.sin(4*q)*q,-l*.66*q,l*q*Math.sin(h)))),samples(6,q=>.0051*(1-.88*q)),rootFine,5);
      }
    }
    for(const {id,m,pos,ix} of pipes.values())mesh(id,geometry(pos,ix),m);
    for(const {id,geo,m,items} of batches.values()){
      const o=new T.InstancedMesh(geo,m,items.length);o.userData.part=id;
      items.forEach(([matrix,color],i)=>{o.setMatrixAt(i,matrix);if(color)o.setColorAt(i,color);});
      o.instanceMatrix.needsUpdate=true;G[id].add(o);
    }
    return {outer,inner,center:[0,.03,0],radius:2.37};
  }
  const summary='从横卧的根状茎向上追到二回羽状复叶，再翻到叶背，比较褐色的孢子囊群和覆盖在它上面的肾形囊群盖。';
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.fern={name:'欧洲鳞毛蕨',english:'Male fern',latin:'Dryopteris filix-mas',category:'鳞毛蕨科 · 鳞毛蕨属',
    habitat:'北温带林下阴湿地。在中国新疆北部和西北部可见于山地针叶林下或小河边。',summary,description:summary,
    note:'完整孢子体的教学示意。成熟叶的羽片和小羽片减数绘制，孢子囊群集中选绘在一枚上部羽片，囊体、环带和孢子局部放大。根状茎表示横卧的一段，颜色用于区分组织。',view:{azimuth:.10,elevation:.39},
    comparisonViews:{sori:{azimuth:-.071,elevation:-.750,focus:true}},parts,build,
    sources:[
      {title:'PlantCatalog · 成年欧洲鳞毛蕨夏季三维模型',url:'https://sketchfab.com/3d-models/realistic-hd-male-fern-350-5186272e16e3414e9240e093f37c3bf3'},
      {title:'《中国植物志》· 欧洲鳞毛蕨（第5卷第1分册）',url:'https://www.iplant.cn/info/Dryopteris%20filix-mas?t=z'},
      {title:'Flora of New Zealand · Dryopteris filix-mas 形态与实物图',url:'https://www.nzflora.info/factsheet/taxon/Dryopteris-filix-mas.html'},
      {title:'奥克兰大学 · 薄囊蕨孢子囊和环带形态',url:'https://www.nzplants.auckland.ac.nz/en/about/ferns/reproduction/sporangium.html'},
      {title:'К. И. Мейер · 植物系统学，欧洲鳞毛蕨根状茎与分体中柱图159–160',url:'https://msu-botany.ru/gallery/meyer_1947_sist_arheg_rast.pdf#page=180'}
    ]};
})();
