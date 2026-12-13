/* Original external morphology study of an adult nude mouse in a resting pose. */
(() => {
  window.buildMousePortrait = function(T){
    const outer=new T.Group(),inner=new T.Group();outer.userData.part='surface';
    const vec=(x,y,z)=>new T.Vector3(x,y,z),tau=2*Math.PI,clamp=x=>Math.min(1,Math.max(0,x));
    const mix=(a,b,t)=>a+(b-a)*t;
    const color=hex=>new T.Color(hex);
    const mat=(hex,extra={})=>new T.MeshStandardMaterial({color:hex,roughness:.72,side:T.DoubleSide,...extra});
    function mesh(g,m){const o=new T.Mesh(g,m);outer.add(o);return o;}
    function ellipsoid(x,y,z,a,b,c,m,tilt=0){
      const o=mesh(new T.SphereGeometry(1,32,20),m);
      o.scale.set(a,b,c);o.position.set(x,y,z);o.rotation.z=tilt;return o;
    }
    function grid(n,m,at,reverse=false){
      const p=[],uv=[],rgb=[],ix=[];
      for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
        const [v,c]=at(i/n,j/m);p.push(v.x,v.y,v.z);uv.push(i/n,j/m);if(c)rgb.push(c.r,c.g,c.b);
        if(i<n&&j<m){const k=i*(m+1)+j;if(reverse)ix.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);else ix.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2);}
      }
      const g=new T.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      if(rgb.length)g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();return g;
    }
    // Transport the cross section along each stroke to keep the taper smooth at bends.
    function tube(rows,m,n=30,sides=10,tail=false){
      const path=new T.CatmullRomCurve3(rows.map(p=>vec(...p.slice(0,3))),false,'centripetal');
      const frames=path.computeFrenetFrames(n,false);
      return mesh(grid(n,sides,(t,v)=>{
        const i=Math.round(t*n),p=path.getPointAt(t),raw=path.getUtoTmapping(t)*(rows.length-1);
        const j=Math.min(rows.length-2,Math.floor(raw)),f=raw-j;
        const radius=mix(rows[j][3],rows[j+1][3],f);
        const r=tail?radius*(1-.038*Math.pow(.5+.5*Math.cos(t*94*tau),5)):radius;
        p.addScaledVector(frames.normals[i],r*Math.cos(v*tau)).addScaledVector(frames.binormals[i],r*Math.sin(v*tau));
        if(!tail)return [p];
        const ink=color(0xc38c7f).lerp(color(0x976e69),.22*Math.pow(.5+.5*Math.cos(t*94*tau),3)).lerp(color(0xe2bcad),t*.60);
        return [p,ink];
      },true),m);
    }
    let seed=1773;const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const paper=document.createElement('canvas');paper.width=256;paper.height=256;
    const ctx=paper.getContext('2d');ctx.fillStyle='#efebdf';ctx.fillRect(0,0,256,256);
    for(let i=0;i<6700;i++){const x=rand()*256,y=rand()*256;ctx.fillStyle=rand()>.4?'rgba(68,49,44,.09)':'rgba(255,250,238,.40)';ctx.fillRect(x,y,.6+rand(),.5+rand());}
    const texture=new T.CanvasTexture(paper);texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(4,3);texture.colorSpace=T.SRGBColorSpace;
    const skin=mat(0xffffff,{map:texture,bumpMap:texture,bumpScale:.0019,vertexColors:true,roughness:.67});
    const foot=mat(0xd4ac9a),claw=mat(0xe9d9bd,{roughness:.42});
    const rim=mat(0xca9587);
    // Transverse landmarks: nose, cheeks, neck, shoulder, thorax, hindquarters, tail root.
    const stations=[
      [-1.73,.11,.021,.035],[-1.65,.13,.092,.110],[-1.51,.165,.139,.151],[-1.35,.214,.205,.207],
      [-1.13,.277,.290,.311],[-.92,.296,.305,.323],[-.71,.24,.325,.32],[-.45,.23,.425,.40],
      [-.08,.23,.515,.47],[.32,.24,.586,.538],[.62,.25,.55,.525],[.91,.21,.46,.462],
      [1.17,.16,.305,.34],[1.31,.10,.16,.21],[1.39,.066,.023,.03]
    ];
    function profile(x){
      let i=0;while(i<stations.length-2&&x>stations[i+1][0])i++;
      const a=stations[i],b=stations[i+1],prev=stations[Math.max(0,i-1)],next=stations[Math.min(stations.length-1,i+2)];
      const dx=b[0]-a[0],f=clamp((x-a[0])/dx),q=f*f;
      return [1,2,3].map(k=>(2*q*f-3*q+1)*a[k]+(q*f-2*q+f)*(b[k]-prev[k])*dx/(b[0]-prev[0])
        +(-2*q*f+3*q)*b[k]+(q*f-q)*(next[k]-a[k])*dx/(next[0]-a[0]));
    }
    function pointOnSide(x,y,s){
      const [yc,h,w]=profile(x);return vec(x,y,s*w*Math.sqrt(Math.max(.001,1-((y-yc)/h)**2)));
    }
    // Join the legs, shoulder and haunch into the same skin before extracting its surface.
    // A finer lattice around the lips resolves the narrow fold without densifying the whole specimen.
    function axis(start,end,fineStart,fineEnd){
      const values=[start];
      for(const [stop,step] of [[fineStart,.020],[fineEnd,.0075],[end,.020]]){
        const from=values[values.length-1],count=Math.ceil((stop-from)/step);
        for(let i=1;i<=count;i++)values.push(mix(from,stop,i/count));
      }
      return values;
    }
    const axes=[axis(-1.80,1.48,-1.79,-1.32),axis(-.53,.91,-.065,.235),axis(-.65,.65,-.22,.22)];
    const [xs,ys,zs]=axes,[nx,ny,nz]=axes.map(a=>a.length),slice=nx*ny;
    const field=new Float32Array(slice*nz),index=(x,y,z)=>x+nx*y+slice*z;
    const positions=[],normColors=[],indices=[],texcoords=[];
    const smoothMin=(a,b,k)=>{const t=Math.max(0,k-Math.abs(a-b))/k;return Math.min(a,b)-k*t*t*.25;};
    // The closed mouth wraps under the paired vibrissal pads. Its corners fade into the cheek.
    function mouth(x,y,z){
      const angle=Math.atan2(Math.abs(z),-1.49-x);
      const towardCorner=clamp(angle/2.08);
      const lipHeight=.053-.009*Math.sin(towardCorner*Math.PI)+.037*towardCorner**3;
      const seal=clamp((2.12-angle)/.40)*Math.exp(-(((y-lipHeight)/.012)**2));
      const cleft=clamp((-1.625-x)/.065)*clamp((y-.048)/.026)*clamp((.132-y)/.023)*Math.exp(-((z/.017)**2));
      return {seal,cleft};
    }
    function face(x,y,z,c,h,w){
      let d=Math.max((Math.hypot((y-c)/h,z/w)-1)*Math.min(h,w),-1.73-x);
      const pad=(Math.hypot((x+1.578)/.155,(y-.120-.15*(x+1.578))/.077,(Math.abs(z)-.073)/.093)-1)*.081;
      const chin=(Math.hypot((x+1.524)/.151,(y-.048-.07*(x+1.524))/.055,z/.102)-1)*.058;
      d=smoothMin(smoothMin(d,pad,.033),chin,.027);
      const {seal,cleft}=mouth(x,y,z);
      return d+.010*seal+.016*cleft;
    }
    function padSurface(x,y,s){
      const [c,h,w]=profile(x);
      let low=0,high=.32;
      for(let n=0;n<13;n++){
        const middle=(low+high)/2;
        if(face(x,y,middle,c,h,w)<0)low=middle;else high=middle;
      }
      return vec(x,y,s*(low-.002));
    }
    function folds(x,y,z,c,h,w){
      const side=clamp(Math.abs(z)/w),vertical=(y-c)/h;
      const neck=Math.exp(-((x+.62)**2)/.092),flank=Math.exp(-((x-.51)**2)/.19);
      const slant=.17*vertical+.047*Math.sin(4.1*vertical+.34*Math.sign(z));
      const shoulderWave=.5+.5*Math.sin((x+slant)*41+1.15*Math.sin(5*x+4*vertical));
      const flankWave=.5+.5*Math.sin((x-.24*vertical+.076*vertical**2)*30+.81*Math.sin(4*x-5*vertical));
      const groin=Math.exp(-(((x-.84-.19*vertical)/.091)**2+((vertical+.43)/.47)**2));
      const arch=Math.exp(-(((x+1.161)/.149)**2+((y-.222-.19*(x+1.161))/.052)**2));
      return side**1.35*(.031*neck*(shoulderWave**3-.28)+.022*flank*(flankWave**3-.26)+.021*groin-.019*arch);
    }
    for(let i=0;i<nx;i++){
      const x=xs[i],[c,h,w]=profile(x);
      for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){
        const y=ys[j],z=zs[k];
        const body=(Math.hypot((y-c)/h,z/w)-1)*Math.min(h,w);
        field[index(i,j,k)]=x<-1.32?face(x,y,z,c,h,w):Math.max(body+folds(x,y,z,c,h,w),-1.73-x,x-1.39);
      }
    }
    function blendVolume(lo,hi,blend,distance){
      const start=lo.map((a,i)=>Math.max(0,axes[i].findIndex(v=>v>=a-blend)-1));
      const end=hi.map((a,i)=>{const j=axes[i].findIndex(v=>v>a+blend);return j<0?axes[i].length-1:j;});
      for(let k=start[2];k<=end[2];k++)for(let j=start[1];j<=end[1];j++)for(let i=start[0];i<=end[0];i++){
        const id=index(i,j,k),d=distance(xs[i],ys[j],zs[k]);
        field[id]=smoothMin(field[id],d,blend);
      }
    }
    function taperedLimb(points){
      const path=new T.CatmullRomCurve3(points.map(p=>vec(...p.slice(0,3))),false,'centripetal');
      const dots=path.getPoints(20);let r0=points[0][3];
      for(let i=1;i<dots.length;i++){
        const a=dots[i-1].toArray(),b=dots[i].toArray(),t=i/(dots.length-1)*(points.length-1);
        const j=Math.min(points.length-2,Math.floor(t)),r1=mix(points[j][3],points[j+1][3],t-j);
        const delta=b.map((v,k)=>v-a[k]),length2=delta.reduce((s,v)=>s+v*v,0),r=Math.max(r0,r1);
        const startRadius=r0;
        blendVolume(a.map((v,k)=>Math.min(v,b[k])-r),a.map((v,k)=>Math.max(v,b[k])+r),.014,(x,y,z)=>{
          const dx=x-a[0],dy=y-a[1],dz=z-a[2],u=clamp((dx*delta[0]+dy*delta[1]+dz*delta[2])/length2);
          return Math.hypot(dx-u*delta[0],dy-u*delta[1],dz-u*delta[2])-mix(startRadius,r1,u);
        });r0=r1;
      }
    }
    for(const s of [-1,1]){
      const shift=s>0?0:.13,cx=.67+shift,cz=s*.285;
      blendVolume([cx-.43,-.28,cz-.29],[cx+.44,.55,cz+.29],.095,(x,y,z)=>{
        const dx=x-cx,dy=y-.114,along=.90*dx+.436*dy,across=-.436*dx+.90*dy;
        return (Math.hypot(along/.373,across/.326,(z-cz)/.201)-1)*.21;
      });
      taperedLimb([[-.58+shift,.22,s*.239,.160],[-.54+shift,.02,s*.287,.136],[-.47+shift,-.159,s*.326,.101],[-.62+shift,-.302,s*.34,.060],[-.744+shift,-.399,s*.35,.044]]);
      taperedLimb([[.64+shift,.14,s*.337,.17],[.49+shift,-.044,s*.404,.125],[.63+shift,-.169,s*.416,.103],[.873+shift,-.280,s*.412,.060],[.927+shift,-.381,s*.40,.043]]);
    }
    const cell=new Int32Array(field.length).fill(-1);
    const corner=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
    const edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
    const sides=[0,1,nx,nx+1,slice,slice+1,slice+nx,slice+nx+1];
    for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
      const base=index(i,j,k),inside=field[base]<0;
      if(sides.every(q=>(field[base+q]<0)===inside))continue;
      let px=0,py=0,pz=0,hits=0;
      for(const [a,b] of edges){
        const av=field[base+sides[a]],bv=field[base+sides[b]];
        if((av<0)===(bv<0))continue;const t=av/(av-bv);
        px+=mix(corner[a][0],corner[b][0],t);py+=mix(corner[a][1],corner[b][1],t);pz+=mix(corner[a][2],corner[b][2],t);hits++;
      }
      const x=mix(xs[i],xs[i+1],px/hits),y=mix(ys[j],ys[j+1],py/hits),z=mix(zs[k],zs[k+1],pz/hits);
      cell[base]=positions.length/3;positions.push(x,y,z);
      const [c,h,w]=profile(x),level=(y-c)/h;
      const pigment=color(0xad8e87).lerp(color(0xe1b6a8),clamp(.60-level*.62));
      const joint=clamp((.01-y)*3)*clamp(Math.abs(z)/w)*Math.exp(-(((x-.60)/.38)**2));
      pigment.lerp(color(0xc08c8c),.33*joint+.10*(.5+.5*Math.sin(x*7.3+z*12)*Math.cos(y*8-x*3)));
      pigment.lerp(color(0xb97c72),clamp((Math.abs(z)/w-.68)*.62)*Math.exp(-((x+1.3)**2)/.1));
      if(x<-1.32){
        const {seal,cleft}=mouth(x,y,z);
        pigment.lerp(color(0x78574d),.70*Math.max(seal,cleft*.52));
      }
      pigment.multiplyScalar(1-3.2*folds(x,y,z,c,h,w));normColors.push(pigment.r,pigment.g,pigment.b);
      texcoords.push((x+1.73)/3.12,.5+Math.atan2(z,y-c)/tau);
    }
    for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
      const a=index(i,j,k),neg=field[a]<0;
      for(const [along,across,up] of [[1,nx,slice],[nx,slice,1],[slice,1,nx]]){
        if((field[a+along]<0)===neg)continue;
        const A=cell[a],B=cell[a-across],C=cell[a-across-up],D=cell[a-up];if(Math.min(A,B,C,D)<0)continue;
        if(neg)indices.push(A,B,C,A,C,D);else indices.push(A,D,C,A,C,B);
      }
    }
    const bodyGeometry=new T.BufferGeometry();bodyGeometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    bodyGeometry.setAttribute('color',new T.Float32BufferAttribute(normColors,3));bodyGeometry.setAttribute('uv',new T.Float32BufferAttribute(texcoords,2));
    bodyGeometry.setIndex(indices);bodyGeometry.computeVertexNormals();mesh(bodyGeometry,skin);
    // Project the actual, folded surface onto the orbital tangent plane.
    // Each sampled rim point uses barycentric depth on a surface-net triangle.
    function buildOrbit(s){
      const origin=pointOnSide(-1.21,.354,s);
      const right=pointOnSide(-1.206,.3545,s).sub(pointOnSide(-1.214,.3535,s)).normalize();
      const slope=pointOnSide(-1.21,.358,s).sub(pointOnSide(-1.21,.350,s));
      const out=right.clone().cross(slope).normalize().multiplyScalar(s);
      const up=out.clone().cross(right).normalize().multiplyScalar(s);
      const project=(x,y,z)=>origin.clone().addScaledVector(right,x).addScaledVector(up,y).addScaledVector(out,z);
      const vertices=new Map(),triangles=[];
      for(let i=0;i<positions.length;i+=3){
        if(positions[i]<-1.39||positions[i]>-1.03||positions[i+1]<.18||positions[i+1]>.52||s*positions[i+2]<.07)continue;
        const p=vec(...positions.slice(i,i+3)).sub(origin);
        vertices.set(i/3,[p.dot(right),p.dot(up),p.dot(out)]);
      }
      for(let i=0;i<indices.length;i+=3){
        const a=vertices.get(indices[i]),b=vertices.get(indices[i+1]),c=vertices.get(indices[i+2]);
        if(!a||!b||!c)continue;
        const u=b[0]-a[0],v=b[1]-a[1],w=c[0]-a[0],h=c[1]-a[1],det=u*h-v*w;
        if(Math.abs(det)>1e-10)triangles.push({a,u,v,w,h,det,bz:b[2]-a[2],cz:c[2]-a[2]});
      }
      function depth(x,y){
        for(const t of triangles){
          const du=x-t.a[0],dv=y-t.a[1],p=(du*t.h-dv*t.w)/t.det;
          if(p<0||p>1)continue;
          const q=(dv*t.u-du*t.v)/t.det;
          if(q>=0&&q+p<=1)return t.a[2]+p*t.bz+q*t.cz;
        }
        return -.014;
      }
      const samples=128,originZ=depth(0,0);
      const border=Array.from({length:samples+1},(_,j)=>{
        const a=j%samples/samples*tau,ca=Math.cos(a),sa=Math.sin(a);
        const x=.097*ca,y=.069*sa*(1-.16*ca*ca)+.003*ca;
        return {x,y,z:depth(x,y)+.0042,sa,a};
      });
      // One curved surface carries pupil, iris and limbus. Lighting provides
      // the main corneal reflection without extra, protruding white beads.
      mesh(grid(40,samples,(r,t)=>{
        const {x,y,z,a}=border[Math.round(t*samples)];
        const u=r*x,v=r*y,curved=mix(originZ+.033,z,r*r);
        const radius=Math.hypot(u+.003,v)/.070;
        const spokes=.5+.16*Math.sin(29*a+radius*5)+.14*Math.sin(51*a-3*radius);
        const c=color(0x28171b).lerp(color(0x523130),spokes)
          .lerp(color(0x0d0a0d),1-clamp((radius-.605)/.065))
          .lerp(color(0x21171b),clamp((radius-.83)/.16));
        const glint=Math.hypot((u+.025)/.009,(v-.027)/.006);
        c.lerp(color(0xfff1de),.66*Math.exp(-glint*glint));
        return [project(u,v,curved),c];
      },s<0),mat(0xffffff,{vertexColors:true,roughness:.205}));
      mesh(grid(13,samples,(r,t)=>{
        const edge=border[Math.round(t*samples)],top=Math.max(0,edge.sa);
        const u=edge.x*(1+.27*r),v=edge.y*(1+(.40+.15*top)*r);
        const ridge=(.006+.003*top)*Math.sin(Math.PI*r)**1.4;
        const h=mix(edge.z,depth(edge.x*1.27,edge.y*(1.4+.15*top))-.002,r)+ridge;
        const c=color(0x6b4946).lerp(color(0xc48c80),clamp(r*4))
          .lerp(color(0xd6ac9b),clamp((r-.22)/.73));
        return [project(u,v,h),c];
      },s<0),mat(0xffffff,{vertexColors:true,roughness:.71}));
    }
    // Each naris is a depression in the nasal pad. The lower pole tapers into the philtrum.
    mesh(grid(88,128,(u,v)=>{
      const latitude=(u-.5)*Math.PI,vertical=Math.sin(latitude),r=Math.cos(latitude);
      const forward=r*Math.cos(v*tau),side=r*Math.sin(v*tau);
      const lipWidth=.061+.016*vertical,z=side*lipWidth,y=.132+.035*vertical;
      const axis=(Math.abs(z)-.047)/.015,tilt=(y-.137-.32*(Math.abs(z)-.047))/.0055;
      const cavity=clamp(forward*2.8)*Math.exp(-(.76*axis**2+tilt**2));
      const groove=clamp(-vertical*1.8)*clamp(forward*2)*Math.exp(-((z/.011)**2));
      const x=-1.704-.064*forward+.019*cavity+.008*groove;
      const c=color(0xc38f87).lerp(color(0x674844),cavity*.96+.04*groove);
      return [vec(x,y,z),c];
    },true),mat(0xffffff,{vertexColors:true,roughness:.59}));
    for(const s of [-1,1]){
      buildOrbit(s);
      const vibrissa=mat(0xb7a494,{roughness:.84});
      for(let i=0;i<9;i++){
        const column=i%3,row=Math.floor(i/3);
        const x=-1.605+.036*column+.008*(row%2),y=.102+.024*row+.005*column,p=padSurface(x,y,s);
        const length=.19+.048*column+.018*row,sweep=-.078+.055*column+.012*row,lift=.031*(row-1);
        tube([[x,y,p.z,.0022],[x+sweep*.17,y+lift*.2+.012,p.z+s*length*.32,.0017],
          [x+sweep*.64,y+lift*.7+.022,p.z+s*length*.74,.0010],
          [x+sweep+.014,y+lift+.008,p.z+s*length,.00025]],vibrissa,20,7);
      }
      // Pinna is a thin concave shell with a folded rim, conchal bowl and branching vessels.
      function ear(u,angle,back=false){
        const ca=Math.cos(angle),sa=Math.sin(angle);
        // A smooth lower taper keeps the normals continuous across the bowl.
        const lower=(Math.sqrt(sa*sa+.026)-sa)*.495,splay=s<0?.020:0;
        const x=-.83+(.196-.041*lower)*u*ca+.078*u*sa+splay*u;
        const y=.557+(.260-.026*lower)*u*sa;
        const helix=.017*Math.exp(-(((u-.81)/.105)**2))*clamp((ca+.78)*1.8);
        const concha=.030*Math.exp(-(((u*ca+.18)/.39)**2+((u*sa+.31)/.28)**2));
        const root=angle<0?angle:angle-tau;
        const arc=clamp((root+2.65)/2.13);
        const antihelix=.023*Math.exp(-(((u-.5-.046*Math.sin(Math.PI*arc))/.083)**2))*Math.sin(Math.PI*arc);
        const z=.268+.075*u*sa+.073*u*ca+.060*u*u-.052*(1-u*u)+helix-concha+antihelix-(back?.012:0);
        return vec(x,y,s*z);
      }
      for(const back of [true,false])mesh(grid(90,136,(u,v)=>{
        const q=ear(u,v*tau,back);
        const angle=v*tau,root=Math.exp(-(((u*Math.cos(angle)+.18)/.40)**2+((u*Math.sin(angle)+.31)/.33)**2));
        const c=color(back?0xc89588:0xbf8581).lerp(color(0xe3b2a2),.29+.59*u*u).lerp(color(0x946963),root*.33);
        // Subtle branching vessels follow the pinna, including its folds.
        const dx=u*Math.cos(angle),dy=u*Math.sin(angle);
        const vessel=(a,b,lo,hi)=>{
          const t=clamp((dy-lo)/(hi-lo));
          const veinX=mix(a,b,t)+.045*Math.sin(t*Math.PI*1.4);
          return Math.exp(-(((dx-veinX)/.012)**2))*Math.sin(Math.PI*t)**.7;
        };
        c.lerp(color(0xaa6158),.32*Math.max(vessel(-.15,.10,-.62,.74),vessel(.008,.41,-.05,.50),vessel(-.047,-.36,-.40,.54)));
        return [q,c];
      },s<0?!back:back),mat(0xffffff,{vertexColors:true,roughness:.62}));
      // Roll the front sheet into the back along a continuous helix.
      mesh(grid(14,136,(u,v)=>{
        const theta=v*tau,p=ear(1,theta),q=ear(1,theta,true);
        p.lerp(q,u);
        const swell=.010*Math.sin(Math.PI*u);
        p.x+=swell*Math.cos(theta);p.y+=swell*Math.sin(theta);
        return [p];
      }),rim);
      // Elbow and carpus of the forelimb, then the folded stifle and long hind foot.
      const shift=s>0?0:.13;
      tube([[-.696+shift,-.372,s*.344,.025],[-.744+shift,-.399,s*.35,.044],[-.79+shift,-.418,s*.352,.048],[-.834+shift,-.434,s*.35,.040],[-.867+shift,-.445,s*.35,0]],foot,32,18);
      tube([[.895+shift,-.328,s*.405,.027],[.927+shift,-.381,s*.40,.044],[.859+shift,-.401,s*.423,.053],[.665+shift,-.428,s*.448,.053],[.581+shift,-.440,s*.455,.040],[.539+shift,-.445,s*.455,0]],foot,45,20);
      function toes(cx,cz,n,hind){
        ellipsoid(cx+.019,-.440,cz,hind?.083:.069,.038,hind?.073:.059,foot,.12);
        for(let i=0;i<n;i++){
          const side=i-(n-1)/2,reach=(hind?.202:.143)-.024*Math.abs(side);const start=cz+s*side*.022,end=cz+s*side*(hind?.062:.052);
          const tip=cx-reach;
          tube([[cx+.028,-.439,start,.014],[cx-.025,-.45,start+s*side*.007,.018],[cx-reach*.65,-.460,mix(start,end,.79),.014],[tip+.018,-.466,end,.012],[tip-.004,-.466,end,0]],foot,25,12);
          tube([[tip+.014,-.464,end,.009],[tip-.008,-.462,end,.007],[tip-.025,-.474,end,0]],claw,12,8);
        }
      }
      toes(-.858+shift,s*.35,4,false);toes(.543+shift,s*.455,5,true);
    }
    tube([[1.235,.108,0,.117],[1.45,.046,-.025,.105],[1.69,-.127,-.081,.084],[1.97,-.31,-.076,.072],
      [2.18,-.424,.092,.060],[2.28,-.448,.43,.050],[2.17,-.452,.77,.042],[1.92,-.453,1.054,.035],
      [1.56,-.46,1.16,.027],[1.17,-.46,1.12,.020],[.88,-.465,.962,.011],[.797,-.463,.844,.002]],mat(0xffffff,{vertexColors:true}),520,21,true);
    return {outer,inner,center:[0,0,0],radius:2.7};
  };
})();
