/* Adult bay mare. Rostral is -X, dorsal +Y and the animal's left is +Z. */
(() => {
  'use strict';
  const descriptions=[
    ['coat','体躯与枣色被毛','Trunk and bay coat','体表','鬐甲位于颈背与躯干交界处，后方依次为背、腰和荐臀部。','皮肤与被毛保护身体。鬐甲由胸椎的长棘突撑起，可作为观察成马体高的标志。','沿背线寻找鬐甲和近似等高的臀峰，从侧面观察肩胛、胸廓和后躯肌肉造成的起伏。'],
    ['head','头、鼻孔与唇','Head, nostrils and lips','体表与摄食','狭长的脸在前端扩展为吻部，两个外鼻孔位于上唇的前外侧。上下唇在两侧口角汇合。','鼻孔供呼吸。两唇富有感觉、活动灵活，可择取草料，唇周触毛有助于感知近物。','从正面辨认上唇浅浅的中央沟，沿弯曲的唇缝转到侧面寻找口角，再看下唇如何过渡到圆钝的下巴。'],
    ['incisors','上下切齿','Incisors','摄食与消化','上、下颌前端各有六枚恒切齿，后方为齿隙。','上下切齿相合，帮助贴近地面切取短草。','张嘴后从前方比较两列齿冠，再从侧面找到切齿与后牙之间的齿隙。'],
    ['cheekTeeth','前臼齿与臼齿','Premolars and molars','摄食与消化','成年母马每侧每颌各有三枚主要前臼齿和三枚臼齿。','宽大的咬合面具有褶叠的釉质，与牙本质一起研磨含纤维的饲料。','教学张口姿态中颊侧软组织轻提。转向口角比较上、下齿列和臼齿的磨面。此母马省略可变的狼齿。'],
    ['tongue','舌','Tongue','摄食与消化','舌尖在下切齿之后，舌体居两排下颊齿之间，舌根通向咽口。','调整草料在牙列之间的位置，参与食团形成和吞咽。','从前上方沿舌背追至较宽的舌体，再比较舌与两侧下牙列的相对位置。'],
    ['eyes','眼与眼睑','Eyes and eyelids','感觉','两眼位于头部两侧，眼睑贴着骨性眶缘。','眼感知光线和运动。眼位偏两侧，使两侧视野宽广。','放大观察深褐虹膜和横置的瞳孔，再比较眉弓与颧面嵴。'],
    ['ears','外耳廓','Auricles','感觉','成对位于头顶，前后缘在尖端会合。','耳廓收集声波，并可朝向不同方向。','从正面观察内侧凹面，旋转到后面可见覆毛的凸面。'],
    ['hair','鬃、额鬃与尾毛','Mane, forelock and tail','体表','鬃毛沿颈背延伸，两耳之间的额鬃向前垂；长尾毛从含尾椎的尾根长出。','尾可驱赶昆虫。枣色马通常有黑色鬃尾及深色肢端。','观察根部较密的尾毛如何垂落，以及额鬃与颈背鬃毛的位置差别。'],
    ['legs','四肢与关节','Limbs and joints','运动','前肢的腕在前臂与掌部之间；后肢的膝在体壁附近，跗关节即飞节在它的后下方。','长肢和肌腱支撑体重并传递推进力，球节与系部在负重时共同缓冲。','比较腕和向后突出的飞节，再在四条腿上寻找球节、倾斜的系部与蹄冠。'],
    ['hooves','蹄壁、蹄底与蹄叉','Hoof wall, sole and frog','支持与运动','每肢末端仅有一枚负重蹄，蹄壁围绕外缘，蹄叉位于掌面或跖面的后半。','角质蹄壁承受负荷。蹄叉与蹄后部共同参与减震和抓地。','从下方看每只蹄的底面，深色三角为蹄叉，尖端朝向蹄尖。'],
    ['frame','脊柱、肋与四肢骨','Axial and appendicular skeleton','骨骼','脊柱自枕部经颈背到尾根，弧形肋骨包绕胸腔；肩胛、骨盆与肢骨形成近远端连续的杠杆。','骨骼支撑、保护内脏并为肌肉提供附着点。马的第三指或趾发达，末节由蹄包裹。','沿后肢骨从髋、膝、飞节追至蹄内，比较前后肢关节的弯折方向。'],
    ['brain','脑、脊髓与嗅球','Brain, spinal cord and olfactory bulbs','神经','脑在眼眶之后的颅腔中，经延髓接颈段脊髓；嗅球朝向鼻腔。','脑整合感觉与运动信号，脊髓连接脑和躯干及四肢。','从背面比较大脑半球、小脑和较细的颈髓。'],
    ['airway','鼻腔、喉、气管与支气管','Nasal passages, larynx and trachea','呼吸','鼻道经鼻咽到达喉，气管沿颈腹侧下行，入胸后分为左右主支气管。','马正常经鼻呼吸。气管软骨保持气道开放。','从鼻孔沿两支鼻道向后，再顺环状软骨纹理向胸内找支气管分叉。'],
    ['pouches','咽鼓管憩室（气囊）','Guttural pouches','耳与咽部','一对薄壁含气囊位于鼻咽上方、颅底下方。茎舌骨部分隔开较大的内侧室和较小的外侧室。','这是咽鼓管的成对扩张，与鼻咽相通，其全部生理作用尚未确定。','在下颌支深面找到两囊，向头内旋转，看浅色骨杆怎样在各囊表面压出分区。'],
    ['lungs','肺与心切迹','Lungs and cardiac notches','呼吸','肺位于胸腔两侧，肋面凸起，尾侧靠膈；腹缘的心切迹部分区分前叶和后叶。','肺泡和毛细血管间进行气体交换。马肺叶间裂不深，右侧另有副叶。','从侧面寻找心脏上方的弧形切迹，比较平滑肺面与内部支气管。'],
    ['heart','心脏与大血管','Heart and great vessels','循环','心位于前胸部两肺之间，心底较高，心尖指向腹侧略偏左。','右心将血送入肺动脉，左心经主动脉将血送往全身。','追踪主动脉弓向后成为背侧的主动脉，再辨认相邻、分向两肺的肺动脉。'],
    ['diaphragm','膈','Diaphragm','呼吸','拱形肌腱隔分开胸腔与腹腔，穹隆向胸侧突出。','收缩时改变胸腔容积。食管、大血管经相应通道跨越胸腹边界。','从侧面比较肺和肝贴近膈的两面。模型以半透明薄层表示穹隆。'],
    ['stomach','食管、单胃与幽门','Oesophagus and simple stomach','消化','食管沿颈部和胸腔走行，穿膈接入前腹偏左的小胃，幽门向右接十二指肠。','胃暂存并开始消化食物。相对于后肠的容积，马胃较小。','沿长食管找弯曲的胃，转到内部比较背侧盲囊和幽门细颈。'],
    ['smallGut','十二指肠、空肠与回肠','Small intestine','消化','胃后由十二指肠接入盘曲的空肠，末段回肠在右侧进入盲肠基部。','小肠进行酶性消化与营养吸收，并把内容物送到盲肠。','辨认幽门后的细管，沿腹腔内的肠袢追至盲肠基部的回盲口。'],
    ['cecum','盲肠基部、体与尖','Caecum','消化与后肠发酵','大盲肠的基部高居右侧，盲肠体向前下方弯曲，尖部接近前腹侧正中。','盲肠容纳微生物群，发酵植物纤维。内容物从基部进入，也从基部的另一个开口进入大结肠。','从右侧找有袋状起伏的大囊，沿长轴追到盲端，然后回到基部比较两个相邻开口。'],
    ['largeColon','大结肠与三个曲','Ascending (large) colon','消化与后肠发酵','右腹侧结肠向前经胸骨曲转为左腹侧结肠；骨盆曲后为左背侧结肠，经膈曲转成右背侧结肠。','发酵产生的挥发性脂肪酸及水和电解质在后肠被吸收。各段管径和袋状外形不同。','由盲肠基部追出双层马蹄形长管。在左后腹找到较细的骨盆曲，对照腹侧的袋状管壁与较平滑的左背侧段。'],
    ['smallColon','横结肠、小结肠与直肠','Transverse and descending colon, rectum','消化','右背侧结肠向内收窄，短横结肠转至左侧，接小结肠；直肠通过骨盆至尾根下方。','远端大肠继续吸收水分并形成粪球，直肠将粪便送到肛门。','从粗大的右背侧结肠出口追至较细的小结肠，最后找到骨盆内的直肠。'],
    ['liver','肝与胆管','Liver and bile duct','消化与代谢','肝大部分在前腹右侧，贴膈尾面；胆管通向十二指肠。','肝参与代谢并产生胆汁。马没有胆囊，胆汁经肝外胆道流向十二指肠。','查看肝叶的薄缘与腹侧切迹，沿浅绿色胆管观察与十二指肠的连接。'],
    ['spleen','脾','Spleen','免疫与循环','沿腹腔左侧体壁伸展，上端较宽，下端收尖，邻近胃。','脾过滤血液、参与免疫，并可储存红细胞。','从马左侧观察扁平的镰形脾，沿其腹缘定位较窄的尖端。'],
    ['pancreas','胰腺、胰环与胰管','Pancreas, pancreatic annulus and duct','消化与内分泌','胰腺邻近胃与十二指肠，胰体形成环绕门静脉的胰环。','胰外分泌部产生消化液，胰管通向十二指肠。胰岛分泌参与血糖调节的激素。','沿桃黄色的左右胰叶回到胰体，可见一段门静脉穿过胰环的中央。'],
    ['urine','左右肾与输尿管','Kidneys and ureters','泌尿','肾贴腹腔背壁，右肾较靠前，近心形；左肾较靠后，呈豆形。输尿管通向膀胱。','肾过滤血液并调节水盐平衡。尿经两侧输尿管进入膀胱。','从背面比较两肾轮廓，再沿细输尿管到后方的膀胱颈附近。'],
    ['bladder','膀胱与尿道','Urinary bladder and urethra','泌尿','位于骨盆底部、直肠和生殖道的腹侧；膀胱颈接向后的尿道。','膀胱暂存尿液，尿道在排尿时将尿送向外界。','比较左右输尿管、囊状膀胱与单一尿道。母马尿道开口于前庭底壁。'],
    ['ovaries','卵巢、排卵窝与输卵管','Ovaries, ovulation fossae and oviducts','生殖','两枚豆形卵巢位于肾后方，各接近同侧输卵管漏斗。','卵巢产生卵母细胞和激素。母马的排卵发生在卵巢凹入的排卵窝。','从腹侧看每枚卵巢的凹陷，再沿弯曲的细输卵管走向子宫角。'],
    ['uterus','子宫角、子宫体与阴道','Uterus, cervix and vagina','生殖','左右子宫角向后汇为子宫体，子宫颈通向骨盆腔内的阴道与前庭，位于直肠下方。','子宫可为胚胎着床与胎儿发育提供环境；子宫颈连接子宫体与阴道。','由两角的盲端沿管壁向后追踪单一子宫体与子宫颈，看它们与膀胱和直肠的层次。'],
    ['udder','腹股沟乳腺与乳头','Inguinal mammary glands and teats','生殖与哺育','母马后肢之间的腹股沟区有左右两半乳房，每侧腹面各有一枚乳头。','分娩后，乳腺分泌乳汁供幼驹摄食。非泌乳状态的乳房贴近腹壁。','从下方查看两枚短乳头，再到内部观察各自所连的腺体和代表性乳管。']
  ];
  const parts=descriptions.map(([id,name,english,system,location,role,observe])=>({id,name,english,system,location,role,observe}));

  function build(T){
    const outer=new T.Group(),inner=new T.Group(),pi=Math.PI,tau=2*pi;
    const V=(x,y,z)=>new T.Vector3(x,y,z), C=x=>new T.Color(x);
    const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.max(0,Math.min(1,t)),fade=t=>{t=clamp(t);return t*t*(3-2*t);};
    const hash=(i,j,k)=>{const n=Math.sin(i*72.41+j*37.87+k*91.23)*43758.5453;return n-Math.floor(n);};
    function noise(x,y,z){
      const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=fade(x-i),b=fade(y-j),c=fade(z-k);
      const layer=l=>mix(mix(hash(i,j,l),hash(i+1,j,l),a),mix(hash(i,j+1,l),hash(i+1,j+1,l),a),b);
      return mix(layer(k),layer(k+1),c);
    }
    const material=(h,more={})=>new T.MeshStandardMaterial({color:h,roughness:.62,side:T.DoubleSide,...more});
    function mesh(parent,id,geo,mat){
      const m=new T.Mesh(geo,mat);m.name=id;m.userData.part=id;parent.add(m);return m;
    }
    function packet(){
      const xyz=[],indices=[],colors=[];
      function surface(n,m,fn,tint,reverse=false,omit=null){
        const start=xyz.length/3;
        for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
          const t=i/n,v=j/m,p=fn(t,v);xyz.push(p.x,p.y,p.z);
          if(tint){const c=tint(t,v,p);colors.push(c.r,c.g,c.b);}
          if(i<n&&j<m&&!(omit&&omit((i+.5)/n,(j+.5)/m))){const a=start+i*(m+1)+j,b=a+m+1;
            if(reverse)indices.push(a,b,a+1,a+1,b,b+1);else indices.push(a,a+1,b,a+1,b+1,b);}
        }
      }
      function draw(parent,id,h,options={}){
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(indices);
        if(colors.length)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        g.computeVertexNormals();g.computeBoundingSphere();return mesh(parent,id,g,material(h,{vertexColors:!!colors.length,...options}));
      }
      return {surface,draw};
    }
    const toVec=p=>Array.isArray(p)?V(...p):p.clone();
    function sweep(out,points,widths,opt={}){
      const {steps=Math.max(16,points.length*5),sides=14,tint=null,waves=null,lumen=0,omit=null}=opt;
      const path=new T.CatmullRomCurve3(points.map(toVec),false,'centripetal'),rings=[];
      let first=null;
      for(let i=0;i<=steps;i++){
        const t=i/steps,d=path.getTangent(t),ref=first||(Math.abs(d.z)<.85?V(0,0,1):V(0,1,0));
        const a=ref.clone().addScaledVector(d,-ref.dot(d)).normalize(),b=d.clone().cross(a).normalize();first=a;
        const f=t*(widths.length-1),j=Math.min(Math.floor(f),widths.length-2);
        const pair=k=>Array.isArray(widths[k])?widths[k]:[widths[k],widths[k]];
        const ra=pair(j),rb=pair(j+1),q=fade(f-j);
        rings.push({p:path.getPoint(t),a,b,w:mix(ra[0],rb[0],q),h:mix(ra[1],rb[1],q)});
      }
      function at(t,v,scale=1){
        const k=rings[Math.round(t*steps)],ang=tau*v,amount=scale*(waves?waves(t,ang):1);
        return k.p.clone().addScaledVector(k.a,Math.cos(ang)*k.w*amount).addScaledVector(k.b,Math.sin(ang)*k.h*amount);
      }
      out.surface(steps,sides,(t,v)=>at(t,v),tint,false,omit);
      if(lumen)out.surface(steps,sides,(t,v)=>at(t,v,lumen),tint,true,omit);
      for(const end of [0,1])out.surface(1,sides,(u,v)=>at(end,v,mix(lumen,1,end?1-u:u)),tint);
      path.wall=at;return path;
    }
    function egg(out,center,a,b,c,opt={}){
      const {n=18,m=26,shape=()=>1,tint}=opt,p=toVec(center),axes=[a,b,c].map(toVec);
      out.surface(n,m,(u,v)=>{const t=pi*u,s=Math.sin(t),f=shape(u,tau*v);
        return p.clone().addScaledVector(axes[0],s*Math.cos(tau*v)*f).addScaledVector(axes[1],Math.cos(t)*f).addScaledVector(axes[2],s*Math.sin(tau*v)*f);},tint);
    }
    function profile(rows,t){
      let j=0;while(j<rows.length-2&&t>rows[j+1][0])j++;
      const a=rows[j],b=rows[j+1],q=rows[Math.min(rows.length-1,j+2)],p=rows[Math.max(0,j-1)];
      const f=clamp((t-a[0])/(b[0]-a[0])),dx=b[0]-a[0];
      return a.slice(1).map((v,n)=>{const k=n+1;
        return (2*f**3-3*f*f+1)*v+(f**3-2*f*f+f)*(b[k]-p[k])*dx/(b[0]-p[0])
        +(-2*f**3+3*f*f)*b[k]+(f**3-f*f)*(q[k]-v)*dx/(q[0]-a[0]);});
    }
    // Fitted transverse sections of the barrel, upper neck and face. A single
    // surface-net skin joins the upper legs to the trunk without intersecting shells.
    // At each longitudinal station one transverse section spans from the
    // crest/withers to the throat/chest. The breast no longer ends in a small
    // independent lobe underneath a separate neck.
    const trunk=[[-1.52,1.235,.035,.045],[-1.438,1.18,.150,.133],[-1.315,1.045,.238,.153],
      [-1.235,1.003,.251,.172],[-1.16,.921,.300,.190],[-1.09,.811,.342,.213],[-1.01,.684,.406,.234],
      [-.922,.571,.491,.275],[-.835,.510,.542,.308],[-.740,.466,.579,.339],[-.634,.448,.592,.354],
      [-.53,.412,.576,.374],[-.40,.358,.556,.391],[-.29,.325,.529,.403],[.01,.297,.515,.421],
      [.36,.32,.492,.410],[.64,.381,.439,.357],[.86,.434,.468,.380],[1.08,.431,.467,.384],
      [1.25,.40,.391,.308],[1.385,.38,.230,.197],[1.435,.37,.035,.034]];
    const face=[[-2.098,.683,.009,.012],[-2.081,.680,.069,.079],[-2.04,.683,.123,.131],[-1.964,.708,.151,.146],
      [-1.90,.751,.143,.135],[-1.834,.811,.141,.128],[-1.739,.879,.166,.145],[-1.635,.942,.206,.169],
      [-1.539,.983,.255,.191],[-1.451,1.003,.269,.179],[-1.378,1.035,.228,.154],
      [-1.316,1.10,.155,.128],[-1.255,1.129,.057,.069]];
    const smoothMin=(a,b,r)=>{const h=Math.max(r-Math.abs(a-b),0)/r;return Math.min(a,b)-h*h*r*.25;};
    // Each limb section gives height, fore/aft centre and radii and half track.
    const fore=[[-1.162,-.951,.052,.057,.263],[-1.105,-.919,.061,.057,.262],[-1.064,-.882,.056,.052,.262],[-1.010,-.849,.077,.063,.261],
      [-.964,-.835,.060,.053,.261],[-.909,-.838,.051,.043,.26],[-.77,-.837,.052,.042,.261],[-.656,-.842,.064,.052,.260],[-.616,-.836,.078,.057,.260],[-.548,-.806,.064,.054,.257],
      [-.404,-.755,.087,.069,.251],[-.238,-.682,.116,.087,.244],[-.101,-.674,.148,.096,.234],[.105,-.78,.158,.103,.216],
      [.331,-.830,.17,.112,.203],[.545,-.744,.179,.124,.182],[.726,-.635,.105,.088,.166],[.823,-.629,.036,.030,.147],[.842,-.625,.008,.008,.131]];
    const hind=[[-1.163,.864,.055,.056,.272],[-1.110,.915,.061,.056,.272],[-1.069,.956,.057,.052,.272],[-1.016,.981,.079,.063,.270],
      [-.960,.990,.058,.052,.269],[-.918,.993,.052,.044,.268],[-.74,1.023,.052,.045,.272],[-.601,1.075,.077,.057,.27],[-.515,1.098,.086,.065,.269],
      [-.411,1.010,.095,.078,.261],[-.27,.882,.122,.089,.250],[-.123,.785,.156,.109,.247],[.004,.802,.188,.125,.256],
      [.17,.927,.232,.142,.255],[.323,1.021,.253,.151,.245],[.530,1.037,.235,.156,.220],[.714,1.018,.164,.113,.207],
      [.802,1.020,.075,.050,.154],[.837,1.008,.012,.012,.103]];
    const step=.023,origin=[-2.13,-1.21,-.515],nx=158,ny=117,nz=46,slab=nx*ny;
    const length=nx*ny*nz,fields=new Float32Array(length),zones=new Uint8Array(length),cells=new Int32Array(length).fill(-1);
    const xProfiles=Array.from({length:nx},(_,i)=>{
      const x=origin[0]+i*step;
      return [trunk,face].map(rows=>[...profile(rows,x),Math.max(0,rows[0][0]-x,x-rows.at(-1)[0])]);});
    const yProfiles=Array.from({length:ny},(_,j)=>{
      const y=origin[1]+j*step;
      return [fore,hind].map(rows=>[...profile(rows,y),Math.max(0,rows[0][0]-y,y-rows.at(-1)[0])]);});
    const coreAt=(row,y,z)=>{
      const [cy,h,w,out]=row;
      return Math.max((Math.hypot((y-cy)/h,z/w)-1)*Math.min(h,w),out>0?out:-10);
    };
    const legAt=(row,x,y,z,front)=>{
      const [cx,w,h,spread,out]=row,side=Math.sign(z)||1;
      const offset=(front?.123:.131)*side*fade((.17-y)/1.12);
      const along=(x-cx-offset)/w,across=(Math.abs(z)-spread)/h;
      let d=(Math.hypot(along,across)-1)*Math.min(h,w);
      // In section the cannon has a flat anterior face and narrower flexor
      // tendons behind it, separated from the shaft by a shallow side groove.
      if(y<-.50&&y> -1.06){
        const length=fade((y+1.055)/.12)*fade((-.51-y)/.12);
        const cleft=Math.exp(-(((along-.42)/.20)**2)),back=Math.exp(-(((along-.77)/.31)**2));
        d+=length*(.008*cleft-.008*back)*fade((Math.abs(across)-.30)/.53);
      }
      return Math.max(d,out>0?out:-10);
    };
    const muscle=new Float32Array(nx*ny);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=origin[0]+i*step,y=origin[1]+j*step;
      const ridge=(xc,yc,xr,yr,slope)=>Math.exp(-(((x-xc)/xr)**2+((y-yc-slope*(x-xc))/yr)**2));
      muscle[i+j*nx]=.036*ridge(-.745,.45,.34,.145,1.47)-.015*ridge(-.67,.36,.32,.087,1.51)
        +.042*ridge(.99,.32,.37,.164,.96)-.019*ridge(.93,.18,.30,.085,.91)
        +.030*ridge(-.68,.06,.25,.16,-.89)-.018*ridge(.50,.41,.17,.25,-.30)
        +.049*ridge(-1.12,.871,.31,.112,-.87)-.021*ridge(-1.108,.729,.25,.057,-.76)
        +.029*ridge(-1.132,.676,.26,.072,-1.01)
        +.016*ridge(-1.481,.856,.113,.121,.57)-.019*ridge(-1.354,.915,.065,.12,.72)
        +.029*ridge(-1.648,.956,.158,.033,.74)
        -.014*ridge(-1.712,.94,.146,.044,.65)
        +.025*ridge(-1.541,1.136,.087,.050,.20)
        +.025*ridge(-1.555,1.063,.090,.049,.23)
        -.007*ridge(-1.524,1.095,.060,.026,.16)
        -.014*ridge(-1.432,1.127,.055,.055,.21);
    }
    for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=origin[0]+i*step,y=origin[1]+j*step,z=origin[2]+k*step,rows=xProfiles[i],leg=yProfiles[j];
      // The narrow withers belong to the axial ridge. Adding equal bulk over
      // the whole barrel would obscure the slope on either side of the scapula.
      const lift=.046*Math.exp(-(((x+.651)/.31)**2+(z/.144)**2))*fade((y-.67)/.27);
      const b=coreAt(rows[0],y-lift,z);
      const channel=.037*Math.exp(-(((x+1.50)/.154)**2+(z/.057)**2))*fade((.93-y)/.14);
      const facePlane=Math.exp(-(((x+1.776)/.20)**2+((y-.986-.70*(x+1.776))/.09)**2));
      // Flatten the nasal plane and forehead without widening the jaw below it.
      const brow=fade((y-.972-.66*(x+1.75))/.074)*fade((x+1.995)/.24)*fade((-1.298-x)/.14);
      const h=coreAt(rows[1],y-channel,z*(1-.22*brow+.022*facePlane));
      const f=legAt(leg[0],x,y,z,true),a=legAt(leg[1],x,y,z,false),l=Math.min(f,a);
      const jawAngle=Math.exp(-(((x+1.35)/.12)**2+((y-.86)/.15)**2));
      const axial=smoothMin(b,h,.117-.061*jawAngle),idx=i+j*nx+k*slab;
      const breast=.032*Math.exp(-(((x+.872)/.155)**2+((y-.181)/.274)**2+(z/.18)**2));
      fields[idx]=smoothMin(axial-breast,l,.082+.053*fade((y+.15)/.41)*fade((-x-.21)/.45))
        -muscle[i+j*nx]*fade((Math.abs(z)-.065)/.177);
      zones[idx]=h<b+.009?1:(l<axial-.006?2:0);
    }
    const skinPos=[],skinIndex=[[],[],[]],skinColor=[];
    const corner=[0,1,nx,nx+1,slab,slab+1,slab+nx,slab+nx+1];
    const edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
    const bay=C(0x79422e),cherry=C(0x90482f),bronze=C(0xb0784c),brown=C(0x4e352b),black=C(0x2d2928);
    function coatTint(x,y,z,zone){
      const q=noise(4*x+17,5*y+2,5*z+8),grain=noise(22*x+12,19*y,18*z);
      const warm=bay.clone().lerp(cherry,.13+.36*q).lerp(bronze,.34*q+.16*fade((.36-y)/.98));
      warm.lerp(brown,.24*fade((y-.53)/.38)+.17*(1-q));
      const flank=Math.exp(-(((x-.58)/.32)**2+((y-.16)/.27)**2));
      warm.lerp(bronze,.37*flank).lerp(brown,.22*fade((y-.55)/.40));
      warm.lerp(black,.97*fade((-.08-y+.040*Math.sin(18*z+4*x))/.57));
      if(zone===1){
        const muzzle=fade((-1.895-x+.018*q+.024*Math.sin(y*29))/.168);
        const cheek=Math.exp(-(((x+1.536)/.113)**2+((y-1.098)/.072)**2));
        warm.lerp(brown,.41*fade((-1.775-x)/.27)).lerp(C(0x382c28),.85*muzzle+.12*grain*muzzle)
          .lerp(C(0x38251e),.81*cheek).lerp(bronze,.23*fade((q-.6)*3)*cheek);
        const star=Math.hypot((x+1.696+.004*Math.sin(z*121))/.045,(y-1.078)/.062,z/(.037+.012*fade((x+1.7)/.03)));
        if(star<1.43)warm.lerp(C(0xe9daca),.91*(1-fade((star-.51+.55*(noise(x*121,y*77,z*56)-.46))/.48)));
      }
      return warm.multiplyScalar(.92+.13*grain);
    }
    for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
      const cell=i+j*nx+k*slab,inside=fields[cell]<0;
      if(corner.every(v=>(fields[cell+v]<0)===inside))continue;
      let x=0,y=0,z=0,tally=0;
      for(const [a,b] of edges){
        const fa=fields[cell+corner[a]],fb=fields[cell+corner[b]];if((fa<0)===(fb<0))continue;
        const t=fa/(fa-fb);x+=mix(a&1,b&1,t);y+=mix((a>>1)&1,(b>>1)&1,t);z+=mix((a>>2)&1,(b>>2)&1,t);tally++;
      }
      x=origin[0]+step*(i+x/tally);y=origin[1]+step*(j+y/tally);z=origin[2]+step*(k+z/tally);
      cells[cell]=skinPos.length/3;skinPos.push(x,y,z);
      const c=coatTint(x,y,z,zones[cell]);skinColor.push(c.r,c.g,c.b);
    }
    function quad(list,a,b,c,d,flip){
      if(a<0||b<0||c<0||d<0)return;
      if(flip)list.push(a,c,b,a,d,c);else list.push(a,b,c,a,c,d);
    }
    for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
      const idx=i+j*nx+k*slab,negative=fields[idx]<0,list=skinIndex[zones[idx]];
      if(negative!==(fields[idx+1]<0))quad(list,cells[idx],cells[idx-nx],cells[idx-nx-slab],cells[idx-slab],!negative);
      if(negative!==(fields[idx+nx]<0))quad(list,cells[idx],cells[idx-slab],cells[idx-slab-1],cells[idx-1],!negative);
      if(negative!==(fields[idx+slab]<0))quad(list,cells[idx],cells[idx-1],cells[idx-1-nx],cells[idx-nx],!negative);
    }
    const uniform=new T.BufferGeometry();uniform.setAttribute('position',new T.Float32BufferAttribute(skinPos,3));uniform.setIndex(skinIndex.flat());
    uniform.computeVertexNormals();const normals=uniform.getAttribute('normal');
    // A seamless monochrome coat tile adds short guard hairs close up. The
    // anatomical pigmentation remains in world space on the continuous skin.
    const texSize=256,grain=new Uint8Array(texSize*texSize);
    const shortHair=window.AtlasCowHair;
    for(let y=0;y<texSize;y++)for(let x=0;x<texSize;x++){
      const yy=(y+Math.round(7*Math.sin(tau*x/texSize)))&255;
      const detail=shortHair?shortHair[yy*texSize+x]-128:0;
      grain[y*texSize+x]=Math.min(252,Math.max(155,224+detail*.49+12*(hash(x,y,8)-.5)));
    }
    for(let j=0;j<5100;j++){
      const x=Math.floor(hash(j,1,0)*texSize),y=Math.floor(hash(j,2,0)*texSize),len=2+Math.floor(8*hash(j,3,0));
      const slope=.16+hash(j,4,0)*.35, change=hash(j,5,0)>.52?-1:1;
      for(let k=0;k<len;k++){
        const idx=((y+Math.floor(k*slope))%texSize)*texSize+((x+k)%texSize);
        grain[idx]=Math.max(150,Math.min(254,grain[idx]+change*(3+5*Math.sin(pi*k/len))));
      }
    }
    const pixels=new Uint8Array(4*grain.length);
    for(let i=0;i<grain.length;i++)pixels.set([grain[i],grain[i],grain[i],255],i*4);
    const coatMap=new T.DataTexture(pixels,texSize,texSize,T.RGBAFormat);
    coatMap.wrapS=coatMap.wrapT=T.RepeatWrapping;coatMap.generateMipmaps=true;coatMap.magFilter=T.LinearFilter;
    coatMap.minFilter=T.LinearMipmapLinearFilter;coatMap.anisotropy=4;coatMap.needsUpdate=true;
    // Slide the grain around the neck, bend it over the shoulder and let it
    // descend on each limb. The same map is evaluated on either side of a
    // part boundary and on the dense lip retessellation.
    function hairUV(x,y,z){
      const leg=fade((-y+.080)/.37),neck=fade((-x-.62)/.60);
      const turn=.32*Math.exp(-(((x+.72)/.35)**2+((y-.37)/.57)**2));
      const along=x*.98+(neck*.22-.08)*y+.034*Math.sin(x*4+y);
      const across=y+.28*Math.abs(z)+.24*x+neck*.51*x-turn;
      const face=fade((-1.198-x)/.34)*fade((y-.46)/.24);
      const track=.79*x+.63*y,side=.65*x-.76*y;
      const cross=side+.93*Math.abs(z)+.038*Math.sin(10*track+5*z*z);
      return [mix(mix(along,y+.33*x,leg)*1.87,track*3.85,face),
        mix(mix(across,x+.40*Math.abs(z),leg)*2.40,cross*4.1+.021*Math.sin(32*track),face)];
    }
    // Subdivide just the rostral skin. Interpolating tangent planes preserves
    // the rounded muzzle, while the crease continues as one surface across
    // the front and down both cheeks. No line or nostril is laid above it.
    function sculptMuzzle(pos,norm,faces){
      const pOut=[],cOut=[],uvOut=[],index=[],reference=[],seam=new Map(),corner=[],nn=[];
      function vertex(i,j,n){
        const w=[1-(i+j)/n,i/n,j/n],p=V(0,0,0),normal=V(0,0,0);
        for(let k=0;k<3;k++){p.addScaledVector(corner[k],w[k]);normal.addScaledVector(nn[k],w[k]);}
        const key=[p.x,p.y,p.z].map(a=>Math.round(a*1e7)).join(',');
        if(seam.has(key))return seam.get(key);
        normal.normalize();let dx=0,dy=0,dz=0;
        const local=fade((-1.767-p.x)/.023);
        for(let k=0;k<3;k++){
          const dist=p.clone().sub(corner[k]).dot(nn[k])*w[k]*.70*local;
          dx+=nn[k].x*dist;dy+=nn[k].y*dist;dz+=nn[k].z*dist;
        }
        p.sub(V(dx,dy,dz));
        const x=p.x,y=p.y,z=p.z,rostral=fade((-1.790-x)/.055);
        const progress=clamp((x+2.09)/.30),seamY=.648-.013*Math.sin(pi*progress)+.067*progress**1.7;
        const d=y-seamY,width=.0050-.0015*progress,dip=Math.exp(-((d/width)**2));
        const frontal=fade((-1.976-x)/.091),philtrum=Math.exp(-((z/.016)**2+((d-.036)/.036)**2))*frontal;
        const nostrilU=(x+2.017)/.060,nostrilV=(y-.745-.455*(x+2.017)+.008*nostrilU**2)/(.039*(1-.24*Math.max(-1,Math.min(1,nostrilU))));
        const r=Math.hypot(nostrilU,nostrilV),side=fade((Math.abs(z)-.028)/.044),opening=side*(1-fade((r-.39)/.60));
        const rim=side*Math.exp(-(((r-1.018)/.240)**2))*(.36+.64*fade((nostrilV+.63)/1.12));
        const lipPad=.010*Math.exp(-(((d-.027)/.024)**2))+.007*Math.exp(-(((d+.032)/.028)**2));
        const alarFold=side*Math.exp(-(((nostrilV+.30-.25*nostrilU)/.29)**2+((nostrilU-.58)/.56)**2));
        p.addScaledVector(normal,rostral*(lipPad-.006*dip-.006*philtrum)+.008*rim-.026*opening+.006*alarFold);
        const c=coatTint(x,y,z,1).lerp(C(0x554137),rostral*.46*Math.exp(-(((d+.005)/.065)**2)));
        c.lerp(C(0x30221e),.79*rostral*Math.exp(-((d/(width*.93))**2)));
        c.lerp(C(0x674a3d),.20*philtrum).lerp(C(0x413433),.42*rim)
          .lerp(C(0x100c0a),.99*side*(1-fade((r-.61)/.38))).lerp(C(0x67423a),.22*alarFold);
        const idx=pOut.length/3;pOut.push(p.x,p.y,p.z);cOut.push(c.r,c.g,c.b);uvOut.push(...hairUV(x,y,z));
        reference.push(normal.x,normal.y,normal.z,local);seam.set(key,idx);return idx;
      }
      for(let f=0;f<faces.length;f+=3){
        for(let k=0;k<3;k++){const id=faces[f+k];corner[k]=V(...pos.slice(3*id,3*id+3));nn[k]=V(...norm.slice(3*id,3*id+3));}
        const n=corner.some(p=>p.x< -1.763)?6:corner.some(p=>p.x< -1.445&&p.y>1.00)?3:1,rows=[];
        for(let i=0;i<=n;i++){
          const row=[];for(let j=0;j<=n-i;j++)row.push(vertex(i,j,n));rows.push(row);
        }
        for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
          index.push(rows[i][j],rows[i+1][j],rows[i][j+1]);
          if(j<n-i-1)index.push(rows[i+1][j],rows[i+1][j+1],rows[i][j+1]);
        }
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pOut,3));
      g.setAttribute('color',new T.Float32BufferAttribute(cOut,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvOut,2));
      g.setIndex(index);g.computeVertexNormals();
      const ns=g.attributes.normal,n=V(0,0,0),original=V(0,0,0);
      for(let i=0;i<ns.count;i++){
        const at=4*i,t=reference[at+3];if(t===1)continue;
        original.fromArray(reference,at);n.fromBufferAttribute(ns,i).lerp(original,1-t).normalize();ns.setXYZ(i,n.x,n.y,n.z);
      }
      return g;
    }
    let faceSkin;
    for(let tag=0;tag<3;tag++){
      const positions=[],colors=[],normal=[],uv=[],idx=[],cache=new Map();
      for(const source of skinIndex[tag]){
        if(!cache.has(source)){
          cache.set(source,positions.length/3);const v=source*3;
          positions.push(skinPos[v],skinPos[v+1],skinPos[v+2]);colors.push(skinColor[v],skinColor[v+1],skinColor[v+2]);
          normal.push(normals.getX(source),normals.getY(source),normals.getZ(source));
          const x=skinPos[v],y=skinPos[v+1],z=skinPos[v+2];uv.push(...hairUV(x,y,z));
        }
        idx.push(cache.get(source));
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      const geo=tag===1?sculptMuzzle(positions,normal,idx):g;if(geo!==g)g.dispose();
      const piece=mesh(outer,['coat','head','legs'][tag],geo,material(0xffffff,{vertexColors:true,roughness:.73,roughnessMap:coatMap,map:coatMap,bumpMap:coatMap,bumpScale:.0013}));if(tag===1)faceSkin=piece;
    }
    uniform.dispose();
    function sideAt(x,y,side){
      let w=0;
      for(const rows of [face,trunk]){
        if(x<rows[0][0]||x>rows.at(-1)[0])continue;
        const [cy,h,r]=profile(rows,x);w=Math.max(w,r*Math.sqrt(Math.max(0,1-((y-cy)/h)**2)));
      }
      return V(x,y,side*w);
    }
    function topAt(x){
      let high=-2;for(const rows of [face,trunk])if(x>=rows[0][0]&&x<=rows.at(-1)[0]){
        const [cy,r]=profile(rows,x);high=Math.max(high,cy+r);
      }return high;
    }
    const eyes=packet(),lids=packet(),lashes=packet(),whiskers=packet();
    const ears=packet(),earInside=packet(),hooves=packet(),soles=packet(),frogs=packet(),heel=packet(),legLines=packet();
    for(const s of [-1,1]){
      const ex=-1.531,ey=1.095,depth=window.ungulateOrbitDepth(T,faceSkin,ex,ey,.082,.074,s,0);
      // The palpebral opening lies between the brow and facial crest. Both
      // lids meet the same curved corneal edge and roll back into the orbit.
      const eyePoint=(u,v)=>{
        const t=2*u-1,x=ex+.046*t,arc=Math.sin(pi*u)**.68;
        const y=ey+.006*t+arc*(v*.046-.019);
        const relief=arc*(.004+.016*Math.sin(pi*v))+.0016;
        return V(x,y,depth(x,y)+s*relief);
      };
      eyes.surface(76,42,eyePoint,(u,v,p)=>{
        const dx=(p.x-ex+.003)/.034,dy=(p.y-ey-.002)/.030,r=Math.hypot(dx,dy);
        const iris=C(0x281510).lerp(C(0x844928),.27+.13*Math.sin(49*Math.atan2(dy,dx)+r*15)-.17*dy);
        iris.lerp(C(0x170f10),fade((r-.74)/.21));
        const pupil=(Math.abs(dx/.74)**3+Math.abs(dy/.34)**3)**(1/3);
        iris.lerp(C(0x09090b),1-fade((pupil-.84)/.18));
        iris.multiplyScalar(.55+.45*Math.sin(pi*v)**.45);
        return iris.lerp(C(0xfff8df),.92*(1-fade((Math.hypot((dx+.36)/.111,(dy-.34)/.091)-.16)/.90)));
      });
      for(const sign of [-1,1]){
        function lidPoint(u,v){
          const p=eyePoint(u,sign>0?1:0),arc=Math.sin(pi*u)**.55;
          p.x+=.017*(2*u-1)*v;
          p.y+=sign*(sign>0?.028:.021)*arc*v;
          const margin=(.002+.004*arc)*(1-v)+.006*arc*Math.sin(pi*v*1.5)*Math.exp(-v*1.3);
          p.z=depth(p.x,p.y)+s*(margin-.0025*v*v);
          return p;
        }
        lids.surface(68,16,lidPoint,(u,v,p)=>{
          const crease=Math.exp(-(((v-.54)/.13)**2));
          return C(0x1e1411).lerp(C(0x543329),.68*Math.sin(pi*v))
            .lerp(coatTint(p.x,p.y,p.z,1),fade((v-.40)/.51)).multiplyScalar(1-.32*crease);
        });
        for(let j=0;j<(sign>0?32:13);j++){
          const u=.095+.81*(j+.65*hash(j,11,1))/(sign>0?32:13);
          const p=lidPoint(u,.09),len=(sign>0?.011:.006)*(.60+.73*hash(j,s,8))*Math.sin(pi*u);
          const tip=p.clone().add(V(len*(u-.36),-len*(sign>0?.5:1),s*len));
          sweep(lashes,[p,p.clone().lerp(tip,.54).add(V(0,.002,0)),tip],[.00078,.00044,.00004],{steps:5,sides:4});
        }
      }
      for(let k=0;k<9;k++){
        const x=-2.025+.142*hash(k,s,1),y=.632+.052*hash(s,k,2),p=sideAt(x,y,s);
        sweep(whiskers,[p.clone().add(V(0,0,-s*.003)),p.clone().add(V(-.006,-.003,s*.012)),p.clone().add(V(-.014,-.011,s*(.017+.016*hash(s,k,3))))],
          [.00048,.00033,.00012],{steps:5,sides:4});
      }
      const earBase=V(-1.418,1.209,s*.094),earTip=V(-1.429+.036*s,1.496+s*.009,s*.144);
      const forward=V(-.90,0,s*.44).normalize(),cross=V(s*.44,0,.90).normalize();
      function earPoint(t,v,front){
        const w=.038*(1-t)+.043*Math.sin(pi*t)**.81,thick=.036*Math.sin(pi*t)**.64;
        const p=earBase.clone().lerp(earTip,t).addScaledVector(forward,.021*Math.sin(pi*t)-.013*t*t);
        p.z+=s*.008*Math.sin(pi*t);
        const lateral=2*v-1,arch=Math.cos(lateral*pi/2);
        return p.addScaledVector(cross,lateral*w).addScaledVector(forward,
          (front?-.011*arch+.023*lateral*lateral:-.010-thick*arch)*Math.sin(pi*t)+.014*lateral*s*(1-t));
      }
      ears.surface(32,18,(u,v)=>earPoint(u,v,false),(u,v,p)=>coatTint(p.x,p.y,p.z,1).lerp(black,.36+.48*u));
      earInside.surface(54,27,(u,v)=>earPoint(u,v,true),(u,v,p)=>C(0x2c211e)
        .lerp(C(0xb4836c),(.35+.41*noise(p.x*98,p.y*107,p.z*101))*Math.sin(pi*u)*Math.sin(pi*v)**.6));
      for(let j=0;j<74;j++){
        const t=.18+.72*hash(j,s,3),v=j%2?.07:.93,k=hash(j,8,s);
        const start=earPoint(t,v,true),end=earPoint(t-.041+.073*k,v+(v<.5?1:-1)*(.04+.165*k),true).addScaledVector(forward,.008+.006*k);
        sweep(earInside,[start,start.clone().lerp(end,.45).addScaledVector(forward,.003),end],[.0013,.001,.0001],
          {steps:5,sides:4,tint:(u)=>C(0x483329).lerp(C(0xa88662),k*.38+.20*u)});
      }
      for(const v of [0,1])sweep(ears,Array.from({length:12},(_,k)=>earPoint(k/11,v,true)),[.006,.010,.009,.006,.001],
        {steps:28,sides:8,tint:(u,v,p)=>coatTint(p.x,p.y,p.z,1).lerp(black,.35+.45*u)});
      for(const front of [true,false]){
        const track=front?.262:.272,shift=(front?.123:.131)*s,baseX=(front?-.943:.875)+shift,baseZ=s*track;
        const footprint=(u,a)=>{
          const ca=Math.cos(a),sa=Math.sin(a),heelward=(1+ca)*.5,outer=1-u;
          const coronary=.0028*Math.exp(-(((u-.92)/.081)**2));
          const length=(front?.139:.132)-.043*u+coronary;
          const width=(front?.093:.085)-.020*u+coronary;
          const x=baseX+.044*u+length*Math.sign(ca)*Math.abs(ca)**.91-.027*outer*Math.max(0,ca)**2;
          const z=baseZ+width*sa*(1+.14*ca-.21*Math.max(0,ca)**3);
          const y=-1.245+(.136-.046*heelward+.009*sa*sa)*u+.0025*outer*Math.max(0,ca)**4;
          return V(x,y,z);};
        hooves.surface(36,76,(u,v)=>footprint(u,v*tau),(u,v)=>{
          const growth=Math.sin(21*u+.83*Math.sin(tau*v)),horn=Math.sin(43*tau*v+u*2+.75*Math.sin(15*tau*v));
          return C(0x3b3530).lerp(C(0x776a5c),.22+.038*horn+.014*growth+.08*u);
        });
        soles.surface(7,40,(u,v)=>{const p=footprint(0,tau*v);return V(mix(baseX,p.x,u),-1.244+.013*(1-u),mix(baseZ,p.z,u));});
        for(const side of [-1,1])sweep(frogs,[[baseX-.053,-1.242,baseZ],[baseX+.011,-1.241,baseZ+side*.018],
          [baseX+.082,-1.241,baseZ+side*.031]],[[.002,.002],[.018,.003],[.008,.003]],{steps:15,sides:8});
        const rows=front?fore:hind;
        function coronet(u,a){
          const ca=Math.cos(a),sa=Math.sin(a),root=footprint(1,a),endY=-1.057-.014*ca,y=mix(root.y,endY,u);
          const [xc,rx,rz,spread]=profile(rows,y),center=V(xc+shift*fade((.17-y)/1.12),y,s*spread);
          const end=skinCross(center,center.clone().add(V(rx*ca*1.63,0,rz*sa*1.63)));
          const bulb=.010*Math.sin(pi*u)*Math.max(0,ca)*Math.abs(sa)*2+.0012*Math.sin(pi*u)-.0025*fade((u-.61)/.39);
          return V(mix(root.x,end.x,u)+ca*bulb,y,mix(root.z,end.z,u)+sa*bulb);
        }
        heel.surface(15,68,(u,v)=>coronet(u,tau*v),(u,v,p)=>{
          const c=coatTint(p.x,p.y,p.z,2);
          return C(0x3d352e).lerp(c,fade((u+.12)/.67));
        });
        for(let j=0;j<74;j++){
          const a=tau*(j+.63*hash(j,s,4))/74,at=.28+.48*hash(j,s,2),p=coronet(at,a);
          const near=coronet(Math.max(0,at-.14),a),fall=.005+.009*hash(j,s,7);
          const tip=near.clone().add(V(.003,-fall,.001*Math.sin(a)));
          sweep(legLines,[p,near,tip],[.00065,.00059,.00013],{steps:4,sides:4});
        }
      }
    }
    eyes.draw(outer,'eyes',0xffffff,{roughness:.33,envMapIntensity:.13});lids.draw(outer,'eyes',0xffffff,{roughness:.78});
    lashes.draw(outer,'eyes',0x2e1f1b,{roughness:.84});
    whiskers.draw(outer,'head',0x55473b).userData.closedOnly=true;
    ears.draw(outer,'ears',0xffffff);earInside.draw(outer,'ears',0xffffff);
    hooves.draw(outer,'hooves',0xffffff,{roughness:.73});soles.draw(outer,'hooves',0x887a63);
    frogs.draw(outer,'hooves',0x574f41);
    const coronary=heel.draw(outer,'hooves',0xffffff,{roughness:.73,roughnessMap:coatMap,map:coatMap,bumpMap:coatMap,bumpScale:.0013});
    const crownPositions=coronary.geometry.attributes.position,crownUV=[];
    for(let i=0;i<crownPositions.count;i++)crownUV.push(...hairUV(crownPositions.getX(i),crownPositions.getY(i),crownPositions.getZ(i)));
    coronary.geometry.setAttribute('uv',new T.Float32BufferAttribute(crownUV,2));
    legLines.draw(outer,'legs',0x3c352e);
    // The mane hangs down one side of the crest. Each lock is a closed flattened
    // sweep with tapered tips, and the tail has a fleshy dock beneath its long hair.
    const mane=packet(),tail=packet(),forelock=packet(),hairline=packet();
    const strandTint=(u,v,p)=>C(0x201e1c).lerp(C(0x59473c),.09+.31*noise(22*p.x,18*p.y,23*p.z)+.15*u);
    function fieldAt(x,y,z){
      const a=(x-origin[0])/step,b=(y-origin[1])/step,c=(z-origin[2])/step;
      const i=Math.floor(a),j=Math.floor(b),k=Math.floor(c);
      if(i<0||i>=nx-1||j<0||j>=ny-1||k<0||k>=nz-1)return step;
      const base=i+j*nx+k*slab;
      const slice=n=>mix(mix(fields[n],fields[n+1],a-i),mix(fields[n+nx],fields[n+nx+1],a-i),b-j);
      return mix(slice(base),slice(base+slab),c-k);
    }
    function skinCross(inside,outside){
      for(let i=0;i<13;i++){
        const mid=inside.clone().lerp(outside,.5);
        if(fieldAt(mid.x,mid.y,mid.z)<0)inside=mid;else outside=mid;
      }
      return inside.clone().lerp(outside,.5);
    }
    function manePoint(t,u,variation){
      const root=mix(-1.410,-.515,t),wave=Math.sin(12*t+.8*Math.sin(23*t));
      const clump=Math.sin(25*t+.81*Math.sin(9*t))*.5+.5;
      const x=root+(.079+.061*t+.067*variation)*u**1.32+.036*wave*u*u+.013*clump*Math.sin(1.4*pi*u);
      const depth=(.077+.164*Math.sin(pi*t)**.57+.094*variation+.056*clump+.031*wave)*u**1.22;
      const est=topAt(x),crest=skinCross(V(x,est-.16,0),V(x,est+.13,0)).y;
      const y=crest+.003-depth+.014*Math.sin(pi*u)*wave;
      const h=Math.min(y,crest-.001);
      const z=skinCross(V(x,h,0),V(x,h,.49)).z+.004+(.008+.014*clump)*Math.sin(pi*u);
      const taper=fade(t/.112);
      return V(x,y-.026*(1-taper),z*mix(.31,1,taper)*fade(u/.105));
    }
    // Separate tapered locks also at the crest. A broad backing sheet shows
    // its straight edge when looking from the poll towards the withers.
    for(let j=0;j<224;j++){
      const t=(j+.84*hash(j,1,1))/224,g=hash(j,2,4),fine=j%3===0;
      const points=Array.from({length:13},(_,i)=>{
        const u=i/12,p=manePoint(t,u,g);
        p.x+=.014*(g-.45)*Math.sin(5*u+9*t);
        p.y+=.009*Math.sin(6*u+9*t+3*g)*Math.sin(pi*u)-.016*(1-fade(u/.17));
        p.z+=(.039*(g-.46)+.014*Math.sin(57*t))*(1-fade(u/.35));
        return p;
      });
      const widths=fine?[[.002,.002],[.003,.003],[.002,.002],[.0003,.0003]]:
        [[.005,.006],[.009,.008],[.009,.006],[.004,.003],[.0004,.0004]];
      sweep(mane,points,widths,{steps:20,sides:6,tint:strandTint});
      if(j%4===0){
        const fly=points.slice(3).map((p,i)=>p.clone().add(V(.012*Math.sin(i*.56+g)*i/7,0,(.003+.012*g)*Math.sin(pi*i/6))));
        sweep(hairline,fly,[.0013,.0015,.0009,.00016],{steps:15,sides:4});
      }
    }
    // Trace each lock along the dorsal skin instead of interpolating a
    // chord through the curved forehead. The tapered tips sweep to one side.
    for(let j=0;j<126;j++){
      const a=2*(j+.5)/126-1,k=hash(j,1,7),q=hash(j,8,4),fine=j%3!==0;
      const end=-1.683+.063*a*a+.067*(k-.5)+.029*Math.sin(6*a);
      const points=Array.from({length:16},(_,i)=>{
        const u=i/15,x=mix(-1.393-.034*q,end,u);
        const z=(.043+.031*Math.sin(u*pi))*a+.059*u*u+.018*Math.sin(pi*u*1.33-.72*a)
          +.020*(q-.5)+.008*Math.sin(8*u+7*a)+.028*u*u*Math.sin(8*a);
        const y=skinCross(V(x,topAt(x)-.124,z),V(x,topAt(x)+.16,z)).y;
        const lift=.006+.012*q+.017*Math.sin(pi*u)+.009*k*Math.sin(5*u+2*a)-.027*(1-fade(u/.17));
        return V(x,y+lift,z);
      });
      const radius=fine?.00185:.0067;
      sweep(forelock,points,[radius*.6,radius,radius*.79,radius*.46,.00013],
        {steps:26,sides:fine?4:6,tint:(u,v,p)=>strandTint(u,v,p).multiplyScalar(.48+.57*k)});
    }
    const dock=[[1.211,.707,0],[1.354,.681,.003],[1.436,.545,.022],[1.473,.337,.042],[1.505,.132,.077]];
    sweep(tail,dock,[[.060,.069],[.089,.101],[.076,.08],[.057,.065],[.024,.027]],{steps:35,sides:16,tint:strandTint});
    function tailCenter(t){
      return V(1.302+.254*Math.sin(1.82*t)+.091*t*t,.714-1.529*t+.045*Math.sin(4*t),.035+.146*t*t+.046*Math.sin(4.5*t));}
    sweep(tail,Array.from({length:11},(_,i)=>tailCenter(i*.089)),
      [[.054,.055],[.094,.091],[.112,.109],[.105,.104],[.084,.086],[.060,.066],[.030,.032],[.005,.006]],{steps:43,sides:24,tint:strandTint});
    const ribbons=131;
    for(let j=0;j<ribbons;j++){
      const a=tau*j*.61803399,r=Math.sqrt((j+.5)/ribbons),len=.78+.22*hash(j,4,8),phase=hash(j,5,2)*tau;
      const points=Array.from({length:10},(_,i)=>{
        const t=i/9*len,p=tailCenter(t),wv=.041+.103*Math.sin(pi*t)**.75+.043*t,drift=.040*t*Math.sin(6*t+phase)+.033*t*t*Math.sin(phase);
        return p.add(V((r*Math.cos(a)*wv+drift)*Math.min(1,.22+t*6),-.028*r*Math.cos(a),
          (wv*r*Math.sin(a)+drift)*Math.min(1,.32+t*6)));});
      sweep(tail,points,[[.013,.013],[.021,.019],[.019,.018],[.016,.013],[.011,.009],[.0005,.0005]],{steps:34,sides:7,tint:strandTint});
      if(j%2===0)sweep(hairline,points,[.002,.0045,.0035,.0017,.0003],{steps:29,sides:5});
    }
    mane.draw(outer,'hair',0xffffff,{roughness:.56});forelock.draw(outer,'hair',0xffffff,{roughness:.58});
    tail.draw(outer,'hair',0xffffff,{roughness:.58});hairline.draw(outer,'hair',0x4b4036,{roughness:.66});
    const bone=packet(),brain=packet(),air=packet(),rings=packet(),pouches=packet(),pouchGuides=packet();
    const lung=packet(),heart=packet(),arteries=packet(),veins=packet(),diaphragm=packet();
    // Rib cage and vertebral chain. The axis positions are shared by the spinal
    // cord and the centra; the cord passes dorsal to the vertebral bodies.
    const axis=new T.CatmullRomCurve3([V(-1.411,1.078,0),V(-1.28,.904,0),V(-1.10,.706,0),V(-.88,.609,0),
      V(-.68,.646,0),V(-.29,.668,0),V(.18,.647,0),V(.66,.686,0),V(1.004,.729,0),V(1.273,.652,0),V(1.423,.504,.016)]);
    const spinePts=(t,off=0)=>axis.getPointAt(t).add(V(0,off,0));
    for(const [from,to,count,len] of [[0,.32,7,.049],[.32,.679,18,.031],[.679,.842,6,.038],[.842,.936,5,.031]]){
      for(let j=0;j<count;j++){
        const t=mix(from,to,(j+.5)/count),p=spinePts(t),ab=axis.getTangentAt(t).normalize();
        const z=V(0,0,1),up=z.clone().cross(ab).normalize();if(up.y<0)up.negate();
        egg(bone,p,ab.clone().multiplyScalar(len),up.clone().multiplyScalar(.027),z.clone().multiplyScalar(.039),{n:9,m:13});
        const height=t<.32?.031:.035+.111*Math.exp(-(((t-.382)/.115)**2));
        sweep(bone,[p.clone().add(V(0,.019,0)),p.clone().add(V(.012,height*.64,0)),p.clone().add(V(.021,height,0))],
          [[.020,.013],[.013,.012],[.004,.006]],{steps:5,sides:6});
      }
    }
    const sternum=[[-.94,.02,0],[-.80,-.091,0],[-.52,-.117,0],[-.23,-.114,0]];
    sweep(bone,sternum,[[.025,.025],[.034,.031],[.034,.024],[.012,.009]],{steps:22,sides:10});
    for(const s of [-1,1]){
      for(let j=0;j<18;j++){
        const t=j/17,x=mix(-.80,.41,t),height=.64+.018*Math.cos(2*pi*t),w=.205+.13*Math.sin(.67*pi*t);
        const endY=-.062+.263*fade((t-.42)/.58),endZ=(j<8?.010:.074+.06*t)*s;
        sweep(bone,[[x,height,s*.031],[x-.006,height+.012,s*(.11+.03*t)],[x+.015,height-.12,s*w*.88],
          [x+.045,.28+.05*t,s*w],[x+.057,.085+.09*t,s*w*.76],[x+.032,endY,endZ]],
          [.011+.004*(1-t),.015,.014,.013,.010,.006],{steps:24,sides:7});
      }
      // The scapular blade narrows to the shoulder; broad ilia flank the sacrum.
      const shoulder=[[-.52,.78,s*.244],[-.644,.599,s*.264],[-.775,.375,s*.260],[-.851,.211,s*.245]];
      sweep(bone,shoulder,[[.014,.065],[.022,.09],[.025,.065],[.034,.035]],{steps:23,sides:14});
      sweep(bone,[[.686,.692,s*.142],[.799,.641,s*.211],[.956,.449,s*.224],[1.105,.419,s*.204],[1.263,.424,s*.188]],
        [[.032,.031],[.044,.076],[.033,.047],[.031,.043],[.025,.022]],{steps:27,sides:11});
      const rim=Array.from({length:17},(_,i)=>{const a=i*tau/16;return V(1.085+.132*Math.cos(a),.398+.026*Math.cos(a),s*(.147+.046*Math.sin(a)));});
      sweep(bone,rim,[.018,.018],{steps:25,sides:7});
      for(const front of [true,false]){
        const shift=(front?.123:.131)*s,z=s*(front?.255:.263);
        const p=(x,y)=>V(x+shift*fade((.17-y)/1.12),y,z);
        const joints=front?[p(-.848,.22),p(-.678,-.185),p(-.835,-.620),p(-.854,-1.011),p(-.913,-1.112),p(-.956,-1.183)]:
          [p(.982,.447),p(.772,-.062),p(1.065,-.587),p(.981,-1.014),p(.920,-1.111),p(.872,-1.185)];
        for(let j=0;j<joints.length-1;j++){
          const a=joints[j],b=joints[j+1],base=[.046,.041,.028,.026,.025][j];
          sweep(bone,[a,a.clone().lerp(b,.21),a.clone().lerp(b,.69),b],[base*1.15,base*.72,base*.61,base*.93],{steps:14,sides:11});
        }
        for(const j of [1,2,3])egg(bone,joints[j],V(.036,0,0),V(0,j===1?.035:.024,0),V(0,0,.036),{n:9,m:12});
        if(!front)sweep(bone,[joints[2],p(1.112,-.502),p(1.121,-.453)],[.024,.022,.012],{steps:12,sides:8});
        const foot=joints.at(-1);sweep(bone,[foot.clone().add(V(.035,.019,0)),foot,foot.clone().add(V(-.069,-.025,0))],
          [[.038,.022],[.050,.029],[.035,.010]],{steps:13,sides:12});
      }
      const orbital=Array.from({length:25},(_,i)=>{const a=tau*i/24;return V(-1.555+.084*Math.cos(a),1.125+.054*Math.sin(a),s*(.123+.014*Math.cos(a)));});
      sweep(bone,orbital,[.009,.009],{steps:32,sides:7});
      sweep(bone,[[-1.441,1.161,s*.096],[-1.49,.996,s*.118],[-1.596,.938,s*.101],[-1.781,.800,s*.079],[-1.969,.654,s*.066]],
        [[.015,.035],[.020,.072],[.020,.049],[.018,.026],[.014,.012]],{steps:28,sides:12});
      sweep(bone,[[-1.438,1.190,s*.069],[-1.592,1.149,s*.071],[-1.762,.998,s*.057],[-1.916,.827,s*.060],[-1.990,.748,s*.058]],
        [[.030,.020],[.046,.029],[.038,.027],[.033,.027],[.018,.023]],{steps:26,sides:12});
    }
    bone.draw(inner,'frame',0xd4be96,{roughness:.84});
    // Forebrain, cerebellum and spinal cord occupy separate dorsal levels from
    // the nasopharyngeal pouches below the skull base.
    for(const s of [-1,1]){
      egg(brain,V(-1.486,1.171,s*.047),V(.085,.018,0),V(-.014,.054,0),V(0,0,.053),{n:23,m:30,
        shape:(u,a)=>1+.037*Math.sin(13*a+4*Math.sin(pi*u))*Math.sin(pi*u)**1.6});
      egg(brain,V(-1.399,1.157,s*.021),V(.041,0,0),V(0,.038,0),V(0,0,.033),{n:18,m:22,shape:(u,a)=>1+.065*Math.sin(pi*u*14)*Math.sin(pi*u)});
      sweep(brain,[[-1.532,1.159,s*.037],[-1.572,1.143,s*.042],[-1.607,1.127,s*.041]],[.018,.013,.021],{steps:16,sides:9});
    }
    const cord=Array.from({length:40},(_,i)=>spinePts(i*.872/39,.037));
    sweep(brain,[V(-1.407,1.132,0),...cord],[.025,.016,.015,.014,.012,.004],{steps:84,sides:11});
    brain.draw(inner,'brain',0xd7b396);
    for(const s of [-1,1]){
      sweep(air,[[-1.985,.721,s*.093],[-1.90,.795,s*.075],[-1.79,.897,s*.061],[-1.665,.987,s*.049],[-1.521,1.014,s*.047],[-1.399,.972,s*.034]],
        [[.030,.023],[.034,.031],[.030,.041],[.031,.048],[.032,.043],[.029,.028]],{steps:36,sides:14,lumen:.68});
      const c=V(-1.375,1.041,s*.070);
      pouches.surface(36,52,(u,v)=>{const a=tau*v,h=Math.cos(pi*u),r=Math.sin(pi*u),lateral=Math.sin(a);
        const groove=.78+.22*Math.min(1,Math.abs(lateral-.38)/.35);
        return c.clone().add(V(.099*r*Math.cos(a)*(1+.10*h),.089*h*groove-.014*r*Math.cos(a),s*.058*r*lateral));});
      sweep(pouchGuides,[[-1.403,1.131,s*.105],[-1.384,1.079,s*.094],[-1.344,1.018,s*.086],[-1.332,.971,s*.078]],
        [.007,.008,.007,.005],{steps:21,sides:8});
      sweep(pouches,[[-1.400,.974,s*.032],[-1.404,1.000,s*.049],[-1.405,1.025,s*.069]],[.012,.014,.018],{lumen:.64,steps:13,sides:10});
    }
    pouches.draw(inner,'pouches',0x9eb8b0,{transparent:true,opacity:.59,depthWrite:false});
    pouchGuides.draw(inner,'pouches',0xdbbe90);
    const trachea=[[-1.398,.970,0],[-1.327,.890,0],[-1.214,.756,0],[-1.105,.607,0],[-.978,.433,0],[-.838,.322,0],[-.731,.302,0],[-.613,.311,0]];
    const tr=sweep(air,trachea,[.042,.043,.038,.037,.038,.037,.034,.032],{steps:61,sides:15,lumen:.74});
    for(let j=0;j<32;j++){
      const t=.10+.84*j/31,p=tr.getPoint(t),d=tr.getTangent(t),z=V(0,0,1),up=d.clone().cross(z).normalize();
      sweep(rings,Array.from({length:9},(_,i)=>{const a=mix(.22,2*pi-.22,i/8);return p.clone().addScaledVector(z,.039*Math.sin(a)).addScaledVector(up,.039*Math.cos(a));}),
        [.003,.004,.004,.003],{steps:14,sides:5});
    }
    for(const s of [-1,1]){
      sweep(air,[[-.613,.311,0],[-.495,.319,s*.065],[-.335,.32,s*.126],[-.154,.304,s*.166]],[.032,.032,.025,.011],{steps:24,sides:12,lumen:.68});
      sweep(air,[[-.492,.319,s*.065],[-.547,.277,s*.116],[-.632,.231,s*.18]],[.022,.017,.010],{steps:13,sides:9});
      // A broad caudal lung face follows the diaphragm; both sides carry a
      // ventral cardiac notch, while only the right has an accessory lobe.
      lung.surface(60,44,(u,v)=>{const a=v*tau,r=Math.sin(pi*u)**.59;
        const x=mix(-.876,.164,u),notch=.116*Math.exp(-(((u-.40)/.142)**2))*Math.max(0,-Math.sin(a))**2;
        const y=.306+.05*u+r*(.26+.03*u)*Math.sin(a)+notch;
        const z=s*(.075+.063*r+.098*r*Math.cos(a))*(.89+.11*u);
        return V(x+.095*r*Math.sin(a),y,z);});
    }
    egg(lung,V(-.137,.236,-.061),V(.149,.005,0),V(0,.061,0),V(0,0,.046),{n:17,m:22});
    air.draw(inner,'airway',0xb68d7d);rings.draw(inner,'airway',0xdcc5a8);lung.draw(inner,'lungs',0xbe8785);
    const heartCenter=V(-.583,.170,.018);
    const cardiacWall=(u,v)=>{
      const a=v*tau,sulcus=.054*Math.exp(-(((u-.772)/.046)**2));
      const w=.118*Math.sin(pi*u)**.72*(.61+.60*u)*(1-sulcus-.042*Math.sin(2*a+1.25*u)**10);
      return V(heartCenter.x+.032*(1-u)+1.17*w*Math.cos(a),.011+.273*u,heartCenter.z+.028*(1-u)+w*Math.sin(a));
    };
    heart.surface(52,54,cardiacWall);
    for(const s of [-1,1]){
      const curve=(out,start,stop,offset,turn,width)=>{
        const path=Array.from({length:12},(_,j)=>{
          const t=j/11,u=mix(start,stop,t);
          return cardiacWall(u,s*(.151+.167*u-.04*(Math.max(0,.79-u)/.675)**1.4+offset+turn*t**1.4));
        });
        sweep(out,path,[width,width*.80,width*.28],{steps:22,sides:6});
      };
      curve(arteries,.79,.115,.0,0,.0045);
      curve(veins,.78,.155,.014,0,.0031);
      for(let i=0;i<6;i++)curve(arteries,.716-.086*i,.56-.086*i,0,i%2?.131:-.106,.00225);
    }
    for(const s of [-1,1])egg(heart,V(-.604,.258,s*.047),V(.066,0,0),V(0,.044,0),V(0,0,.051),{n:14,m:20});
    sweep(arteries,[[-.558,.242,.031],[-.556,.346,.026],[-.507,.415,.017],[-.389,.466,.004],[-.131,.491,.002],[.316,.534,.002],[.758,.565,.002],[1.032,.525,0]],
      [.034,.039,.033,.029,.024,.020,.016,.010],{steps:54,sides:12,lumen:.65});
    for(const s of [-1,1]){
      sweep(veins,[[-.604,.230,0],[-.626,.294,.012],[-.565,.327,s*.052],[-.462,.335,s*.107]],[.032,.035,.026,.017],{lumen:.66,steps:20,sides:12});
      sweep(arteries,[[-.38,.321,s*.131],[-.465,.294,s*.092],[-.529,.270,s*.059],[-.59,.257,.039]],[.014,.014,.013,.016],{steps:17,sides:9});
      sweep(arteries,[[-.53,.369,.021],[-.64,.421,s*.038],[-.82,.406,s*.050],[-.987,.463,s*.054],[-1.187,.727,s*.047],[-1.334,.90,s*.06]],
        [.018,.014,.013,.011,.009,.006],{steps:37,sides:8});
    }
    sweep(veins,[[-.917,.374,-.041],[-.809,.327,-.046],[-.691,.277,-.054],[-.609,.254,-.044]],
      [.022,.026,.029,.029],{lumen:.67,steps:26,sides:10});
    sweep(veins,[[.926,.517,-.040],[.607,.497,-.043],[.327,.454,-.049],[.143,.411,-.068],[-.062,.365,-.070],
      [-.340,.295,-.054],[-.588,.25,-.044]],[.018,.020,.021,.026,.025,.023,.023],{lumen:.67,steps:42,sides:10});
    heart.draw(inner,'heart',0xab5c58);arteries.draw(inner,'heart',0xb76c60);veins.draw(inner,'heart',0x799696);
    for(const sign of [-1,1])diaphragm.surface(28,54,(u,v)=>{const a=v*tau;return V(.126-.236*(1-u*u)+.066*u*Math.sin(a)+sign*.004*(1-u*u),
      .267+.351*u*Math.sin(a),.315*u*Math.cos(a));},null,sign<0);
    diaphragm.draw(inner,'diaphragm',0xc9ae94,{transparent:true,opacity:.40,depthWrite:false});
    const stomach=packet(),mucosa=packet(),small=packet(),cecum=packet(),bands=packet(),colon=packet(),distal=packet();
    const liver=packet(),bile=packet(),spleen=packet(),kidneys=packet(),ureters=packet(),bladder=packet(),ovaries=packet(),uterus=packet();
    // The foregut runs dorsal to the trachea, then crosses the diaphragm.
    const cardia=V(.075,.439,.104),pylorus=V(.132,.333,-.033);
    sweep(stomach,[[-1.438,.997,.006],[-1.324,.929,.009],[-1.199,.810,.018],[-1.072,.673,.032],
      [-.92,.509,.035],[-.723,.418,.026],[-.431,.425,.034],[-.18,.432,.047],cardia],
      [.027,.032,.027,.027,.026,.027,.027,.028,.030],{steps:68,sides:14,lumen:.70});
    const gastric=sweep(stomach,[cardia,[.109,.459,.130],[.138,.484,.170],[.190,.465,.199],[.245,.404,.187],
      [.225,.352,.124],[.180,.339,.057],pylorus],
      [[.029,.030],[.049,.052],[.076,.069],[.102,.094],[.092,.093],[.061,.064],[.039,.040],[.026,.025]],
      {steps:55,sides:26,lumen:.75,tint:null});
    const border=Array.from({length:32},(_,i)=>{const v=i/31;return gastric.wall(.38+.085*Math.cos(tau*v),v,.745);});
    sweep(mucosa,border,[.003,.004,.003],{steps:36,sides:6});
    stomach.draw(inner,'stomach',0xc79479);mucosa.draw(inner,'stomach',0xce9e80);
    const cecalBody=[[.753,.495,-.187],[.835,.504,-.204],[.902,.476,-.216],[.921,.371,-.242],[.860,.244,-.257],
      [.708,.158,-.228],[.509,.106,-.167],[.281,.055,-.103],[.091,.010,-.041],[-.111,-.046,.004]];
    const inPort=[.228,.014],outPort=[.16,.834];
    const omitCecalPort=(u,v)=>[inPort,outPort].some(([t,a])=>{
      const d=Math.min(Math.abs(a-v),1-Math.abs(a-v));return ((u-t)/.016)**2+(d/.044)**2<1;});
    const cecal=sweep(cecum,cecalBody,[[.003,.003],[.063,.067],[.107,.100],[.105,.093],[.093,.083],
      [.088,.071],[.074,.067],[.052,.051],[.034,.033],[.002,.002]],
      {steps:156,sides:58,lumen:.72,omit:omitCecalPort,waves:(u,a)=>{
        const fold=.034+.067*Math.sin(pi*u)**.6,tenia=.5+.5*Math.cos(4*a);
        return 1-fold*(.4+.6*tenia)*(.5+.5*Math.cos(tau*(17*u+.11*Math.cos(4*a))))**2;},
      tint:(u,v,p)=>C(0xb58a6d).lerp(C(0xd4aa7d),.24+.19*(.5+.5*Math.sin(tau*17*u))+.15*noise(12*p.x,12*p.y,12*p.z))});
    for(let k=0;k<4;k++){
      const pts=Array.from({length:43},(_,i)=>cecal.wall(.07+.835*i/42,(k+.24)/4,1.002));
      sweep(bands,pts,[.001,.005,.005,.002],{steps:61,sides:6});
    }
    const ileal=cecal.wall(...inPort),colic=cecal.wall(...outPort);
    const intestine=[pylorus,[.112,.315,-.084],[.155,.334,-.178],[.278,.409,-.245],[.524,.452,-.264],
      [.781,.446,-.291],[.939,.421,-.290],[1.00,.393,-.23],[.987,.367,-.139],[.916,.361,-.063],[.718,.389,-.054],
      [.55,.395,-.019],[.418,.412,.063],[.281,.427,.067]];
    const coils=3.8;
    for(let j=1;j<=55;j++){
      const t=j/55,a=tau*(coils*t+.25),x=.294+.468*t+.051*Math.cos(a*1.02);
      intestine.push([x,.411+.073*Math.cos(a)+.014*Math.sin(t*7),.032+.114*Math.sin(a)]);
    }
    intestine.push([.810,.473,.023],[.842,.468,-.056],ileal);
    sweep(small,intestine,[.025,.029,.030,.032,.031,.029,.028,.021],{steps:Math.max(165,intestine.length*3),sides:14,lumen:.73});
    small.draw(inner,'smallGut',0xcda58b);cecum.draw(inner,'cecum',0xffffff);bands.draw(inner,'cecum',0xc6a383);
    const reach=V(.666,.361,-.134);
    const large=[colic,[.733,.371,-.218],[.625,.253,-.254],[.469,.115,-.248],[.239,.066,-.238],
      [.027,.045,-.219],[-.134,.038,-.150],[-.211,.041,-.016],[-.126,.044,.133],[.014,.049,.216],
      [.268,.050,.222],[.528,.069,.218],[.755,.103,.204],[.908,.143,.172],[.964,.192,.148],
      [.925,.242,.152],[.788,.282,.190],[.577,.295,.209],[.350,.287,.207],[.160,.286,.186],
      [-.022,.287,.117],[-.104,.297,.012],[-.019,.308,-.103],[.144,.321,-.137],[.340,.324,-.148],[.529,.337,-.152],reach];
    const radii=[.031,.048,.061,.079,.085,.085,.082,.078,.083,.086,.087,.083,.078,.060,.043,.045,.052,.055,.058,.062,.068,.073,.078,.089,.097,.104,.072];
    const largePath=sweep(colon,large,radii,{steps:248,sides:36,lumen:.75,
      waves:(u,a)=>{
        const abdomenSegments=fade((.572-u)/.08)*fade(u/.07);
        const p=.5+.5*Math.cos(tau*(41*u+.12*Math.cos(4*a)));
        return 1-(.022+.105*abdomenSegments)*p*p;},
      tint:(u,v,p)=>C(0xbb897d).lerp(C(0xd8a79a),.28+.18*noise(p.x*9,p.y*11,p.z*10)+.12*Math.sin(pi*u))});
    const colonBands=packet();
    for(let k=0;k<4;k++){
      const pts=Array.from({length:46},(_,i)=>largePath.wall(.036+.466*i/45,(k+.13)/4,1.006));
      sweep(colonBands,pts,[.001,.004,.005,.002],{steps:63,sides:6});
    }
    colon.draw(inner,'largeColon',0xffffff);colonBands.draw(inner,'largeColon',0xcfac97);
    const smallColon=[reach,[.702,.402,-.086],[.672,.423,.008],[.605,.430,.124],[.544,.395,.153],
      [.535,.351,.131],[.603,.342,.098],[.688,.368,.101],[.729,.397,.137],[.736,.364,.171],
      [.767,.332,.167],[.836,.328,.093],[.886,.365,.051],[.968,.382,.021],[1.097,.387,.012],
      [1.207,.404,.006],[1.319,.427,.003],[1.395,.455,0]];
    sweep(distal,smallColon,[.071,.044,.034,.034,.033,.031,.031,.035,.039,.034,.021],{steps:93,sides:15,lumen:.72,
      waves:(t,a)=>1-.045*(.5+.5*Math.cos(tau*(13*t+.13*Math.cos(a*2))))*Math.sin(pi*t)});
    distal.draw(inner,'smallColon',0xbd977f);
    // Liver lobes fan over the cranial abdomen on the caudal face of the diaphragm.
    for(const [z,y,length,width] of [[-.212,.37,.298,.108],[-.130,.353,.298,.107],[-.048,.32,.241,.080],[.028,.405,.187,.068],[.082,.441,.114,.050]]){
      sweep(liver,[[.123,y+.107,z*.68],[.085,y+.051,z],[.058,y-.041,z*1.07],[.035,y-.12,z*1.10],[.061,y-length*.73,z*.94]],
        [[.018,.019],[width*.74,.047],[width,.057],[width*.71,.038],[.005,.005]],{steps:26,sides:17,
        tint:(u,v,p)=>C(0x865544).lerp(C(0xb67960),.29+.25*noise(16*p.x,12*p.y,13*p.z))});
    }
    sweep(bile,[[.094,.372,-.115],[.118,.343,-.102],[.135,.323,-.105],[.153,.333,-.161]],[.008,.009,.007,.006],{steps:17,sides:8,lumen:.6});
    liver.draw(inner,'liver',0xffffff);bile.draw(inner,'liver',0x8d9662);
    const pancreas=packet(),pancreaticDuct=packet(),portal=packet(),annulus=V(.288,.464,-.061);
    const ring=Array.from({length:26},(_,j)=>{const a=tau*j/25;return annulus.clone().add(V(.008*Math.cos(a),.033*Math.cos(a),.041*Math.sin(a)));});
    const lobulation=(u,a)=>1+.075*Math.sin(13*u*pi+2*Math.sin(a*3))+.025*Math.cos(a*5-u*19);
    sweep(pancreas,ring,[.021,.019,.021],{steps:41,sides:13,waves:lobulation});
    sweep(pancreas,[[.280,.454,-.097],[.318,.450,-.134],[.370,.450,-.169],[.442,.455,-.202],[.542,.471,-.224]],
      [[.022,.018],[.045,.029],[.058,.029],[.043,.020],[.005,.005]],{steps:38,sides:16,waves:lobulation});
    sweep(pancreas,[[.289,.472,-.025],[.288,.473,.018],[.283,.483,.062],[.251,.485,.101],[.210,.485,.134]],
      [[.018,.018],[.029,.034],[.032,.029],[.022,.017],[.004,.004]],{steps:35,sides:15,waves:lobulation});
    sweep(portal,[[.494,.487,-.018],[.388,.476,-.045],annulus,[.217,.439,-.070],[.126,.393,-.095]],[.015,.019,.019,.018,.014],
      {steps:24,sides:10,lumen:.64});
    sweep(pancreaticDuct,[[.431,.451,-.185],[.351,.449,-.139],[.279,.439,-.110],[.211,.381,-.123],[.153,.333,-.161]],
      [.006,.008,.008,.007,.006],{steps:24,sides:8,lumen:.60});
    pancreas.draw(inner,'pancreas',0xc9ab77);pancreaticDuct.draw(inner,'pancreas',0xd5bd8e);portal.draw(inner,'pancreas',0x899d99);
    sweep(spleen,[[.446,.595,.158],[.447,.540,.216],[.393,.434,.250],[.314,.324,.261],[.230,.251,.259],[.142,.215,.230]],
      [[.014,.027],[.040,.091],[.037,.076],[.028,.050],[.020,.033],[.003,.005]],{steps:42,sides:21});
    spleen.draw(inner,'spleen',0x997885);
    // Bean-shaped left kidney and broader heart-shaped right kidney. The hilum
    // indents the medial border at the point of origin of each ureter.
    for(const s of [-1,1]){
      const isRight=s<0,x=isRight?.447:.621,cy=isRight?.632:.651,cz=s*.133;
      kidneys.surface(32,45,(u,v)=>{
        const a=tau*v,p=pi*u,sp=Math.sin(p),rawX=Math.cos(a),radZ=Math.sin(a);
        const hilus=Math.exp(-((rawX/.35)**2))*fade((-s*radZ-.35)/.62);
        const shape=isRight?1+.19*Math.cos(2*a)-.11*Math.cos(3*a):1;
        return V(x+sp*(isRight?.093:.109)*rawX*shape,cy+.046*Math.cos(p),
          cz+sp*.064*radZ*shape+s*.035*hilus*sp);});
      sweep(ureters,[[x,cy,cz-s*.029],[x+.067,cy-.049,cz-s*.032],[.780,.537,s*.092],
        [.936,.419,s*.067],[1.02,.314,s*.059],[1.12,.246,s*.041],[1.191,.228,s*.018]],[.009,.011,.010,.009,.009,.008,.007],
        {steps:37,sides:8,lumen:.63});
    }
    kidneys.draw(inner,'urine',0xa16858);ureters.draw(inner,'urine',0xcaaa91);
    sweep(bladder,[[.902,.214,0],[.962,.216,0],[1.047,.228,0],[1.127,.235,0],[1.188,.225,0],[1.240,.227,0],
      [1.314,.244,0],[1.359,.254,0]],[[.003,.004],[.067,.054],[.086,.061],[.055,.042],[.022,.017],
      [.013,.011],[.012,.010],[.008,.007]],{steps:48,sides:22,lumen:.66});
    bladder.draw(inner,'bladder',0xd6b998);
    for(const s of [-1,1]){
      const p=V(.812,.521,s*.139);
      ovaries.surface(31,38,(u,v)=>{
        const theta=pi*u,a=tau*v,xx=Math.sin(theta)*Math.cos(a),yy=Math.cos(theta),zz=Math.sin(theta)*Math.sin(a);
        const fossa=.031*Math.exp(-((xx/.35)**2+(zz/.57)**2))*fade((-yy-.18)/.7);
        return p.clone().add(V(.055*xx,.039*yy+fossa,.038*zz));});
      const oviduct=[p.clone().add(V(.002,-.014,0)),[.830,.482,s*.154],[.861,.476,s*.164],
        [.876,.492,s*.156],[.864,.495,s*.145],[.85,.483,s*.137],[.875,.467,s*.132],[.903,.449,s*.130]];
      sweep(ovaries,oviduct,[.012,.008,.0065,.006,.006,.006,.007,.008],{steps:35,sides:9,lumen:.60});
      sweep(uterus,[[.903,.449,s*.130],[.887,.421,s*.151],[.911,.395,s*.153],[.963,.369,s*.119],
        [1.006,.350,s*.076],[1.048,.337,s*.028],[1.086,.327,0]], [.012,.025,.033,.037,.038,.036,.036],
        {steps:36,sides:16,lumen:.66});
    }
    sweep(uterus,[[1.077,.328,0],[1.121,.323,0],[1.170,.321,0],[1.215,.310,0],[1.251,.299,0],
      [1.285,.292,0],[1.327,.273,0],[1.374,.269,0]],[[.038,.034],[.048,.042],[.046,.042],[.027,.027],[.023,.021],
      [.033,.027],[.033,.025],[.009,.015]],{steps:41,sides:18,lumen:.63});
    ovaries.draw(inner,'ovaries',0xcaa487);uterus.draw(inner,'uterus',0xc38e86);
    const udder=packet(),teats=packet(),ducts=packet();
    for(const s of [-1,1]){
      const p=V(.756,-.036,s*.071);
      egg(udder,p,V(.105,0,0),V(0,.055,0),V(0,0,.050),{n:18,m:24,shape:(u,a)=>1+.034*Math.sin(6*a+u*6)*Math.sin(pi*u)});
      sweep(teats,[p.clone().add(V(.01,-.020,0)),[.778,-.072,s*.075],[.783,-.104,s*.079],[.783,-.120,s*.079]],
        [[.035,.036],[.028,.030],[.020,.023],[.014,.015]],{steps:19,sides:15});
      for(const branch of [-1,1])sweep(ducts,[[.756+branch*.056,-.029,s*.074],[.765+branch*.027,-.041,s*.071],
        [.775+branch*.008,-.067,s*.074],[.782+branch*.004,-.113,s*.079]],[.004,.006,.005,.002],{steps:17,sides:7});
    }
    udder.draw(inner,'udder',0xca9d88);ducts.draw(inner,'udder',0xe2bb9b);teats.draw(outer,'udder',0x79574b);
    const {setGape,setOralPart}=window.buildUngulateMouth(T,outer,inner,faceSkin,true);
    // Keep teeth, skin and internal structures in the same cranial frame.
    const seen=new Set();
    const conform=(x,y,z)=>{
      const rostral=fade((-1.31-x)/.75),angle=Math.exp(-(((x+1.49)/.170)**2+((y-.978)/.143)**2));
      return [x-.040*rostral+.007*angle,y-.038*rostral-.021*angle,
        z*(1+.034*rostral-.050*angle)];
    };
    for(const tree of [outer,inner])tree.traverse(o=>{
      const g=o.geometry;if(!g||seen.has(g))return;seen.add(g);
      for(const attr of [g.attributes.position,...(g.morphAttributes.position||[])]){
        for(let i=0;i<attr.count;i++){const x=attr.getX(i);if(x>-1.23)continue;
          const q=conform(x,attr.getY(i),attr.getZ(i));attr.setXYZ(i,...q);}
      }
      g.computeBoundingBox();g.computeBoundingSphere();
    });
    return {outer,inner,setGape,setOralPart,center:[-.1,.16,0],radius:2.34};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.horse={name:'家马',english:'Domestic horse',latin:'Equus caballus',category:'哺乳动物 · 马科',
    habitat:'驯养于世界多地的牧场、草地与马厩，本模型为成年枣色母马。',
    summary:'沿黑鬃向下找到长腿末端的单蹄。再从肠道的右侧盲肠基部出发，追踪大结肠在胸骨、骨盆与膈旁的三次转折。',
    note:'原创成年非妊娠母马教学重建。器官的位置和通路依据马解剖资料概括。肠袢、肌肉与小管道有所简化，管壁、骨与血管的显示尺寸经过调整，便于剖视。',
    sources:[{"title":"比萨大学自然史博物馆 · 家马头部解剖制备 C 528","url":"https://sketchfab.com/3d-models/horse-3c814ab1f9e5458397ad125349cdb16e"},
      {title:'明尼苏达大学推广部 · 马的头颈、鬐甲、肩胛与系蹄轴实图',url:'https://extension.umn.edu/agriculture/animals-and-livestock/horse/conformation-of-the-horse'},
      {title:'Rob Mitchell · Cow hide（CC0，仅借用实拍短毛的高频明暗，不含牛体花纹）',url:'https://commons.wikimedia.org/wiki/File:Cow_hide_%2820793787199%29.jpg'},
      {title:'法国马匹与马术研究院 IFCE · 马的唇、触毛及采食',url:'https://equipedia.ifce.fr/en/equipedia-the-universe-of-the-horse-ifce/breeding-and-keeping-horses/feeding/nutrition-and-rations/the-horses-mouth-an-anatomy-suited-to-a-herbivorous-diet'},
      {title:'明尼苏达大学 · 马的体构与四肢关节',url:'https://extension.umn.edu/agriculture/animals-and-livestock/horse/conformation-of-the-horse'},
      {title:'明尼苏达大学兽医解剖 · 马腹部、盲肠和双层大结肠',url:'https://pressbooks.umn.edu/ungulateanatomylabguide/chapter/part-2-equine-abdomen/'},
      {title:'明尼苏达大学兽医解剖 · 马鼻咽与咽鼓管憩室',url:'https://vanat.ahc.umn.edu/ungDissect/Lab20/Lab20.html'},
      {title:'明尼苏达大学兽医解剖 · 马的气道、肺与心脏',url:'https://pressbooks.umn.edu/largeanimalanatomy/chapter/thorax/'},
      {title:'北卡罗来纳州立大学 · 家畜解剖图解，马胰环与十二指肠',url:'https://repository.lib.ncsu.edu/server/api/core/bitstreams/6051847d-f70e-4cb3-a0e2-088c9c0254eb/content#page=123'},
      {title:'马的乳腺解剖与发育综述',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8236023/'},
      {title:'阿肯色大学 · 母马生殖器官及排卵窝图解',url:'https://www.uaex.uada.edu/publications/pdf/FSA-3039.pdf'}],
    muzzleView:{center:[-2.040,.672,0],width:.66,height:.53,yaw:-.84,pitch:.02,hint:'沿上唇浅沟和完整的唇缝找口角，再比较鼻翼与下唇。'},
    oralParts:['incisors','cheekTeeth','tongue'],
    mouthView:{center:[-1.94,.58,0],width:1.01,height:.72,yaw:-.79,pitch:-.21,hint:'从下前方看上下切齿、舌和颊齿之间的齿隙。选择颊齿可进一步提颊观察磨面。'},
    oralViews:{incisors:{center:[-2.059,.565,0],width:.57,height:.47,yaw:-1.20,pitch:-.065},
      cheekTeeth:{center:[-1.798,.660,.050],width:.87,height:.67,yaw:-.47,pitch:-.02,hint:'本姿态把颊壁轻轻提起，以露出靠近口角的臼齿。'},
      tongue:{center:[-1.875,.604,0],width:.75,height:.58,yaw:-.98,pitch:.20}},
    view:{azimuth:-.31,elevation:.15},parts,build};
})();
