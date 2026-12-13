// Notes and exports stay in the browser. Only text and measured quantities are retained.
const AtlasNotebook=(()=>{
  const key='morpho-atlas.notes.v1';
  let records=[],temporary=false;
  const node=(tag,text,cls)=>{
    const el=document.createElement(tag);
    if(text!=null)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  };
  const button=(title,fn,cls)=>{
    const el=node('button',title,cls);el.type='button';el.onclick=fn;return el;
  };
  function read(){
    if(temporary)return records;
    try{
      const data=JSON.parse(localStorage.getItem(key)||'[]');
      if(!Array.isArray(data))throw Error('记录格式无效');
      records=data.filter(r=>r&&typeof r.id==='string'&&typeof r.title==='string');
    }catch{temporary=true;}
    return records;
  }
  function commit(next){
    if(!temporary){
      try{localStorage.setItem(key,JSON.stringify(next));}
      catch{temporary=true;}
    }
    records=next;
  }
  function compose(entry,done){
    const dialog=node('dialog');dialog.id='study-compose';
    const form=node('form'),heading=node('h2',entry.title),note=node('textarea');
    const label=node('label','我的观察');
    note.rows=4;note.maxLength=2400;note.placeholder='记录发现、疑问或下一步想验证的内容';
    note.value=entry.note||'';label.append(note);
    const actions=node('div',null,'note-buttons'),submit=node('button','保存记录','work-primary');
    submit.type='submit';
    actions.append(submit,button('取消',()=>dialog.close()));
    const status=node('p',null,'work-help');status.role='status';
    form.append(heading,node('p',entry.summary,'work-help'),label,actions,status);
    form.onsubmit=e=>{
      e.preventDefault();
      const current=read();
      const item={...entry,id:entry.id||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),time:entry.time||Date.now(),note:note.value.trim()};
      commit([item,...current.filter(r=>r.id!==item.id)]);
      dialog.onclose=()=>{dialog.remove();done?.();};
      status.textContent=temporary?'存储空间不可用，已暂存到本次页面。请在刷新前导出。':'已保存到此浏览器。';
      actions.replaceChildren(button('完成',()=>dialog.close(),'work-primary'));
      const link=node('a','查看记录 ↗');link.href='#notebook';link.onclick=()=>dialog.close();actions.append(link);
      note.readOnly=true;actions.firstChild.focus();
    };
    dialog.onclose=()=>dialog.remove();
    dialog.append(form);(document.fullscreenElement||document.body).append(dialog);
    dialog.showModal();note.focus();
  }
  function download(text,type,name){
    const url=URL.createObjectURL(new Blob(['\ufeff',text],{type}));
    const a=node('a');a.href=url;a.download=name.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_');
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function csv(entry){
    const {columns,data}=entry.table;
    const cell=value=>{
      let s=String(value??'');
      if(typeof value==='string'&&/^\s*[=+@-]/.test(s))s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    const lines=[['标本与结构','数据来源','来源链接','方法与条件',...columns],
      ...data.map(row=>[entry.title,entry.origin,entry.url||'',entry.summary,...row])];
    download(lines.map(row=>row.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8',entry.title+'-数据.csv');
  }
  function table(data){
    const result=node('table',null,'work-table');
    for(const [i,row] of [data.columns,...data.data].entries()){
      const tr=node('tr');
      for(const value of row)tr.append(node(i?'td':'th',typeof value==='number'?+value.toPrecision(7):value));
      result.append(tr);
    }
    return result;
  }
  function plotGrid(plots){
    const grid=node('div',null,'plots');
    for(const plot of plots){
      const figure=node('figure'),values=plot.values.map(p=>p[1]);
      const lo=Math.min(...values),hi=Math.max(...values);
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 240 86');
      const graph=document.createElementNS(svg.namespaceURI,'polyline');
      graph.setAttribute('fill','none');graph.setAttribute('stroke','#35715b');graph.setAttribute('stroke-width','2');
      const pairs=plot.values.map(([x,y])=>[8+224*(1-x/100),hi===lo?43:77-68*(y-lo)/(hi-lo)]);
      graph.setAttribute('points',pairs.map(p=>p.join(',')).join(' '));
      svg.append(graph);
      for(const [x,y] of pairs){
        const dot=document.createElementNS(svg.namespaceURI,'circle');
        dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r','3');dot.setAttribute('fill','#a66036');
        svg.append(dot);
      }
      figure.append(node('strong',plot.name+' · '+plot.unit),node('div',+lo.toPrecision(6)+' – '+(+hi.toPrecision(6))),
        svg,node('figcaption','目标保留率  100% → 0%'));
      grid.append(figure);
    }
    return grid;
  }
  function article(record,exported=false){
    const item=node('article',null,'note-entry');
    item.append(node('p',record.kind+' · '+new Date(record.time||Date.now()).toLocaleString('zh-CN'),'note-meta'),
      node('h2',record.title),node('p',record.summary));
    if(exported&&record.plots)item.append(plotGrid(record.plots));
    if(record.table){
      const box=node('div',null,'table-scroll');box.append(table(record.table));item.append(box);
    }
    if(record.note)item.append(node('h3','我的观察'),node('p',record.note));
    const source=node('p',record.origin,'note-meta');
    if(/^https:\/\//.test(record.url||'')){
      const a=node('a','查看来源 ↗');a.href=record.url;a.target='_blank';a.rel='noopener noreferrer';source.append(' · ',a);
    }
    item.append(source);
    return item;
  }
  function report(list){
    const title=list.length===1&&list[0].kind==='实验'?'形态志 · 定量实验报告':'形态志 · 观察报告';
    const content=node('main');content.append(node('h1',title));
    for(const record of list)content.append(article(record,true));
    const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title>'+
      '<style>body{font:15px/1.7 system-ui;color:#1c392e;background:#faf9f3;margin:4vw}main{max-width:1100px;margin:auto}h1,h2{font-family:serif}article{border-top:1px solid #a1b19e;margin-top:24px;break-inside:avoid}p{white-space:pre-line;overflow-wrap:anywhere}.note-meta{color:#566558;font-size:13px}.table-scroll{overflow:auto}table{border-collapse:collapse;font-size:13px;width:100%}td,th{padding:6px;text-align:right;border:1px solid #c5cfbf}th{background:#e5eddb}a{color:#744e31}@media print{body{margin:0}table{font-size:9px}td,th{padding:2px}.table-scroll{overflow:visible}}</style><body>'+
      '<style>.plots{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}figure{border:1px solid #c5cfbf;margin:0;padding:10px;font-size:12px}figure svg{display:block;width:100%}@media print{.plots{grid-template-columns:repeat(4,1fr)}}</style>'+content.outerHTML+'</body></html>';
    download(html,'text/html;charset=utf-8',title+'-'+new Date().toISOString().slice(0,10)+'.html');
  }
  function mount(root){
    const list=read();
    const head=node('header',null,'work-heading'),all=button('导出全部报告 ↓',()=>report(list),'work-primary');
    all.disabled=!list.length;
    head.append(node('h1','观察记录'),all);
    root.replaceChildren(head,node('p',temporary?'当前记录仅保留到页面关闭，请及时导出。':'记录保存在这个浏览器中，导出的 HTML 报告可离线打开或打印。','work-help'));
    if(!list.length){
      const empty=node('article',null,'note-entry');
      empty.append(node('h2','还没有记录'),node('p','在解剖手记、双标本对照、实验室或测验结果中保存第一条发现。'));
      const a=node('a','浏览馆藏 ↗');a.href='#collection';empty.append(a);root.append(empty);
    }
    for(const record of list){
      const item=article(record),actions=node('div',null,'note-buttons');
      if(/^#(observe|compare|lab|quiz)(\/|$)/.test(record.link)){
        const a=node('a','回到'+record.kind+' ↗');a.href=record.link;actions.append(a);
      }
      actions.append(button('编辑',()=>compose(record,()=>mount(root))),button('导出报告',()=>report([record])));
      if(record.table)actions.append(button('数据 CSV',()=>csv(record)));
      actions.append(button('删除',()=>{
        if(!confirm('删除这条记录？'))return;
        commit(read().filter(r=>r.id!==record.id));mount(root);
      },'note-delete'));
      item.append(actions);root.append(item);
    }
  }
  return {compose,report,csv,mount};
})();
