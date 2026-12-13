/* Mechanics and comparative dentition shared by the adult mare and dairy cow. */
(() => {
  'use strict';
  // Interpolate the rostral skin's true lateral surface under an eye patch.
  // In an orthographic lateral projection each triangulated face is affine in
  // x/y. Reject all triangles outside the socket before sampling the small grid.
  window.ungulateOrbitDepth=function(T,skin,ex,ey,wx,hy,side,zCenter){
    const g=skin.geometry,p=g.attributes.position,indices=g.index.array,N=12,tris=[];
    for(let i=0;i<indices.length;i+=3){
      const a=indices[i],b=indices[i+1],c=indices[i+2],ax=p.getX(a),ay=p.getY(a),az=p.getZ(a);
      const bx=p.getX(b),by=p.getY(b),bz=p.getZ(b),cx=p.getX(c),cy=p.getY(c),cz=p.getZ(c);
      if(Math.max(ax,bx,cx)<ex-wx||Math.min(ax,bx,cx)>ex+wx||Math.max(ay,by,cy)<ey-hy||
        Math.min(ay,by,cy)>ey+hy||Math.max(side*(az-zCenter),side*(bz-zCenter),side*(cz-zCenter))<0)continue;
      const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
      if(Math.abs(det)>1e-12)tris.push([ax,ay,az,ux,uy,vx,vy,bz-az,cz-az,1/det]);
    }
    const depths=[];
    for(let i=0;i<=N;i++){const row=[];for(let j=0;j<=N;j++){
      const x=ex+wx*(2*i/N-1),y=ey+hy*(2*j/N-1);let found=-Infinity;
      for(const [ax,ay,az,ux,uy,vx,vy,dz1,dz2,k] of tris){
        const u=((x-ax)*vy-(y-ay)*vx)*k,v=(ux*(y-ay)-uy*(x-ax))*k;
        if(u>=-.000001&&v>=-.000001&&u+v<=1.000001)found=Math.max(found,side*(az+u*dz1+v*dz2));}
      row.push(Number.isFinite(found)?side*found:zCenter+side*.16);
    }depths.push(row);}
    return (x,y)=>{const clamp=v=>Math.min(N,Math.max(0,v)),mix=(a,b,t)=>a+(b-a)*t;
      const u=clamp((x-ex+wx)*N/(2*wx)),v=clamp((y-ey+hy)*N/(2*hy)),i=Math.min(N-1,Math.floor(u)),j=Math.min(N-1,Math.floor(v));
      return mix(mix(depths[i][j],depths[i+1][j],u-i),mix(depths[i][j+1],depths[i+1][j+1],u-i),v-j);};
  };
  // Oral coordinates run caudally from the incisive tip. A sagittal hinge moves
  // the mandible, while only the soft lip and cheek margins evert to expose the arcades.
  window.buildUngulateMouth=function(T,outer,inner,skin,horse,lipContact) {
    const pi=Math.PI,tau=2*pi,cv=(x,y,z)=>new T.Vector3(x,y,z);
    const clip=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
    const D=horse?cv(1,0,0):cv(.943,0,-.333).normalize(),L=cv(-D.z,0,D.x);
    const origin=horse?cv(-2.09,0,0):cv(-2.263,0,.3135);
    const point=(s,y,l)=>cv(origin.x+s*D.x+l*L.x,y,origin.z+s*D.z+l*L.z);
    const local=p=>[(p.x-origin.x)*D.x+(p.z-origin.z)*D.z,(p.x-origin.x)*L.x+(p.z-origin.z)*L.z];
    const line=(s,l=0)=>{
      if(horse){const t=clip(s/.30);return .648-.013*Math.sin(pi*t)+.067*t**1.7+.85*Math.max(0,s-.30);}
      const f=.131-s,b=Math.max(0,-f);
      return .398+.020*(1-smooth(-.005,.117,f))+.42*b+.004*Math.sin(1.6*Math.atan2(Math.abs(l),f))
        +.25*Math.max(0,s-.24)+.38*Math.max(0,s-.36);
    };
    const pivotS=horse?.665:.705,pivotY=horse?1.025:.884,angle=horse?.30:.245;
    const jaw=p=>{const [s,l]=local(p),dy=p.y-pivotY,ds=s-pivotS;
      const a=angle*(1-smooth(pivotS-.085,pivotS+.052,s));
      return point(pivotS+ds*Math.cos(a)-dy*Math.sin(a),pivotY+ds*Math.sin(a)+dy*Math.cos(a),l);
    };
    const tag=skin.userData.part,tongueId=horse?'tongue':'mouth',opens=[];
    const stage=(g,m,id)=>{const o=new T.Mesh(g,m);o.userData.part=id;o.userData.gapeOnly=true;o.visible=false;outer.add(o);opens.push(o);return o;};
    const C=x=>new T.Color(x);
    const solid=(color,roughness=.53)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
    function buffer(){return {p:[],i:[],c:[]};}
    function geom(b){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
      if(b.c.length)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
      g.setIndex(b.i);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;
    }
    function patch(b,rows,cols,shape,tint){
      const start=b.p.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const u=i/rows,v=j/cols,p=shape(u,v);
        b.p.push(p.x,p.y,p.z);if(tint){const c=tint(u,v);b.c.push(c.r,c.g,c.b);}
        if(i<rows&&j<cols){const k=start+i*(cols+1)+j;b.i.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);}
      }
    }
    // Keep the exact closed coat. In the open pose triangles crossing the oral
    // fissure gain two separate, interpolated edge vertices with matching UVs.
    const source=skin.geometry,pos=source.attributes.position,idx=source.index.array;
    const attrs=Object.keys(source.attributes).filter(k=>['position','uv','color','normal'].includes(k));
    const out=Object.fromEntries(attrs.map(k=>[k,[]])),faces=[],original=new Map(),cuts=new Map(),lining=buffer(),oralBorder=[[],[]];
    const vertices=Array.from({length:pos.count},(_,i)=>cv(pos.getX(i),pos.getY(i),pos.getZ(i)));
    const contact=lipContact||line;
    const signed=vertices.map(p=>{const [s,l]=local(p);return p.y-contact(s,l);});
    function evert(p,half){
      const [s,l]=local(p),distance=Math.abs(p.y-contact(s,l));
      const caudal=1-smooth(horse?.505:.525,horse?.64:.67,s);
      const field=Math.exp(-((distance/(half>0?.056:.040))**2))*caudal;
      const cheek=smooth(.20,.335,s)*smooth(.028,.060,Math.abs(l));
      const frontRoll=lipContact&&half<0?.008*(1-smooth(.075,.17,s)):0;
      const raised=(half>0?(horse?.035:.023)+.047*cheek:(horse?.025:.013)+frontRoll+.023*cheek)*field;
      const q=p.clone();q.y+=half*raised;
      if(lipContact&&half<0){
        const chin=(1-smooth(.083,.182,s))*smooth(.015,.045,distance)*(1-smooth(.099,.163,Math.abs(l)));
        q.y-=.012*chin;q.addScaledVector(D,-.008*chin);
      }
      const lifted=half<0?jaw(q):q;
      // Keep the last portion of the bovine cheek attached to the throat.
      return horse?lifted:lifted.lerp(p,smooth(.567,.648,s));
    }
    function append(a,b,t,half,p){
      const dest=out.position.length/3,q=evert(p,half);out.position.push(q.x,q.y,q.z);
      for(const key of attrs){if(key==='position')continue;const attr=source.attributes[key],n=attr.itemSize;
        for(let j=0;j<n;j++)out[key].push(attr.array[a*n+j]*(1-t)+attr.array[b*n+j]*t);}
      return dest;
    }
    function base(i){if(!original.has(i))original.set(i,append(i,i,0,signed[i]>=0?1:-1,vertices[i]));return original.get(i);}
    function crossing(a,b,half){if(a>b)[a,b]=[b,a];const key=(a*pos.count+b)*2+(half>0?1:0);
      if(cuts.has(key))return cuts.get(key);const t=signed[a]/(signed[a]-signed[b]),p=vertices[a].clone().lerp(vertices[b],t);
      const node={i:append(a,b,t,half,p),p};cuts.set(key,node);return node;
    }
    for(let i=0;i<idx.length;i+=3){
      const tri=[idx[i],idx[i+1],idx[i+2]],side=tri.map(k=>signed[k]>=0);
      if(side.every(x=>x===side[0])){faces.push(...tri.map(base));continue;}
      for(const half of [1,-1]){
        const poly=[],border=[];
        for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3];if((signed[a]>=0)===(half>0))poly.push(base(a));
          if((signed[a]>=0)!==(signed[b]>=0)){const cut=crossing(a,b,half);poly.push(cut.i);border.push(cut.p);}}
        for(let j=1;j+1<poly.length;j++)faces.push(poly[0],poly[j],poly[j+1]);
        if(border.length!==2)continue;
        const mid=border[0].clone().lerp(border[1],.5),[s]=local(mid);
        if(s>(horse?pivotS+.04:.648))continue;
        if(half>0)for(const p of border){const [sl,l]=local(p);oralBorder[l<0?0:1].push([sl,l]);}
        patch(lining,1,4,(u,v)=>{
          const p=border[0].clone().lerp(border[1],u),[s,l]=local(p);
          // At the muzzle tip the vestibule turns caudally around the dental
          // pad and incisors. A purely transverse return breaks through the
          // chin where the two halves of the lip converge on the midline.
          const innerS=s+(lipContact?.077*(1-smooth(.040,.182,s)):0);
          const lip=evert(p,half),centre=point(innerS,line(innerS,0)+half*(half>0?.042:.039),l*.015);
          if(half<0)centre.copy(jaw(centre));
          const inner=lip.lerp(centre,v);
          if(!horse){
            const arch=Math.sin(pi*v),transverse=Math.abs(l),fold=.0017*Math.cos(s*81+v*2);
            const sulcus=.013*Math.exp(-(((v-.31)/.19)**2))+.004*arch;
            inner.y+=half*(sulcus+fold)*arch*smooth(.024,.084,transverse);
            inner.addScaledVector(D,.012*arch*(1-smooth(.12,.31,s)));
          }
          return inner.add(cv(0,-half*.006*Math.sin(pi*v),0));
        },(u,v)=>C(half>0?0x9d5d59:0xaa6668).lerp(C(0xcc9290),.55*Math.sin(pi*v)));
      }
    }
    const opened=new T.BufferGeometry();
    for(const key of attrs)opened.setAttribute(key,new T.Float32BufferAttribute(out[key],source.attributes[key].itemSize));
    opened.setIndex(faces);
    // Deformed lips need fresh normals. Preserve authored coat normals outside
    // the mobile oral rim so open and closed poses keep the same cheek lighting.
    const normals=opened.attributes.normal.clone();opened.computeVertexNormals();const normal=opened.attributes.normal;
    original.forEach((dest,i)=>{const [s]=local(vertices[i]);if(Math.abs(signed[i])>.12||s>pivotS+.065)
      normal.setXYZ(dest,normals.getX(dest),normals.getY(dest),normals.getZ(dest));});
    stage(opened,skin.material,tag);skin.userData.closedOnly=true;
    const liningMaterial=solid(0xffffff,.69);liningMaterial.vertexColors=true;stage(geom(lining),liningMaterial,tag);
    function install(b,id,lower,roughness=.55){
      const closed=geom(b),m=solid(0xffffff,roughness);m.vertexColors=true;
      const internal=new T.Mesh(closed,m);internal.userData.part=id;inner.add(internal);
      let openGeo=closed;
      if(lower){openGeo=closed.clone();const p=openGeo.attributes.position,v=cv(0,0,0);
        for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const q=jaw(v);p.setXYZ(i,q.x,q.y,q.z);}
        openGeo.computeVertexNormals();openGeo.computeBoundingBox();openGeo.computeBoundingSphere();}
      stage(openGeo,m,id);
    }
    // Each side of the buccal wall meets both lip margins at the original
    // commissure. The far cheek remains intact. On the observer's side the
    // caudal flap retracts farther when the cheek teeth are selected.
    const nearFlaps=[];
    function borderWidth(s,side){
      const row=oralBorder[side<0?0:1];let low=0,high=row.length-1;
      while(high-low>1){const mid=(low+high)>>1;if(row[mid][0]<s)low=mid;else high=mid;}
      const a=row[low],b=row[high],t=clip((s-a[0])/Math.max(.000001,b[0]-a[0]));
      return a[1]+(b[1]-a[1])*t;
    }
    for(const edge of oralBorder)edge.sort((a,b)=>a[0]-b[0]);
    for(const side of [-1,1])for(const upper of (side<0?[true]:[true,false])){
      const start=horse?.179:.183,end=horse?.635:.648,cheek=buffer(),extra=buffer();
      function cheekPoint(u,v,full){
        const s=start+(end-start)*u,l=borderWidth(s,side);
        const closed=point(s,contact(s,l),l),top=evert(closed,1),base=evert(closed,-1);
        const front=smooth(0,.22,u),rear=smooth(.69,.94,u),gap=front*(1-rear);
        // At the true corner taper the membrane to a short, rounded commissure.
        let t=v;
        if(side<0)t=v;
        else {
          const window=front*(1-rear);
          // A quiet open jaw keeps the cheek in place. Only selecting the
          // cheek teeth lifts the near flap for the teaching view.
          const restingGap=horse?0:.27*(1-smooth(.12,.71,u));
          const upperEnd=.50-window*(full?.45:.34*restingGap),lowerEnd=.50+window*(full?.46:.37*restingGap);
          t=upper?v*upperEnd:lowerEnd+v*(1-lowerEnd);
          
        }
        const p=top.lerp(base,t);
        // The concavity faces the mouth; the anterior commissure bows
        // caudally between the jaws instead of forming a cut vertical edge.
        const bow=Math.sin(pi*t),frontFold=.056*bow**.82*(1-smooth(0,.33,u));
        p.addScaledVector(D,frontFold);p.addScaledVector(L,side*(.019*bow*gap-.0015));
        p.y+=.004*bow*Math.sin(u*13);
        if(horse){
          // Keep the lip return outside the first upper premolar and taper
          // back into both attachments without exposing a slit at rest.
          const roll=Math.exp(-(((u-.133)/.135)**2));
          p.addScaledVector(L,side*(.023*roll+.007*gap)*bow);
          p.addScaledVector(D,-.026*roll*bow);
        }
        if(!horse){
          const mass=Math.sin(pi*Math.min(1,u/.88))*bow;
          p.addScaledVector(L,side*(.018*mass-.005*bow*Math.cos(u*20+3*t)));
          p.addScaledVector(D,.013*mass*Math.sin(pi*t+.31));
        }
        return p;
      }
      const tint=(u,v)=>{
        if(side<0){
          const edge=Math.sin(pi*v)**.55,fold=.5+.5*Math.cos(14*u-11*v+2.7*Math.sin(4*u));
          return C(0x633738).lerp(C(0xb97970),.10+.42*(1-u)*edge+.19*edge*fold).lerp(C(0x40262e),.28*u);
        }
        const free=upper?v:1-v,skinColor=C(horse?0x693929:0xb9afa1);
        if(horse)return skinColor.lerp(C(0x743e32),.52*(1-u)*smooth(.65,1,free));
        return skinColor.lerp(C(0xa07b70),.74*smooth(.76,1,free));
      };
      patch(cheek,64,12,(u,v)=>cheekPoint(u,v,false),tint);
      const g=geom(cheek),m=solid(0xffffff,.73);m.vertexColors=true;
      if(side>0){patch(extra,64,12,(u,v)=>cheekPoint(u,v,true));
        g.morphAttributes.position=[new T.Float32BufferAttribute(extra.p,3)];}
      const flap=stage(g,m,tag);if(side>0)nearFlaps.push(flap);
    }
    // Soft-tissue closure behind the last molars, with a concave central
    // faucal recess. It prevents an impossible sight line through the skull.
    const pharynx=buffer(),backS=horse?.525:.552;
    patch(pharynx,48,34,(u,v)=>{
      const w=2*v-1,fold=Math.sin(pi*u),centre=1-w*w,s=backS+.055*centre+.023*fold*centre;
      const l=(w<0?-1:1)*Math.abs(w)*Math.abs(borderWidth(s,w<0?-1:1));
      const roof=point(s,line(s,l)+.052,l),floor=jaw(point(s,line(s,l)-.044,l));
      return roof.lerp(floor,u).addScaledVector(D,.012*Math.cos(2*pi*v)*fold);
    },(u,v)=>C(0x6e4042).lerp(C(0x351f26),Math.sin(pi*u)**.7*Math.sin(pi*v)**2)
        .lerp(C(0xa56865),.26*(.5+.5*Math.cos(26*v+3*Math.sin(4*u)))));
    const backMat=solid(0xffffff,.79);backMat.vertexColors=true;stage(geom(pharynx),backMat,tag);
    const cream=C(0xe2cf9f),enamel=C(0xf6e6c0),dentine=C(0x8f6d43);
    const pad=(s,l,dy)=>point(s,line(s,l)+dy,l);
    const ellipse=(a,p)=>Math.sign(a)*Math.abs(a)**p;
    const rings=(b,fn,color)=>patch(b,16,30,fn,color);
    for(const upper of [true,false]){
      const direction=upper?1:-1,front=buffer(),cheeks=buffer(),premolars=horse?cheeks:buffer();
      const number=horse?6:8;
      if(upper&&!horse){
        rings(front,(u,v)=>{const a=tau*v,r=Math.sin(pi*u),l=.086*r*Math.cos(a);
          const s=.102+.047*r*Math.sin(a)+.023*(l/.086)**2;
          return pad(s,l,.001+.0245*(1+Math.cos(pi*u))+.003*(l/.086)**2);
        },(u,v)=>C(0xc09682).lerp(C(0xe1bfa0),.36+.18*Math.cos(7*tau*v)*Math.sin(pi*u)));
      }else{
        for(let i=0;i<number;i++){const a=(i-(number-1)/2)/(number/2),l=(horse?.080:.086)*a,s=(horse?.053:.062)+.034*a*a;
          const width=(horse?.0138:.0113)*(1-.18*a*a),height=horse?.041:.035;
          patch(front,12,26,(u,v)=>{const theta=tau*v,r=.06+.94*Math.sin(pi*u)**.29;
            const z=l+(width*(.75+.33*u))*r*ellipse(Math.cos(theta),.65);
            const x=s+(.017*(.70+.36*u))*r*ellipse(Math.sin(theta),.67)+.009*(1-u);
            return pad(x,z,direction*(.042-height*u));
          },(u,v)=>cream.clone().lerp(enamel,.25+.59*u).lerp(dentine,.44*Math.max(0,(u-.82)/.18)*(.5+.5*Math.cos(tau*v))));
        }
      }
      // The scalloped alveolar ridge surrounds the roots. It is part of the
      // corresponding isolatable arcade on both the exterior and interior.
      function gumRail(b,s0,s1,z0,z1,thick,n,side){
        patch(b,44,16,(u,v)=>{const a=tau*v,taper=Math.min(1,Math.sin(pi*u)**.32*1.4);
          const s=s0+(s1-s0)*u,z=side*(z0+(z1-z0)*u),ruffle=.002*Math.cos(tau*n*u);
          return pad(s,z+thick*taper*Math.cos(a),direction*(.043+(.015+ruffle)*Math.sin(a)*taper));},
          (u,v)=>C(0xae7973).lerp(C(0xd3918b),.23+.30*Math.sin(v*tau)+.14*Math.cos(n*tau*u)));
      }
      if(upper){
        const premaxilla=(u,v)=>{const phi=tau*v,l=(horse?.091:.099)*Math.sin(pi*u)*Math.cos(phi),
          s=(horse?.092:.101)+(horse?.068:.071)*Math.sin(pi*u)*Math.sin(phi)+.016*(l/.095)**2,
          y=.043+.029*Math.cos(pi*u);
          return pad(s,l,y);
        };
        patch(front,20,54,premaxilla,(u,v)=>C(0x96645f).lerp(C(0xd6998b),.24+.53*Math.sin(pi*u)));
      }
      // The pulpy gingival band is attached to the inner lip and covers
      // the tooth necks. Its rostral wall is visible below the raised lip.
      patch(front,45,15,(u,v)=>{
        const t=2*u-1,l=(horse?.087:.098)*t,x=(horse?.040:.048)+.042*t*t;
        const centre=horse?.044:.047,buried=!horse&&!upper;
        const s=x+.011*Math.sin(pi*v)-.007*v+(buried?.020+.007*v:0);
        const y=direction*(buried?.021+v*.016+.002*Math.cos(8*pi*u):centre-.016+v*.037+.0028*Math.cos((horse?6:8)*pi*u));
        return pad(s,l,y);
      },(u,v)=>C(0xb97972).lerp(C(0x946561),.24+.43*v));
      if(!upper||horse)patch(front,46,12,(u,v)=>{
        const a=tau*v,l=(2*u-1)*(horse?.09:.093),t=((u-.5)*2)**2,x=(horse?.062:.095)+.037*t;
        const socket=horse?.043+.009*Math.sin(a):.025+.006*Math.sin(a);
        return pad(x+.011*Math.cos(a),l,direction*socket);
      },(u,v)=>C(0xb97d76).lerp(C(0xce938c),.4+.23*Math.sin(tau*v)));
      install(front,'incisors',!upper);
      for(const side of [-1,1]){
        const shift=upper?.008:-.007;
        if(horse)gumRail(cheeks,.236,.527,.045+shift,.085+shift,upper?.019:.017,6,side);
        else{gumRail(premolars,.229,.377,.099+shift,.101+shift,.018,3,side);
          gumRail(cheeks,.374,.554,.101+shift,.105+shift,.020,3,side);}
      }
      for(const side of [-1,1])for(let i=0;i<6;i++){
        const first=horse?.257:.254,ds=horse?.047:.0485,s=first+i*ds,wid=(horse?.0131:.014)*(.86+.19*i/5);
        const l=side*((horse?.045:.099)+(horse?.040:.005)*i/5+(upper?.008:-.007));
        const section=i<3?premolars:cheeks;
        const lastLower=!horse&&!upper&&i===5;
        const half=horse?(i===0?.0178:.0216):(lastLower?.0305:i<3?.0156+.0017*i:.0227),
          height=(i<3?.036:.041);
        // Bovine premolars are shorter rostrocaudally. The lower terminal
        // molar carries a third, distinctly smaller caudal lobe (talonid).
        const lobes=horse?2:i<3?1:lastLower?3:2;
        const crown=(rad,theta,offset)=>{const dx=half*rad*ellipse(Math.cos(theta),.44);
          const distal=lastLower?1-.28*smooth(.44,1,dx/half):1;
          const dz=distal*wid*rad*ellipse(Math.sin(theta),.48);
          return pad(s+dx,l+dz,direction*offset);};
        patch(section,8,32,(u,v)=>crown(.76+.24*Math.sin(pi*u*.62),tau*v,.046-height*u),
          (u,v)=>cream.clone().lerp(enamel,.25+.52*u+.10*Math.sin(v*tau*4)));
        const surface=(a,b)=>direction*(.046-height-.0027*Math.cos(a*pi*1.15)**2+.002*Math.cos(b*pi*.8));
        patch(section,20,44,(u,v)=>{const theta=v*tau,dx=u*ellipse(Math.cos(theta),.44),dz=u*ellipse(Math.sin(theta),.48);
          return pad(s+half*dx,l+wid*dz*(lastLower?1-.28*smooth(.44,1,dx):1),surface(dx,dz));},(u,v)=>{const a=u*ellipse(Math.cos(v*tau),.44),b=u*ellipse(Math.sin(v*tau),.48);
          const arc=horse?Math.min(Math.abs(Math.hypot((a-.44)*2.9,b*1.65)-.75),Math.abs(Math.hypot((a+.44)*2.9,b*1.65)-.75))
            :Array.from({length:lobes},(_,k)=>{const t=a*lobes+lobes-1-2*k;
              return Math.abs(b-(.49-.89*t*t));}).reduce((v,w)=>Math.min(v,w));
          return dentine.clone().lerp(cream,.49).lerp(enamel,.95*(1-smooth(.07,.25,arc))+.16*smooth(.83,.98,u));});
      }
      if(!horse)install(premolars,'premolars',!upper,.58);
      install(cheeks,'cheekTeeth',!upper,.58);
    }
    // The vaulted hard palate and the transverse palatine rugae visually
    // connect the rostral dental pad/incisors to the lateral cheek teeth.
    const palate=buffer(),roof=(u,v,drop=0)=>{const s=.081+.43*u,l=(2*v-1)*(.065+.018*u);
      return pad(s,l,.038+.016*(1-(2*v-1)**2)-drop);};
    patch(palate,48,28,(u,v)=>roof(u,v),(u,v)=>C(0xb57b76).lerp(C(0xcd928a),.22+.17*Math.cos(24*u)));
    for(let k=0;k<12;k++)patch(palate,6,28,(t,v)=>{
      const u=.062+k*.073+.012*(2*v-1)**2+.009*(2*t-1);
      return roof(u,.035+.93*v,.0033*Math.sin(pi*t)*Math.sin(pi*v));
    },(u,v)=>C(0xc08a81));
    install(palate,tag,false,.73);
    const tongue=buffer();
    patch(tongue,68,54,(u,v)=>{const s=(horse?.097:.096)+(horse?.433:.455)*u,a=v*tau;
      const width=(horse?.055:.067)*Math.sin(pi*u)**.35*(1-.17*Math.exp(-(((u-.48)/.16)**2)));
      const center=horse?0:-.008,lt=center+width*Math.cos(a);
      const torus=horse?.005:.025*Math.exp(-(((u-.77)/.16)**2));
      const thickness=(.021+torus)*Math.sin(pi*u)**.50;
      const y=-.024+.009*Math.sin(pi*u)+thickness*Math.sin(a)-.003*Math.exp(-((Math.cos(a)/.16)**2))*Math.max(0,Math.sin(a));
      return pad(s,lt,y);
    },(u,v)=>C(0xab696a).lerp(C(0xd49491),.29+.26*Math.sin(v*tau)+.11*Math.sin(71*u+v*14)*Math.cos(v*103)+.10*Math.sin(283*u+73*v)*Math.sin(188*v)));
    install(tongue,tongueId,true,.68);
    // Exterior soft tissues use their closed or open topology; duplicated
    // oral organs in the interior remain available to isolate and section.
    const auxiliaries=[];outer.traverse(o=>{if(o!==skin&&o.userData.closedOnly)auxiliaries.push(o);});
    let isOpen=false;
    const setOralPart=id=>{for(const flap of nearFlaps)flap.morphTargetInfluences[0]=isOpen&&(id==='cheekTeeth'||id==='premolars')?1:0;};
    const setGape=open=>{isOpen=!!open;skin.visible=!isOpen;for(const o of auxiliaries)o.visible=!isOpen;
      for(const o of opens)o.visible=isOpen;if(!isOpen)setOralPart(null);};
    return {setGape,setOralPart};
  };
})();
