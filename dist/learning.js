// Each pair uses the same target and alternatives, with a different prompt after
// observation. The three rows identify a structure, interpret a function, then
// apply it. Explanations and labels come from the specimen's own part records.
const AtlasLearning=(()=>{
  const skills=['辨认结构','理解功能','迁移应用'];
  const bank={
    cow:[
      ['reticulum rumen omasum abomasum','瘤胃前面紧贴膈、靠近腹侧正中的是哪个胃室？','从瘤胃向前找，哪个小室在膈后并与瘤胃相通？'],
      ['omasum rumen abomasum reticulum','哪一室借助多层瓣叶进一步吸收水分？','草料经过分选后来到有许多瓣叶的胃室。哪一室参与吸收发酵产物？'],
      ['abomasum rumen omasum reticulum','若按分泌胃酸与消化酶的功能类比，牛的哪一室最像人的胃？','沿牛胃追踪到十二指肠，哪一室让食物在离开胃前接受胃酸和酶的作用？']
    ],
    penguin:[
      ['feet wings tail plumage','找出身体下端、三枚前趾之间有蹼的一对结构。','从腹面向后看，哪对附肢的前端有爪、趾间有蹼？'],
      ['wings feet tail keel','帝企鹅游泳时主要靠哪对扁平附肢上下拍水产生推力？','潜水时，什么结构像一对水翼一样把胸肌的力量变成前进的推力？'],
      ['keel wings feet tail','要解释帝企鹅不能飞却有发达的胸部肌肉，应该看哪处骨嵴和附着在它两侧的肌肉？','把划水的双翼比作船桨，要找驱动它们的肌肉和附着处，应该观察哪里？']
    ],
    cornsnake:[
      ['esophagus trachea stomach intestine','咽后部沿气管一侧向后延伸、连到胃的细长通道是哪一段？','哪条细管在吞下整块食物时可以扩张，一直通向胃的入口？'],
      ['stomach esophagus intestine gallbladder','哪处膨大结构用肌肉和消化液共同处理刚吞下的食物？','哪一段在幽门之前暂存食物，并通过肌肉活动和消化液分解食物？'],
      ['intestine stomach esophagus cloaca','食物已离开幽门，接下来要跟踪营养的吸收，应该进入哪一段？','沿着食物从胃到泄殖腔的路径，在哪一段既能追踪消化吸收，又能追踪水分回收？']
    ],
    flytrap:[
      ['triggers cilia nectar glands','在张开的叶瓣内侧找一找，每瓣分散绘出的三根细毛是什么？','哪组细毛长在叶瓣内面，分布比叶缘长刺稀疏？'],
      ['cilia triggers traps midrib','捕虫叶刚合拢时，什么结构交错成留有缝隙的围栏？','两片叶瓣的边缘用什么结构形成一道交错的屏障？'],
      ['glands nectar triggers cilia','叶瓣已经把小虫封住了。若要寻找分泌消化液的部位，应观察哪里？','从引诱小虫转到利用食物，哪种结构会进一步吸收消化释放的养分？']
    ],
    crayfish:[
      ['chelipeds legs maxillipeds swimmerets','最靠前的一对步足末端粗大，两指可相向闭合。它在哪？','在头胸部两侧找出末端有可动指和不动指的大型附肢。'],
      ['legs chelipeds swimmerets tail','大螯后方的哪四对附肢支撑身体在水底行走？','观察螯虾在水底爬行，哪一组附肢担负支撑与行走，前两对还能拾取食物？'],
      ['gills carapace greenGlands heart','要观察水与血淋巴交换气体的表面，沿胸部附肢基部向上应该找哪一组结构？','与美西螈头后外露的呼吸结构相比，螯虾藏在头胸甲下面的换气结构是什么？']
    ],
    axolotl:[
      ['gills fins forelimbs hindlimbs','从头后向两侧伸出、每侧有三根羽毛状主柄的结构是什么？','哪些细长的分枝在头后方露出体表，主柄两侧有许多细丝？'],
      ['heart lungs liver gills','哪处器官接收回流的血液，并把血液泵入流出道？','要追踪血液循环的动力，应找肝前方哪个有心房和心室的器官？'],
      ['lungs gills heart skin','美西螈浮上水面吞入空气时，哪个成对的内部结构可以补充呼吸？','若追踪从水面吞入的空气，它会进入躯干背外侧哪一对细长的囊？']
    ],
    ladybird:[
      ['elytra hindwings pronotum abdomen','找出合拢时在背面留下一条中缝的一对硬化前翅。','哪一对带斑点的硬片在飞行前分开，露出下方的折叠薄膜？'],
      ['flightMuscles hindwings elytra tracheae','后胸内哪组结构通过改变胸部形态来驱动振翅？','哪处组织在后翅根部内侧收缩，为振翅提供动力？'],
      ['hindwings elytra pronotum flightMuscles','瓢虫停落时把长翅折叠起来。再次起飞时，哪一对薄膜需要展开？','一只瓢虫张开了背上的硬壳。接下来靠哪对折在下方的结构振动飞行？']
    ],
    perch:[
      ['jaw operculum eye pairedFins','头端开口向后延伸至眼前下方，围成这道开口的结构是什么？','沿鳃盖向头端看，哪组上下相对的结构围成口裂？'],
      ['operculum jaw gills pairedFins','什么结构既覆盖鳃腔，又能参与推动水流过鳃面？','眼后、胸鳍前方哪组骨盖保护内部鳃丝并辅助通水？'],
      ['gills bladder operculum heart','鱼从口吸入的水在离开鳃腔前，要流经什么结构才能和血液交换气体？','如果把鱼的换气表面与人的肺泡作功能比较，应该选鳃盖下哪组细丝？']
    ],
    pea:[
      ['seeds pod cotyledons embryo','在打开的豆荚内，沿着一侧缝线依次排列的球形单位是什么？','找一找哪些近球形的结构通过种柄与荚内的胎座相连。'],
      ['cotyledons seeds pod embryo','哪两片贴合的肥厚结构储藏萌发初期所需的养分？','萌发时，种皮里面的哪两片结构能提供早期生长所需的储备？'],
      ['embryo cotyledons seeds roots','两片子叶之间，哪一组幼小结构的两端将发育成根和枝叶？','观察萌发初期的种子，若要同时标出胚根和胚芽，应该选子叶之间的哪一组结构？']
    ],
    seaturtle:[
      ['carapace plastron vertebrals costals','哪一整块结构覆盖躯干背面，并经两侧的甲桥与腹甲相接？','要观察从肩带后方向后延伸的肺上方的整片骨性保护层，应选什么？'],
      ['airway lungs beak stomach','什么管道从颈部进入躯干前部，分成左右两支输送空气？','吸气时，空气从颈部沿哪组管道分别进入两侧肺？'],
      ['lungs airway heart salt','绿海龟没有鱼鳃。它上浮换气时，哪一对长器官接收空气、完成气体交换？','水下活动的绿海龟仍要浮到水面，背甲下哪处器官承担了与人肺相似的功能？']
    ],
    bat:[
      ['thumb digits forearm hindlimbs','找出腕部前缘独立伸出翼膜、末端带爪的短指。','沿翅膀前缘找到腕部，哪根短指伸在膜面之外？'],
      ['digits forearm thumb wingMembrane','哪些骨性支架从腕部扇形张开、支撑并调整手翼？','第二到第五指形成的哪组结构可借关节屈伸改变翼面？'],
      ['wingMembrane tailMembrane digits forearm','鸟类用飞羽形成翼面。蝙蝠用什么柔性结构跨过指间形成翼面？','若把翼指比作伞骨，哪一层跨在指间的结构最像承受气流的伞面？']
    ],
    fern:[
      ['sori sporangia spores indusia','能育小羽片背面，中肋两侧成行的近圆形小点是什么集合体？','若把多个有柄小囊视为一个整体，它们在叶背形成的圆点叫作什么？'],
      ['sporangia sori spores indusia','什么有柄结构靠囊壁环带帮助开裂、放出孢子？','哪种结构在囊中形成孢子，成熟后借环带参与释放？'],
      ['spores sporangia sori crozier','要追踪蕨从孢子体过渡到配子体，应该关注从囊内散出的哪种微小单位？','在合适条件下，叶背小囊里释放出的什么可以萌发为配子体？']
    ],
    mushroom:[
      ['gills shortGills ring stipe','找出菌盖下从近中央向边缘辐射、内端与菌柄间留有空隙的长片。','哪些长片从盖缘一直伸到接近菌柄的位置，彼此之间还夹着短片？'],
      ['cap capFlesh stipe ring','菌盖最上方哪一层直接覆盖并保护下面的菌肉？','从上方触及菌盖时，首先接触到哪层有保护作用的组织？'],
      ['hymenium trama capFlesh stemFlesh','要用显微镜寻找形成孢子的担子，应从褶片两侧的哪一层取材？','若把菌褶分成中央支撑组织和两侧产孢组织，哪一层直接承担产孢功能？']
    ],
    cat:[
      ['canines upperTeeth lowerTeeth tongue','上下颌切齿与前臼齿之间，共有四枚较长而弯曲的牙。请找出这一组。','张口后，哪四枚细长的尖牙位于切齿后方、前臼齿前方？'],
      ['tongue muzzle canines upperTeeth','什么结构表面有向后倾的乳头，既能辅助吞咽，又能梳理被毛？','口腔中哪个结构依靠向咽部倒伏的乳头帮助梳毛？'],
      ['stomach smallgut caecum colon','要把猫的单胃与牛的四胃室作比较，应追踪吞咽后输送和暂存食物的哪组结构？','食团被舌推向咽部后，在哪一组结构中穿过膈并到达左前腹的储食器官？']
    ],
    horse:[
      ['cheekTeeth incisors tongue head','沿牙列向后看，找出咬合面宽大、有釉质褶叠的一组牙。','切齿后方哪组成排的牙齿有宽阔的研磨面？'],
      ['smallGut stomach cecum largeColon','哪个消化道区段承担酶性消化与营养吸收，末端通向盲肠基部？','哪段肠道从胃的幽门后开始，经过盘曲的空肠吸收营养，最后接到盲肠？'],
      ['cecum stomach largeColon smallGut','与牛在胃内进行的发酵比较，马的小肠末端通向哪个有盲端的发酵场所？','追踪微生物加工草料的后肠部位。哪一段的入口和出口都在基部，尖端指向前腹？']
    ],
    dog:[
      ['airway lungs stomach ribs','从舌根后方下行、进入胸腔后分成左右两支的管道是哪组结构？','沿颈部腹侧找到一根有软骨支撑、进入胸腔后分叉的管道。'],
      ['lungs airway heart diaphragm','心脏两旁的哪对器官让气腔与毛细血管交换氧和二氧化碳？','氧从微小气腔进入血液，主要发生在哪一对分叶的器官中？'],
      ['diaphragm lungs heart ribs','观察一次吸气，哪块分隔胸腹腔的肌肉收缩时会使胸腔容积增大？','把胸腔比作风箱。紧贴肺尾侧的哪块穹隆状肌肉可以改变风箱的容积？']
    ],
    monarch:[
      ['proboscis antenna eyes legs','头部腹面由左右两部分相合而成、能卷曲和展开的喙在哪里？','哪一根位于头下方的细长喙，外形像可以盘卷的吸管？'],
      ['crop gut air tubules','哪个结构能把摄入的蜜液送到腹部前段，暂时储存起来？','花蜜被吸入口中后，哪一段负责运送并暂存食物？'],
      ['gut crop tubules heart','蜜液从暂存的嗉囊继续前进，进入哪一组能消化、吸收和回收水分的肠段？','若要追踪花蜜的养分吸收，再观察残余物的运输，应选嗉囊之后的哪一组结构？']
    ],
    hedgehog:[
      ['coat quills sense nose','请找出覆盖刺猬脸颊和腹侧的柔软毛被。','对照背面的硬刺，哪种柔软的毛被也延伸到了长吻和四肢？'],
      ['quills coat muscle feet','什么防御结构由毛特化而来，在刺猬蜷起时朝向外侧？','当腹部被藏起来时，背面哪一层坚硬的毛能提供防护？'],
      ['muscle quills coat feet','若把蜷缩时的刺被比作束口袋，哪条肌带像收紧袋口的绳子？','刺猬缩成球时，哪处结构沿刺被边缘收紧，帮助把头和足也藏起来？']
    ],
    toad:[
      ['eyes tympana parotoids skin','在头部背侧找出向上突起、有眼睑包围的一对结构。','请定位鼓膜的前上方、周围有可动眼睑的一对感光结构。'],
      ['tympana eyes parotoids skin','眼后下方哪一层薄膜能把空气振动传向中耳？','接收声波并把振动传递到中耳的部位在哪里？'],
      ['parotoids tympana eyes skin','若把眼后区域分为听觉和防御两部分，长椭圆形的防御性腺体是哪一处？','同学把眼后隆起的长条误认为鼓膜。参与防御的那一对隆起实际是什么？']
    ],
    octopus:[
      ['suckers arms beak funnel','在腕朝向口的一侧，找出排列成两列、接近尖端逐渐变小的结构。','哪一组杯状小结构沿腕内侧成行排列？'],
      ['beak arms suckers funnel','腕把食物送向中央后，哪一处用两片角质结构咬取食物？','位于八条腕围成的中央、能够切咬食物的部位是什么？'],
      ['tract caecum digestive ink','若要追踪食物被咬取后的暂存、胃内处理和残渣运送，应沿哪组器官观察？','从食物进入嗉囊到残渣被送向漏斗附近，哪一组器官构成这段通路？']
    ],
    bluetit:[
      ['wing tail plumage feet','从肩部向尾基部收拢、可看到大块飞羽的一对结构在哪里？','背部两侧哪一对折叠结构上，可以找到覆盖在飞羽基部的覆羽？'],
      ['lungs air heart oesophagus','在胸部靠近背壁的哪一组结构中，血液可以和空气交换气体？','哪一组结构包含导入空气的管道和紧贴胸部背壁的气体交换器官？'],
      ['air lungs heart gut','想画一只鸟的通气示意图。肺后方哪一处可扩张的薄壁囊能帮助空气流经肺？','如果把肺比作换气站，肺后方哪个结构像风箱，靠扩张和收缩推动空气流动？']
    ],
    human:[
      ['trachea bronchi esophagus aorta','沿颈部向下看，食管前方哪条单一管道在下端分成左右两支？','从两侧主支气管向上追踪，哪根有软骨支撑的管道位于食管前方？'],
      ['bronchi trachea pulmonaryArtery pulmonaryVein','哪组管道从气管下端分出，经肺门把空气输送到肺内不同区域？','进入肺后仍继续分支、分配空气的管道叫什么？'],
      ['diaphragm lung bronchi heart','想用会移动的薄膜模拟吸气。肺下方哪块肌肉在吸气时收缩下降？','胸腔容积在吸气时增大，哪一处穹隆状结构在肺下方下降，腾出更多空间？']
    ],
    mouse:[
      ['heart lungs liver stomach','胸腔内，哪一个器官靠近腹侧，夹在左右两肺之间？','从肺的两侧向中央找，哪一器官位于两肺之间、由胸廓保护？'],
      ['kidneys adrenal bladder testis','脊柱两侧哪一对器官过滤血液、形成尿液？','哪对器官贴近腹腔后壁，参与水盐平衡并不断产生尿液？'],
      ['bladder kidneys stomach testis','尿液已经从肾沿输尿管流向骨盆，接下来暂时储存在哪里？','观察靠近骨盆的囊状结构，哪一个会随储存尿液的增多而扩张？']
    ],
    spider:[
      ['abdomen carapace spinner epigyne','经细短的腹柄连接在头胸部后方、背面可见十字斑的部分是什么？','哪一处柔软膨大的身体区域位于步足着生处后方，容纳大部分内脏？'],
      ['silk spinner caeca tubules','腹部后半哪一组腺体分泌丝蛋白，经导管送到纺器？','蛛丝形成前，组成丝的蛋白质由腹部哪些结构分泌？'],
      ['spinner silk palps jaws','蛛丝已经沿丝腺的导管到达身体末端。如果只看体表，应在何处寻找出丝管？','若把蛛丝形成过程画成管线图，腹面末端哪组外部结构是这条管线的出口？']
    ],
    gecko:[
      ['tail skin feet fat','泄殖腔后方、由较粗的尾体逐渐过渡到尖端的是哪一段？','在躯干后方寻找带有环节状花纹、末端渐尖的粗大结构。'],
      ['intestine stomach fat cloaca','从胃的幽门向后，哪一段消化吸收营养并将残渣向泄殖腔输送？','腹腔中哪组盘曲的管道既吸收营养，又向后运送食物残渣？'],
      ['fat tail liver intestine','观察缺少食物时可利用的能量储备，除粗尾外，还应找肠袢与腹壁间的哪对组织？','如果只查看腹腔，能找到与尾部脂肪作用相似、左右成对的储能组织吗？']
    ],
    sunflower:[
      ['ray disk bracts palea','花盘边缘一圈向外伸展、看起来像大花瓣的是什么小花？','找出花盘外围构成明亮外缘、具有长舌片的一圈花。'],
      ['anther disk style nectary','管状花内哪个结构由五枚花药合成筒，花柱穿过时可推出花粉？','哪组雄性结构围合成筒，参与集中呈现花粉？'],
      ['pollen anther style ovule','昆虫从一朵小花飞到另一朵，可能把药筒顶端的什么微小颗粒带到柱头上？','想追踪雄配子体随昆虫从药筒抵达柱头的过程，应给哪一种带刺的颗粒做标记？']
    ],
    starfish:[
      ['madreporite spines papulae feet','中央盘的背口面，偏离中心、位于两腕之间的多孔小板在哪里？','翻到口的另一面，找出两腕之间与石管相连的小筛板。'],
      ['vascular feet nerves caeca','哪一组内在管道绕口成环并向各腕延伸，借助液体压力让管足伸出？','哪套内部结构让管足囊收缩时能把液体压入管足？'],
      ['feet spines papulae vascular','观察海星攀附在岩石上的位置。腕下方哪些小结构可以伸缩、附着并牵拉身体？','如果从贴近岩石的一面拍海星移动，沿腕部纵沟成列接触岩石的会是什么？']
    ],
    pigeon:[
      ['bill eyes plumage wings','头部最前端，哪一处覆盖有灰白色蜡膜，膜上可见鼻孔？','找出向前伸出的坚硬取食结构及其基部覆盖鼻孔周围的蜡膜。'],
      ['crop stomach gut pancreas','食物刚被吞下时，颈部的哪一处膨大结构可暂时储存食物？','什么结构由食管在入胸前膨大而成，既能暂存食物，又与育雏期形成鸽乳有关？'],
      ['stomach crop gut pancreas','鸽子吞下谷粒后，要寻找代替磨牙进行机械研磨的器官，应观察哪组结构？','若把饲料从暂存到研磨的过程画出来，嗉囊后面哪组器官会分泌消化液并用厚壁研磨？']
    ],
    earthworm:[
      ['pharynx mouth crop gizzard','在口后方找出位于身体中轴、末端连到嗉囊的消化道前段。','哪一组结构紧跟在口后面，由前方的肌肉段和通向嗉囊的细管组成？'],
      ['crop gizzard intestine pharynx','进入研磨器官之前，哪处薄壁囊能暂时储存碎屑和土壤颗粒？','从食管出来的食物先存放在哪一处薄壁的消化道膨大部？'],
      ['gizzard crop pharynx intestine','蚯蚓没有磨牙。哪里能利用吞入的砂粒和强健肌肉研磨食物？','观察一颗砂粒随食物离开嗉囊的路径，哪一处会利用它帮助粉碎食物？']
    ],
    jelly:[
      ['arms tentacles mouth filaments','哪四条褶皱状的结构从伞下正中开口的四角伸出？','从伞下中央向外、向下伸出的四条带沟槽的结构在哪里？'],
      ['mouth arms stomach tentacles','食物进入胃腔和未消化残渣排出时，共用哪一个开口？','哪一处既接收口腕送来的食物，又把未消化的残渣排出？'],
      ['ring radial stomach bell','把胃循环系统画成车轮。与多条辐管末端相连、像轮圈的是什么？','若从一条辐管末端沿伞缘前往相邻辐管，途中会经过哪条周边通道？']
    ],
    rabbit:[
      ['incisors pegteeth cheekteeth tongue','请找出嘴最前方、上下颌相对的两对大型切齿。','上颌小切齿前方的大牙和下颌前牙合在一起，对应哪一组结构？'],
      ['cheekteeth incisors pegteeth tongue','切齿之后隔着无牙空隙的哪一组牙用带棱的咬合面磨碎草叶？','兔子已经切下草茎，接下来靠口腔后部哪一排牙研磨？'],
      ['caecum stomach intestine colon','牛有瘤胃。要找兔子利用微生物发酵植物成分的场所，应观察腹部哪处大型盲袋？','草料经胃和小肠处理后，哪处盘曲的盲端结构可以借微生物发酵产生短链脂肪酸？']
    ],
    trout:[
      ['operculum skin fins gills','眼后、胸鳍基部前方保护鳃腔的是哪一块骨盖？','从头侧观察，哪组可开合的骨片覆盖在鳃弓外侧？'],
      ['gills operculum heart bladder','什么结构依靠鳃丝上的小片让血液和水交换气体？','沿水流经过鳃盖内侧时，氧通过哪组细丝上的薄片进入血液？'],
      ['heart gills liver kidney','若逆着去鳃换气的血流追踪，哪一个器官提供了泵血的动力？','血液在鳃部接触换气表面之前，是从鳃后下方的哪个器官被泵出的？']
    ],
    bee:[
      ['mouth antennae basket legs','头部下方哪组结构包含可向外伸出的舌？','在触角下面找一找，哪组结构包括上颚和用于吸取液体的舌？'],
      ['crop midgut hindgut basket','工蜂采到的花蜜暂存在腹部前方哪一个囊中？','哪个结构接在食管末端，能暂存花蜜并将内容物送回口部？'],
      ['midgut hindgut crop tubules','若花蜜供工蜂自身消化，越过前胃后，最先进入哪个吸收营养的肠段？','追踪一滴从蜜囊流出的花蜜，前胃与后肠之间哪一段参与消化和吸收？']
    ],
    snail:[
      ['shell foot pore tentacles','哪一处盘旋的硬结构包裹内脏，开口处可看到浅色壳唇？','从背面看，哪一层硬结构最外侧的一圈宽大，边缘形成壳口？'],
      ['pore shell lung foot','身体右侧哪一处开口通过启闭控制空气进出？','想观察空气进出外套腔的入口，应该找壳口边缘右侧哪个可以开闭的孔？'],
      ['lung pore heart gland','如果把蜗牛的呼吸孔比作门，空气穿过门后，哪一处富含血管的腔体完成气体交换？','与鱼鳃比较，在这只陆生蜗牛体内，哪一处腔体的顶部让血淋巴和空气交换气体？']
    ],
    lily:[
      ['stigma style anthers ovary','花中央，哪一处位于花柱顶端，负责接收花粉？','沿花柱从子房向上看，最前端接触花粉的部分是什么？'],
      ['style stigma filaments placenta','哪个细长结构连接柱头与子房，为花粉管向下生长提供通道？','花粉在柱头萌发后，花粉管经过哪一段向子房延伸？'],
      ['ovules ovary placenta pollen','若要从种子往回追溯，在子房内应该找哪些受精后可发育成种子的结构？','一个子房可能形成含许多种子的果实。果实里的每粒种子来自哪一类结构？']
    ]
  };
  const modes={
    cow:'iii',penguin:'ooi',cornsnake:'iii',flytrap:'ooo',crayfish:'ooi',axolotl:'oii',
    ladybird:'oii',perch:'ooi',pea:'oii',seaturtle:'oii',bat:'ooo',fern:'oii',mushroom:'ooi',
    cat:'mmi',horse:'mii',dog:'iii',monarch:'oii',hedgehog:'ooi',toad:'ooo',octopus:'ooi',
    bluetit:'oii',human:'iii',mouse:'iii',spider:'oio',gecko:'oii',sunflower:'ooi',
    starfish:'oio',pigeon:'oii',earthworm:'iii',jelly:'ooi',rabbit:'mmi',trout:'oii',
    bee:'oii',snail:'ooi',lily:'ooi'
  };
  function questions(id,stage){
    return bank[id].map(([keys,a,b],i)=>{
      const [key,...other]=keys.split(' ');
      const mode={i:'inner',o:'outer',m:'mouth'}[modes[id][i]];
      return [id,key,stage==='pre'?a:b,mode,other,skills[i]];
    });
  }
  const storage='morpho-atlas.learning.v1',routes=AtlasExploration.routes;
  const names={i:'独立',a:'辅助',u:'未区分'};
  const records=[];
  let local=true;
  try{
    const saved=localStorage.getItem(storage);
    if(saved){
      for(const r of JSON.parse(saved)){
        const route=routes[r?.id];
        if(!route?.parts||!['pair','trail','practice'].includes(r.kind))continue;
        if(typeof r.marks!=='string'||r.marks.length>route.parts.length||/[^iau]/.test(r.marks))continue;
        if(!['pre','post'].every(k=>Array.isArray(r[k])&&r[k].length<=3&&r[k].every(x=>BIO_MODELS[r.id].parts.some(p=>p.id===x))))continue;
        if(![r.at,r.end].every(t=>Number.isFinite(t)&&Math.abs(t)<8.64e15))continue;
        if(r.kind==='pair'&&r.post.length&&(r.pre.length<3||r.marks.length<route.parts.length))continue;
        records.push(r);
      }
    }else{
      const old=JSON.parse(localStorage.getItem('morpho-atlas.trails.v1')||'{}');
      for(const [id,route] of Object.entries(routes)){
        if(Number.isInteger(old[id])&&old[id]>0&&old[id]<=route.parts.length)
          records.push({id,kind:'trail',marks:'u'.repeat(old[id]),pre:[],post:[],at:0,end:0});
      }
    }
  }catch{local=false;}
  function save(record){
    record.end=Date.now();
    try{localStorage.setItem(storage,JSON.stringify(records));local=true;}catch{local=false;}
  }
  function create(id,kind){
    const record={id,kind,marks:'',pre:[],post:[],at:Date.now(),end:Date.now()};
    records.push(record);return record;
  }
  function progress(id){
    return records.findLast(r=>r.id===id&&(r.kind==='trail'||r.kind==='pair'&&r.pre.length===3));
  }
  const marks=id=>progress(id)?.marks||'';
  const done=r=>!!r&&r.marks.length===routes[r.id].parts.length;
  const pending=id=>records.findLast(r=>r.id===id&&r.kind==='pair'&&r.post.length<3);
  function begin(id){
    const current=progress(id);
    if(!current||done(current)&&current!==pending(id))save(create(id,'trail'));
  }
  function mark(id,direct){
    const r=progress(id);
    if(!r||done(r))return;
    r.marks+=direct?'i':'a';save(r);
  }
  const count=(r,code)=>Array.from(r.marks).filter(x=>x===code).length;
  function steps(r){
    return ['i','a','u'].filter(k=>k!=='u'||r.marks.includes('u')).map(k=>names[k]+' '+count(r,k)).join(' · ');
  }
  function action(id){
    const r=pending(id);
    if(!r||r.pre.length<3)return ['pre',r?'继续前测':'前测'];
    return done(r)?['post',r.post.length?'继续后测':'后测']:['trail','继续探索'];
  }
  function link(id,stage){
    return stage==='trail'?'#observe/'+id+'/trail':'#quiz/'+id+(stage?'-'+stage:'');
  }
  function recordAnswer(id,stage,key){
    let r=pending(id);
    if(stage==='pre'&&!r)r=create(id,'pair');
    if(!r||action(id)[0]!==stage)return;
    r[stage].push(key);save(r);return r;
  }
  function practice(id,keys){
    const r=create(id,'practice');r.post=keys;save(r);
  }
  function score(r,k){
    return r[k].filter((answer,i)=>answer===bank[r.id][i][0].split(' ')[0]).length;
  }
  const points=(r,k)=>r[k].length===3?score(r,k)+' / 3':r[k].length?'已答 '+r[k].length+' / 3':'—';
  function delta(r){
    if(r.pre.length!==3||r.post.length!==3)return '';
    const n=score(r,'post')-score(r,'pre');
    return (n>0?'+':'')+n;
  }
  function phase(r){
    if(r.kind==='practice')return '单独练习';
    if(r.kind==='trail')return done(r)?'探索完成':'探索中';
    return r.pre.length<3?'前测中':!done(r)?'前测完成 · 待探索':r.post.length===3?'前后测完成':r.post.length?'后测中':'待后测';
  }
  function table(){
    const data=[['开始时间 UTC','最近更新 UTC','标本','进度','独立','辅助','未区分','未完成','各步完成方式','前测正确数 / 3','后测正确数 / 3','后测减前测','单独练习正确数 / 3','前测选择（辨认、功能、应用）','后测或练习选择（辨认、功能、应用）']];
    for(const r of records){
      const m=BIO_MODELS[r.id],practice=r.kind==='practice';
      const selected=k=>r[k].map(key=>m.parts.find(p=>p.id===key).name).join('、');
      const value=k=>r[k].length===3?score(r,k):'';
      data.push([r.at?new Date(r.at).toISOString():'',r.end?new Date(r.end).toISOString():'',m.name,phase(r),
        ...['i','a','u'].map(k=>practice?'':count(r,k)),practice?'':routes[r.id].parts.length-r.marks.length,
        practice?'':routes[r.id].parts.map((p,i)=>p.name+' '+(names[r.marks[i]]||'未完成')).join(' / '),
        value('pre'),practice?'':value('post'),delta(r).replace(/^\+/,''),practice?value('post'):'',selected('pre'),selected('post')]);
    }
    return data;
  }
  function download(){
    const csv=table().map(row=>row.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(',')).join('\r\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    a.download='形态志-自主学习.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  }
  function historyDialog(){
    const modal=document.createElement('dialog');
    modal.className='atlas-explore learning-dialog';
    modal.setAttribute('aria-label','学习记录');
    modal.innerHTML=`<div class="dialog-head"><h2>学习记录</h2><button class="explore-close" aria-label="关闭">×</button></div>
      <div class="explore-content"><div class="learn-metrics"></div>
      <p class="explore-intro"></p><div class="trail-head"><h3>各轮记录</h3><button class="trail-start">导出 CSV</button></div>
      <div class="learn-log"></div></div>`;
    const find=q=>modal.querySelector(q);
    const completed=records.filter(r=>r.kind==='pair'&&r.post.length===3);
    const avg=k=>completed.length?(completed.reduce((v,r)=>v+score(r,k),0)/completed.length).toFixed(1):'—';
    const n=new Set(records.filter(done).map(r=>r.id)).size;
    find('.learn-metrics').innerHTML=`<span>已探索<b>${n} / ${Object.keys(routes).length}</b></span><span>完整配对<b>${completed.length} 轮</b></span><span>前测均分<b>${avg('pre')}</b></span><span>后测均分<b>${avg('post')}</b></span>`;
    find('.explore-intro').textContent=(local?'记录仅存于本浏览器。':'浏览器未能保存记录，请在离开前导出。')+
      '直接点中模型记为独立，使用定位或目录记为辅助，旧进度未区分。均分只统计本机完整配对轮次，每测满分 3 分。同考点换问法，分差仅供自查。';
    const list=find('.learn-log');
    if(!records.length)list.textContent='还没有记录。任选一件标本做前测，完成探索后再做后测。';
    for(const r of [...records].sort((a,b)=>b.end-a.end)){
      const item=document.createElement('article');
      const label=document.createElement('strong'),date=document.createElement('small'),line=document.createElement('p');
      label.textContent=BIO_MODELS[r.id].name+' · '+phase(r);
      date.textContent=r.end?new Date(r.end).toLocaleString('zh-CN'):'旧版进度';
      line.textContent=r.kind==='practice'?'练习 '+points(r,'post'):steps(r)+' · 未完成 '+(routes[r.id].parts.length-r.marks.length);
      item.append(label,date,line);
      if(r.kind==='pair'){
        const marks=document.createElement('p');
        marks.textContent='前测 '+points(r,'pre')+'　后测 '+points(r,'post')+(delta(r)?'　变化 '+delta(r)+' 分':'');
        item.append(marks);
      }
      if(pending(r.id)===r){
        const [stage,title]=action(r.id);
        const a=document.createElement('a');a.href=link(r.id,stage);a.textContent=title+' ↗';
        a.onclick=()=>{modal.close();document.querySelector('#explore-map[open]')?.close();};
        item.append(a);
      }
      list.append(item);
    }
    find('.explore-close').onclick=()=>modal.close();
    find('.trail-start').disabled=!records.length;find('.trail-start').onclick=download;
    modal.onclose=()=>modal.remove();
    (document.fullscreenElement||document.body).append(modal);modal.showModal();
  }
  return {questions,marks,names,begin,mark,link,steps,progress,pending,action,score,delta,recordAnswer,practice,historyDialog,table};
})();
