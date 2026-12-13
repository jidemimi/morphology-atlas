// Digimouse, Dogdas et al. (2007), CC BY-SA 4.0. See dist/ATTRIBUTION.txt.
(() => {
  const structures=[
    ['surface','体表与外形','体表',0xc99482,'鼻尖下方是上唇，触须从吻端两侧的须垫伸出。沿背部可追踪到后肢与尾根。','皮肤保护身体，触须有助于感知近处的物体。','在“外形示意”的工具中点“口鼻近看”，从正面找鼻下的浅沟，再转向侧面看口角。切到“扫描体表”可对照裸鼠的采集姿态和实际收录的尾部范围。'],
    ['skeleton','骨骼','运动系统',0xd7c3a2,'头骨、脊柱、肋骨与四肢骨分布在同一坐标系中。','支撑身体、保护器官，并为骨骼肌提供杠杆。','从背侧沿椎骨观察到骨盆，再从侧面看肋骨围出的胸腔。'],
    ['eye','眼球','感觉系统',0x74635e,'成对位于头部前外侧的眼眶内。','接收光线，将视觉信号传给脑。','从目录中单独显示，可以比较左右眼球的距离。'],
    ['medulla','延髓','神经系统',0xd0ad97,'在脑的尾侧，位于小脑腹侧。','参与呼吸、心血管活动和吞咽等功能的调节。','侧看小脑下方，再沿延髓的长轴朝颈部追踪。'],
    ['cerebellum','小脑','神经系统',0xb88e7c,'在大脑半球后方，覆盖脑干背侧的一部分。','协调动作，调节姿势并参与运动学习。','对照前方的大脑与下方的延髓，观察三者的位置关系。'],
    ['bulbs','嗅球','神经系统',0xdab098,'成对位于大脑最前端，靠近鼻腔的后方。','接收鼻内嗅觉神经元传来的信息，参与气味加工。','从上方观察，找到伸向鼻端的一对小结构。'],
    ['cerebrum','大脑外部标注区','神经系统',0xcb9e90,'位于脑部前上方，包绕较深的结构。','大脑半球参与处理感觉信息和组织随意行为。','鼠脑表面相对平滑，可与馆内人体的大脑脑回对照。'],
    ['striatum','纹状体','神经系统',0xb78b79,'位于两侧大脑半球深处。','参与动作选择、习惯学习与奖赏相关活动。','单独显示后转动，观察两个深部区域的相对位置。'],
    ['heart','心脏','循环系统',0xad524d,'位于胸腔的两肺之间，靠腹侧。','收缩时推动血液流经肺与全身。','从腹侧观察可见心脏和两侧肺叶之间的空间关系。'],
    ['deepBrain','脑的其余标注区','神经系统',0xd6b69a,'与图谱中单列的脑区相邻，位于颅内。','这个分区汇集数种脑组织，共同参与传递和整合神经信息。','将它与浅色的嗅球、小脑和大脑外部区域对照。'],
    ['masseter','咬肌','运动系统',0xa96659,'成对贴在下颌骨的外侧。','收缩时抬起下颌，在啮咬与咀嚼时提供力量。','从脸颊两侧看肌肉的宽度，再对照头骨。'],
    ['lachrymal','泪腺标注区','感觉系统',0xc59678,'位于头部双侧，靠近眼部相关结构。','产生泪液成分，帮助润湿和保护眼表。','先定位眼球，再单独显示腺体比较其形状。'],
    ['bladder','膀胱','泌尿系统',0xcbaa7e,'位于腹腔尾侧、靠近骨盆。','以可扩张的囊壁暂时储存尿液。','从腹侧将其与向背侧紧靠腹壁的一对肾对照。'],
    ['testis','睾丸','生殖系统',0xc49b8c,'位于这具雄性标本的下腹尾侧区域。','产生精子并分泌睾酮。','转向腹面，对照膀胱与睾丸在头尾方向上的先后。'],
    ['stomach','胃','消化系统',0xcda585,'位于肝脏后方，偏向小鼠左侧。','容纳并混合食物，参与消化。','从左侧旋转观察，比较胃与脾的相邻边界。'],
    ['spleen','脾','淋巴系统',0x986b83,'位于胃的外侧，贴近左侧腹壁。','过滤血液，清除老化红细胞并参与免疫反应。','单独显示，观察紧贴胃旁的狭长轮廓。'],
    ['pancreas','胰腺标注区','消化系统',0xc5a16f,'位于上腹，部分区域靠近胃和脾。','胰腺分泌消化液，也分泌调节血糖的激素。','图谱保留了可分辨的胰腺区域，细薄的弥散组织受分辨率限制。'],
    ['liver','肝','消化系统',0x965b4e,'位于腹腔最靠近胸腔的一端，覆盖部分胃。','处理吸收的营养物质，生成胆汁并参与代谢。','从腹侧单独观察，寻找不同肝叶之间的凹陷。'],
    ['kidneys','肾脏','泌尿系统',0xa06d64,'左右各一，沿脊柱两侧贴近腹后壁。','过滤血液形成尿液，参与水和盐分的平衡。','从背侧寻找这一对器官，比较两者沿头尾轴的位置。'],
    ['adrenal','肾上腺','内分泌系统',0xd1ac65,'靠近两侧肾脏的头侧。','分泌与应激反应及水盐平衡有关的多种激素。','体积很小，可从目录选中并单独放大。'],
    ['lungs','肺','呼吸系统',0xc48b83,'分列心脏两旁，位于肋骨保护的胸腔内。','通过肺内气体交换为血液供氧并排出二氧化碳。','在侧面与背面比较肺和心脏，观察胸腔与肝脏的分界。']
  ];
  function decode(base64){
    return Uint8Array.from(atob(base64),char=>char.charCodeAt(0)).buffer;
  }
  function build(T){
    const outer=new T.Group(), inner=new T.Group();
    for(const [id,,,color] of structures){
      const chunk=window.MOUSE_ATLAS[id];
      const native=new Int16Array(decode(chunk.p)), position=new Float32Array(native.length);
      for(let i=0;i<native.length;i+=3){
        position[i]=(native[i]/32-248)*.0102;
        position[i+1]=(native[i+1]/32-52)*.0102;
        position[i+2]=(native[i+2]/32-95)*.0102;
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(position,3));
      const index=chunk.wide?new Uint32Array(decode(chunk.i)):new Uint16Array(decode(chunk.i));
      geo.setIndex(new T.BufferAttribute(index,1));geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:id==='surface'?.79:.53}));
      mesh.userData.part=id;(id==='surface'?outer:inner).add(mesh);
    }
    return {outer,inner,center:[0,0,0],radius:2.6};
  }
  window.BIO_MODELS=window.BIO_MODELS||{};
  window.BIO_MODELS.mouse={name:'实验小鼠',latin:'Mus musculus',category:'脊索动物 · 哺乳纲',
    habitat:'小家鼠是陆生啮齿动物。本件为实验室成年雄性裸鼠。',
    summary:'外观提供裸鼠的蹲姿示意与原始扫描轮廓。转到内部，在同一具配准扫描标本中辨认嗅球、心肺和双肾。',
    note:'自然姿态的三维外形是独立教学模型，耳形、肤色、足趾与长尾用来辨认物种。扫描体表、内部和剖面均来自同一套 Digimouse CT 与冷冻切片图谱，采用 0.2 毫米重采样体素。扫描体表是全部标签的外包络，扫描范围未保留完整长尾。进入内部或剖面会切换到采集姿态，展示原图谱的 20 项内部标签。扫描派生网格按 CC BY-SA 4.0 分发。',
    sources:[{"title":"波兰科学院哺乳动物研究所 · 小家鼠颅骨显微 CT（教学外形对照）","url":"https://sketchfab.com/3d-models/mus-musculus-house-mouse-mysz-domowa-7b12588d2843489aa75ce37f8d9b1f0e"},{title:'Dogdas 等 · Digimouse 全身图谱论文',url:'https://doi.org/10.1088/0031-9155/52/3/003'},
      {title:'南加州大学 · 图谱与分割范围',url:'https://neuroimage.usc.edu/neuro/Digimouse'},
      {title:'南加州大学 · 同一标本的配准 CT 和原始组织图谱',url:'https://neuroimage.usc.edu/neuro/Digimouse_Download'},
      {title:'MCX · 本件使用的固定版本标注矩阵',url:'https://github.com/fangq/mcx/blob/ae9ff70f021da26f3dd245bc97a674c0e7b9cb58/mcxlab/examples/digimouse.mat'},
      {title:'Fang · 21 个组织标签对照',url:'https://mcx.space/wiki/index.cgi?MMC/DigimouseMesh'},
      {title:'Digimouse · 署名与许可',url:'https://neuroimage.usc.edu/neuro/Digimouse_license'},
      {title:'密歇根大学 ADW · 小家鼠的体型、耳和长尾',url:'https://animaldiversity.org/accounts/Mus_musculus/'},
      {title:'Charles River · 无胸腺裸鼠外观',url:'https://www.criver.com/products-services/find-model/athymic-nude-mouse'},
      {title:'Mus musculus 颌面形态研究 · 上下唇与唇沟',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11871421/'}],
    view:{azimuth:-.34,elevation:.55},
    parts:structures.map(([id,name,system,,location,role,observe])=>({id,name,system,location,role,observe})),build,
    buildExterior:T=>window.buildMousePortrait(T)};
})();
