// Read only the quoted, four-field CSV emitted by the local observer sheet.
(()=>{
  const get=id=>document.getElementById('trial-'+id);
  const picker=get('files'),table=get('totals'),status=get('status'),saveButton=get('export');
  const categories=['独立完成','提示后完成','未完成'];
  let version=0;
  function parse(text){
    const field=/"((?:[^"]|"")*)"(,|\n|$)/y;
    const rows=[];
    let row=[];
    for(let offset=0;offset<text.length;){
      field.lastIndex=offset;
      const match=field.exec(text);
      if(!match||row.length>3)return;
      row.push(match[1].replaceAll('""','"'));
      offset=field.lastIndex;
      if(match[2]!==','){
        if(row.length!==4||rows.length>tasks.length)return;
        rows.push(row);row=[];
      }else if(offset===text.length)return;
    }
    const header=rows.shift();
    if(!rows.length||header.some((v,i)=>v!==columns[i]))return;
    const values=new Map();
    for(const [name,time,result] of rows){
      if(!tasks.some(([title])=>title===name)||values.has(name)||!categories.includes(result)||
        !/^\d+(\.\d+)?$/.test(time)||!Number.isFinite(+time)||+time>Number.MAX_SAFE_INTEGER)return;
      values.set(name,[+time,result]);
    }
    return values;
  }
  function reset(){
    version++;
    status.textContent='尚未导入试用记录。';
    table.hidden=saveButton.hidden=true;
    saveButton.onclick=null;table.replaceChildren();
  }
  get('clear').onclick=()=>{picker.value='';reset();};
  picker.onchange=async()=>{
    reset();
    const files=[...picker.files],run=version;
    if(!files.length)return;
    if(files.length>300||files.reduce((sum,f)=>sum+f.size,0)>10*1024*1024){
      status.textContent='请分批选择，每次最多 300 份、合计 10 MiB。';return;
    }
    const seen=new Set(),records=[];
    let repeated=0,failed=0;
    status.textContent='正在读取本地记录…';
    for(const file of files){
      try{
        const text=(await file.text()).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trimEnd();
        if(run!==version)return;
        if(seen.has(text)){repeated++;continue;}
        const values=parse(text);
        if(!values){failed++;continue;}
        seen.add(text);records.push(values);
      }catch{failed++;}
    }
    if(run!==version)return;
    status.textContent='有效 '+records.length+' 份，重复 '+repeated+' 份，格式错误或读取失败 '+failed+' 份。';
    if(!records.length)return;
    const output=[['试用任务','记录数',...categories,'独立完成率','耗时中位数（秒）']];
    for(const [name] of tasks){
      const rows=records.map(r=>r.get(name)).filter(Boolean).sort((a,b)=>a[0]-b[0]);
      const n=rows.length;
      if(!n)continue;
      const totals=categories.map(c=>rows.filter(([,label])=>label===c).length);
      const median=(rows[Math.floor((n-1)/2)][0]+rows[Math.floor(n/2)][0])/2;
      output.push([name,String(n),...totals.map(String),(100*totals[0]/n).toFixed(1)+'%',median.toFixed(2)]);
    }
    for(const [i,line] of output.entries()){
      const tr=document.createElement('tr');
      for(const cell of line){
        const el=document.createElement(i?'td':'th');el.textContent=cell;tr.append(el);
      }
      table.append(tr);
    }
    saveButton.onclick=()=>download(output,'任务汇总');
    table.hidden=saveButton.hidden=false;
  };
})();
