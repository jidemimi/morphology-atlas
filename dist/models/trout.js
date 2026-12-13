/* Original parametric teaching model of a freshwater rainbow trout. */
(() => {
  'use strict';
  const parts = [
    ['urinary','输尿管与膀胱','泌尿','长肾的后部有成对输尿管，在体腔后部通向小膀胱，出口靠近肛门。','在淡水中，肾和下尿路参与排出过量水分与调节盐分。','从肾后部追踪浅灰紫色管道至后腹部，比对小膀胱和背侧体积较大的鳔。'],
    ['esophagus','咽部与食道','消化','在口腔之后，经鳃弓间的咽部接入胃前端。','食物从口进入咽、食道及胃；鳃耙和鳃弓所在区域同时也是水经过的部位。','从鱼头沿浅肉色短管向后观察其接入胃的位置。'],
    ['bile','胆囊与胆管','消化','胆囊贴近肝叶，细胆管通往幽门后的前肠。','胆囊暂存肝产生的胆汁，胆汁经胆管进入前肠并帮助脂质消化。','转向肝叶之间，找出橄榄绿色小囊，再沿胆管追到幽门盲囊的起始区域。'],
    ['skin','体表与侧线','感觉与保护','体侧中央，鳃盖后缘至尾柄。','鳞片与体表黏液保护鱼体。侧线内的感受器可感知周围水流的变化。','沿粉红色纵带寻找一列细小的侧线孔。色带是体色，侧线是感觉结构。'],
    ['eye','眼','感觉','头部两侧、嘴角上方。','眼接收光线，参与定位食物和察觉运动。','两侧各有一只眼。金色虹膜围住深色瞳孔。'],
    ['operculum','鳃盖','呼吸','眼后、胸鳍基部之前。','骨质鳃盖保护鳃，并参与口腔与鳃盖腔的通水。','沿颊部弯曲的后缘观察。剖开同一位置即可看到鳃弓和鳃丝。'],
    ['fins','鳍与鳍条','运动','背、腹、尾以及身体两侧。','尾鳍传递推进力，其他鳍帮助转向、制动和维持姿态。','背鳍与尾鳍之间的小突起是脂鳍。它与旁边带有明显鳍条的背鳍形态不同。'],
    ['gills','鳃弓与鳃丝','呼吸','鳃盖内侧、心脏前上方，左右成对。','鳃弓支持鳃丝。水流过鳃丝上的次级鳃小片时，血液与水交换气体。','转向头端，可见左右两列弯曲的鳃弓。红色细丝附在弓上，微小的鳃小片在本尺度下省略。'],
    ['heart','心脏','循环','靠近腹侧正中，位于鳃后下方、肝前方。','心房接收回心血液。心室将血液经动脉球送往鳃，在鳃部完成气体交换。','在鳃与肝之间找到深红色心室，再沿浅色的动脉球观察血液流向鳃的方向。'],
    ['kidney','肾','泌尿与造血','体腔背壁，贴近脊柱腹侧，在鳔上方。','虹鳟肾脏参与水盐调节和排泄，其组织也承担造血与免疫功能。','鳔上方的深红褐色长条紧贴背壁，前端略宽，向后延伸。'],
    ['bladder','鳔','浮力调节','体腔背侧，肾下方、消化道上方。','鳔内气体影响鱼体平均密度。虹鳟保有连接鳔与食道的鳔管。','观察淡金色长囊与细长肾脏的位置差异。鳔的前部可见一段细鳔管。'],
    ['liver','肝','消化与代谢','体腔前部、心脏后方，靠近胃。','肝脏参与营养物质的代谢和储存，并产生胆汁。','顺腹缘向后观察红褐色肝叶的自由边缘。旋转模型可以看到肝与胃在深度上的重叠。'],
    ['stomach','胃','消化','肝的后上方与内侧，一端连食道，另一端折回幽门区。','胃暂存食物并进行消化，胃内容物经幽门进入前肠。','追踪向后鼓起又折向前方的胃弯，区分较厚的胃与相邻的细肠。'],
    ['caeca','幽门盲囊','消化','幽门与前肠交界附近。','成簇的指状盲囊增加消化和吸收的表面积。','观察从同一区段分出的盲端。模型仅绘出部分盲囊，以便看清它们与前肠的关系。'],
    ['intestine','肠','消化','由幽门附近向后延伸，末端通向臀鳍前方的肛门。','肠道继续消化和吸收营养物质，并将残余物送至排出口。','从盲囊附近开始，顺着黄褐色管道向尾端追踪。'],
  ].map(([id,name,system,location,role,observe]) => ({id,name,system,location,role,observe}));

  function build(T) {
    const outer = new T.Group(), inner = new T.Group();
    const tau = Math.PI * 2, v3 = (x,y,z) => new T.Vector3(x,y,z);
    const clamp = (x,l=0,h=1) => Math.max(l, Math.min(h,x));
    const lerp = (a,b,t) => a + (b-a)*t;
    const smooth = t => {t=clamp(t); return t*t*(3-2*t);};
    const color = hex => new T.Color(hex);
    const material = (hex, options={}) => new T.MeshStandardMaterial({
      color: hex, roughness:.54, metalness:.025, ...options,
    });
    function draw(group, geo, mat, part) {
      const m = new T.Mesh(geo,mat);
      m.userData.part=part;
      group.add(m);
      return m;
    }
    function packet(){ return {p:[], idx:[], uv:[], colors:[]}; }
    function geometry(b) {
      const g = new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
      g.setIndex(b.idx);
      if (b.uv.length) g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
      if (b.colors.length) g.setAttribute('color',new T.Float32BufferAttribute(b.colors,b.colors.length===b.p.length?3:4));
      g.computeVertexNormals();
      return g;
    }
    function quad(b,a,c,d,e) {b.idx.push(a,c,d, c,e,d);}
    // A smooth ring sweep follows each organ's centerline. Circular and flattened
    // radii, taper and orientation can vary at every anatomical landmark.
    function sweep(b, points, radii, steps=32, sides=12) {
      const curve = new T.CatmullRomCurve3(points.map(p=>v3(...p)), false,'centripetal');
      const start=b.p.length/3;
      let previous = null;
      for(let i=0;i<=steps;i++) {
        const t=i/steps, p=curve.getPoint(t), tangent=curve.getTangent(t);
        let normal=previous ? previous.clone() : v3(0,0,1);
        normal.addScaledVector(tangent,-normal.dot(tangent));
        if(normal.lengthSq()<.001) normal=v3(0,1,0).cross(tangent);
        normal.normalize(); previous=normal;
        const perp=tangent.clone().cross(normal).normalize();
        const f=t*(radii.length-1), j=Math.min(radii.length-2,Math.floor(f));
        const [a,h]=radii[j].map((r,k)=>lerp(r,radii[j+1][k],smooth(f-j)));
        for(let k=0;k<sides;k++) {
          const q=k/sides*tau;
          const pt=p.clone().addScaledVector(normal,Math.cos(q)*a).addScaledVector(perp,Math.sin(q)*h);
          b.p.push(pt.x,pt.y,pt.z);
        }
        if(i) for(let k=0;k<sides;k++){
          const l=start+(i-1)*sides+k, n=start+(i-1)*sides+(k+1)%sides;
          quad(b,l,n,l+sides,n+sides);
        }
      }
      for(let k=1;k<sides-1;k++){
        b.idx.push(start,start+k+1,start+k);
        const cap=start+steps*sides; b.idx.push(cap,cap+k,cap+k+1);
      }
    }
    function organ(id, hex, paths, roughness=.53) {
      const b=packet();
      for(const [points,radii,steps,sides] of paths) sweep(b,points,radii,steps,sides);
      return draw(inner,geometry(b),material(hex,{roughness}),id);
    }
    function thread(group, id, hex, paths) {
      const b=packet();
      for(const [points,radius] of paths) {
        const radii=points.map((_,i)=>{const r=radius*(i===0||i===points.length-1?.38:1);return [r,r];});
        sweep(b,points,radii,Math.max(8,points.length*4),6);
      }
      return draw(group,geometry(b),material(hex),id);
    }
    function oval(group, id, hex, pos, scale, rotation=0) {
      const m=draw(group,new T.SphereGeometry(1,24,16),material(hex),id);
      m.position.set(...pos); m.scale.set(...scale); m.rotation.z=rotation; return m;
    }

    // Station values give center height, vertical radius and lateral radius.
    const stations=[
      [-2.28,-.045,0,0],[-2.258,-.040,.069,.065],[-2.22,-.027,.115,.095],[-2.07,-.008,.2,.148],
      [-1.84,.015,.297,.21],[-1.54,.029,.382,.276],[-1.20,.033,.45,.32],
      [-.82,.023,.503,.349],[-.36,.012,.518,.359],[.13,.002,.482,.337],
      [.56,.008,.399,.288],[.96,.01,.284,.21],[1.27,.009,.176,.136],
      [1.47,.01,.133,.096],[1.60,.014,.112,.065],[1.69,.016,.078,.035],
      [1.765,.016,.036,.015],[1.823,.018,.003,.002],
    ];
    function cross(x) {
      let j=0;
      while(j<stations.length-2 && x>stations[j+1][0]) j++;
      const p0=stations[Math.max(0,j-1)], a=stations[j], b=stations[j+1], p3=stations[Math.min(stations.length-1,j+2)];
      const dx=b[0]-a[0], f=clamp((x-a[0])/dx);
      const ring=[1,2,3].map(k=>{
        const m0=(b[k]-p0[k])/(b[0]-p0[0])*dx, m1=(p3[k]-a[k])/(p3[0]-a[0])*dx;
        return (2*f**3-3*f*f+1)*a[k]+(f**3-2*f*f+f)*m0+(-2*f**3+3*f*f)*b[k]+(f**3-f*f)*m1;
      });
      if(!j){
        const arc=Math.sqrt(f*(2-f)),blend=(1-f)**2;
        for(let k=1;k<3;k++)ring[k]=lerp(ring[k],b[k+1]*arc,blend);
      }
      return ring;
    }
    const zAt=(x,y)=>{const [c,h,w]=cross(x);return w*Math.sqrt(Math.max(.002,1-((y-c)/h)**2));};
    function skinTexture() {
      const W=1792,H=640,buf=new Uint8Array(W*H*4),relief=new Uint8Array(W*H),finish=new Uint8Array(W*H*4);
      const hash=(a,b)=>{
        let n=Math.imul(a^0xa3c59ac3,1597334677)^Math.imul(b,3812015801);
        n=Math.imul(n^(n>>>15),2246822519); return ((n^(n>>>13))>>>0)/4294967296;
      };
      // Precompute pigment centers on the ring. Neither side repeats the other.
      const spots=Array.from({length:28},(_,i)=>Array.from({length:16},(_,j)=>({
        x:(i+.13+.74*hash(i,j))/28,y:(j+.17+.66*hash(i+30,j))/16,
        r:.32+.7*hash(i+91,j), chance:hash(i+103,j),
      })));
      for(let row=0;row<H;row++) for(let col=0;col<W;col++) {
        const u=(col+.5)/W,a=(row+.5)/H,theta=a*tau, s=-Math.cos(theta);
        const flank=smooth((s+.85)/1.56), back=smooth((s-.12)/.87);
        const ripple=.021*Math.sin(u*23)+.015*Math.cos(u*52+Math.sin(theta));
        const broken=.81+.11*Math.sin(u*22+.78*Math.sin(theta*3))+.08*Math.cos(u*43-2.4*theta);
        const tint=Math.exp(-((s-ripple+.012)**2)/.042)*smooth((u-.055)/.17)*(1-.31*smooth((u-.77)/.19))*broken;
        let r=lerp(224,163,flank), g=lerp(222,183,flank), bl=lerp(198,167,flank);
        r=lerp(r,52,back); g=lerp(g,75,back); bl=lerp(bl,67,back);
        r=lerp(r,197,tint*.88); g=lerp(g,105,tint*.86); bl=lerp(bl,132,tint*.84);
        const rowPhase=a*74+.59*Math.sin(7*u+.62*Math.sin(theta))+.13*Math.sin(u*20+theta),rowScale=Math.floor(rowPhase);
        const sy=rowPhase-rowScale-.5;
        // Individual rounded posterior margins overlap in staggered longitudinal rows.
        // Spatial frequency gives roughly 120 scales between operculum and caudal peduncle.
        const flow=.17*Math.sin(13*u+.38*rowScale)+.077*Math.sin(37*u-.41*rowScale);
        const scaleX=u*153+(rowScale%2)*.5+flow-.54*Math.sqrt(Math.max(0,1-3.7*sy*sy));
        const column=Math.floor(scaleX),phase=scaleX-column,grain=(hash(col,row)-.5)*5,facet=hash(column,rowScale);
        const bodyScale=smooth((u-.20)/.045)*(1-smooth((u-.958)/.035));
        const crown=.74+.13*(facet-.5),lip=Math.exp(-(((phase-crown)/.19)**2)),groove=Math.exp(-(((phase-.935)/.085)**2));
        const circuit=.021*Math.sin(u*6.8)-.012*Math.cos(u*12.4);
        const hinge=Math.exp(-(((s-circuit)/.024)**2)),pore=hinge*Math.exp(-(((phase-.675)/.16)**2));
        const lines=Math.cos(37*Math.hypot(phase+.18,sy*1.11)+4*facet);
        relief[row*W+col]=clamp(112+bodyScale*(34*phase+51*lip-35*groove+11*sy*(facet-.5)+3.5*lines+22*hinge-47*pore),0,255);
        const edge=bodyScale*(lip*9-groove*10+(facet-.5)*27+2.7*lines);
        const glint=grain+edge+2*Math.sin(u*170+theta*7);
        r+=glint;g+=glint;bl+=glint;
        const qx=u*28,qy=a*16;
        let large=0;
        for(let i=Math.max(0,Math.floor(qx-.22));i<=Math.min(27,Math.floor(qx+.22));i++)
          for(let j=Math.floor(qy-.19);j<=Math.floor(qy+.19);j++){
            const sp=spots[i][(j+16)%16],dx=(u-sp.x)*93/sp.r,dy=(a-sp.y-Math.floor(j/16))*66/sp.r;
            const angle=Math.atan2(dy,dx),rim=.53+.10*Math.sin(3*angle+i)+.048*Math.cos(5*angle+j);
            large=Math.max(large,(1-smooth((Math.hypot(dx,dy)-rim)/.19))*smooth((s+.32-sp.chance*.43)/.2));
          }
        const spotX=u*53,spotY=a*25,ix=Math.floor(spotX),iy=Math.floor(spotY);
        const ex=spotX-ix-(.20+.60*hash(ix,iy)),ey=spotY-iy-(.20+.60*hash(ix+12,iy+91));
        const small=(1-smooth((Math.hypot(1.42*ex,ey)-.066)/.085))*smooth((s-.12+hash(ix+4,iy)*.48)/.34);
        const ink=Math.max(large,.89*small);
        r=lerp(r,30,ink*.92);g=lerp(g,44,ink*.92);bl=lerp(bl,41,ink*.91);
        const tailBase=smooth((u-.924)/.062);
        r=lerp(r,133,tailBase*.86);g=lerp(g,143,tailBase*.86);bl=lerp(bl,122,tailBase*.86);
        if (u>.24 && u<.966) {
          const k=clamp(.16*hinge+.56*pore);
          r=lerp(r,71,k);g=lerp(g,76,k);bl=lerp(bl,70,k);
        }
        const i=(row*W+col)*4;buf[i]=clamp(r,0,255);buf[i+1]=clamp(g,0,255);buf[i+2]=clamp(bl,0,255);buf[i+3]=255;
        finish[i]=255;finish[i+1]=clamp(126+bodyScale*(45*(facet-.5)-53*lip+26*groove)+13*ink+2*grain,47,191);
        finish[i+2]=clamp(22+bodyScale*(32*lip+15*(facet-.5)),0,65);finish[i+3]=255;
      }
      const tex=new T.DataTexture(buf,W,H,T.RGBAFormat);
      tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
      tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;
      // Smooth cycloid margins tilt the normal of the exposed posterior
      // field. The direction of this reflection changes when the fish turns.
      const mapped=new Uint8Array(W*H*4);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const k=(y*W+x)*4;
        const dx=.0058*W/4.103*(relief[y*W+Math.max(0,x-1)]-relief[y*W+Math.min(W-1,x+1)])/510;
        const dy=.0058*H/2.42*(relief[((y+H-1)%H)*W+x]-relief[((y+1)%H)*W+x])/510;
        const n=Math.hypot(dx,dy,1);mapped[k]=128+127*dx/n;mapped[k+1]=128+127*dy/n;mapped[k+2]=128+127/n;mapped[k+3]=255;
      }
      const surfaceMap=bytes=>{
        const m=new T.DataTexture(bytes,W,H);m.wrapT=T.RepeatWrapping;m.generateMipmaps=true;
        m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.anisotropy=4;m.needsUpdate=true;return m;
      };
      return {tex,normals:surfaceMap(mapped),finish:surfaceMap(finish)};
    }
    const body=packet(), nx=160, na=76;
    for(let i=0;i<=nx;i++){
      const u=.5-.5*Math.cos(Math.PI*i/nx),x=lerp(stations[0][0],stations.at(-1)[0],u),[c,h,w]=cross(x);
      for(let j=0;j<=na;j++){
        const a=j/na*tau; body.p.push(x,c-h*Math.cos(a),w*Math.sin(a));body.uv.push(u,j/na);
        if(i<nx&&j<na){const k=i*(na+1)+j;quad(body,k,k+na+1,k+1,k+na+2);}
      }
    }
    // Ring orientation is clockwise when viewed from the head.
    const scales=skinTexture();
    const skin=draw(outer,geometry(body),new T.MeshPhysicalMaterial({color:0xffffff,map:scales.tex,normalMap:scales.normals,
      roughnessMap:scales.finish,metalnessMap:scales.finish,roughness:1,metalness:.69,ior:1.42,
      clearcoat:.23,clearcoatRoughness:.32,iridescence:.15,iridescenceIOR:1.28,iridescenceThicknessRange:[150,290]}),'skin');
    skin.name='虹鳟体表';
    const cheeks=[];
    // Sweep both lips continuously through the rounded snout. Resolve the
    // front arc densely so a head-on view shows no cut ends or split seams.
    function mouthEdge(offset,lift){
      return Array.from({length:65},(_,i)=>{
        const q=(i-32)/32,t=q*q,x=-2.28+.59*t;
        const y=-.045-.082*(1-Math.exp(-5.4*t))+.054*t**8+offset*(1-.86*t);
        return [x-lift*Math.exp(-46*t),y,Math.sign(q)*(zAt(x,y)+lift*Math.min(1,Math.abs(q)*7))];
      });
    }
    const lips=packet(),crease=packet();
    sweep(lips,mouthEdge(-.012,.002),[[.0005,.0005],[.012,.014],[.013,.014],[.012,.014],[.0005,.0005]],120,12);
    sweep(lips,mouthEdge(.008,.001),[[.0005,.0005],[.008,.008],[.008,.009],[.008,.008],[.0005,.0005]],120,12);
    sweep(crease,mouthEdge(-.002,.009),[[.0004,.0004],[.004,.005],[.005,.006],[.004,.005],[.0004,.0004]],120,10);
    draw(outer,geometry(lips),material(0xcab398),'skin');
    draw(outer,geometry(crease),material(0x5a4741),'skin');
    for(const sign of [-1,1]){
      const onSide=(points,lift=.006)=>points.map(([x,y])=>[x,y,sign*(zAt(x,y)+lift)]);
      const plate=packet(), nr=22, nc=16;
      for(let i=0;i<=nr;i++) for(let j=0;j<=nc;j++){
        const f=i/nr,t=j/nc,y=.285-.568*f,arc=Math.sin(Math.PI*f);
        const left=-1.62-.13*arc, right=-1.60+.241*arc;
        const x=lerp(left,right,t),[c,h]=cross(x),angle=Math.acos(clamp(-(y-c)/h,-1,1));
        const ridge=.006*Math.cos(13*f-3.5*t)*arc*Math.sin(Math.PI*t);
        plate.p.push(x,y,sign*(zAt(x,y)+.0008+.013*arc*Math.sin(Math.PI*t)+ridge));
        plate.uv.push((x-stations[0][0])/(stations.at(-1)[0]-stations[0][0]),sign>0?angle/tau:1-angle/tau);
        if(i<nr&&j<nc){const k=i*(nc+1)+j;quad(plate,k,k+nc+1,k+1,k+nc+2);}
      }
      draw(outer,geometry(plate),new T.MeshPhysicalMaterial({color:0xf6e5da,map:skin.material.map,roughnessMap:scales.finish,
        roughness:.98,metalness:.09,clearcoat:.26,clearcoatRoughness:.34,iridescence:.19,iridescenceIOR:1.29,side:T.DoubleSide}),'operculum');
      cheeks.push([onSide([[-1.56,.295],[-1.455,.231],[-1.389,.12],[-1.36,-.01],[-1.397,-.15],[-1.49,-.255],[-1.60,-.29]]),.0065]);
      cheeks.push([onSide([[-1.57,.258],[-1.52,.198],[-1.475,.094],[-1.467,.007]]),.004]);
      const eye=packet(),px=-1.923,py=.118,nrEye=26,nEye=80;
      for(let j=0;j<=nrEye;j++)for(let k=0;k<=nEye;k++){
        const r=j/nrEye,a=k*tau/nEye,xx=px+.100*r*Math.cos(a),yy=py+.089*r*Math.sin(a);
        const lift=.0005+.023*(1-r*r)+.004*Math.exp(-(((r-.93)/.08)**2));
        eye.p.push(xx,yy,sign*(zAt(xx,yy)+lift));
        const fiber=.50+.14*Math.cos(37*a+2*r)+.13*Math.sin(54*a-3*r)+.10*Math.sin(11*a);
        const tint=color(0x6f614b).lerp(color(0xc4ac7b),fiber);
        const pupil=Math.hypot((xx-px+.004)/.092,(yy-py-.0007)/.089);
        tint.lerp(color(0x141e20),1-smooth((pupil-.50)/.066)).lerp(color(0x635f51),smooth((r-.79)/.11));
        tint.lerp(color(0x988b70),.48*smooth((r-.89)/.11));eye.colors.push(...tint.toArray());
        if(j<nrEye&&k<nEye){const n=j*(nEye+1)+k;quad(eye,n,n+nEye+1,n+1,n+nEye+2);}
      }
      if(sign<0)for(let j=0;j<eye.idx.length;j+=3)[eye.idx[j+1],eye.idx[j+2]]=[eye.idx[j+2],eye.idx[j+1]];
      draw(outer,geometry(eye),new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.22,clearcoat:.32}),'eye');
      // A low rim and dark recessed center follow the cheek at each naris.
      for(const [x0,y0,rx,ry] of [[-2.095,.087,.013,.0065],[-2.139,.059,.010,.0054]]){
        const pad=packet();
        for(let j=0;j<=10;j++)for(let k=0;k<=32;k++){
          const r=j/10,a=k*tau/32,x=x0+rx*r*Math.cos(a),y=y0+ry*r*Math.sin(a);
          pad.p.push(x,y,sign*(zAt(x,y)+.0006+.0028*Math.exp(-(((r-.75)/.17)**2))));
          pad.colors.push(...color(0x3c443a).lerp(color(0x968d73),smooth((r-.37)/.58)).toArray());
          if(j<10&&k<32){const n=j*33+k;quad(pad,n,n+33,n+1,n+34);}
        }
        draw(outer,geometry(pad),material(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.68}),'skin');
      }
    }
    thread(outer,'operculum',0x637164,cheeks);
    // A thin curved, ribbed surface sweeps between attachment and free margin.
    function fin(root, edge, count, baseHex, tipHex, spotted=false, fleshy=false) {
      const b=packet(),rows=fleshy?36:Math.max(72,count*8),cols=spotted?38:20;
      const base=color(baseHex),tip=color(tipHex),ink=color(0x394842);
      if(fleshy){
        // The adipose is a single soft, un-rayed fold with a broad embedded
        // base, a rounded leading edge and a narrow trailing blade.
        const sides=36;
        for(let i=0;i<=rows;i++)for(let j=0;j<=sides;j++){
          const u=i/rows,a=root(u),d=edge(u),angle=tau*j/sides,v=(1-Math.cos(angle))*.5;
          const width=.052*Math.sin(Math.PI*u)**.66*(1-.48*u);
          b.p.push(lerp(a[0],d[0],v),lerp(a[1],d[1],v),Math.sin(angle)*width*(1-.42*v));
          b.colors.push(...base.clone().lerp(tip,.88*v).toArray());
          if(i<rows&&j<sides){const k=i*(sides+1)+j;quad(b,k,k+sides+1,k+1,k+sides+2);}
        }
        return draw(outer,geometry(b),material(0xffffff,{vertexColors:true,roughness:.51,side:T.DoubleSide}),'fins');
      }
      function membrane(s,t){
        const a=root(s),d=edge(s);
        const stem=(count-1)*s+.10*t*Math.sin(s*4),phase=Math.abs(Math.sin(Math.PI*stem));
        const split=.52*smooth((t-.47)/.49),ray=Math.exp(-((phase-split)**2)/.036);
        const puff=.019*Math.sin(Math.PI*t)*(.32+.68*ray);
        const x=lerp(a[0],d[0],t)+.039*Math.sin(Math.PI*t), y=lerp(a[1],d[1],t);
        const z=lerp(a[2],d[2],t)+(a[2]<0?-1:1)*puff;
        return [x,y,z,ray];
      }
      for(let j=0;j<=rows;j++) for(let k=0;k<=cols;k++) {
        const s=j/rows,t=k/cols,[x,y,z,ray]=membrane(s,t);
        b.p.push(x,y,z);
        const c=base.clone().lerp(tip,.18+.72*t).multiplyScalar(.76+.23*ray+.028*ray*Math.cos(t*95));
        let inkMask=0;
        if(spotted) {
          const gx=s*10+.16*Math.sin(3*t),gy=t*5+.18*Math.sin(4*s),ix=Math.floor(gx),iy=Math.floor(gy);
          const frac=n=>n-Math.floor(n),cx=.20+.60*frac(Math.sin(ix*71.7+iy*21.1)*1637.3);
          const cy=.20+.60*frac(Math.sin(ix*45.2+iy*83.1)*3904.5);
          const q=Math.hypot((gx-ix-cx)*1.2,(gy-iy-cy)*.85);
          inkMask=(1-smooth((q-.115)/.125))*.89*(.46+.54*t);c.lerp(ink,inkMask);
        }
        b.colors.push(c.r,c.g,c.b,clamp(.43+.34*(1-t)+.18*ray+.27*inkMask,.42,.98));
        if(j<rows&&k<cols){const i=j*(cols+1)+k;quad(b,i,i+cols+1,i+1,i+cols+2);}
      }
      const film=material(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.51,transparent:true,depthWrite:false});
      film.forceSinglePass=true;
      const pane=draw(outer,geometry(b),film,'fins'),rays=packet();
      // Paired distal branches are small closed struts embedded in the
      // membrane. The adipose (above) has no rays.
      for(let i=0;i<count;i++)for(const branch of [0,-1,1]){
        if(branch<0&&i===0||branch>0&&i===count-1)continue;
        const start=branch?.52:0,end=branch?1:.53,r=branch?.0035:.0072;
        const points=Array.from({length:7},(_,j)=>{
          const f=j/6,t=lerp(start,end,f),s=(i+branch*.30*smooth(f))/(count-1);
          return membrane(s,t).slice(0,3);
        });
        sweep(rays,points,[[r,r*.85],[r*.76,r*.61],[branch?.00065:.0035,branch?.0005:.0028]],branch?10:14,6);
      }
      draw(outer,geometry(rays),material(base.clone().lerp(tip,.44),{roughness:.48,side:T.DoubleSide}),'fins');
      return pane;
    }
    const atBack=x=>{const [c,h]=cross(x);return c+h;};
    const atBelly=x=>{const [c,h]=cross(x);return c-h;};
    fin(s=>{const x=lerp(-.67,.08,s);return [x,atBack(x)-.024,0];},
      s=>[lerp(-.65,.24,s)+.19*smooth(s/.22),lerp(.52,.412,s)+.43*Math.sin(Math.PI*s)**.8*(1-.52*s),.013],11,0x61766a,0x8e9180,true);
    fin(s=>{const x=lerp(1.01,1.32,s);return [x,atBack(x)-.023,0];},
      s=>[lerp(1.01,1.39,s),atBack(lerp(1.01,1.32,s))+.163*Math.sin(Math.PI*s)**1.25,.008],0,0x678275,0x4f6a62,false,true);
    fin(s=>{const x=lerp(.63,1.04,s);return [x,atBelly(x)+.024,0];},
      s=>[lerp(.64,1.24,s)+.12*Math.sin(Math.PI*s),lerp(-.35,-.235,s)-.26*Math.sin(Math.PI*s)**.78,0],10,0x8c846d,0xb3a68f);
    fin(s=>[1.47+.12*(1-(2*s-1)**2),lerp(-.113,.145,s),0],
      s=>[2.14+.119*Math.abs(2*s-1)**1.75-.035*Math.abs(2*s-1)**8,lerp(-.45,.505,s),.038*Math.sin(tau*s+.3)],18,0x66796c,0xb7b396,true);
    for(const side of [-1,1]) {
      const pectoralRoot=s=>{
        const x=-1.277+.140*s,y=-.093-.143*s+.012*Math.sin(Math.PI*s);
        return [x,y,side*(zAt(x,y)-.010)];
      };
      fin(pectoralRoot,s=>{
        const [x,y,z]=pectoralRoot(s);
        // The proximal supports form a short oblique row. The central and
        // leading rays project beyond the shorter series at the trailing rim.
        const fan=.36+.38*(1-s)+.153*Math.sin(Math.PI*s)**.72;
        const angle=.27+.90*s,spread=.13+.058*Math.sin(Math.PI*s);
        return [x+fan*Math.cos(angle),y-fan*.67*Math.sin(angle),z+side*spread];
      },12,0x637963,0xb29f79);
      fin(s=>{const x=lerp(.02,.24,s),y=atBelly(x)+.081;return [x,y,side*zAt(x,y)];},
        s=>[lerp(.02,.48,s)+.09*Math.sin(Math.PI*s),lerp(-.425,-.40,s)-.23*Math.sin(Math.PI*s)**.7,side*(.17+.18*Math.sin(Math.PI*s)**.7)],9,0x938876,0xceaa88);
    }
    // Four arcs on each side. Filaments share one mesh to keep sectioning fast.
    const archPaths=[], filaments=[];
    for(const side of [-1,1]) for(let n=0;n<4;n++) {
      const arc=t=>[
        -1.53+n*.070-.128*Math.sin(Math.PI*t)+.04*t,
        .283-.529*t,
        side*(.076+.15*Math.sin(Math.PI*t)+.018*t-.012*n),
      ];
      archPaths.push([Array.from({length:9},(_,i)=>arc(i/8)),[[.016,.017],[.018,.021],[.011,.012]],20,8]);
      for(let j=0;j<19;j++){
        const t=.035+j*.051,[x,y,z]=arc(t), l=.049+.084*Math.sin(Math.PI*t);
        filaments.push([[[x,y,z],[x+l*.45,y-.014,z+side*.012],[x+l,y-.028-.021*t,z+side*.024]],[[.008,.011],[.009,.008],[.002,.002]],5,5]);
      }
    }
    organ('gills',0xb37e71,archPaths);organ('gills',0xb14f51,filaments);
    organ('kidney',0x694348,[[[[-1.25,.322,0],[-1.00,.355,-.007],[-.73,.369,-.013],[-.27,.358,-.015],[.25,.326,-.012],[.66,.255,0],[.99,.16,.002],[1.16,.103,0]],[[.01,.018],[.116,.066],[.095,.041],[.10,.036],[.096,.033],[.059,.027],[.035,.022],[.006,.008]],70,15]]);
    organ('bladder',0xe5ca87,[[[[-1.03,.167,-.023],[-.77,.184,-.024],[-.42,.178,-.020],[.05,.163,-.018],[.46,.123,-.018],[.77,.074,-.01],[.91,.058,0]],[[.021,.032],[.129,.109],[.169,.131],[.175,.121],[.13,.091],[.068,.047],[.009,.009]],57,22]],.34);
    thread(inner,'bladder',0xc6b17d,[[[[-.862,.11,-.044],[-.93,.071,-.046],[-1.015,.021,-.045],[-1.075,.03,-.04]],.017]]);
    const vessels=[];
    for(let j=0;j<5;j++){const x=-.67+j*.205,y=.178-.016*j;vessels.push([[[x,y+.064,.104],[x+.048,y+.032,.134],[x+.115,y+.01,.146]],.004]);}
    thread(inner,'bladder',0xc8ac79,vessels);
    organ('heart',0x9e4245,[
      [[[-1.28,-.261,.02],[-1.202,-.26,.027],[-1.145,-.305,.029],[-1.188,-.347,.023]],[[.017,.023],[.060,.057],[.064,.061],[.013,.015]],26,14],
      [[[-1.211,-.198,-.032],[-1.114,-.211,-.038],[-1.103,-.254,-.021],[-1.17,-.268,.007]],[[.009,.013],[.061,.046],[.05,.041],[.014,.012]],20,12],
    ]);
    organ('heart',0xc69783,[[[[-1.238,-.268,.021],[-1.313,-.242,.013],[-1.374,-.206,.002],[-1.436,-.176,0]],[[.025,.027],[.035,.036],[.021,.020],[.012,.014]],18,11]]);
    organ('liver',0x97604b,[
      [[[-1.075,-.177,.043],[-.969,-.159,.064],[-.806,-.188,.091],[-.64,-.228,.097],[-.53,-.224,.073]],[[.028,.051],[.143,.145],[.157,.161],[.097,.102],[.014,.026]],38,17],
      [[[-1.058,-.165,-.04],[-.948,-.187,-.102],[-.771,-.232,-.115],[-.616,-.294,-.111]],[[.014,.025],[.092,.125],[.101,.081],[.012,.013]],26,14],
    ]);
    organ('stomach',0xc59480,[
      [[[-1.27,.028,-.023],[-1.052,.024,-.03],[-.71,-.018,-.048],[-.342,-.083,-.057],[-.160,-.177,-.045],[-.218,-.258,-.004],[-.375,-.264,.037],[-.559,-.201,.056]],[[.04,.046],[.064,.059],[.107,.103],[.131,.112],[.117,.104],[.079,.069],[.06,.06],[.042,.048]],60,16],
    ]);
    const caeca=[];
    for(let n=0;n<19;n++){
      const a=n*2.39996, f=n/18, x=-.57+.22*f,y=-.237-.025*Math.sin(a),z=.07+.034*Math.cos(a);
      const d=.135+.066*(.5+.5*Math.sin(a*2)), end=[x+.092+.032*Math.cos(a),y-d*(.52+.48*Math.abs(Math.sin(a))),z+.075*Math.cos(a)];
      caeca.push([[[x,y,z],[x+.022,y-.079,z+.049*Math.cos(a)],[end[0]-.031,end[1]+.017,end[2]],end],[[.013,.013],[.017,.018],[.015,.014],[.003,.004]],14,7]);
    }
    organ('caeca',0xddb77e,caeca);
    organ('intestine',0xc89a68,[[[[-.554,-.197,.057],[-.405,-.226,.115],[-.208,-.268,.139],[.04,-.272,.087],[.285,-.242,-.029],[.196,-.202,-.105],[.087,-.174,-.11],[.266,-.141,-.056],[.554,-.145,.03],[.754,-.181,.034],[.815,-.237,.003],[.815,-.284,0]],[[.038,.042],[.052,.051],[.061,.063],[.055,.057],[.051,.052],[.047,.046],[.044,.043],[.05,.049],[.052,.054],[.04,.04],[.03,.031],[.016,.018]],84,14]]);
    const urinary=[];
    for(const sign of [-1,1])urinary.push([[[.19,.325,sign*.061],[.51,.267,sign*.065],[.78,.202,sign*.043],
      [.95,.132,sign*.026],[1.02,.033,sign*.020],[.975,-.071,sign*.009]],[[.013,.015],[.012,.014],[.011,.012],[.012,.012]],37,9]);
    urinary.push([[[.975,-.071,0],[.953,-.112,0],[.919,-.16,0],[.895,-.207,0],[.868,-.258,0]],
      [[.017,.016],[.046,.043],[.053,.046],[.026,.023],[.010,.011]],30,15]);
    organ('urinary',0xb69baf,urinary);
    organ('esophagus',0xb1857e,[[[[-2.15,-.058,0],[-1.91,-.051,0],[-1.73,-.026,-.003],[-1.52,.004,-.008],[-1.27,.028,-.023]],
      [[.03,.019],[.083,.033],[.095,.040],[.063,.035],[.042,.046]],43,16]]);
    organ('bile',0x839248,[[[[-.98,-.21,.168],[-.89,-.245,.171],[-.812,-.258,.159],[-.755,-.237,.13],[-.661,-.201,.089],[-.55,-.204,.062]],
      [[.004,.005],[.053,.043],[.048,.034],[.015,.014],[.010,.009],[.008,.008]],38,13]]);
    return {outer,inner,center:[0,0,0],radius:2.45};
  }

  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.trout={
    name:'虹鳟',latin:'Oncorhynchus mykiss',category:'辐鳍鱼类 · 鲑科',
    habitat:'清凉、富氧的溪流与湖泊；本模型表现淡水型成鱼。',
    summary:'银色体侧上的玫红纵带、橄榄色背部的黑斑和尾柄前的小脂鳍，共同构成虹鳟典型的外观。沿身体长轴剖视，可以比较背侧的肾与鳔、靠近鳃的心脏，以及腹侧弯折的消化道。',
    note:'教学示意。色彩区分器官，细小结构有放大，个体间体色、器官形状和大小均有差异。图中未绘生殖腺、完整骨骼和血管系统，鳃丝及幽门盲囊数量已简化。',
    sources:[{"title":"Blackburn Lab / oVert · 虹鳟胸鳍标本 UW 018741","url":"https://sketchfab.com/3d-models/rainbow-trout-pectoral-fin-uw-018741-ca55703367d84d689742a5ddd4c12ced"},
      {title:'Voronina 与 Hughes · 虹鳟与河鲈的侧线鳞显微图',url:'https://doi.org/10.1111/j.1463-6395.2011.00534.x'},
      {title:'华盛顿州鱼类及野生动物局 · 虹鳟的外形与栖息地',url:'https://wdfw.wa.gov/species-habitats/species/oncorhynchus-mykiss'},
      {title:'俄勒冈州鱼类及野生动物部门 · 鲑鳟解剖教学手册（内脏图）',url:'https://agsci.oregonstate.edu/sites/agscid7/files/kbrec/Dissection_Handbook_2009.pdf'},
      {title:'联合国粮农组织 · 虹鳟物种资料',url:'https://www.fao.org/fishery/docs/DOCUMENT/aquaculture/CulturedSpecies/file/en/en_rainbowtrout.htm'},
    ],parts,build,
  };
})();
