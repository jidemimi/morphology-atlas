/* Catalogue entries describe the whole specimen. Observation labels describe the visible geometry. */
const setSpecimenOrigin=(()=>{
  const teaching=['teaching','教学建模','依据形态资料绘制，用于观察外形、结构和位置。'];
  const human=['atlas','参考图谱重建','采用 BodyParts3D 人体参考图谱。原图谱以 MRI 为基础，经解剖分割和人工修订。'];
  const mouse={
    catalogue:['mixed','教学建模 / 扫描重建','卡片展示教学建模的自然外形。扫描体表和内部器官依据 Digimouse 标注数据重建。'],
    preview:['teaching','外形图 · 教学建模','静态图展示独立绘制的自然外形。小鼠的扫描数据来自 Digimouse 图谱。'],
    illustrated:['teaching','外形 · 教学建模','自然姿态、耳廓和长尾为教学建模。切换到扫描体表或内部可查看 Digimouse 重建。'],
    scan:['scan','扫描图谱重建','依据 Digimouse 同一只小鼠的标注体数据重建，保留采集姿态。']
  };
  return (element,id,representation='catalogue')=>{
    let source=teaching;
    if(id==='human')source=human;
    if(id==='mouse'){
      if(representation==='catalogue')source=mouse.catalogue;
      else if(!representation)source=mouse.preview;
      else source=representation.illustrated?mouse.illustrated:mouse.scan;
    }
    const [kind,label,description]=source;
    if(element.textContent!==label)element.textContent=label;
    element.dataset.origin=kind;element.title=description;
  };
})();
