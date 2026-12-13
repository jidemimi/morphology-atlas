# 形态志 · 资料来源与署名

形态志贡献者编写展厅、中文手记和教学几何。原创部分采用 MIT 许可。人体与实验小鼠的扫描派生网格、斑蝶的馆藏照片纹理分别保留下列许可。Three.js 保留上游版权。

## 短被毛纹理与摄影棚光照

荷斯坦奶牛的黑白斑纹随模型绘制。毛丝的局部明暗取自 Rob Mitchell 的实拍照片《Cow hide》（2015，CC0）。项目从牛身局部提取高频亮度，去除原片毛色和大尺度光影，生成离线毛纹 `assets/cow-hair.js`。家马也取用这份灰度细节，依马体各区域的毛流、尺度与底色重新映射。[原片与 CC0 许可](https://commons.wikimedia.org/wiki/File:Cow_hide_%2820793787199%29.jpg)

摄影棚环境光使用 Greg Zaal 为 Poly Haven 拍摄的《Studio Small 03》，以 CC0 分发。展厅将原始线性 HDR 缩至 256 × 128，并离线编码为 `assets/studio-light.js`。模型在转动时按各自材质反射同一光场。[原始 HDRI 与作者](https://polyhaven.com/a/studio_small_03) · [Poly Haven 的 CC0 许可](https://polyhaven.com/license)

## 人体图谱及派生图像

项目说明中的 docs/器官剖面.jpg 含人体心脏网格，采用 CC BY-SA 2.1 Japan。docs/馆藏与观察.jpg 展示原创家养动物模型，采用 MIT 许可。

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan.

人体耳部采用同一图谱中的 FMA 52780。项目在原坐标系中用 0.5 mm 顶点聚类简化这份独立网格，保留双耳与皮肤原有的相对位置。原 STL 的 SHA-256 为 a0c40d50a08a6803e8353c9650f2f4a78f15390864ec2ba728d2429beae8d26b。全馆模型复核页中的人体实拍沿用 BodyParts3D © DBCLS 的 CC BY-SA 2.1 Japan 许可。复核页中的实验小鼠图谱与帝王斑蝶照片派生图沿用各自的 CC BY-SA 4.0 许可，原作者及许可链接见对应条目。

人体网格取自 Kevin-Mattheus-Moerman/BodyParts3D 镜像的 3.0 数据（2011-09-15），固定提交为 `2c83c698788cff57f6317bddcf712e7acfbea7d8`。镜像将 DBCLS 发布的 OBJ 转为二进制 STL。形态志从中选取 87 个 FMA 网格，组成 43 项可选结构。支气管、膈、胆囊与食管分别对应 FMA 7409、13295、7202 与 7131。对分层的皮肤网格，在原始毫米坐标系中按 1.2 mm 间距取得水平切片轮廓，填充并平滑体素后用 Surface Nets 重建外表面，再以二次误差度量减面；对内脏网格，采用顶点聚类并去除退化面。最终以 0.1 mm 坐标步长量化，随后转换显示坐标、计算法线、分配颜色并渲染人体预览。量化步长描述编码精度，实际形状还受原图谱与简化过程影响。

人体几何 assets/human-atlas.js、预览图 assets/human.webp 与从该几何生成的切片和测量数据 assets/model-measures/human.js 均采用 CC BY-SA 2.1 Japan。上述路径相对于离线展厅目录。分享其副本或改编成果时，请保留原作与改编署名、注明改动、标明同一许可并附许可链接。

官方数据档案于 2025-02-27 更新许可，现列 CC Attribution 4.0 International。此处随包使用的固定镜像明确标示 CC BY-SA 2.1 Japan，形态志对这批几何及其派生人体图像沿用该许可。

- [日本生命科学数据库中心 · BodyParts3D 数据库](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html)
- [数据存档 DOI](https://doi.org/10.18908/lsdba.nbdc00837-000)
- [固定 STL 镜像及其 README](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/blob/2c83c698788cff57f6317bddcf712e7acfbea7d8/README.md)
- [固定镜像的内容许可](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/blob/2c83c698788cff57f6317bddcf712e7acfbea7d8/LICENSE_content)
- [CC BY-SA 2.1 Japan 许可](https://creativecommons.org/licenses/by-sa/2.1/jp/)
- [官方档案的现行许可](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)
- [官方更新历史](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/update.html)
- [Mitsuhashi N, Fujieda K, Tamura T, Kawamoto S, Takagi T, Okubo K. BodyParts3D: 3D structure database for anatomical concepts. Nucleic Acids Research, 2009, 37(Database issue), D782–D785](https://doi.org/10.1093/nar/gkn613)

## 实验小鼠图谱及派生图像

Digimouse 由 Belma Dogdas、David Stout、Arion F. Chatziioannou、Richard M. Leahy 等在美国南加州大学完成。原始研究将一只雄性裸鼠的 CT 和冷冻切片配准，并标注组织。USC 以 CC BY-SA 4.0 分发图谱。

形态志采用 MCX 仓库固定提交 `ae9ff70f021da26f3dd245bc97a674c0e7b9cb58` 保存的 0.2 mm 重采样文件 `digimouse.mat`，SHA-256 为 `39e180e98733f05e9668a233f224b7f85c331adc1f0815b7650b99f5d5563e76`。项目由非背景体素重建全身体表包络，并从 20 项独立组织标签提取网格。在共同坐标系中平滑、减面、量化并赋予教学配色，生成 mouse-atlas.js。该扫描派生网格与 docs/小鼠外形与扫描.jpg 中的扫描图像按 CC BY-SA 4.0 分发。另绘的自然姿态模型 mouse-exterior.js 和据此渲染的 mouse.webp 为项目原创，采用 MIT 许可。合并展示扫描面板的小鼠对照图以 CC BY-SA 4.0 分发。

- [Dogdas B, Stout D, Chatziioannou AF, Leahy RM. Digimouse: a 3D whole body mouse atlas from CT and cryosection data. Physics in Medicine & Biology, 2007, 52(3), 577–587](https://doi.org/10.1088/0031-9155/52/3/003)
- [南加州大学 · Digimouse 许可](https://neuroimage.usc.edu/neuro/Digimouse_license)
- [南加州大学 · 同一标本的配准 CT 和原始组织图谱](https://neuroimage.usc.edu/neuro/Digimouse_Download)
- [固定版本 MCX 体素数据文件](https://github.com/fangq/mcx/blob/ae9ff70f021da26f3dd245bc97a674c0e7b9cb58/mcxlab/examples/digimouse.mat)
- [知识共享署名－相同方式共享 4.0 国际许可](https://creativecommons.org/licenses/by-sa/4.0/)

测量界面使用 Dogdas 等（USC）的配准 CT（`ct_data.zip`）和分割图谱（`atlas.zip`）。二者的原始体素边长为 0.1 mm。项目以与 MCX 标签完全一致的取样相位选取 0.2 mm 网格上的原有灰度值，调整横断面行顺序并无损编码；选中器官的轮廓由分割标签单独绘制。离线 CT 图块 `dist/assets/mouse-ct/`、标注与测量数据 `dist/assets/mouse-measurements.js` 以及测量界面实拍 `docs/小鼠器官体积测量.jpg` 沿用 CC BY-SA 4.0。重建工具记录了上游压缩包的 SHA-256，并支持从同一发布地址的归档副本复算。

## 帝王斑蝶翅面及派生图像

Didier Descouens 摄影，Muséum de Toulouse（法国图卢兹博物馆）藏雄性帝王斑蝶，产地为加拿大魁北克省 Lac Valmont。项目使用该雄蝶的背面和腹面实物照片，分别适配翅片网格，生成离线双面纹理。几何、体内结构与中文科普说明由形态志贡献者制作。

原始照片及本项目据此制作的 `dist/assets/monarch-wings.js`、`dist/assets/monarch.webp` 依 CC BY-SA 4.0 分发。转用这些影像时，请保留摄影作者、馆藏与改编署名，说明所做改动，并随附相同许可。

- [Didier Descouens · 雄性帝王斑蝶背面照片（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_dos.jpg)
- [Didier Descouens · 雄性帝王斑蝶腹面照片（Wikimedia Commons）](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_ventre.jpg)
- [知识共享署名－相同方式共享 4.0 国际许可](https://creativecommons.org/licenses/by-sa/4.0/)

## 实验室网格、实物扫描与计算工具

定量实验与批量比较.jpg 中的双肾演示图沿用 Digimouse 的 CC BY-SA 4.0。心室活动演示.png 和平静呼吸手机演示.png 中的人体图谱依 CC BY-SA 2.1 Japan 分发。

小鼠20项五档实测.csv 与小鼠逐项选档.jpg 是形态志在 Digimouse 数据上运行五档网格简化与连通性核验后导出的读数、页面实拍，沿用该数据的 CC BY-SA 4.0 许可。

Digimouse 的 20 项器官网格由形态志从 0.2 mm 组织标签平滑重建。assets/mouse-original/ 保存减面前的顶点与面，和 docs/定量实验室.jpg 一并采用 CC BY-SA 4.0。原作与标注来源见上方实验小鼠图谱条目。

意大利比萨大学自然史博物馆的九份骨骼扫描（七个馆号）经形态志清理、简化、旋转和编码，用于 assets/scans/、实验室吻形对照与 docs/ 内的扫描实拍。原鸽另裁去支架和底座。部分网格经非流形冲突面清理后保留开放边。原作及这些派生数据均依 CC BY-SA 4.0 分发。请保留作者、原作链接、改动说明和许可，并按同一许可分享改编数据。
- [SimoneFarina77 · 亚洲象下颌骨 C 1449](https://commons.wikimedia.org/wiki/File:Elephas_maximus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_1449.stl)
- [SimoneFarina77 · 灰海豚右前肢 C 3257](https://commons.wikimedia.org/wiki/File:Grampus_griseus_%28right_forelimb%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_3257.stl)
- [SimoneFarina77 · 原鸽 AV 6664](https://commons.wikimedia.org/wiki/File:Columba_livia_3d_scan_Natural_History_Museum_University_of_Pisa_AV_6664.stl)
- [Patrizia17 · 蠵龟 B 32](https://commons.wikimedia.org/wiki/File:Caretta_caretta_skull_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl)
- [Patrizia17 · 尼罗鳄 B 2163](https://commons.wikimedia.org/wiki/File:Crocodylus_niloticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl)
- [Patrizia17 · 密西西比短吻鳄颅骨 B 2160](https://commons.wikimedia.org/wiki/File:Alligator_mississippiensis_3d_scan_Natural_History_Museum_University_of_Pisa_B_2160.stl)
- [Patrizia17 · 恒河鳄颅骨与下颌 B 57](https://commons.wikimedia.org/wiki/File:Gavialis_gangeticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_57.stl)
- [Patrizia17 · 蠵龟下颌骨 B 32](https://commons.wikimedia.org/wiki/File:Caretta_caretta_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl)
- [Patrizia17 · 尼罗鳄下颌骨 B 2163](https://commons.wikimedia.org/wiki/File:Crocodylus_niloticus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl)
- [CC BY-SA 4.0 国际许可](https://creativecommons.org/licenses/by-sa/4.0/)

形态志另从同一图谱裁取脾脏和双肾标签，保留 0.2 mm 间距并转换为 NIfTI-1。示例 assets/digimouse-labels.nii.gz 及其离线副本 assets/digimouse-example.js 沿用 CC BY-SA 4.0。

网格简化使用 meshoptimizer v0.25，© 2016–2025 Arseny Kapoulkine，MIT 许可。vendor/meshopt-simplifier.js 将原模块封装为本地工作线程可用的工厂函数，保留原许可全文。
- [meshoptimizer 原始模块](https://github.com/zeux/meshoptimizer/blob/v0.25/js/meshopt_simplifier.js)

## 三维引擎

`vendor/three.min.js` 为 Three.js r160。Copyright © 2010–2023 three.js authors。MIT 许可原文随引擎保存于 `vendor/three-LICENSE.txt`。 [Three.js r160 许可证](https://github.com/mrdoob/three.js/blob/r160/LICENSE)

## 各标本的形态与科普资料

以下资料用于核对物种鉴别、器官位置和功能。模型中的教学着色、形态简化和中文手记由项目制作。可在观察室的“工具”中打开“资料”，找到本标本的参考入口。

### 美西螈 · Ambystoma mexicanum

白体黑眼型成年个体的原创教学模型。三对外鳃保留各自的鳃柄和鳃丝，鳃丝数量、姿态及颜色为示意。椎节和肠袢按观察尺度减数。模型将脑、心、肺、肝与泌尿消化器官绘在同一体轴上。

- [美国地质调查局 · 美西螈的形态、生境与终生外鳃](https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=3973)
- [Gross and ultrasonographic anatomy of the coelomic organs of healthy axolotls · 体腔器官解剖](https://pubmed.ncbi.nlm.nih.gov/38251990/)
- [Magnetic resonance imaging and histology of the axolotl brain · 脑图谱](https://pmc.ncbi.nlm.nih.gov/articles/PMC8110773/)
- [肯塔基大学 Ambystoma Genetic Stock Center · 外部结构、头部近照与白色个体](https://ambystoma.uky.edu/teachers-materials/images/)
- [Saito 等 · 美西螈外鳃的完整鳃柄与鳃丝，图 1–2](https://doi.org/10.1016/j.ydbio.2019.04.011)
- [Animal Animator · 美西螈全身三维模型](https://sketchfab.com/3d-models/pink-axolotl-ambystoma-mexicanum-d9740a64074d40c98f87bc793f12cef5)

### 欧洲河鲈 · Perca fluviatilis

成年个体的原创教学重建。配色用于分辨组织。图中鳃丝、鳍条和脑叶按观察尺度简化，内脏体积、体形和颜色仅代表本模型。

- [欧盟委员会 · 欧洲河鲈的检索特征](https://fish-commercial-names.ec.europa.eu/fish-names/species/perca-fluviatilis_en)
- [联合国粮农组织 · 欧亚河鲈与黄鲈的生物学综述](https://www.fao.org/4/ap921e/ap921e.pdf)
- [北中部地区水产养殖中心 · 鲈类基本解剖图](https://www.ncrac.org/files/presentation/file/fish_anatomy_and_disease_diagnosis.pdf)
- [爱尔兰内陆渔业局 · 河鲈栉鳞实物图（图 2.3）](https://www.fisheriesireland.ie/sites/default/files/migrated/docman/ifish/IFISH_VOL1_Manual%20on%20Ageing_2019-v2.pdf#page=12)
- [Voronina 与 Hughes · 河鲈与虹鳟的侧线鳞显微图](https://doi.org/10.1111/j.1463-6395.2011.00534.x)
- [NikoNappu · 欧洲河鲈全身三维模型](https://sketchfab.com/3d-models/ahven-abborre-perch-42de48ccdcde46c0b6170015e76c8c3a)

### 七星瓢虫 · Coccinella septempunctata

依据成年七星瓢虫典型斑型绘制。将折叠后翅、气管和马氏管适度加粗，部分肌束、管道分支和体表刻点按观察尺度减数，内部颜色用于辨识。教学网格未按真实昆虫尺寸标定。

- [密歇根大学动物博物馆 · 七星瓢虫的斑型与形态](https://animaldiversity.org/accounts/Coccinella_septempunctata/)
- [加州大学综合害虫管理项目 · 七星瓢虫的识别特征及食性](https://ipm.ucanr.edu/natural-enemies/sevenspotted-lady-beetle/)
- [Saito 等 · 七星瓢虫后翅折叠机制](https://pmc.ncbi.nlm.nih.gov/articles/PMC5465895/)
- [Bell 等 · 七星瓢虫马氏管的显微 CT 与解剖观察](https://onlinelibrary.wiley.com/doi/10.1155/2012/348348)
- [Brian Trepanier · 七星瓢虫成虫三维模型](https://sketchfab.com/3d-models/ladybug-insect-42aab203e4a449e189b9b9960b3689b8)

### 豌豆 · Pisum sativum

采用农业与植物志常用学名 Pisum sativum；Kew 同时以 Lathyrus oleraceus 收录。用一株开花结果的栽培材料作教学示意。右荚人为展开，一粒种子局部揭去种皮并放大胚轴，根瘤和花蕊细节为辨认适当放大。

- [英国皇家植物园邱园 · 豌豆及其叶、花和果实](https://www.kew.org/plants/pea)
- [日本国际农林水产业研究中心 · Pisum sativum 形态记录](https://www.jircas.go.jp/en/database/thaivege/085)
- [邱园 Plants of the World Online · 豌豆的名称、托叶与二体雄蕊](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:501912-1/general-information)
- [美国农业部自然资源保护局 · 豌豆的根系与共生固氮](https://www.nrcs.usda.gov/plantmaterials/nypmctn13507.pdf)
- [floraZia · 同种整荚与开荚三维标本](https://sketchfab.com/3d-models/cc0-green-peas-pisum-sativum-05908c8d65fa47eda081f96bdb35e07a)

### 绿海龟 · Chelonia mydas

原创成年雌龟游泳姿态。盾片按典型排列建模，颜色和纹理为个体示意。内部器官依解剖位置重建，小肠袢、骨骼和血管分支有所简化。部分结构经加粗，色彩用于辨认。

- [美国鱼类及野生动物管理局 · 绿海龟实物照片与辨识特征](https://www.fws.gov/species/green-sea-turtle-chelonia-mydas)
- [联合国粮农组织 · 绿海龟物种鉴别：头鳞、背甲盾片与喙缘](https://www.fao.org/4/y4162e/y4162e73.pdf#page=8)
- [美国国家海洋和大气管理局 · 海龟外部标志与绿海龟脏器解剖图](https://www.aoml.noaa.gov/general/graphics/lib/turtles.htm)
- [Jeanette Wyneken · The Anatomy of Sea Turtles，NOAA 解剖图谱](https://repository.library.noaa.gov/view/noaa/8502)
- [绿海龟经腹甲的体腔超声实测与脏器定位](https://pmc.ncbi.nlm.nih.gov/articles/PMC6500861/)
- [Digital Life · 幼年绿海龟三维重建](https://sketchfab.com/3d-models/model-72b-juvenile-green-sea-turtle-c90a930f8b2a4cc8bc516742a0df01d9)

### 普通长耳蝠 · Plecotus auritus

成年个体教学重建，以半展翼、腹面朝前的静态姿态展示。外形参考本物种资料；内脏参考食虫性蝙蝠及哺乳类共有解剖。耳蜗、肋弓、肺叶分界、肠袢和膜内血管均有简化，颜色用于识别。

- [联合国《迁徙物种公约》· 普通长耳蝠与栖息环境](https://www.cms.int/species/plecotus-auritus)
- [布里斯托大学 · 普通长耳蝠的外形、耳屏与觅食](https://www.bio.bris.ac.uk/research/bats/britishbats/batpages/brownlongeared.htm)
- [Bat Conservation Trust · 普通长耳蝠照片与飞行](https://www.bats.org.uk/about-bats/what-are-bats/uk-bats/brown-long-eared-bat)
- [密歇根大学动物博物馆 · 蝙蝠的翼与尾](https://animaldiversity.org/collections/mammal_anatomy/bat_wings/)
- [Naturalis 生物多样性中心 · 长耳蝠耳廓、耳屏与尾](https://bats-india.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?epi=152&id=112898)
- [Chiroptera · 翼手目比较解剖](https://pmc.ncbi.nlm.nih.gov/articles/PMC7182108/)
- [食虫性近缘蝙蝠消化道研究 · 普通伏翼](https://pmc.ncbi.nlm.nih.gov/articles/PMC4503967/)
- [波兰科学院哺乳动物研究所 · 普通长耳蝠颅骨显微 CT](https://sketchfab.com/3d-models/plecotus-auritus-brown-long-eared-bat-e472317873c24e278d39ce122a81e2d9)

### 欧洲鳞毛蕨 · Dryopteris filix-mas

完整孢子体的教学示意。成熟叶的羽片和小羽片减数绘制，孢子囊群集中选绘在一枚上部羽片，囊体、环带和孢子局部放大。根状茎表示横卧的一段，颜色用于区分组织。

- [《中国植物志》· 欧洲鳞毛蕨（第5卷第1分册）](https://www.iplant.cn/info/Dryopteris%20filix-mas?t=z)
- [Flora of New Zealand · Dryopteris filix-mas 形态与实物图](https://www.nzflora.info/factsheet/taxon/Dryopteris-filix-mas.html)
- [奥克兰大学 · 薄囊蕨孢子囊和环带形态](https://www.nzplants.auckland.ac.nz/en/about/ferns/reproduction/sporangium.html)
- [К. И. Мейер · 植物系统学，欧洲鳞毛蕨根状茎与分体中柱图159–160](https://msu-botany.ru/gallery/meyer_1947_sist_arheg_rast.pdf#page=180)
- [PlantCatalog · 成年欧洲鳞毛蕨夏季三维模型](https://sketchfab.com/3d-models/realistic-hd-male-fern-350-5186272e16e3414e9240e093f37c3bf3)

### 双孢蘑菇 · Agaricus bisporus

褶片、菌环和菌肉为原创教学重建。内部模式抽取部分菌褶并加厚子实层，基部仅展示少量放大的菌丝束，各组织颜色用于辨认。

- [不列颠哥伦比亚大学 E-Flora BC · 双孢蘑菇形态记录](https://linnet.geog.ubc.ca/Atlas/Atlas.aspx?noTransfer=1&sciname=Agaricus+bisporus)
- [昆士兰真菌学会 · Agaricus bisporus 标本与显微特征](https://www.qldfungi.org.au/wp-content/uploads/FoQs/A-Agaricus/Agaricus-bisporus.pdf)
- [MushroomExpert · 褐色品系、离生菌褶及短菌褶](https://www.mushroomexpert.com/agaricus_bisporus.html)
- [Vincent Arrouays / KSQMS · Portobello Mushroom Scan](https://sketchfab.com/3d-models/portobello-mushroom-scan-eae862afbdd54c00866d741c54d8f286)
- [UT Austin · DigiMorph 双孢蘑菇 CT](https://digimorph.org/specimens/Agaricus_bisporus/)

### 荷斯坦奶牛 · Bos taurus

- [明尼苏达大学兽医解剖学 · 牛腹腔与四个胃室](https://open.lib.umn.edu/ungulateanatomylabguide/chapter/part-3-bovine-abdomen/)
- [科罗拉多州立大学 · 反刍动物胃室解剖](https://vivo.colostate.edu/hbooks/pathphys/digestion/herbivores/rumen_anat.html)
- [美国荷斯坦牛协会 · 品种特征](https://www.holsteinusa.com/pdf/fact_sheet_cattle.pdf)
- [威斯康星大学推广部 · 奶牛乳房解剖](https://dairy.extension.wisc.edu/files/2023/09/Udder_of_Cow_HS_Edits-1.pdf)
- [宾夕法尼亚州立大学推广部 · 母牛的生殖系统](https://extension.psu.edu/dairy-repro-101-anatomy-and-function-in-a-dairy-cow)
- [明尼苏达大学 · 牛腹内脏与肾的位置](https://pressbooks.umn.edu/largeanimalanatomy/chapter/abdomen-2/)
- [牛鼻唇镜的解剖、纹理与牛个体识别研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC12372609/)
- [科罗拉多州立大学 · 反刍兽牙式和牛颊齿磨面实物图](https://vivo.colostate.edu/hbooks/pathphys/digestion/pregastric/cowpage.html)
- [密西西比州立大学推广部 · 成年牛前齿、齿垫照片及颊齿位置](https://extension.msstate.edu/sites/default/files/2025-08/P2779_web.pdf)
- [明尼苏达大学兽医解剖 · 牛眼的瞳孔、虹膜颗粒与瞬膜](https://vanat.ahc.umn.edu/ungDissect/Lab19/Img19-14.html)
- [田纳西大学推广部 · 成年荷斯坦母牛侧面实照](https://utdairy.tennessee.edu/wp-content/uploads/sites/104/2020/11/DairySkillathonStudyguide2020.pdf#page=6)
- [《反刍动物解剖指南》图 1.17 · 牛头颈侧面解剖，咬肌、腮腺与胸骨下颌肌](https://catalogimages.wiley.com/images/db/pdf/9781119800835.excerpt.pdf#page=25)
- [威斯康星大学麦迪逊分校推广部 · 荷斯坦牛体型、额头、下颌和宽吻特征](https://fyi.extension.wisc.edu/dairyyouth/files/2014/03/Linear_Holstein_BW_FINAL2.pdf)
- [Algra 等 · 奶牛角的骨性角突、角质鞘与热成像观察](https://www.mdpi.com/2076-2615/13/3/500)
- [爱给网 · 用户提供的有角奶牛多视角造型参考](https://www.aigei.com/3d/model/nai_niu/)
- [兽医外科学 · 牛的唇、靠前的口角与口腔结构](https://veteriankey.com/surgery-of-the-bovine-digestive-system/)
- [隆德大学生物博物馆 · 家牛头骨与角突三维扫描](https://sketchfab.com/3d-models/cranium-of-cattle-bos-taurus-domesticus-214c87a938e745ad8b78db03c1e032ed)

### 家猫 · Felis catus

- [家猫斑纹形成的遗传研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC3709578/)
- [家猫舌乳头与梳毛功能](https://doi.org/10.1073/pnas.1809544115)
- [家猫消化道解剖综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC10451872/)
- [家猫肾脏的形态与影像](https://pmc.ncbi.nlm.nih.gov/articles/PMC11514209/)
- [明尼苏达大学 · 犬猫胸腔和肺叶解剖](https://vanat.ahc.umn.edu/carnLabs/Lab11/Lab11.html)
- [明尼苏达大学 · 犬猫腹部脏器](https://vanat.ahc.umn.edu/carnLabs/Lab16/Lab16.html)
- [明尼苏达大学 · 犬猫腹腔与泌尿生殖器官](https://vanat.ahc.umn.edu/carnLabs/Lab17/Lab17.html)
- [Journal of Feline Medicine and Surgery · 家猫口腔与唇、口角解剖](https://pmc.ncbi.nlm.nih.gov/articles/PMC11044610/)
- [世界小动物兽医师协会 · 犬猫齿式、牙齿排列与咬合](https://doi.org/10.1111/jsap.13132)
- [兽医比较眼解剖 · 眼裂、眼睑和角膜](https://pmc.ncbi.nlm.nih.gov/articles/PMC7170210/)
- [猫犬面部照片 · Saint-Nom-la-Bretèche 市镇动物收容服务](https://saint-nom-la-breteche.fr/services-et-demarches/prevention-et-securite/fourriere-animale-intercommunale)
- [罗德岛设计学院 Nature Lab · 家猫颅骨 18.85 三维扫描](https://sketchfab.com/3d-models/domestic-cat-skull-full-42f9f5f91f1844688bf717a59586da40)

### 家马 · Equus caballus

- [明尼苏达大学 · 马的体构与四肢关节](https://extension.umn.edu/agriculture/animals-and-livestock/horse/conformation-of-the-horse)
- [明尼苏达大学兽医解剖 · 马腹部、盲肠和双层大结肠](https://pressbooks.umn.edu/ungulateanatomylabguide/chapter/part-2-equine-abdomen/)
- [明尼苏达大学兽医解剖 · 马鼻咽与咽鼓管憩室](https://vanat.ahc.umn.edu/ungDissect/Lab20/Lab20.html)
- [明尼苏达大学兽医解剖 · 马的气道、肺与心脏](https://pressbooks.umn.edu/largeanimalanatomy/chapter/thorax/)
- [北卡罗来纳州立大学 · 家畜解剖图解，马胰环与十二指肠](https://repository.lib.ncsu.edu/server/api/core/bitstreams/6051847d-f70e-4cb3-a0e2-088c9c0254eb/content#page=123)
- [马的乳腺解剖与发育综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC8236023/)
- [阿肯色大学 · 母马生殖器官及排卵窝图解](https://www.uaex.uada.edu/publications/pdf/FSA-3039.pdf)
- [法国马匹与马术研究院 IFCE · 马的唇、触毛及采食](https://equipedia.ifce.fr/en/equipedia-the-universe-of-the-horse-ifce/breeding-and-keeping-horses/feeding/nutrition-and-rations/the-horses-mouth-an-anatomy-suited-to-a-herbivorous-diet)
- [Rob Mitchell · Cow hide（CC0，仅借用实拍短毛的高频明暗，不含牛体花纹）](https://commons.wikimedia.org/wiki/File:Cow_hide_%2820793787199%29.jpg)
- [比萨大学自然史博物馆 · 家马头部解剖制备 C 528](https://sketchfab.com/3d-models/horse-3c814ab1f9e5458397ad125349cdb16e)

### 比格犬 · Canis lupus familiaris

- [英国皇家养犬俱乐部 · 比格外形与毛色](https://www.royalkennelclub.com/breed-standards/hound/beagle/)
- [美国养犬俱乐部 · 比格犬种描述](https://www.akc.org/dog-breeds/beagle/)
- [犬与猫的盲肠、结肠比较解剖](https://veteriankey.com/colon/)
- [明尼苏达大学 · 犬猫胸腔和肺叶解剖](https://vanat.ahc.umn.edu/carnLabs/Lab11/Lab11.html)
- [明尼苏达大学 · 犬猫腹部脏器](https://vanat.ahc.umn.edu/carnLabs/Lab16/Lab16.html)
- [明尼苏达大学 · 犬猫腹腔与泌尿生殖器官](https://vanat.ahc.umn.edu/carnLabs/Lab17/Lab17.html)
- [明尼苏达大学 · 鼻镜、人中、口唇和舌的解剖](https://vanat.ahc.umn.edu/carnLabs/Lab22/Lab22.html)
- [Frontiers in Veterinary Science · 犬猫上唇与口角的毗邻](https://doi.org/10.3389/fvets.2018.00144)
- [世界小动物兽医师协会 · 犬猫齿式、牙齿排列与咬合](https://doi.org/10.1111/jsap.13132)
- [兽医比较眼解剖 · 眼裂、眼睑和角膜](https://pmc.ncbi.nlm.nih.gov/articles/PMC7170210/)
- [猫犬面部照片 · Saint-Nom-la-Bretèche 市镇动物收容服务](https://saint-nom-la-breteche.fr/services-et-demarches/prevention-et-securite/fourriere-animale-intercommunale)
- [deep3dstudio · 幼年比格犬全身三维扫描](https://sketchfab.com/3d-models/walking-dog-27-3b080453ab884d1abebcc1a97502ce1d)

### 帝王斑蝶 · Danaus plexippus

- [北卡罗来纳州立大学 · 昆虫背血管](https://genent.cals.ncsu.edu/bug-bytes/circulatory-system/)
- [蛱蝶科成虫精巢比较解剖与显微观察](https://www.sciencedirect.com/science/article/abs/pii/S0968432817304018)
- [Didier Descouens / Muséum de Toulouse · 雄性标本背面，CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_dos.jpg)
- [Didier Descouens / Muséum de Toulouse · 同一标本腹面，CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_ventre.jpg)
- [美国鱼类与野生动物管理局 · 帝王斑蝶](https://www.fws.gov/species/monarch-danaus-plexippus)
- [美国鱼类与野生动物管理局 · 物种状况评估与成虫图版](https://www.fws.gov/sites/default/files/documents/2025-01/ssa_monarch-butterfly_2024.pdf)
- [加拿大环境与气候变化部 · 成虫辨识与雌雄特征](https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/management-plans/monarch-2016.html)
- [北卡罗来纳州立大学 · 昆虫消化系统](https://genent.cals.ncsu.edu/bug-bytes/digestive-system/)
- [弗吉尼亚理工大学 / Maureen Saverot · 帝王斑蝶馆藏三维标本](https://sketchfab.com/3d-models/monarch-butterfly-3a5fc9a496cb402297ffdb6700d2ab60)

### 欧洲刺猬 · Erinaceus europaeus

- [密歇根大学 ADW · 欧洲刺猬的被毛、背刺和五趾足](https://animaldiversity.org/accounts/Erinaceus_europaeus/)
- [LafeberVet · 欧洲刺猬、背刺与卷曲肌](https://lafeber.com/vet/basic-information-sheet-european-hedgehog/)
- [欧洲刺猬鼻腔与感觉结构的解剖学研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC12535753/)
- [欧洲刺猬肺叶的肉眼解剖](https://pmc.ncbi.nlm.nih.gov/articles/PMC10804698/)
- [刺猬消化道的比较解剖与组织学](https://doi.org/10.1111/1749-4877.70219)
- [Pfäffle · 欧洲刺猬生殖解剖，图 15、16B（据 Reeve）](https://publikationen.bibliothek.kit.edu/1000020384/1500126#page=50)
- [Deanesly · 欧洲刺猬雌性生殖周期](https://doi.org/10.1098/rstb.1934.0006)
- [The Watt Institution · 刺猬亚科全身装架标本](https://sketchfab.com/3d-models/hedgehog-erinaceinae-6d05b26e7a974c4cb1a0542cc7d97ea0)
- [索邦大学 SorbonNum · 欧洲刺猬全身摄影测量](https://sketchfab.com/3d-models/erinaceus-europaeus-ed2d71f60a4649afaee2ab01ce61e8a7)

### 普通蟾蜍 · Bufo bufo

- [Froglife · 普通蟾蜍的鉴别与生活史](https://www.froglife.org/who-we-are/common-toad-2/)
- [荷兰自然生物多样性中心 · 普通蟾蜍的眼、鼓膜与皮肤](https://reptiles-and-amphibians.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/nsr_taxon.php?id=98975)
- [NCERT 生物学教材 · 无尾两栖类的体腔器官及消化道](https://ncert.nic.in/textbook/pdf/kebo107.pdf)
- [Journal of Morphology · 无尾类泄殖腔与膀胱的连通](https://pmc.ncbi.nlm.nih.gov/articles/PMC7898512/)
- [The Leavey Lab · 普通蟾蜍骨盆与后肢增强 CT 分割](https://sketchfab.com/3d-models/bufo-bufo-dicect-frog-83d831417db843a1980d13e2f4680ec8)

### 普通章鱼 · Octopus vulgaris

- [英国海洋生物协会 MarLIN · 普通章鱼](https://www.marlin.ac.uk/species/detail/1117)
- [Frontiers in Physiology · 普通章鱼完整消化道及其位置关系](https://doi.org/10.3389/fphys.2022.928013)
- [史密森尼海洋门户 · 头足动物形态与功能](https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives)
- [联合国粮农组织 · 头足类物种目录](https://www.fao.org/4/i3489e/i3489e.pdf)
- [头足类功能解剖学 · 普通章鱼消化系统解剖图](https://phlconnect.ched.gov.ph/admin/uploads/add217938e07bb1fd8796e0315b88c10/2019BookHandbookOfPathogensAndDiseases.pdf)
- [Tramacere 等 · 普通章鱼吸盘组织学与磁共振三维重建，图 4](https://journals.plos.org/plosone/article/figure?id=10.1371/journal.pone.0065074.g004)
- [Thalassa Patrimoni Subaquàtic · 普通章鱼水下摄影测量](https://sketchfab.com/3d-models/octopus-vulgaris-9a306181bb8741d69b2053da556aeab5)

### 欧亚蓝山雀 · Cyanistes caeruleus

- [英国皇家鸟类保护协会 · 欧亚蓝山雀](https://www.rspb.org.uk/birds-and-wildlife/blue-tit)
- [英国鸟类学信托 · 物种与生境](https://www.bto.org/learn/about-birds/birdfacts/blue-tit)
- [鸟类呼吸系统的结构与功能](https://pmc.ncbi.nlm.nih.gov/articles/PMC11864839/)
- [Clinical Avian Medicine · 鸟类消化系统](https://www.ivis.org/library/clinical-avian-medicine/evaluating-and-treating-gastrointestinal-system)
- [北卡罗来纳州立大学 · 鸟类解剖导览（肾、输尿管与泄殖腔）](https://repository.lib.ncsu.edu/server/api/core/bitstreams/d7d22209-3a9c-4c5d-9296-e6eadfab3f29/content)
- [Fayer Wildlife 3D · 蓝山雀全身三维模型](https://sketchfab.com/3d-models/eurasian-blue-tit-9a5d6541762249bb98ab30f5c81fc0a7)

### 人体 · Homo sapiens

- [BodyParts3D · 日本生命科学数据库中心（DBCLS）](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html)
- [所用 3.0 网格及署名许可 · BodyParts3D STL 镜像](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D/tree/2c83c698788cff57f6317bddcf712e7acfbea7d8)
- [OpenStax · Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e)
- [圣乔治大学生物医学可视化中心 · 人体塑化心脏摄影测量](https://sketchfab.com/3d-models/human-plastinated-heart-photogrammetry-0786d2afbe5d472f87deaff599e2591f)
- [Mitsuhashi 等 · BodyParts3D 图谱构建方法](https://doi.org/10.1093/nar/gkn613)

### 实验小鼠 · Mus musculus

- [密歇根大学 ADW · 小家鼠的体型、耳和长尾](https://animaldiversity.org/accounts/Mus_musculus/)
- [Charles River · 无胸腺裸鼠外观](https://www.criver.com/products-services/find-model/athymic-nude-mouse)
- [Mus musculus 颌面形态研究 · 上下唇与唇沟](https://pmc.ncbi.nlm.nih.gov/articles/PMC11871421/)

- [Dogdas 等 · Digimouse 全身图谱论文](https://doi.org/10.1088/0031-9155/52/3/003)
- [南加州大学 · 图谱与分割范围](https://neuroimage.usc.edu/neuro/Digimouse)
- [MCX · 本件使用的固定版本标注矩阵](https://github.com/fangq/mcx/blob/ae9ff70f021da26f3dd245bc97a674c0e7b9cb58/mcxlab/examples/digimouse.mat)
- [Fang · 21 个组织标签对照](https://mcx.space/wiki/index.cgi?MMC/DigimouseMesh)
- [Digimouse · 署名与许可](https://neuroimage.usc.edu/neuro/Digimouse_license)
- [波兰科学院哺乳动物研究所 · 小家鼠颅骨显微 CT（教学外形对照）](https://sketchfab.com/3d-models/mus-musculus-house-mouse-mysz-domowa-7b12588d2843489aa75ce37f8d9b1f0e)
- [南加州大学 · 同一标本的配准 CT 和原始组织图谱](https://neuroimage.usc.edu/neuro/Digimouse_Download)

### 十字园蛛 · Araneus diadematus

- [密歇根大学动物多样性网 · 十字园蛛及雌性解剖](https://animaldiversity.org/accounts/Araneus_diadematus/)
- [澳大利亚博物馆 · 蜘蛛的身体、肺、循环和纺器](https://australian.museum/learn/animals/spiders/spider-structure/)
- [维多利亚大学 · 蜘蛛解剖图](https://continuingstudies.uvic.ca/media/gvub00zo/interpreting-nature-volume-2-master.pdf)
- [Kovoor 与 Zylberberg · 十字园蛛梨状丝腺超微结构](https://pubmed.ncbi.nlm.nih.gov/7434338/)
- [柏林自然博物馆 · 十字园蛛实物三维表面](https://busymuseums.mfn.dsm.museum/?p=191)

### 豹纹守宫 · Eublepharis macularius

- [圣迭戈动物园野生生物联盟 · 豹纹守宫](https://animals.sandiegozoo.org/animals/leopard-gecko)
- [豹纹守宫正常解剖结构的超声影像研究](https://pubmed.ncbi.nlm.nih.gov/29458234/)
- [四种蜥蜴泌尿生殖系统的比较超声研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC12357754/)
- [WildMesh · 豹纹守宫全身三维模型](https://sketchfab.com/3d-models/leopard-gecko-gameready-model-9547d01197f346938259283ddb6d0903)

### 向日葵 · Helianthus annuus

- [PalDat 维也纳花粉数据库 · 向日葵花粉](https://www.paldat.org/pub/Helianthus_annuus/304619)
- [向日葵盘状蜜腺的显微结构](https://doi.org/10.1080/00218839.1985.11100665)
- [得克萨斯大学植物标本馆 · 普通向日葵的花与果实](https://w3.biosci.utexas.edu/prc/K12/pages/Helianthus%20annuus.html)
- [Flora of North America · Helianthus annuus](https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=200024005)
- [美国农业部农业研究局 · 向日葵小花解剖](https://www.ars.usda.gov/ARSUserFiles/31186/anatomicalsunflower.pdf)
- [Marshall 等 · 花盘各轮小花的开花节律](https://pmc.ncbi.nlm.nih.gov/articles/PMC9977281/)
- [英国皇家植物园邱园 · Helianthus annuus](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:119003-2/general-information)
- [ffish.asia / floraZia.com · CC0 Sunflower, Helianthus annuus](https://sketchfab.com/3d-models/cc0-sunflower-helianthus-annuus-2ee915257e4042debfc7992d39af1417)
- [KU Leuven · X-Plant 向日葵 X 射线三维体数据及纵切面](https://www.biw.kuleuven.be/biosyst/mebios/downloads/3d-x-ray-images-of-plant-organs/flowers/Sunflower/Sunflower)

### 普通海星 · Asterias rubens

- [英国海洋生物协会 MarLIN · 普通海星](https://www.marlin.ac.uk/species/detail/1194)
- [澳大利亚博物馆 · 普通海星消化道结构与功能](https://journals.australian.museum/media/Uploads/Journals/17583/356.pdf)
- [Journal of Anatomy · 普通海星体壁与腕横切面](https://doi.org/10.1111/joa.12646)
- [普通海星解剖图 · 腕内生殖腺与成对幽门盲囊](https://pmc.ncbi.nlm.nih.gov/articles/PMC10952978/)
- [挪威海洋研究所 · 海星与水管系统](https://www.hi.no/en/hi/temasider/species/sea-stars-asteroidea)
- [squireM / 阿伯丁大学博士项目 · 普通海星馆藏摄影测量](https://sketchfab.com/3d-models/common-starfish-asterias-rubens-3012a411f18d46f59cd2646ea41e99d7)

### 原鸽 · Columba livia

- [康奈尔鸟类学实验室 · 原鸽的形态识别](https://www.allaboutbirds.org/guide/Rock_Pigeon/id)
- [新西兰鸟类在线 · 原鸽与蓝灰型羽色](https://www.nzbirdsonline.org.nz/species/rock-pigeon)
- [原鸽食管与嗉囊的肉眼解剖和组织学研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC11421117/)
- [鸽与鹌鹑肝胆系统的比较解剖](https://pmc.ncbi.nlm.nih.gov/articles/PMC8182306/)
- [北卡罗来纳州立大学 · 鸟类解剖导览](https://repository.lib.ncsu.edu/server/api/core/bitstreams/d7d22209-3a9c-4c5d-9296-e6eadfab3f29/content)
- [默沙东兽医手册 · 鸟类雌性生殖器官](https://www.msdvetmanual.com/reproductive-system/reproductive-system-introduction/the-gonads-and-tubular-genital-tract-in-animals)
- [比萨大学自然史博物馆 · 原鸽颅骨三维扫描](https://sketchfab.com/3d-models/common-pigeon-aa4f7b9fe1a548eda8b787e5bf95ebb6)

### 普通蚯蚓 · Lumbricus terrestris

- [Csuzdi 与 Zicsi · Earthworms of Hungary，第 189 页，普通蚯蚓器官节位](https://zenodo.org/records/4309820)

- [William Paterson University · 蚯蚓解剖与器官关系](https://press.wpunj.edu/animalphysiologylabmanual/chapter/dissection/)
- [James 等 · 正蚓标本的形态、体节与环带鉴别](https://pmc.ncbi.nlm.nih.gov/articles/PMC3012069/)
- [NOAA 馆藏 · 普通蚯蚓外部鉴别图](https://repository.library.noaa.gov/view/noaa/38582/noaa_38582_DS1.pdf)
- [佛罗里达大学 IFAS · 蚯蚓体壁、刚毛与生态](https://ask.ifas.ufl.edu/publication/IN946)
- [Peter Falkingham · 蚯蚓属实物解剖三维模型](https://sketchfab.com/3d-models/earthworm-dissection-2022-462e7650899c404aa04fd0b4cdb2940b)

### 海月水母 · Aurelia aurita

- [兰德大学 Richard Fox · 垂唇、胃囊与胃丝的位置](https://lanwebs.lander.edu/faculty/rsfox/invertebrates/aurelia.html)
- [英国海洋生物协会 MarLIN · 海月水母物种档案](https://www.marlin.ac.uk/species/detail/2089)
- [史密森尼环境研究中心 · 海月水母属形态与分布](https://invasions.si.edu/nemesis/species_summary/-265)
- [Frontiers in Physics · 海月水母胃循环管网的形态发生](https://doi.org/10.3389/fphy.2022.966327)
- [邓迪大学博物馆 · 海月水母 Blaschka 玻璃模型微 CT](https://sketchfab.com/3d-models/blaschka-glass-model-of-moon-jellyfish-0640443120fe4dbaad45e5ab77b5ea72)

### 穴兔 · Oryctolagus cuniculus

- [密歇根大学 Animal Diversity Web · 穴兔的形态与生境](https://animaldiversity.org/accounts/Oryctolagus_cuniculus/)
- [Harcourt-Brown · The rabbit consultation and clinical techniques（腹腔图 3.3–3.5）](https://pmc.ncbi.nlm.nih.gov/articles/PMC7158343/)
- [INHAND · 兔的消化、泌尿与生殖系统（含双子宫颈）](https://pmc.ncbi.nlm.nih.gov/articles/PMC8544166/)
- [非妊娠雌兔生殖道的超声与组织观察](https://pubmed.ncbi.nlm.nih.gov/37667999/)
- [密歇根州立大学推广部 · 正常兔齿列与上颌小切齿](https://www.canr.msu.edu/uploads/219/38708/Domestic_Rabbit_Dentition_x_Dr_Jay_Hreiz_0001.pdf)
- [克里特自然史博物馆 · 野生穴兔头面近照（形态参考）](https://www.ecovalue-crete.eu/el/museum/photo-archive/selection/images/nhmc.image.6136)
- [瓦伦西亚大学自然史博物馆 · 欧洲兔头骨 MUVHNZD0403](https://sketchfab.com/3d-models/european-rabbit-oryctolagus-cuniculus-4ed327d1da38496a8b4b21a09c35ea57)

### 虹鳟 · Oncorhynchus mykiss

- [华盛顿州鱼类及野生动物局 · 虹鳟的外形与栖息地](https://wdfw.wa.gov/species-habitats/species/oncorhynchus-mykiss)
- [俄勒冈州鱼类及野生动物部门 · 鲑鳟解剖教学手册（内脏图）](https://agsci.oregonstate.edu/sites/agscid7/files/kbrec/Dissection_Handbook_2009.pdf)
- [联合国粮农组织 · 虹鳟物种资料](https://www.fao.org/fishery/docs/DOCUMENT/aquaculture/CulturedSpecies/file/en/en_rainbowtrout.htm)
- [Voronina 与 Hughes · 虹鳟与河鲈的侧线鳞显微图](https://doi.org/10.1111/j.1463-6395.2011.00534.x)
- [Blackburn Lab / oVert · 虹鳟胸鳍标本 UW 018741](https://sketchfab.com/3d-models/rainbow-trout-pectoral-fin-uw-018741-ca55703367d84d689742a5ddd4c12ced)

### 西方蜜蜂 · Apis mellifera

- [佛罗里达大学 IFAS · 西方蜜蜂](https://ask.ifas.ufl.edu/publication/in1005)
- [阿肯色大学推广部 · 蜜蜂内部和外部解剖](https://www.uaex.uada.edu/farm-ranch/special-programs/beekeeping/about-honey-bees.aspx)
- [亚利桑那州立大学 · 工蜂解剖图](https://askabiologist.asu.edu/honey-bee-anatomy)
- [工蜂腹部器官的显微 CT 重建](https://doi.org/10.3390/insects13060556)
- [工蜂前后翅的耦合结构与功能](https://www.sciencedirect.com/science/article/pii/S002219101930191X)
- [ETAIN / Arno Thielens · 成年西方蜜蜂工蜂 CT](https://sketchfab.com/3d-models/western-honeybee-adult-worker-ct-scan-ee629bd30e4a47899de1b30b9b71c905)

### 花园蜗牛 · Cornu aspersum

- [卡内基自然历史博物馆 · 花园蜗牛鉴别](https://carnegiemnh.org/mollusks/cornu-aspersum/)
- [加拿大食品检验局 · 欧洲花园蜗牛档案](https://inspection.canada.ca/en/plant-health/invasive-species/nematodes-snails-and-others/european-brown-garden-snail/fact-sheet)
- [兰德大学 Richard Fox · 花园蜗牛的比较解剖](https://lanwebs.lander.edu/faculty/rsfox/invertebrates/helix.html)
- [加州大学农业与自然资源部 · 花园蜗牛解剖教学](https://ucanr.edu/sites/default/files/2020-04/323005.pdf)
- [Maritime Library · St Ives 花园蜗牛馆藏壳体三维模型](https://sketchfab.com/3d-models/garden-snail-st-ives-ca0a9a2bbb5844eca60ad31b69f2c500)

### 麝香百合 · Lilium longiflorum

- [Cell Image Library · 麝香百合花粉扫描电子显微镜图](https://www.cellimagelibrary.org/images/40354)
- [北卡罗来纳州立大学 · 麝香百合](https://plants.ces.ncsu.edu/plants/lilium-longiflorum/)
- [英国皇家植物园邱园 · 物种与自然分布](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:537642-1)
- [Flora of China · 百合属](https://www.iplant.cn/foc/pdf/Lilium.pdf)
- [悉尼皇家植物园 PlantNET · 百合属花部形态](https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?lvl=gn&name=Lilium&page=nswfl)

《全馆精修对照-植物真菌与人体》中的人体图取自 BodyParts3D，© DBCLS，按 CC BY-SA 2.1 Japan 分发。《全馆精修对照-无脊椎动物》中帝王斑蝶的翅纹源自 Didier Descouens 为图卢兹博物馆标本拍摄的照片，相关图像按 CC BY-SA 4.0 分发。完整素材出处与许可链接见前述对应条目。
- [RoyalMix · 同种麝香百合植株与花部三维模型](https://free3d.com/3d-model/easter-lily-4279.html)
- [floraZia · 近缘台湾百合三维标本，参照花口卷曲与花蕊姿态](https://sketchfab.com/3d-models/cc0-taiwan-lily-lilium-formosanum-7bd37dfa1f0246e5a60749a007082a82)

## 新增教学标本参考资料

四件标本均为自主绘制的教学模型。以下图像、三维作品和文献用于形态参照。

### 帝企鹅 · Aptenodytes forsteri

成年雄鸟直立姿态的教学建模。体羽配色参考成年个体，气囊、肠袢与血管只显示代表性结构。器官位置综合企鹅解剖资料示意，未使用个体断层数据重建。

- [邓迪大学达西·汤普森动物博物馆 · 帝企鹅剥制标本三维扫描 DUNUC 12091](https://app.dundee.ac.uk/museum/collections/zoology/zoology3d/emperorpenguin/index.html)
- [密歇根大学动物多样性网 · 帝企鹅形态与习性](https://animaldiversity.org/accounts/Aptenodytes_forsteri/)
- [澳大利亚南极计划 · 帝企鹅照片及保温适应](https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/)
- [企鹅的潜水呼吸生理与呼吸系统断层重建](https://pmc.ncbi.nlm.nih.gov/articles/PMC11864836/)
- [新西兰保护部 · 企鹅器官位置与解剖图（跨物种参照）](https://www.doc.govt.nz/globalassets/documents/science-and-technical/dsis65.pdf)
- [美国国家自然历史博物馆 · 企鹅盐腺窝与食性](https://naturalhistory.si.edu/sites/default/files/media/file/2012-hauserman-poster.pdf)
- [海洋世界 · 企鹅翼、蹼足与尾羽的外形](https://seaworld.org/animals/all-about/penguin/physical-characteristics/)

### 玉米蛇 · Pantherophis guttatus

野生型成年雌蛇的教学建模。器官位置参照玉米蛇解剖与超声研究，沿弯曲中线排列。示意少量肋骨与卵泡，鳞数、血管分支和肠袢作了简化。

- [弗吉尼亚爬虫学会 · 玉米蛇形态、鳞列与斑纹](https://www.virginiaherpetologicalsociety.com/reptiles/snakes/corn-snake/)
- [Martins 等 · 玉米蛇表面三维重建，图 4B 与视频 S2](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0126740)
- [拉夫拉斯联邦大学 · 玉米蛇内脏定位解剖与超声研究](https://repositorio.ufla.br/items/1ace4ff2-3f99-474c-9f25-85b7a6849e79)
- [默克兽医手册 · 爬行动物内脏排列与肺](https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/overview-of-reptiles)
- [悉尼大学兽医继续教育中心 · 雌蛇内脏位置图](https://www.cve.edu.au/common/Uploaded%20files/CT/CnT-No-5819-Issue-299-June2020.pdf#page=2)

### 克氏原螯虾 · Procambarus clarkii

成年雌虾教学建模。体色、姿态及卵巢发育情况为示意，鳃、刚毛、腺小管和神经分支减数绘制。参照同种雄虾三维标本的甲壳和螯形，不沿用其生殖附肢。

- [ffish.asia · 克氏原螯虾雄性标本三维外形](https://sketchfab.com/3d-models/cc0-red-swamp-crayfish-p-clarkii-2c8fd6e8f66742c48644fe725241c1a8)
- [美国地质调查局 · 克氏原螯虾物种识别和分布](https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=217)
- [美国地质调查局 · 头胸甲和大螯鉴别照片](https://pubs.usgs.gov/fs/2011/3132/pdf/fs20113132.pdf)
- [兰德大学 Richard Fox · 原螯虾属外部与内部解剖](https://lanwebs.lander.edu/faculty/rsfox/invertebrates/procambarus.html)
- [Journal of Crustacean Biology · 雌性腹肢与生殖结构](https://academic.oup.com/jcb/article/43/4/ruad057/7325239)
- [Biology · 克氏原螯虾的卵巢形态与发育](https://www.mdpi.com/2079-7737/14/9/1138)

### 捕蝇草 · Dionaea muscipula

营养生长期的教学模型。张开与闭合的捕虫叶用来对照形态。触发毛、腺体和生长区为便于观察做了放大，叶脉、根系和腺体疏密为示意，闭合叶内未另绘微小腺体和触发毛。

- [英国皇家植物园邱园 · 捕蝇草与原生环境](https://www.kew.org/plants/venus-flytrap)
- [英国皇家园艺学会 · 莲座与捕虫叶](https://www.rhs.org.uk/plants/5893/dionaea-muscipula/details)
- [得克萨斯大学奥斯汀分校 · 捕虫叶切片与三种表皮结构](https://web.biosci.utexas.edu/mauseth/weblab/webchap9secretory/9.4-2.htm)
- [捕蝇草开合时的形态变化](https://pmc.ncbi.nlm.nih.gov/articles/PMC4091236/)
- [捕虫叶闭合和保留猎物期间的光合作用](https://pmc.ncbi.nlm.nih.gov/articles/PMC2794070/)
- [Aaron.Churchill · 捕蝇草整株三维教学模型](https://sketchfab.com/3d-models/venus-flytrap-low-poly-dfefd9983f47498390f47cab11fbc986)

## Project scope

The MIT license in [LICENSE](LICENSE) covers original project code, text and geometry. BodyParts3D geometry and its human preview retain CC BY-SA 2.1 Japan. Digimouse-derived mouse meshes and the comparison illustration containing scan renderings retain CC BY-SA 4.0. The independently modeled natural-pose mouse and its catalogue thumbnail are original MIT-licensed work. The monarch wing textures derived from museum photographs and the resulting monarch preview retain CC BY-SA 4.0. The nine Pisa museum scan derivatives and screenshots containing those scans retain CC BY-SA 4.0. Three.js and meshoptimizer are distributed under their upstream MIT licenses. See ATTRIBUTION.md for credits, changes, source links and asset-specific terms.
