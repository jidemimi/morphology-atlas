/* Original teaching reconstruction of an adult Eurasian perch. X runs from snout to tail. */
(()=>{
  'use strict';
  const records=[
    ['skin','鳞被与侧线','体表与感觉','从鳃盖后至尾柄，两侧各有一条略弯的侧线。','鳞被保护体表，侧线系统可感受附近水流的变化。','沿金绿色体侧找深色横带，再找穿过横带的细线。不同个体的横带数和形状会变化。'],
    ['eye','眼','感觉','吻部上方、鳃盖前方，分居头部两侧。','接受光刺激，帮助发现猎物和障碍物。','转到侧面，辨认暗色瞳孔和环绕瞳孔的金色虹膜。'],
    ['jaw','上下颌与口缘','摄食','位于头端，口裂向后延伸至眼前下方。','开合的颌配合口咽腔吸入并抓住猎物。','沿略向上斜的口缘追到嘴角；闭口示意省略细小的齿。'],
    ['operculum','鳃盖','呼吸','头部两侧、胸鳍着生点之前，覆盖鳃腔。','保护鳃，并参与推动水流经过鳃面。','辨认向后突出的鳃盖边缘，切换至内部观察它覆盖的鳃丝。'],
    ['spinyDorsal','第一背鳍与硬棘','运动与防御','背部前半，自肩背向后延伸。','鳍膜和硬棘帮助稳定身体，竖起的棘也具有防御作用。','沿前后方向数硬棘，注意第一背鳍后部具有显眼的深色斑。'],
    ['softDorsal','第二背鳍','运动','位于第一背鳍之后、尾柄之前。','在游动、转向时帮助鱼体保持稳定。','比较两枚背鳍的边缘：后方背鳍主要由较柔软的鳍条支撑。'],
    ['pairedFins','胸鳍与腹鳍','运动','身体左右各有胸鳍，腹鳍位于其下方附近。','调节身体姿态，帮助转向、悬停和制动。','胸鳍靠近鳃盖后缘，腹鳍的位置较低，色彩偏橙红。'],
    ['medianFins','尾鳍与臀鳍','运动','尾柄末端为尾鳍，臀鳍位于躯体后段腹侧。','尾鳍传递推动力，臀鳍有助稳定鱼体。','观察尾鳍上下叶之间的凹口，再转到腹侧寻找橙红色臀鳍。'],
    ['gills','鳃弓与鳃丝','呼吸','左右鳃盖之下，位于心脏前上方。','鳃弓支撑鳃丝，水与血液在薄的呼吸表面交换气体。','由弧形鳃弓看向排列其上的鳃丝。模型减少了鳃丝数量。'],
    ['heart','心脏与动脉球','循环','位于鳃后方、体腔前下部，靠近腹侧正中线。','心脏将血液向前送至鳃部，鳃内完成气体交换。','可从深色心室追到向鳃方向变细的浅色动脉球。'],
    ['bladder','鳔','浮力调节','体腔背侧，贴近肾的下方，位于消化道上方。','鳔中的气体调节身体平均密度，帮助保持所在水层。','单独显示浅金色长囊，比较它和紧靠背壁的深色肾脏。'],
    ['kidney','肾','排泄与渗透调节','贴着体腔背壁，沿脊柱下方延伸。','参与排泄和水盐平衡。','从上方观察暗红色的长条，注意它在鳔的背侧。'],
    ['liver','肝','消化与代谢','体腔前部、心脏后方，与胃相邻。','参与营养物质代谢并产生胆汁。','转到腹面，可见红褐色肝叶的轮廓。'],
    ['stomach','食道与胃','消化','从鳃弓后方接入体腔前半的胃。','食道输送吞咽的猎物，胃暂存并消化食物。','沿食道追到膨大的胃体，然后观察折向幽门的末段。'],
    ['caeca','幽门盲囊','消化','自胃幽门附近的前肠区分出。','盲囊增加消化、吸收所用的内表面积。','数出末端封闭、从同一区域分出的指状结构。'],
    ['intestine','肠','消化','幽门之后，肠道在腹腔弯折，末段向后通往腹侧。','继续消化并吸收养分，输送未消化的残渣。','顺着黄褐色肠管观察它怎样折返再向后伸展。'],
    ['brain','脑','神经','位于眼的内后方、颅腔背侧。','整合感觉输入并调节运动等活动。','转向头端，在两眼之间向后寻找成对的脑叶和尾侧的延髓。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),groups={};
    for(const [i,[id]] of records.entries()){
      const g=new T.Group();g.userData.part=id;(i<8?outer:inner).add(g);groups[id]=g;
    }
    const P=(x,y,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
    const mix=(a,b,t)=>a+(b-a)*t;
    const materials=new Map();
    function mat(color,roughness=.67){
      const key=color+':'+roughness;
      if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide}));
      return materials.get(key);
    }
    function add(id,geometry,material){
      const m=new T.Mesh(geometry,material);groups[id].add(m);return m;
    }
    const ball=new T.SphereGeometry(1,24,16);
    function ell(id,color,x,y,z,rx,ry,rz,rough=.63){
      const o=add(id,ball,mat(color,rough));o.scale.set(rx,ry,rz);o.position.set(x,y,z);return o;
    }
    function geom(pos,idx,cols,uv){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
      if(cols)g.setAttribute('color',new T.Float32BufferAttribute(cols,cols.length===pos.length?3:4));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.computeVertexNormals();return g;
    }
    function sweep(id,color,points,radii,segments=24,sides=10){
      const curve=new T.CatmullRomCurve3(points.map(a=>P(...a)),false,'centripetal'),frames=curve.computeFrenetFrames(segments,false);
      const pos=[],idx=[];
      for(let i=0;i<=segments;i++){
        const t=i/segments,f=t*(radii.length-1),k=Math.min(radii.length-2,Math.floor(f)),p=curve.getPointAt(t);
        const a=radii[k],b=radii[k+1],r=mix(a,b,f-k);
        for(let j=0;j<sides;j++){
          const ang=j*TAU/sides;
          pos.push(...p.clone().addScaledVector(frames.normals[i],Math.cos(ang)*r).addScaledVector(frames.binormals[i],Math.sin(ang)*r).toArray());
          if(i<segments){const n=i*sides+j,l=i*sides+(j+1)%sides;idx.push(n,l,n+sides,l,l+sides,n+sides);}
        }
      }
      for(let j=1;j<sides-1;j++){idx.push(0,j+1,j);const s=sides*segments;idx.push(s,s+j,s+j+1);}
      return add(id,geom(pos,idx),mat(color));
    }
    // Smooth, asymmetric body outline. Each transverse ring has its own dorsal and ventral depth.
    const stations=[[-2.12,.042,.0005,.0005,.0004],[-1.99,.055,.14,.18,.12],[-1.72,.095,.32,.30,.23],[-1.40,.115,.49,.43,.32],
      [-1.04,.145,.61,.57,.37],[-.65,.16,.64,.65,.405],[-.12,.115,.65,.67,.395],[.38,.08,.55,.57,.32],
      [.78,.045,.43,.40,.245],[1.12,.015,.29,.27,.17],[1.42,.014,.165,.165,.105],[1.61,.022,.135,.13,.065],[1.68,.018,.04,.04,.015]];
    function cross(x){
      let i=0;while(i<stations.length-2&&x>stations[i+1][0])i++;
      const a=stations[i],b=stations[i+1],last=stations[Math.max(0,i-1)],next=stations[Math.min(stations.length-1,i+2)];
      const d=b[0]-a[0],t=clamp((x-a[0])/d);
      const ring=[1,2,3,4].map(k=>(2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*d*(b[k]-last[k])/(b[0]-last[0])
        +(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*d*(next[k]-a[k])/(next[0]-a[0]));
      // Round the terminal section into the jaw instead of a flat vertical cut.
      if(!i){
        const arc=Math.sqrt(t*(2-t)),amount=(1-t)**2;
        for(let k=1;k<4;k++)ring[k]=mix(ring[k],b[k+1]*arc,amount);
      }
      return ring;
    }
    function sideZ(x,y){const [c,up,down,w]=cross(x);return w*Math.sqrt(Math.max(.004,1-((y-c)/(y>=c?up:down))**2));}
    function dorsal(x){const p=cross(x);return p[0]+p[1];}
    function ventral(x){const p=cross(x);return p[0]-p[2];}
    const W=1536,H=640,texels=new Uint8Array(W*H*4),relief=new Uint8Array(W*H),finish=new Uint8Array(W*H*4);
    const grainHash=(i,j)=>{let n=Math.imul(i+161,1597334677)^Math.imul(j+13,3812015801);n=Math.imul(n^(n>>>16),2246822519);return ((n^(n>>>13))>>>0)/4294967296;};
    const bars=[-.93,-.55,-.10,.32,.70,1.02,1.30];
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const u=i/(W-1),x=mix(-2.12,1.68,u),a=j/H*TAU,v=Math.cos(a),flank=clamp((v+.74)/1.32),back=clamp((v-.05)/.95);
      const tone=[mix(mix(222,174,flank),75,back),mix(mix(217,171,flank),91,back),mix(mix(183,90,flank),55,back)];
      let stripe=0;
      for(let k=0;k<bars.length;k++){
        const d=x-bars[k]-.097*Math.sin(2.7*v+k*1.32)-.047*v-.013*Math.sin(14*v+k*1.9);
        const end=-.56+.20*Math.sin(k*2.7),strength=clamp((v-end)/.26);
        const width=.026+.078*clamp((v-end)/1.15)+.008*Math.cos(5*v+2*k);
        stripe=Math.max(stripe,Math.exp(-(d*d)/(width*width))*strength);
        if(k===2||k===4){const branch=d+.21*(v-.13);stripe=Math.max(stripe,.81*Math.exp(-(branch*branch)/.0024)*clamp((v-.20)/.39));}
      }
      const row=j/H*48+.72*Math.sin(5*u+1.3*Math.sin(a))+.17*Math.sin(17*u+2*a);
      const rowID=Math.floor(row),parity=rowID&1,offset=row-rowID-.5;
      const flankFlow=.16*Math.sin(14*u+.35*rowID)+.080*Math.cos(33*u-.52*rowID);
      const scale=u*91+parity*.5+flankFlow-.46*Math.sqrt(Math.max(0,1-4*offset*offset)),column=Math.floor(scale),phase=scale-column;
      const facet=grainHash(column,rowID),edge=.80+.052*(facet-.5);
      const scaly=clamp((x+1.06+.12*v)/.19)*(1-clamp((x-1.49)/.17));
      const rim=scaly*Math.exp(-(((phase-edge)/.075)**2)),glint=scaly*Math.exp(-(((phase-edge+.115)/.16)**2));
      const noise=Math.sin(i*81.291+j*55.13)*Math.cos(i*33.7-j*91.13);
      const ctenii=Math.max(0,Math.cos(offset*27+facet*2.1))**3*rim;
      const radial=Math.hypot(phase+.18,1.20*offset),circuli=Math.sin(39*radial+3*facet);
      const fanRidges=Math.cos(17*Math.atan2(offset,phase+.13)+9*facet)*glint;
      const canal=.12+.095*Math.cos(u*3.05)+.019*Math.sin(u*11);
      const dx=(phase-.65)/.16,dy=(v-canal)/.016,pore=scaly*Math.exp(-(dx*dx+dy*dy));
      const canalLip=scaly*Math.exp(-(((v-canal+.012)/.034)**2))*(.25+.75*Math.sin(Math.PI*phase)**2);
      relief[j*W+i]=clamp(91+scaly*(48*phase+36*glint-43*rim+18*ctenii+15*(facet-.5)*offset+4*circuli+4*fanRidges)
        +26*canalLip-53*pore,0,255);
      const dappling=4.0*Math.sin(u*17+2.6*Math.cos(4*a))+2.7*Math.sin(u*36+8*a)+1.4*Math.cos(52*u-17*a);
      const sideLine=.44*canalLip+.91*pore,face=1-clamp((x+1.26)/.18);
      const nostril=face*(Math.exp(-(((x+1.898)/.025)**2+((v-.49)/.082)**2))
        +.72*Math.exp(-(((x+1.956)/.017)**2+((v-.38)/.062)**2)));
      const k=(j*W+i)*4;
      for(let c=0;c<3;c++)texels[k+c]=clamp(mix(tone[c],[41,60,40][c],stripe*.87)-rim*19+glint*7+noise*3+dappling
        +scaly*((facet-.5)*[28,24,17][c]+3*circuli+2*fanRidges)-sideLine*42-78*nostril,0,255);
      finish[k]=255;finish[k+1]=clamp(135+22*face+scaly*(49*(facet-.5)-52*glint+32*rim+9*noise+6*circuli),53,197);
      finish[k+2]=clamp(18+scaly*(28*glint+15*(facet-.5)),0,65);finish[k+3]=255;
      texels[k+3]=255;
    }
    const tex=new T.DataTexture(texels,W,H);tex.colorSpace=T.SRGBColorSpace;tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
    const bodyP=[],bodyIx=[],uv=[],nx=150,na=72;
    for(let i=0;i<=nx;i++){
      const u=.5-.5*Math.cos(Math.PI*i/nx),x=mix(-2.12,1.68,u),[c,h,lo,w]=cross(x);
      for(let j=0;j<=na;j++){const v=j/na,t=TAU*v,dy=Math.cos(t);bodyP.push(x,c+(dy>0?h:lo)*dy,w*Math.sin(t));uv.push(u,v);
        if(i<nx&&j<na){const q=i*(na+1)+j,n=q+na+1;bodyIx.push(q,q+1,n,n,q+1,n+1);}}
    }
    for(let j=1;j<na-1;j++){bodyIx.push(0,j+1,j);const z=nx*(na+1);bodyIx.push(z,z+j,z+j+1);}
    // Convert the relief into tangent-space normals in model units. Each
    // trailing scale margin reflects the studio light at its own angle.
    const normals=new Uint8Array(W*H*4);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const h=y*W+x,k=h*4;
      const dx=.0080*W/3.8*(relief[y*W+Math.max(0,x-1)]-relief[y*W+Math.min(W-1,x+1)])/510;
      const dy=.0080*H/2.65*(relief[((y+H-1)%H)*W+x]-relief[((y+1)%H)*W+x])/510;
      const len=Math.hypot(dx,dy,1);normals[k]=128+127*dx/len;normals[k+1]=128+127*dy/len;
      normals[k+2]=128+127/len;normals[k+3]=255;
    }
    function surfaceMap(bytes){
      const t=new T.DataTexture(bytes,W,H);t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;
      t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t;
    }
    const facets=surfaceMap(normals),wetness=surfaceMap(finish);
    add('skin',geom(bodyP,bodyIx,null,uv),new T.MeshPhysicalMaterial({map:tex,normalMap:facets,roughnessMap:wetness,
      metalnessMap:wetness,roughness:1,metalness:.54,ior:1.38,clearcoat:.19,clearcoatRoughness:.36,side:T.DoubleSide}));
    // A two-sided, joined membrane with a narrow thickness and a root-to-tip gradient.
    function fin(id,rays,root,tip,color,tooth,spines=false,blotch=false){
      const pos=[],ix=[],cols=[],n=(rays-1)*7,m=12;
      const hue=new T.Color(color),dark=new T.Color(0x242c22);
      function point(u,t){
        const r=root(u),e=tip(u),gap=Math.sin(Math.PI*u*(rays-1))**2;
        const p=r.clone().lerp(e,t*(1-tooth*gap*t));
        p.x+=(spines?-.025:.040)*Math.sin(Math.PI*t)*Math.sin(Math.PI*u);
        const f=Math.sin(Math.PI*t)*Math.sin(Math.PI*u),dir=r.z<-.02?-1:1;
        p.z+=dir*.033*f;
        return p;
      }
      for(let side=0;side<2;side++)for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
        const u=i/n,t=j/m,p=point(u,t),dx=point(Math.min(1,u+.001),t).sub(point(Math.max(0,u-.001),t)),dt=point(u,Math.min(1,t+.001)).sub(point(u,Math.max(0,t-.001)));
        const norma=dx.cross(dt).normalize();p.addScaledVector(norma,(side?1:-1)*(.0018+.007*(1-t)));
        pos.push(...p.toArray());
        const pigment=blotch?clamp((u-.73)/.075)*clamp((t-.16)/.11)*clamp((1.18-t)/.20):0;
        const stem=u*(rays-1),branch=Math.abs(Math.sin(Math.PI*stem))-.45*clamp((t-.52)/.48);
        const vein=spines?0:Math.exp(-(branch*branch)/.040)*clamp((t-.43)/.28);
        const col=hue.clone().multiplyScalar(.65+.34*t+.10*Math.cos(stem*TAU)+.16*vein).lerp(dark,pigment*.94);
        const ray=Math.abs(Math.cos(Math.PI*stem))**10;
        cols.push(col.r,col.g,col.b,clamp(.49+.34*(1-t)+.18*ray+.14*pigment,.45,.97));
      }
      const stride=m+1,half=(n+1)*stride;
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*stride+j,b=a+stride;ix.push(a,a+1,b,b,a+1,b+1,half+a,half+b,half+a+1,half+b,half+b+1,half+a+1);}
      function rim(a,b){ix.push(a,b,a+half,a+half,b,b+half);}
      for(let i=0;i<n;i++){rim(i*stride,(i+1)*stride);rim((i+1)*stride+m,i*stride+m);}
      for(let j=0;j<m;j++){rim(j+1,j);rim(n*stride+j,n*stride+j+1);}
      add(id,geom(pos,ix,cols),new T.MeshPhysicalMaterial({vertexColors:true,roughness:.48,ior:1.35,
        transparent:true,depthWrite:false,side:T.FrontSide,clearcoat:.10}));
      const stems=[],joins=[],bone=[];
      function finRay(i,branch,col){
        const u0=i/(rays-1),start=branch?.49:0,end=branch||spines?1:.51;
        const steps=branch?12:16,sides=7,first=stems.length/3;
        const at=f=>{
          const t=mix(start,end,f), spread=branch*.34*f*f*(3-2*f)/(rays-1),u=clamp(u0+spread);
          const p=point(u,t);
          if(spines)p.addScaledVector(tip(u).sub(root(u)).normalize(),(.024+.019*Math.sin(Math.PI*u))*t**5);
          return p;
        };
        for(let j=0;j<=steps;j++){
          const f=j/steps,p=at(f),tangent=at(Math.min(1,f+.002)).sub(at(Math.max(0,f-.002))).normalize();
          const across=Math.abs(tangent.z)<.9?P(0,0,1):P(0,1,0);
          across.addScaledVector(tangent,-across.dot(tangent)).normalize();const up=tangent.clone().cross(across);
          const r=spines?mix(.014,.0007,f):branch?mix(.0046,.0007,f):mix(.011,.0046,f);
          const segment=spines?1:.81+.19*(.5+.5*Math.cos(Math.PI*j*.91));
          for(let k=0;k<sides;k++){
            const a=k/sides*TAU;stems.push(...p.clone().addScaledVector(across,r*Math.cos(a)).addScaledVector(up,r*Math.sin(a)).toArray());
            bone.push(col.r*segment,col.g*segment,col.b*segment);
            if(j<steps){const n=first+j*sides+k,next=first+j*sides+(k+1)%sides;joins.push(n,next,n+sides,next,next+sides,n+sides);}
          }
        }
        const last=first+steps*sides;
        for(let k=1;k<sides-1;k++)joins.push(first,first+k+1,first+k,last,last+k,last+k+1);
      }
      for(let i=0;i<rays;i++){
        const u=i/(rays-1),col=spines?new T.Color(blotch&&u>.77?0x3f4631:0xab9f70):hue.clone().lerp(new T.Color(0xd3b890),.30);
        finRay(i,0,col);
        if(!spines){
          if(i>0)finRay(i,-1,col);
          if(i<rays-1)finRay(i,1,col);
        }
      }
      add(id,geom(stems,joins,bone),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.53}));
    }
    const blade=(lo,hi,bottom)=>u=>{const x=mix(lo,hi,u);return P(x,(bottom?ventral(x):dorsal(x))+(bottom?.025:-.025),0);};
    const r1=blade(-1.10,.33,false),r2=blade(.40,1.12,false),ar=blade(.48,1.04,true);
    fin('spinyDorsal',14,r1,u=>r1(u).add(P(.040+.25*u,.074+.61*(Math.sin(Math.PI*u)**.61)*(1-.36*u),.022*Math.sin(u*3))),0x8c8b58,.23,true,true);
    fin('softDorsal',14,r2,u=>r2(u).add(P(.11+.16*u,.08+.32*Math.sin(Math.PI*u)**.48,0)),0x9c9455,.04);
    fin('medianFins',10,ar,u=>ar(u).add(P(.07+.18*u,-.055-.33*Math.sin(Math.PI*u)**.68,0)),0xc45d32,.06);
    fin('medianFins',20,u=>P(1.52+.09*Math.sin(Math.PI*u),mix(-.10,.15,u)),u=>P(2.00+.29*Math.abs(2*u-1)**1.40,mix(-.46,.48,u),.025*Math.sin(u*4)),0xb8783f,.016);
    // A single continuous arc on each lip turns through the midline. In
    // particular, the two commissures taper while the median edge stays full.
    const jawLine=(dy,depth)=>Array.from({length:65},(_,i)=>{
      const q=(i-32)/32,t=q*q,x=-2.12+.59*t,y=.042-.105*Math.sin(t*2.45)+dy*(1-.82*t);
      const side=Math.sign(q),edge=t===0?0:sideZ(x,y);
      return [x-depth*Math.exp(-t*39),y,side*(edge+depth*Math.min(1,Math.abs(q)*7))];
    });
    sweep('jaw',0xb39a69,jawLine(.010,.001),[.0004,.008,.011,.009,.012,.009,.011,.008,.0004],100,10);
    sweep('jaw',0xd1b995,jawLine(-.015,.002),[.0004,.008,.014,.017,.017,.017,.014,.008,.0004],100,10);
    sweep('jaw',0x584634,jawLine(-.002,.008),[.0004,.003,.005,.005,.005,.003,.0004],100,9);
    for(const s of [-1,1]){
      const pr=u=>{const x=-1.02+.12*u,y=-.012-.117*u;return P(x,y,s*(sideZ(x,y)-.018));};
      // The rounded pectoral fan spreads from a short oblique attachment.
      // Short rays at its upper and lower margins roll the corners inward.
      fin('pairedFins',13,pr,u=>{
        const span=.33+.23*Math.sin(Math.PI*u)**.72,angle=.13+.68*u;
        return pr(u).add(P(span*Math.cos(angle),-.005-span*Math.sin(angle),s*(.104+.124*Math.sin(Math.PI*u))));
      },0xab884d,.018);
      const vr=u=>P(-.85+.21*u,ventral(-.85+.21*u)+.08,s*(.143-.05*u));
      fin('pairedFins',9,vr,u=>vr(u).add(P(.12+.21*u,-.27-.13*Math.sin(Math.PI*u),s*(.12+.09*Math.sin(Math.PI*u)))),0xd56637,.04);
      const plate=[],pi=[],pc=[],puv=[],nr=22,nt=96;
      for(let side=0;side<2;side++)for(let i=0;i<=nr;i++)for(let j=0;j<nt;j++){
        const a=j/nt*TAU,f=Math.max(.001,i/nr),co=Math.cos(a),si=Math.sin(a);
        const theta=Math.atan2(si,co),ridge=clamp((co+.18)/.95);
        const spine=Math.exp(-Math.abs(theta-.35)/.16),lower=Math.max(0,-si);
        const notch=Math.exp(-(((theta+.12)/.22)**2)),jawTurn=.10*lower*lower;
        const x=-1.335+f*((.326+.044*si)*co+.081*si+.15*spine-.042*notch-jawTurn);
        const y=.074+f*((.337+.018*co)*si+.021*spine);
        const fan=.003*Math.cos(7*a-1.8*f)*f*f*(1-f)*ridge;
        const keel=.012*Math.exp(-(((theta-.35)/.32)**2))*f*f*(.6+.4*(1-f));
        const relief=side?-.004:.0006+.018*(1-f*f)+.010*f*ridge+keel+fan;
        plate.push(x,y,s*(sideZ(x,y)+relief));
        const [c,up,down]=cross(x),angle=Math.acos(clamp((y-c)/(y>=c?up:down),-1,1));
        puv.push((x+2.12)/3.8,s>0?angle/TAU:1-angle/TAU);
        const edge=clamp((f-.91)/.09)*ridge*(.61+.39*notch),pearl=.056*(1-f)*ridge+.045*spine*f;
        const blush=Math.exp(-(((x+1.17)/.21)**2+((y+.012)/.21)**2));
        pc.push(1+.11*blush+pearl-.19*edge,.96+.04*blush+pearl-.20*edge,.92+.090*blush+pearl*.8-.22*edge);
        if(i<nr){const q=side*(nr+1)*nt+i*nt+j,n=q+nt,l=q-j+(j+1)%nt;
          if(side)pi.push(q,l,n,n,l,l+nt);else pi.push(q,n,l,n,l+nt,l);}
      }
      const half=(nr+1)*nt;
      for(let j=0;j<nt;j++){const a=nr*nt+j,b=nr*nt+(j+1)%nt;pi.push(a,a+half,b,b,a+half,b+half);if(j>0&&j<nt-1)pi.push(0,j,j+1,half,half+j+1,half+j);}
      if(s<0)for(let i=0;i<pi.length;i+=3)[pi[i+1],pi[i+2]]=[pi[i+2],pi[i+1]];
      add('operculum',geom(plate,pi,pc,puv),new T.MeshPhysicalMaterial({map:tex,roughnessMap:wetness,vertexColors:true,
        side:T.DoubleSide,roughness:.91,clearcoat:.23,clearcoatRoughness:.32,iridescence:.12,iridescenceIOR:1.32}));
      const x=-1.685,y=.212;
      const cornea=[],ci=[],cc=[],rings=28,sectors=88;
      for(let j=0;j<=rings;j++)for(let k=0;k<=sectors;k++){
        const r=j/rings,a=k/sectors*TAU,dx=.141*r*Math.cos(a),dy=.125*r*Math.sin(a);
        const px=x+dx,py=y+dy,wall=sideZ(px,py),lift=.0003+.024*(1-r*r)+.0038*Math.exp(-(((r-.92)/.065)**2));
        cornea.push(px,py,s*(wall+lift));
        const rays=.52+.22*Math.cos(34*a+3*r)+.14*Math.sin(51*a-4*r);
        const color=new T.Color(0x7c6337).lerp(new T.Color(0xcbb465),rays);
        color.lerp(new T.Color(0x131c1a),1-clamp((Math.hypot(dx+.007,dy)/.126-.53)/.055));
        color.lerp(new T.Color(0x464a38),clamp((r-.81)/.12)).lerp(new T.Color(0xab986a),.42*clamp((r-.93)/.07));
        cc.push(...color.toArray());
        if(j<rings&&k<sectors){const n=j*(sectors+1)+k;ci.push(n,n+sectors+1,n+1,n+1,n+sectors+1,n+sectors+2);}
      }
      if(s<0)for(let i=0;i<ci.length;i+=3)[ci[i+1],ci[i+2]]=[ci[i+2],ci[i+1]];
      add('eye',geom(cornea,ci,cc),new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.20,clearcoat:.56}));
      for(let j=0;j<4;j++){
        const x=-1.44+j*.102,curve=new T.CatmullRomCurve3([P(x,.31,s*.065),P(x-.015,.17,s*.22),P(x+.02,-.06,s*.25),P(x+.11,-.25,s*.10)]);
        const path=Array.from({length:8},(_,k)=>curve.getPoint(k/7).toArray());sweep('gills',0xbe8070,path,[.013,.023,.024,.018,.009],19,9);
        for(let k=0;k<24;k++){const a=curve.getPoint(.04+.91*k/23),l=.055+.075*Math.sin(k/23*Math.PI);
          const end=a.clone().add(P(l,-.036,s*.022));sweep('gills',k%3?0xaa414e:0xbf5960,[a.toArray(),a.clone().lerp(end,.5).toArray(),end.toArray()],[.008,.009,.0017],3,6);}
      }
    }
    ell('heart',0xa1454c,-1.11,-.218,0,.157,.113,.116);ell('heart',0x803948,-1.01,-.13,.044,.102,.078,.10);
    sweep('heart',0xd3ac95,[[-1.15,-.20,0],[-1.27,-.185,0],[-1.40,-.17,0]],[.063,.053,.019],16);
    const air=ell('bladder',0xd6c397,-.08,.229,0,.832,.143,.17);air.rotation.z=-.05;
    sweep('kidney',0x733e41,[[-1.07,.31,-.025],[-.81,.392,-.015],[-.31,.432,0],[.27,.388,.014],[.82,.248,.012],[1.04,.173,0]],[.042,.075,.071,.056,.042,.015],48,12);
    ell('liver',0x9a5844,-.790,-.185,.126,.292,.163,.121).rotation.z=.13;
    ell('liver',0xab694f,-.745,-.184,-.10,.322,.142,.095).rotation.z=-.12;
    sweep('stomach',0xc38e76,[[-1.47,.014,0],[-1.14,.016,-.036],[-.80,.026,-.055],[-.49,.0,-.090],[-.30,-.095,-.10],[-.36,-.205,-.068],[-.56,-.22,.008]],[.038,.06,.092,.116,.122,.076,.046],48,16);
    for(const [dy,dz] of [[.03,.069],[-.012,-.015],[.018,-.085]])sweep('caeca',0xd9b78a,[[-.55,-.225,.004],[-.64,-.247,dz*.22],[-.78,-.312+dy,dz],[-.89,-.34+dy,dz*.9]],[.030,.046,.043,.009],20,9);
    sweep('intestine',0xc99b6e,[[-.555,-.22,.01],[-.34,-.24,.079],[.05,-.25,.123],[.31,-.216,.058],[.29,-.11,-.056],[.04,-.095,-.118],[-.13,-.17,-.107],[.09,-.285,-.038],[.36,-.294,.019],[.56,-.245,0],[.69,ventral(.69)+.032,0]],[.042,.065,.066,.057,.060,.062,.05,.047,.039,.031,.019],85,12);
    for(const s of [-1,1]){
      ell('brain',0xc8ad8a,-1.57,.261,s*.047,.094,.057,.045);ell('brain',0xb79a81,-1.41,.284,s*.058,.096,.070,.065);
    }
    ell('brain',0xd5bba1,-1.28,.273,0,.089,.065,.076);
    sweep('brain',0xc5b298,[[-1.28,.25,0],[-1.19,.25,0],[-1.095,.243,0]],[.056,.039,.019],14);
    return {outer,inner,center:[0,.08,0],radius:2.6};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.perch={
    name:'欧洲河鲈',latin:'Perca fluviatilis',category:'辐鳍鱼类 · 鲈科',habitat:'欧亚温带的湖泊、河流等淡水环境，也可见于部分半咸水水域。',
    summary:'体侧深色横带、第一背鳍后部的黑斑和橙红色腹鳍是识别这条河鲈的线索。转到内部，可沿背壁依次辨认肾、鳔和消化道。',
    note:'成年个体的原创教学重建。配色用于分辨组织。图中鳃丝、鳍条和脑叶按观察尺度简化，内脏体积、体形和颜色仅代表本模型。',
    view:{azimuth:-.32,elevation:.17},parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),
    sources:[{"title":"NikoNappu · 欧洲河鲈全身三维模型","url":"https://sketchfab.com/3d-models/ahven-abborre-perch-42de48ccdcde46c0b6170015e76c8c3a"},{title:'欧盟委员会 · 欧洲河鲈的检索特征',url:'https://fish-commercial-names.ec.europa.eu/fish-names/species/perca-fluviatilis_en'},
      {title:'爱尔兰内陆渔业局 · 河鲈栉鳞实物图（图 2.3）',url:'https://www.fisheriesireland.ie/sites/default/files/migrated/docman/ifish/IFISH_VOL1_Manual%20on%20Ageing_2019-v2.pdf#page=12'},
      {title:'Voronina 与 Hughes · 河鲈与虹鳟的侧线鳞显微图',url:'https://doi.org/10.1111/j.1463-6395.2011.00534.x'},
      {title:'联合国粮农组织 · 欧亚河鲈与黄鲈的生物学综述',url:'https://www.fao.org/4/ap921e/ap921e.pdf'},
      {title:'北中部地区水产养殖中心 · 鲈类基本解剖图',url:'https://www.ncrac.org/files/presentation/file/fish_anatomy_and_disease_diagnosis.pdf'}],build
  };
})();
