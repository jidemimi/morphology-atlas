/* Brown-capped cultivated form of Agaricus bisporus, mature basidiome. */
(() => {
  const records=[
    ['cap','菌盖表皮','子实体','覆盖展开的菌盖上方，一直延伸到边缘。','保护下方的菌肉和正在发育的菌褶。','这是一枚褐色品系的成熟子实体。转到下方，能看到菌盖与褶片之间的关系。'],
    ['gills','长菌褶','产孢结构','从菌盖腹面的近中央处向外放射，内端与菌柄间留有空隙。','许多薄片扩大了形成担孢子的表面积。','从正下方看一圈长菌褶，寻找它们与菌柄之间的间隙。这种排列称为离生。'],
    ['shortGills','短菌褶','产孢结构','夹在长菌褶之间，多从盖缘向内延伸一段。','在盖缘空间较大的地方增加产孢表面。','沿周缘比较长短两类褶片。成熟褶面常呈巧克力褐色。'],
    ['stipe','菌柄表面','子实体','位于菌盖下方，菌环以下可见纵向纤维纹。','支撑菌盖，使产孢的褶面离开基质。','沿侧面的纵纹转向基部，可以看到接入基质的菌丝束。'],
    ['ring','菌环','菌幕遗迹','菌柄上部有一圈较薄的膜状结构，边缘可裂成不规则片。','这是幼时保护菌褶的部分菌幕在菌盖展开后留在柄上的部分。','从斜下方看菌环的薄边和下垂的褶皱。'],
    ['mycelium','基部菌丝束','营养体','数束浅色菌丝从菌柄基部向基质延伸，图中取其一小段。','组成菌丝体的菌丝分泌酶并吸收分解所得的养分。','图中把菌丝束画粗以便查看；实际菌丝体会在基质中延伸得更远。'],
    ['capFlesh','菌盖菌肉','内部组织','位于盖表皮与菌褶的上方附着处之间，中央较厚。','菌丝交织形成菌肉，支撑菌盖和下方的褶片。','切开菌盖，沿切缘比较中央和边缘的厚度。'],
    ['stemFlesh','菌柄菌肉','内部组织','填充菌柄的内部，并向上连续接入菌盖。','纵向排列的菌丝共同支撑子实体。','从中央剖开，可观察菌柄内的实心组织。'],
    ['trama','菌褶菌髓','内部组织','位于菌褶的中部，两侧朝向褶面。','构成褶片的支撑组织。','图中选取数枚代表性褶片，以浅色标出中央组织。'],
    ['hymenium','菌褶子实层','内部组织','在褶片的两个侧面，邻近中央的菌髓。','担子在这一层形成担孢子。常见栽培类型的许多担子各着生两个孢子。','本图加厚了代表性褶片的子实层，方便与菌髓对照。单个担子需要显微镜观察。']
  ];
  function build(T){
    const outer=new T.Group(),inner=new T.Group(),tau=2*Math.PI,C=x=>new T.Color(x);
    const groups={};records.forEach(([id],i)=>{const g=new T.Group();g.userData.part=id;(i<6?outer:inner).add(g);groups[id]=g;});
    let seed=82719;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const mix=(a,b,t)=>a+(b-a)*t;
    function skinTexture(cap){
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=384;
      const ctx=canvas.getContext('2d');ctx.fillStyle=cap?'#e7ddd0':'#eee3d5';ctx.fillRect(0,0,512,384);
      // Chestnut pileipellis breaks into short, overlapping radial fibrils.
      // Keep the marks aligned with expanding tissue around the circumference.
      if(cap){
        for(let i=0;i<2200;i++){
          const x=rand()*512,y=rand()*293,width=1.1+rand()*3.7,length=2+rand()*8.4;
          ctx.fillStyle=i%4?'rgba(91,58,43,.17)':'rgba(255,242,212,.27)';
          for(const shift of [-512,0,512]){
            const left=x+shift;
            ctx.beginPath();ctx.moveTo(left-width,y);
            ctx.quadraticCurveTo(left,y-2,left+width,y+.5);
            ctx.quadraticCurveTo(left+.4*width,y+.7*length,left-.48*width,y+length);
            ctx.closePath();ctx.fill();
          }
        }
      }
      for(let i=0;i<(cap?12500:5700);i++){
        const x=rand()*512,y=rand()*384;
        ctx.strokeStyle=rand()>.47?'rgba(89,62,39,.16)':'rgba(255,249,226,.36)';
        ctx.lineWidth=.45+rand()*.85;ctx.beginPath();ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+1,y+2,x+rand()*2-.8,y+(cap?2:5)+rand()*(cap?7:24));ctx.stroke();
      }
      const tex=new T.CanvasTexture(canvas);tex.wrapS=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;return tex;
    }
    const capMap=skinTexture(true),stemMap=skinTexture(false);
    function material(extra={}){return new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.84,...extra});}
    const flesh=material(),capMat=material({map:capMap,bumpMap:capMap,bumpScale:.011}),stemMat=material({map:stemMap,bumpMap:stemMap,bumpScale:.006});
    function buffer(){return {p:[],c:[],uv:[],ix:[]};}
    function surface(b,rows,cols,at){
      const base=b.p.length/3;
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
        const u=i/rows,v=j/cols,[x,y,z,col]=at(u,v);
        // The mature cultivated form has a short, stout stalk beneath its broad cap.
        const height=y<.49?.49+(y-.49)*.71:y;
        b.p.push(x,height,z);b.c.push(col.r,col.g,col.b);b.uv.push(v,u);
        if(i<rows&&j<cols){const k=base+i*(cols+1)+j,n=k+cols+1;b.ix.push(k,k+1,n,n,k+1,n+1);}
      }
    }
    function commit(id,b,m){
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
      g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setIndex(b.ix);g.computeVertexNormals();
      groups[id].add(new T.Mesh(g,m));
    }
    const form=(r,a)=>r*(1+.046*Math.sin(3*a+.8)+.021*Math.cos(5*a-.4)+.012*Math.sin(9*a+1.1));
    function capPoint(r,a,y){
      const rr=form(r,a),rim=(r/1.19)**4;
      const lift=rim*(.042*Math.sin(5*a-.6)+.019*Math.cos(11*a+.4)+.011*Math.sin(16*a));
      return [-.065+rr*Math.cos(a),y-.103*rr*Math.sin(a)+lift,.025+rr*.945*Math.sin(a)];
    }
    const roof=r=>.51+.56*Math.sqrt(Math.max(0,1-(r/1.19)**2))+.026*Math.exp(-9*r*r);
    const underside=r=>.572+.073*(1-r/1.19);
    function capShell(id,inside){
      const b=buffer(),radius=inside?1.161:1.19;
      surface(b,68,168,(u,v)=>{
        const a=v*tau;
        // Top, curved margin, lower surface; both poles close the mesh.
        const top=u<=.76,t=top?u/.76:(1-u)/.24;
        const r=radius*Math.sin(t*Math.PI/2),ridge=Math.sin(17*a+1.2*Math.sin(5*a)+10*r)*.004*r;
        const shoulder=(r/radius)**3;
        const furrow=shoulder*.012*Math.sin(28*r+2.3*Math.cos(5*a)+1.8*Math.sin(9*a))*(.66+.34*Math.cos(3*a));
        const y=top?roof(r)-(inside?.032:0)+ridge+furrow:mix(underside(r)+(inside?.010:.002),roof(radius)-(inside?.032:0),t**11);
        const uneven=.5+.36*Math.sin(7*a+2.6*Math.sin(3*a)+r*15)*r+.12*Math.cos(113*a+4*Math.sin(r*11))*r;
        const col=inside?C(0xe6c7a4).lerp(C(0xfae9d2),.48+.20*Math.sin(12*r+2*a)):
          top?C(0x462d26).lerp(C(0xae7955),.13+.32*(r/radius)+.24*uneven).lerp(C(0xd6b99a),(r/radius)**18*.71):C(0xa58b73);
        return [...capPoint(r,a,y),col];
      });commit(id,b,inside?flesh:capMat);
    }
    capShell('cap',false);capShell('capFlesh',true);
    function gill(b,a,start,end,halfWidth,depth,colors){
      const phase=a*13;
      surface(b,28,12,(u,v)=>{
        const r=mix(start,end,u),s=Math.sin(Math.PI*u),cross=v*tau;
        const center=a+.012*Math.sin(4*u+phase)+.004*Math.sin(12*u+phase);
        const theta=center+halfWidth*Math.sin(cross)*Math.max(.014,s**.4)/r;
        const tall=depth*(.08+.92*s**.64);
        // Embed the upper edge continuously. Only the free lower edge is fluted.
        const lower=.5+.5*Math.cos(cross);
        const y=underside(r)+.010-lower*(tall+.008-.004*Math.cos(58*u+phase)*s);
        const dye=colors[0].clone().lerp(colors[1],.28+.31*Math.cos(cross)+.16*u+.08*Math.sin(22*u+phase));
        return [...capPoint(r,theta,y),dye];
      });
    }
    const long=buffer(),short=buffer(),core=buffer(),layer=buffer(),browns=[C(0x47332e),C(0x996b58)];
    for(let i=0;i<64;i++){
      const a=tau*i/64,start=.273+.013*Math.sin(i*1.73);
      gill(long,a,start,1.164,.012,.195,browns);
      gill(short,a+tau/128,.58+.08*Math.sin(i*1.31),1.154,.009,.124,browns);
      if(i%2===0)gill(short,a+tau/256,.89+.025*Math.sin(i),1.145,.006,.061,browns);
      if(i%4===1){
        gill(core,a,start+.015,1.14,.006,.164,[C(0xd3b18e),C(0xf5d8af)]);
        for(const s of [-1,1])gill(layer,a+s*.013,start+.023,1.13,.003,.151,[C(0xae7559),C(0xd89b76)]);
      }
    }
    commit('gills',long,flesh);commit('shortGills',short,flesh);commit('trama',core,flesh);commit('hymenium',layer,flesh);
    function stem(u,a,scale=1){
      const y=-.57+1.26*u;
      const r=(.176+.078*(1-u)+.048*Math.exp(-((u-.11)**2)/.015)+.028*u**5)*scale;
      const w=r*(1+.028*Math.sin(6*a+u*2)+.013*Math.cos(14*a-u));
      return [.085-.15*u+.035*Math.sin(3*u)+w*Math.cos(a),y,-.025+.05*u+w*Math.sin(a)];
    }
    for(const [id,scale,mat] of [['stipe',1,stemMat],['stemFlesh',.965,flesh]]){
      const b=buffer();
      surface(b,52,80,(u,v)=>{
        const row=Math.max(0,Math.min(1,(u-.035)/.93)),tip=u<.035?u/.035:u>.965?(1-u)/.035:1;
        const pos=stem(row,v*tau,scale*tip),color=C(0xd2b999).lerp(C(0xf6ead5),.18+.55*row+.10*Math.sin(v*tau*19+row));
        if(u<.035)pos[1]-=.100*Math.sqrt(Math.max(0,1-tip*tip));
        return [...pos,color];
      });commit(id,b,mat);
    }
    const veil=buffer();
    surface(veil,18,100,(u,v)=>{
      const a=v*tau,t=u<.5?2*u:2-2*u;
      const torn=Math.exp(-((Math.sin((a-.46)*.5)/.095)**2))+.76*Math.exp(-((Math.sin((a-4.37)*.5)/.13)**2));
      const edge=(.126+.037*Math.sin(5*a)+.026*Math.cos(13*a)+.024*Math.sin(3*a+1))*(1-.84*torn);
      // Follow the curved stipe at the collar height and tuck both layers into it.
      const [x,attachment,z]=stem(.695,a,.958);
      const r=edge*t,y=attachment-.144*t+.029*Math.sin(8*a)*t+.064*Math.sin(3*a)*t*t+.044*t*t*torn+(u>.5?-.009:0);
      return [x+r*Math.cos(a),y,z+r*Math.sin(a),C(0xdac2a6).lerp(C(0xf7e7cd),.42+.24*Math.cos(a*8)*t)];
    });commit('ring',veil,stemMat);
    const cords=buffer(),light=C(0xe5d4b7);
    function cord(points,radius){
      const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y+.38,z)));
      const frames=path.computeFrenetFrames(14,false);
      surface(cords,14,7,(u,v)=>{
        const j=Math.round(u*14),p=path.getPointAt(u),r=radius*(1-.96*u);
        p.addScaledVector(frames.normals[j],r*Math.cos(v*tau)).addScaledVector(frames.binormals[j],r*Math.sin(v*tau));return [...p.toArray(),light];
      });
    }
    for(let i=0;i<13;i++){
      const a=i*tau/13+rand()*.18,l=.22+rand()*.32,spread=(r,y,d=0)=>[.085+r*Math.cos(a+d),y,-.025+r*Math.sin(a+d)];
      const joint=spread(l*.71,-1.077-rand()*.07);
      cord([spread(.04,-.87),spread(.15,-1.002,.085),joint,spread(l,-1.136-rand()*.09,.12)],.016+rand()*.008);
      for(const s of [-1,1])cord([joint,spread(l*.88,-1.154,s*.15),spread(l*1.1,-1.192,s*.32)],.007);
    }
    commit('mycelium',cords,flesh);
    return {outer,inner,center:[0,0,0],radius:1.65};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.mushroom={name:'双孢蘑菇',latin:'Agaricus bisporus',category:'担子菌门 · 蘑菇科',
    habitat:'腐生真菌，菌丝体生长在富含有机质的基质中。',summary:'一枚展开的褐色品系子实体。盖下的深褐色菌褶与膜质菌环是观察重点。',
    note:'褶片、菌环和菌肉为原创教学重建。内部模式抽取部分菌褶并加厚子实层，基部仅展示少量放大的菌丝束，各组织颜色用于辨认。',
    sources:[
      {"title": "Vincent Arrouays / KSQMS · Portobello Mushroom Scan", "url": "https://sketchfab.com/3d-models/portobello-mushroom-scan-eae862afbdd54c00866d741c54d8f286"},
      {"title": "UT Austin · DigiMorph 双孢蘑菇 CT", "url": "https://digimorph.org/specimens/Agaricus_bisporus/"},
      {title:'不列颠哥伦比亚大学 E-Flora BC · 双孢蘑菇形态记录',url:'https://linnet.geog.ubc.ca/Atlas/Atlas.aspx?noTransfer=1&sciname=Agaricus+bisporus'},
      {title:'昆士兰真菌学会 · Agaricus bisporus 标本与显微特征',url:'https://www.qldfungi.org.au/wp-content/uploads/FoQs/A-Agaricus/Agaricus-bisporus.pdf'},
      {title:'MushroomExpert · 褐色品系、离生菌褶及短菌褶',url:'https://www.mushroomexpert.com/agaricus_bisporus.html'}],
    comparisonViews:{gills:{azimuth:-.42,elevation:-.78}},parts:records.map(([id,name,system,location,role,observe])=>({id,name,system,location,role,observe})),view:{azimuth:-.42,elevation:-.10},build};
})();
