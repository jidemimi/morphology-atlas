// Keep only scalar summaries for each batch item. A single worker at a time
// prevents a selection of many structures from multiplying mesh memory use.
class LabComparison {
  constructor(lab){
    this.lab=lab;
    const get=lab.find;
    this.get=get;
    this.entries=[];
    get('lab-tolerance').oninput=()=>{
      this.suggest();this.render();
      if(lab.rows&&lab.source.link)lab.replaceHash(lab.experimentLink());
    };
    get('lab-recommend').onclick=()=>{
      if(this.choice&&!lab.job)lab.selectRatio(this.choice.target);
    };
    get('batch-start').onclick=()=>this.execute();
    get('batch-cancel').onclick=()=>this.cancel();
    get('batch-csv').onclick=()=>AtlasNotebook.csv(this.exportData());
    get('batch-all').onclick=()=>{
      const nodes=this.options(),check=nodes.some(n=>!n.checked);
      for(const n of nodes)n.checked=check;
      this.reset();
    };
    get('batch-items').onchange=()=>this.reset();
    get('batch-mouse').onclick=()=>{
      for(const option of this.options())option.checked=option.value!=='surface';
      this.reset();
    };
  }
  options(){return [...this.get('batch-items').querySelectorAll('input')];}
  configure(source){
    const get=this.get;
    get('batch-panel').hidden=!source.items;
    get('batch-mouse').hidden=source.id!=='mouse';
    if(!source.items)return;
    if(this.source?.id===source.id&&this.source?.posed===source.posed)return;
    this.cancel();
    this.source=source;
    const presets=source.id==='mouse'?['kidneys','heart','adrenal','eye']:source.items.slice(0,4).map(i=>i.id);
    if(!presets.includes(source.item.id))presets.unshift(source.item.id);
    get('batch-items').replaceChildren(...source.items.map(item=>{
      const label=document.createElement('label'),option=document.createElement('input');
      option.type='checkbox';option.value=item.id;option.checked=presets.includes(item.id);
      label.append(option,item.name);
      return label;
    }));
    get('batch-caption').textContent=BIO_MODELS[source.id].name+' · 对每个结构独立计算五档保留率。'+
      (source.posed?'可张嘴部位按张嘴姿态计算。':'')+'只比较相对变化，RMS 单位为 '+source.unit+'。';
    this.reset();
  }
  tolerance(){
    const input=this.get('lab-tolerance');
    return input.validity.valid&&Number.isFinite(input.valueAsNumber)?input.valueAsNumber:null;
  }
  static connectivity(base,r){
    if(!Number.isInteger(base.components)||base.components<1||!Number.isInteger(r.components)||r.components<1||
        ![r.missing,r.split,r.merged].every(n=>Number.isInteger(n)&&n>=0))return '未核验连通性';
    const parts=[];
    if(r.missing)parts.push('缺失 '+r.missing+' 片（原有 '+r.missingFaces+' 面）');
    if(r.split)parts.push('拆分 '+r.split+' 片');
    if(r.merged)parts.push('合并为 '+r.merged+' 片');
    if(!parts.length&&base.components!==r.components)parts.push('连通分量数量变化');
    return parts.join('，');
  }
  static diagnostics(base,r){
    const flags=[LabComparison.connectivity(base,r)];
    if(r.nested||base.nested)flags.push('潜在嵌套壳体');
    return [r.components,r.missing,r.missingFaces,r.split,r.merged,flags.filter(Boolean).join('，')];
  }
  static get columns(){return ['独立网格片数','缺失片数','缺片原面数','拆分原片数','合并后片数','核验提示'];}
  // The percentage is relative to this mesh's starting quantity, not to CT
  // or physical measurements. Rank valid levels by actual, not requested, faces.
  static metrics(rows,tolerance){
    const base=rows[0],key=base.method==='surface'?'area':'volume';
    const metric={closed:'体积',surface:'表面积',occupancy:'占据体积估计'}[base.method];
    const change=r=>(r[key]/base[key]-1)*100;
    const valid=rows.filter(r=>tolerance!==null&&Math.abs(change(r))<=tolerance&&
      !LabComparison.connectivity(base,r)&&!r.nested&&!base.nested);
    const best=valid.sort((a,b)=>a.faces-b.faces||a.error-b.error||b.target-a.target)[0];
    return {key,metric,change,best,valid};
  }
  // Hold the sample and tolerance fixed. A common target is eligible only
  // when every included structure passes, even if error is non-monotonic.
  static benchmark(entries,tolerance){
    const tests=[],excluded=[];
    for(const {item,rows} of entries){
      const test=rows&&LabComparison.metrics(rows,tolerance);
      if(test?.best)tests.push(test);
      else excluded.push(item.item.name);
    }
    if(tests.length<2)return null;
    const common=tests[0].valid.map(({target})=>{
      const same=tests.map(t=>t.valid.find(r=>r.target===target));
      return same.every(Boolean)?{target,faces:same.reduce((n,r)=>n+r.faces,0)}:null;
    }).filter(Boolean).sort((a,b)=>a.faces-b.faces||b.target-a.target)[0];
    if(!common?.faces)return null;
    const chosen=tests.reduce((n,t)=>n+t.best.faces,0);
    return {size:tests.length,excluded,common,chosen,saved:100*(1-chosen/common.faces)};
  }
  showBenchmark(tolerance){
    const get=this.get;
    const summary=!this.running&&LabComparison.benchmark(this.entries,tolerance);
    get('batch-benchmark').hidden=!summary;
    if(!summary)return;
    const {size,excluded,common,chosen,saved}=summary;
    get('batch-scope').textContent='同一批 '+size+' 项 · 逐项选档比统一选档'+(saved?'少 '+saved.toFixed(2)+'% 的三角面':'面数相同');
    get('batch-baseline').textContent='统一 '+common.target+'% 档';
    get('batch-uniform').textContent=common.faces.toLocaleString('zh-CN')+' 面';
    get('batch-individual').textContent=chosen.toLocaleString('zh-CN')+' 面';
    get('batch-gain').style.setProperty('--share',100*chosen/common.faces+'%');
    get('batch-boundary').textContent='在五个预设档位中，统一方案选各项均通过核验且总面数最少的同一档。合计的是结构面数，不能换算成运行速度。'+
      (excluded.length?'两组均未计入未获建议或计算失败的 '+excluded.length+' 项（'+excluded.join('、')+'）。':'')+
      (this.entries.some(e=>e.item.item.members)?'组合与成员分别计数，可能重复。':'');
  }
  suggest(){
    const {lab,get}=this, tolerance=this.tolerance();
    if(!lab.rows)return;
    const {metric,change,best}=LabComparison.metrics(lab.rows,tolerance);
    this.choice=best;
    get('lab-recommend').disabled=!best||!!lab.job;
    get('lab-recommend').textContent=best?'查看 '+best.target+'% 档':'暂无建议';
    get('lab-suggestion').textContent=tolerance===null?'请输入 0 到 100 之间的数值。':
      !best?(lab.rows[0].nested?'检测到可能嵌套的壳体，请先核对空腔与重叠部分。':'无通过连通性核验的可比档位。'):
      (best.target===100?'建议保留起始网格':'建议保留 '+lab.format(best.actual)+'%')+
      ' · '+best.faces.toLocaleString()+' 面 · '+metric+'变化 '+lab.percent(change(best));
    get('lab-metric').textContent=metric+'变化限值';
  }
  reset(){
    const get=this.get;
    this.entries=[];
    const options=this.options(),count=options.filter(n=>n.checked).length;
    get('batch-status').textContent='已选 '+count+' 项'+(count<2?'，至少选择两项。':'');
    get('batch-all').textContent=count===options.length?'清空':'全选';
    get('batch-start').disabled=count<2;
    this.render();
  }
  controls(active){
    const get=this.get;
    for(const element of [...this.options(),get('batch-start'),get('batch-all'),get('batch-mouse')])element.disabled=active;
    get('batch-cancel').hidden=!active;
    get('batch-csv').disabled=active;
  }
  cancel(){
    if(!this.running)return;
    this.running=false;
    this.job?.cancel();this.job=null;
    this.controls(false);
    this.render();
    this.get('batch-status').textContent='已停止，保留已完成的 '+this.entries.length+' 项。';
  }
  async execute(){
    const {lab,get,source}=this;
    const keys=this.options().filter(n=>n.checked).map(n=>n.value);
    if(keys.length<2||this.running)return;
    const run=this.running={};
    this.entries=[];this.render();this.controls(true);
    for(const key of keys){
      const item=LabSources.catalog(source.id,key,source.posed,lab.loadData);
      get('batch-status').textContent='正在计算 '+item.item.name+' · '+(this.entries.length+1)+' / '+keys.length;
      try{
        const mesh=await item.load();
        if(this.running!==run)return;
        this.job=LabGeometry.analyze(mesh,lab.ratios);
        const records=await this.job.promise;
        if(this.running!==run)return;
        this.job=null;
        const rows=records.map(({positions,indices,marks,...r})=>r);
        this.entries.push({item,rows});
      }catch(error){
        if(this.running!==run)return;
        this.job=null;
        this.entries.push({item,issue:error.message});
      }
      this.render();
    }
    this.running=false;this.controls(false);this.render();
    const n=this.entries.filter(r=>r.rows).length;
    get('batch-status').textContent='已完成 '+n+' / '+keys.length+' 项。调整变化限值可重算建议，点击结构名查看单项。';
  }
  render(){
    const {lab,get}=this;
    const usable=this.entries.some(e=>e.rows);
    get('batch-csv').hidden=!usable;
    get('batch-table').hidden=!this.entries.length;
    const tolerance=this.tolerance();
    this.showBenchmark(tolerance);
    get('batch-limit').textContent=tolerance===null?'变化限值无效':'当前变化限值 '+tolerance+'%';
    get('batch-data').replaceChildren(...this.entries.map(({item,rows,issue})=>{
      const tr=document.createElement('tr'),link=document.createElement('button');
      const cell=text=>{const td=document.createElement('td');td.textContent=text;tr.append(td);return td;};
      link.textContent=item.item.name;
      link.onclick=()=>{
        lab.specimen(item.id,item.item.id,item.posed?'open':'rest');
        get('batch-panel').open=false;
        get('lab-select').scrollIntoView({block:'start'});
      };
      cell('').append(link);
      if(issue){cell(issue).colSpan=8;return tr;}
      const {metric,change,best}=LabComparison.metrics(rows,tolerance);
      cell(metric);
      for(const r of rows.slice(1)){
        const issue=LabComparison.diagnostics(rows[0],r).at(-1);
        const td=cell(lab.percent(change(r))+(issue?' *':''));
        if(issue)td.title=issue;
        if(issue||tolerance!==null&&Math.abs(change(r))>tolerance)td.className='batch-out';
      }
      cell(best?lab.format(best.actual)+'%':'—');
      cell(best?best.faces:'—');
      cell(best?lab.format(best.error):'—');
      return tr;
    }));
  }
  exportData(){
    const {source,entries}=this,tolerance=this.tolerance();
    const columns=['结构','指标','单位','目标保留率 (%)','实际保留率 (%)','面数','表面积','体积','指标变化 (%)','表面 RMS','限值 (%)','建议档位 (%)',...LabComparison.columns];
    const data=[];
    for(const {item,rows,issue} of entries){
      if(issue){data.push([item.item.name,...Array(columns.length-2).fill(null),issue]);continue;}
      const {metric,change,best}=LabComparison.metrics(rows,tolerance);
      for(const r of rows)data.push([item.item.name,metric,item.unit,r.target,r.actual,r.faces,r.area,r.volume,change(r),r.error,
        tolerance,best?.target,...LabComparison.diagnostics(rows[0],r)]);
    }
    return {title:BIO_MODELS[source.id].name+' · 批量比较',origin:source.origin,url:source.url,
      summary:'按各结构 100% 档比较。面积用平方单位，体积用立方单位，RMS 为长度。'+(source.posed?'口腔采用张嘴姿态。':''),
      table:{columns,data}};
  }
}
