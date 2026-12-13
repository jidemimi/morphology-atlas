class AtlasWorkbench {
  constructor(order,loadData,observe){
    this.order=order;
    this.loadData=loadData;
    this.observe=observe;
    this.root=document.getElementById('workbench');
    this.body=document.getElementById('work-body');
    this.version=0;
    this.ratios=[100,75,50,25,10];
    this.find=id=>document.getElementById(id);
  }
  close(){
    if(this.root.hidden)return;
    this.stop();this.root.hidden=true;
    this.find('catalog').hidden=false;this.hash=null;
  }
  stop(){
    this.profile?.dispose();this.profile=null;
    this.comparison?.cancel();this.comparison=null;
    this.heatJob?.cancel();this.heatJob=null;this.heat=false;
    this.version++;this.job?.cancel();this.job=null;this.rows=null;this.mesh=null;
    this.preview?.dispose();this.preview=null;
    this.quiz?.close();
    this.body.replaceChildren();
  }
  open(hash){
    if(this.hash===hash&&!this.root.hidden)return;
    this.hash=hash;
    this.stop();
    this.root.hidden=false;
    this.find('catalog').hidden=true;
    const [path,query]=hash.slice(1).split('?');
    const [route,...args]=path.split('/');
    this.replay=new URLSearchParams(query);
    for(const a of this.root.querySelectorAll('.work-top div a')){
      if(a.hash==='#'+route)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    if(route==='notebook')AtlasNotebook.mount(this.body);
    else if(route==='quiz'){
      this.quiz??=new AtlasQuiz(this.loadData);
      this.quiz.mount(this.body,args[0],link=>this.replaceHash(link));
    }else this.lab(args);
    window.scrollTo(0,0);
    const heading=this.body.querySelector('h1');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
  }
  lab(args){
    this.body.innerHTML=`
      <header class="work-heading"><h1>定量实验室</h1>
        <div class="work-tabs"><a href="#lab">馆藏结构</a><a href="#lab/scans">实物扫描</a><a href="#lab/import">导入模型</a><a href="#lab/profile">吻形对照</a></div>
      </header>
      <section class="lab-select" id="lab-select"></section>
      <div class="lab-context"><p id="lab-source"></p><a id="lab-origin" target="_blank" rel="noopener noreferrer" hidden></a><a id="lab-license" target="_blank" rel="noopener noreferrer" hidden>许可 ↗</a></div>
      <p id="lab-prompt" role="status"></p>
      <section id="lab-run" hidden>
        <div class="lab-stage">
          <canvas id="lab-canvas" tabindex="0" aria-label="左侧为起始网格，右侧为实验结果。拖动或用方向键联动旋转，滚轮、双指或加减键缩放"></canvas>
          <div class="lab-markers" aria-hidden="true"></div>
          <span id="heat-focus-hint" hidden>局部放大 · 已临时裁去前方遮挡</span>
          <div class="lab-pair"><div>起始网格 <strong id="lab-from"></strong></div><div>简化网格 <strong id="lab-to"></strong></div></div>
          <div class="lab-stage-tools"><button id="lab-heat" aria-pressed="false" disabled>误差热图</button><button id="lab-wire" aria-pressed="false">线框</button><button id="lab-reset">还原视角</button></div>
          <span id="lab-render-message" hidden>当前设备未启用三维预览，仍可计算和导出数据。</span>
        </div>
        <div id="heat-info" hidden role="status"><span id="heat-note"></span><div id="heat-scale" hidden><span>0</span><i></i><span id="heat-limit"></span></div><button id="heat-focus" hidden>放大缺片处</button></div>
        <div class="lab-parameters">
          <label for="lab-range">目标保留率 <output id="lab-percent"></output></label>
          <input type="range" id="lab-range" min="1" max="100" step="1" value="50">
          <button id="lab-run-button" class="work-primary">加入实验</button>
        </div>
        <div class="lab-toolbar"><div id="lab-ratios" aria-label="查看实验档位"></div>
          <div class="work-actions"><button id="lab-save">保存记录</button><button id="lab-csv">导出 CSV</button><button id="lab-report">实验报告 ↓</button></div></div>
        <p role="status" id="lab-status"></p>
        <div id="lab-results" hidden>
          <div id="lab-reliability"></div>
          <section class="lab-advice">
            <div><label><span id="lab-metric"></span> <input type="number" id="lab-tolerance" min="0" max="100" step="any" required value="1"> %</label>
            <strong role="status" id="lab-suggestion"></strong><button id="lab-recommend"></button></div>
            <small>在变化绝对值不超过限值、独立网格片一一对应的已算档位中，建议面数最少的一档。网格片完整保留也可能有局部变形，请结合双向热图和 RMS 判断。</small>
          </section>
          <details id="batch-panel" hidden>
            <summary>批量比较 · 多个结构</summary>
            <p id="batch-caption"></p>
            <div id="batch-items"></div>
            <div class="work-actions"><button id="batch-all">全选</button><button id="batch-mouse" hidden>选中小鼠全部内部结构</button><button id="batch-start" class="work-primary">开始比较</button>
            <button id="batch-cancel" hidden>停止</button><button id="batch-csv" hidden>导出批量 CSV</button><span id="batch-status" role="status"></span></div>
            <div id="batch-table" hidden>
              <div id="batch-benchmark" hidden>
                <strong id="batch-scope"></strong>
                <div class="batch-bars">
                  <div><span id="batch-baseline"></span><i></i><b id="batch-uniform"></b></div>
                  <div><span>逐项选档</span><i id="batch-gain"></i><b id="batch-individual"></b></div>
                </div>
                <small id="batch-boundary"></small>
              </div>
              <p><span id="batch-limit"></span> · 深橙色表示超出限值或未通过网格核验。带 * 的档位存在连通性或嵌套问题，请点结构名查看详情。</p>
              <div class="table-scroll"><table class="work-table"><thead><tr><th>结构</th><th>指标</th><th>75% 档</th><th>50% 档</th><th>25% 档</th><th>10% 档</th><th>建议实际保留</th><th>建议面数</th><th>建议档 RMS</th></tr></thead>
                <tbody id="batch-data"></tbody></table></div>
            </div>
          </details>
          <div id="lab-charts"></div>
          <div class="table-scroll"><table class="work-table"><thead id="lab-head"></thead><tbody id="lab-data"></tbody></table></div>
          <details id="lab-method"><summary>计算方法与误差来源</summary><p></p></details>
        </div>
      </section>`;
    const [origin,id,key]=args;
    if(origin==='profile'){
      const tabs=this.body.querySelector('.work-heading');
      tabs.querySelector('[href="#lab/profile"]').setAttribute('aria-current','page');
      this.body.replaceChildren(tabs);
      this.profile=new ScanProfile(this.body,this.replay,hash=>this.replaceHash(hash));
      return;
    }
    const mode=origin==='scans'?1:origin==='import'?2:0;
    this.body.querySelectorAll('.work-tabs a')[mode].setAttribute('aria-current','page');
    const get=this.find;
    this.comparison=new LabComparison(this);
    const savedLimit=this.replay.get('limit');
    if(savedLimit&&Number(savedLimit)>=0&&Number(savedLimit)<=100)get('lab-tolerance').value=Number(savedLimit);
    get('lab-heat').onclick=()=>{
      this.heat=!this.heat;this.updateHeat();
    };
    get('lab-range').oninput=()=>this.updatePercent();
    get('lab-run-button').onclick=()=>{
      const ratio=Number(get('lab-range').value);
      if(this.rows?.some(row=>row.target===ratio)){this.selectRatio(ratio);return;}
      this.compute(ratio);
    };
    get('lab-wire').onclick=e=>{
      if(!this.preview)return;
      this.preview.wire=!this.preview.wire;
      e.currentTarget.setAttribute('aria-pressed',String(this.preview.wire));
      this.preview.draw();
    };
    get('lab-reset').onclick=()=>{
      this.preview?.reset();
      get('heat-focus-hint').hidden=true;get('heat-focus').textContent='放大缺片处';
    };
    get('heat-focus').onclick=()=>{
      const view=this.preview;
      if(!view?.markers?.length)return;
      view.focusNext();
      get('heat-focus-hint').hidden=view.focus===null;
      get('heat-focus').textContent=view.focus===null?'放大缺片处':
        view.focus+1===view.markers.length?'返回全貌':'下一处 · '+(view.focus+1)+' / '+view.markers.length;
    };
    get('lab-save').onclick=()=>AtlasNotebook.compose(this.record());
    get('lab-csv').onclick=()=>AtlasNotebook.csv(this.record());
    get('lab-report').onclick=()=>AtlasNotebook.report([this.record()]);
    this.updatePercent();
    const panel=get('lab-select');
    if(mode===2){
      LabImport.mount(panel,source=>this.run(source),message=>this.invalidate(message));
    }else if(mode===1){
      const scans=window.ATLAS_SCANS||[];
      panel.innerHTML='<label>扫描标本<select id="lab-scan"></select></label><span id="lab-latin"></span>';
      const select=get('lab-scan');
      if(!scans.length){this.invalidate('请检查离线包中的扫描目录。');return;}
      select.replaceChildren(...scans.map(s=>new Option(s.name,s.id)));
      select.onchange=()=>this.scanned(select.value);
      this.scanned(id);
    }else{
      panel.innerHTML=`<label>标本<select id="lab-specimen"></select></label>
        <label>结构<select id="lab-part"></select></label>
        <label id="lab-pose-label" hidden>姿态<select id="lab-pose"><option value="rest">合嘴</option><option value="open">张嘴</option></select></label>
        <a id="lab-observe">进入观察室 ↗</a>`;
      const select=get('lab-specimen');
      select.replaceChildren(...this.order.map(k=>new Option(BIO_MODELS[k].name,k)));
      select.onchange=()=>this.specimen(select.value);
      get('lab-part').onchange=()=>this.specimen(select.value,get('lab-part').value,get('lab-pose').value);
      get('lab-pose').onchange=get('lab-part').onchange;
      this.specimen(origin,id,key);
    }
  }
  replaceHash(hash){
    this.hash=hash;
    history.replaceState(history.state,'',hash);
  }
  specimen(id,key,pose){
    const source=LabSources.catalog(this.order.includes(id)?id:'mouse',key,pose==='open',this.loadData);
    const get=this.find;
    get('lab-specimen').value=source.id;
    get('lab-part').replaceChildren(...source.items.map(p=>new Option(p.name,p.id)));
    get('lab-part').value=source.item.id;
    get('lab-pose-label').hidden=!source.oral;
    get('lab-pose').value=source.posed?'open':'rest';
    get('lab-observe').href='#observe/'+source.id+'/'+source.item.id;
    get('lab-observe').onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      e.preventDefault();this.observe(source.id,source.item.id);
    };
    this.replaceHash(source.link);
    this.run(source);
  }
  scanned(id){
    const scan=ATLAS_SCANS.find(s=>s.id===id)||ATLAS_SCANS[0];
    this.find('lab-scan').value=scan.id;
    this.find('lab-latin').textContent=scan.latin;
    const link='#lab/scans/'+scan.id;
    this.replaceHash(link);
    this.run({...scan,title:scan.name,link,origin:scan.source+' · '+scan.license});
  }
  invalidate(message){
    this.version++;
    this.heatJob?.cancel();this.heatJob=null;
    this.find('heat-info').hidden=true;
    this.find('lab-heat').disabled=true;
    this.find('lab-data').replaceChildren();
    this.job?.cancel();this.job=null;this.rows=null;this.mesh=null;
    this.preview?.clear();
    this.find('lab-run').hidden=true;
    this.find('lab-source').textContent='';
    this.find('lab-origin').hidden=true;
    this.find('lab-license').hidden=true;
    this.find('lab-prompt').textContent=message;
  }
  async run(source){
    this.invalidate('正在准备三角网格…');
    const token=this.version,get=this.find;
    this.source=source;
    this.comparison.configure(source);
    try{
      const mesh=await source.load();
      if(token!==this.version)return;
      this.mesh=mesh;
      get('lab-prompt').textContent='';
      get('lab-run').hidden=false;get('lab-results').hidden=true;
      get('lab-source').textContent=source.description;
      const credit=get('lab-origin');
      credit.hidden=false;credit.textContent=source.origin+(source.url?' ↗':'');
      if(source.url)credit.href=source.url;else credit.removeAttribute('href');
      if(source.licenseUrl){
        get('lab-license').href=source.licenseUrl;get('lab-license').hidden=false;
      }
      get('lab-ratios').replaceChildren();
      get('lab-from').textContent=mesh.indices.length/3+' 面';get('lab-to').textContent='计算中';
      get('lab-range').value='50';this.updatePercent();
      if(!this.preview&&!this.noGL){
        try{this.preview=new LabPreview(get('lab-canvas'));}
        catch{this.noGL=true;}
      }
      get('lab-render-message').hidden=!!this.preview;
      const paired=source.id==='mouse'&&['kidneys','lungs','eye','adrenal','testis','masseter','lachrymal'].includes(source.item.id);
      this.preview?.reset(paired?-1.4:-.26,!!source.voxel);this.preview?.show(0,mesh);
      const ratio=Number(this.replay.get('target'));
      const saved=(this.replay.get('levels')||'').split(',').map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=100);
      this.replay=new URLSearchParams();
      this.compute(Number.isInteger(ratio)&&ratio>0&&ratio<=100?ratio:50,saved);
    }catch(e){if(token===this.version)this.invalidate(e.message);}
  }
  async compute(target,saved=[]){
    const token=++this.version,get=this.find;
    this.job?.cancel();
    this.heatJob?.cancel();this.heatJob=null;
    get('lab-heat').disabled=true;
    get('heat-focus').hidden=true;
    get('lab-recommend').disabled=true;
    // Re-evaluate the same ordered set on playback. A failed simplification falls
    // back to the preceding valid level and must not depend on the order of clicks.
    const levels=this.rows?.map(row=>row.target)||this.ratios;
    const ratios=[...new Set([...levels,...saved,target])].sort((a,b)=>b-a);
    const status=get('lab-status');
    status.textContent='正在计算各档网格…';
    for(const button of this.body.querySelectorAll('.lab-toolbar button,#lab-run-button,#lab-range'))button.disabled=true;
    try{
      this.job=LabGeometry.analyze(this.mesh,ratios,(done,total)=>{
        if(token===this.version)status.textContent='计算网格与几何误差 · '+done+' / '+total;
      });
      const result=await this.job.promise;
      if(token!==this.version)return;
      this.rows=result;
      this.job=null;
      this.selected=null;
      this.present();
      this.selectRatio(target);
    }catch(error){
      if(token!==this.version||error.name==='AbortError')return;
      status.textContent='计算未完成 · '+error.message;
      if(!this.rows)get('lab-to').textContent='无结果';
    }finally{
      if(token===this.version){
        this.job=null;
        get('lab-heat').disabled=!this.rows||!this.preview;
        this.comparison.suggest();
        for(const button of this.body.querySelectorAll('.lab-toolbar button,#lab-run-button,#lab-range'))button.disabled=false;
        this.updatePercent();
        for(const button of this.body.querySelectorAll('.lab-toolbar .work-actions button'))button.disabled=!this.rows;
      }
    }
  }
  updatePercent(){
    const value=Number(this.find('lab-range').value);
    this.find('lab-percent').textContent=value+'%';
    this.find('lab-run-button').textContent=this.rows?.some(r=>r.target===value)?'查看此档':'加入实验';
  }
  present(){
    const get=this.find,base=this.rows[0],unit=this.source.unit;
    const volume=base.method!=='surface';
    const quantity=base.method==='occupancy'?'占据体积':'体积';
    const method=volume?(base.method==='closed'?(this.source.voxel?'体素边界按定向三角面求和，内壁反向抵扣封闭空腔。':'闭合壳体按定向三角面求体积。'):'多壳或复杂结构按固定射线格估计占据体积，重叠区取并集，可能计入内腔。'):'开放或薄片结构按表面积比较。';
    this.method=method+' 先合并接缝顶点并去掉退化面，以有效面数为基准。表面积按三角面求和。每侧取 2,048 个样点，计算到另一侧最近三角面的距离均方根（RMS）。相对误差以起始包围盒对角线归一化。热图另按两侧每个三角面中心到另一表面的最近距离着色。共享顶点相连的三角面视为一片，根据简化前后的顶点编号核验对应关系。缺片、拆分、合并或疑似嵌套的档位不参与建议。网格片不一定对应独立器官。实际面数可能偏离目标。';
    get('lab-from').textContent=base.faces.toLocaleString()+' 面';
    this.preview?.show(0,base);
    get('lab-method').querySelector('p').textContent=this.method;
    const label=this.source.labelVolume;
    this.reference=label&&volume?'标签体积 '+this.format(label)+' '+unit+'³ · 起始网格相对标签 '+this.percent(100*(base.volume/label-1))+'。':'';
    get('lab-results').hidden=false;
    const columns=['目标','实际保留','三角面数','表面积 ('+unit+'²)','面积变化'];
    if(volume)columns.push(quantity+' ('+unit+'³)','体积变化');
    columns.push('RMS ('+unit+')','相对对角线');
    if(label&&volume)columns.push('标签体积 ('+unit+'³)','相对标签变化 (%)');
    const series=[
      {name:'三角面数',unit:'面',key:'faces'},
      {name:'表面积',unit:unit+'²',key:'area'},
      ...(volume?[{name:quantity,unit:unit+'³',key:'volume'}]:[]),
      {name:'几何误差 RMS',unit,key:'error'}
    ];
    this.series=series;
    get('lab-charts').replaceChildren(...series.map(metric=>this.chart(metric)));
    const line=(values,tag)=>{
      const tr=document.createElement('tr');
      for(const value of values){
        const cell=document.createElement(tag);cell.textContent=value;tr.append(cell);
      }
      return tr;
    };
    get('lab-head').replaceChildren(line([...columns,'独立网格片数','核验提示'],'th'));
    get('lab-data').replaceChildren();get('lab-ratios').replaceChildren();
    const change=(value,ref)=>100*(value/ref-1);
    const data=[];
    for(const row of this.rows){
      const cells=[row.target+'%',this.format(row.actual)+'%',row.faces,this.format(row.area),this.percent(change(row.area,base.area))];
      if(volume)cells.push(this.format(row.volume),this.percent(change(row.volume,base.volume)));
      cells.push(this.format(row.error),this.format(row.errorPercent)+'%');
      if(label&&volume)cells.push(this.format(label),this.percent(change(row.volume,label)));
      const diagnostics=LabComparison.diagnostics(base,row),issue=diagnostics.at(-1);
      const tr=line([...cells,row.components,issue||'—'],'td');
      if(issue)tr.lastElementChild.className='batch-out';
      tr.onclick=()=>{if(!this.job)this.selectRatio(row.target);};
      get('lab-data').append(tr);
      const button=document.createElement('button');button.textContent=row.target+'%';
      if(issue){button.title=issue;button.className='lab-excluded';button.setAttribute('aria-label',row.target+'% · '+issue);}
      button.onclick=()=>this.selectRatio(row.target);
      get('lab-ratios').append(button);
      data.push([row.target,row.actual,row.faces,row.area,change(row.area,base.area),
        ...(volume?[row.volume,change(row.volume,base.volume)]:[]),row.error,row.errorPercent,...(label&&volume?[label,change(row.volume,label)]:[]),
        ...diagnostics]);
    }
    this.table={columns:[...columns.map((s,i)=>[0,1,4].includes(i)||s==='体积变化'||s==='相对对角线'?s+' (%)':s),...LabComparison.columns],data};
  }
  format(value){
    return value==null?'—':value.toLocaleString('zh-CN',{maximumSignificantDigits:6,useGrouping:false});
  }
  percent(value){return (value>0?'+':'')+this.format(value)+'%';}
  chart(metric){
    const div=document.createElement('section'),vals=this.rows.map(r=>r[metric.key]);
    const max=Math.max(...vals),min=Math.min(...vals);
    const points=this.rows.map((r,i)=>[8+184*(1-r.target/100),max===min?32:54-46*(vals[i]-min)/(max-min)]);
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 200 62');svg.setAttribute('aria-hidden','true');
    const make=(tag,attrs)=>{
      const el=document.createElementNS(ns,tag);
      for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
      svg.append(el);
    };
    make('path',{d:'M8 8H192 M8 31H192 M8 54H192',stroke:'#d9ddd1','stroke-dasharray':'3 4'});
    make('polyline',{points:points.map(p=>p.join(',')).join(' '),stroke:'#427b65','stroke-width':2});
    for(const [cx,cy] of points)make('circle',{cx,cy,r:3});
    const name=document.createElement('h3'),value=document.createElement('strong'),axis=document.createElement('small');
    name.textContent=metric.name;
    axis.textContent='范围 '+this.format(min)+' – '+this.format(max);
    const xAxis=document.createElement('div');
    xAxis.className='chart-scale';
    xAxis.innerHTML='<span>100%</span><span>目标保留率</span><span>0%</span>';
    div.append(name,value,axis,svg,xAxis);
    return div;
  }
  selectRatio(target){
    const i=this.rows.findIndex(r=>r.target===target),row=this.rows[i],get=this.find;
    this.selected=target;
    if(this.source.link)this.replaceHash(this.experimentLink());
    get('lab-range').value=target;this.updatePercent();
    this.preview?.show(1,row);
    this.updateHeat();
    const base=this.rows[0],flags=[];
    if(this.reference)flags.push(this.reference);
    if(row.nested||base.nested)flags.push('可能存在嵌套壳体，占据体积可能高估实体体积。');
    const issue=LabComparison.connectivity(base,row);
    if(issue){
      flags.unshift('独立网格片 '+base.components+' → '+row.components+'，'+issue+'。此档不参与建议。');
      if(row.missing&&this.preview)flags.push('可在热图中放大核对缺片位置。');
    }
    if(base.method==='occupancy')flags.push('占据体积为采样估计，重叠壳体取并集。');
    if(base.method==='surface')flags.push('无法可靠界定内部，本次仅比较表面积与形状。');
    flags.push('变化以起始网格为基准，仅衡量简化影响。');
    get('lab-reliability').textContent=flags.join(' ');
    get('lab-reliability').classList.toggle('caution',!!(row.nested||base.nested||issue||base.method==='occupancy'));
    get('lab-to').textContent=row.faces.toLocaleString()+' 面';
    get('lab-status').textContent='目标 '+target+'% · 实际保留 '+this.format(row.actual)+'% · 独立网格片 '+base.components+' → '+row.components+
      (row.faces===this.rows[0].faces&&target<100?' · 此档未能进一步减面':'');
    [...get('lab-ratios').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    [...get('lab-data').children].forEach((tr,j)=>tr.classList.toggle('chosen',i===j));
    [...get('lab-charts').children].forEach((card,j)=>{
      const metric=this.series[j];
      card.querySelector('strong').textContent=this.format(row[metric.key])+' '+metric.unit;
      card.querySelectorAll('circle').forEach((p,k)=>p.classList.toggle('chosen',i===k));
    });
  }
  async updateHeat(){
    const get=this.find;
    this.heatJob?.cancel();this.heatJob=null;
    get('lab-heat').setAttribute('aria-pressed',String(this.heat));
    get('heat-info').hidden=!this.heat;
    get('heat-scale').hidden=true;
    get('heat-focus').hidden=true;
    get('heat-focus-hint').hidden=true;
    get('heat-focus').textContent='放大缺片处';
    if(!this.preview)return;
    this.preview.clearHeat();this.preview.draw();
    if(!this.heat)return;
    const current=this.rows.find(r=>r.target===this.selected);
    const note=get('heat-note');
    if(current.faces===this.rows[0].faces){note.textContent='当前网格未减面，与起点一致。';return;}
    note.textContent='正在计算两个方向的逐面最近距离…';
    const job=this.heatJob=LabGeometry.heat(this.rows[0],current);
    try{
      const distances=await job.promise;
      if(this.heatJob!==job)return;
      const peaks=distances.map(values=>values.reduce((max,d)=>Math.max(max,d),0));
      const peak=Math.max(...peaks);
      this.preview.showHeat(distances,peak,current.marks);
      get('heat-focus').hidden=!current.marks.length;
      note.textContent='左图从起始网格到简化表面，右图反向。共用色标，面中心最近距离峰值依次为 '+
        peaks.map(n=>this.format(n)).join('、')+' '+this.source.unit+'。'+
        (current.missing?' 黄圈标出缺片位置'+(current.missing>current.marks.length?'（仅标前 '+current.marks.length+' 处）':'')+'。':'');
      get('heat-scale').hidden=!peak;
      get('heat-limit').textContent=this.format(peak)+' '+this.source.unit;
      if(!peak)note.textContent+=' 所有面片中心距离均为零。';
    }catch(error){
      if(this.heatJob===job){
        this.preview.clearHeat();this.preview.draw();
        note.textContent='热图未生成。'+error.message;
      }
    }finally{if(this.heatJob===job)this.heatJob=null;}
  }
  experimentLink(){
    const src=this.source;
    const extra=this.rows.map(r=>r.target).filter(n=>!this.ratios.includes(n));
    const limit=this.comparison.tolerance();
    return src.link?src.link+'?target='+this.selected+(extra.length?'&levels='+extra.join(','):'')+(limit!==null&&limit!==1?'&limit='+limit:''):null;
  }
  record(){
    const src=this.source,link=this.experimentLink();
    const plots=this.series.map(metric=>({name:metric.name,unit:metric.unit,values:this.rows.map(r=>[r.target,r[metric.key]])}));
    return {kind:'实验',title:src.title,origin:src.origin,url:src.url,link,plots,
      summary:[this.find('lab-status').textContent,src.description,this.find('lab-reliability').textContent,
        '变化限值 '+this.find('lab-tolerance').value+'% · '+this.find('lab-suggestion').textContent,this.method].join('\n'),table:this.table};
  }
}
