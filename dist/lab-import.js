// Only triangle geometry is consumed. Material paths and embedded file references are ignored.
const LabImport=(()=>{
  const maxFaces=500000;
  function checkSize(faces){
    if(faces>maxFaces)throw Error('此结构超过 50 万面，请先在本地裁剪或简化。');
  }
  function checkMesh(mesh){
    const {positions,indices}=mesh;
    checkSize(indices.length/3);
    if(!indices.length||indices.length%3||!positions.length||positions.length%3)throw Error('文件中没有完整三角面。');
    if(positions.some(v=>!Number.isFinite(v)))throw Error('模型包含无效坐标。');
    if(indices.some(v=>v>=positions.length/3))throw Error('三角面引用了不存在的顶点。');
    return mesh;
  }
  function obj(text){
    const positions=[],indices=[];
    for(const raw of text.split(/\r?\n/)){
      const fields=raw.split('#',1)[0].trim().split(/\s+/);
      if(fields[0]==='v'){
        if(fields.length<4)throw Error('OBJ 顶点缺少坐标。');
        if(positions.length>=9*maxFaces)throw Error('顶点数量超出可分析范围。');
        positions.push(...fields.slice(1,4).map(Number));
      }else if(fields[0]==='f'){
        if(fields.length<4||fields.length>1025)throw Error('OBJ 面的顶点数量异常。');
        const face=fields.slice(1).map(field=>{
          const ref=Number(field.split('/',1)[0]),count=positions.length/3;
          if(!Number.isSafeInteger(ref)||!ref||ref>count||ref< -count)throw Error('OBJ 面索引无效。');
          return ref<0?count+ref:ref-1;
        });
        checkSize(indices.length/3+face.length-2);
        if(face.length===3){indices.push(...face);continue;}
        // Project an n-gon to its dominant plane and preserve its original winding.
        const vertices=face.map(i=>new THREE.Vector3().fromArray(positions,i*3));
        const normal=new THREE.Vector3();
        vertices.forEach((v,i)=>normal.add(v.clone().cross(vertices[(i+1)%vertices.length])));
        if(!normal.lengthSq())throw Error('OBJ 中存在法向不明确的多边形。');
        const abs=normal.toArray().map(Math.abs),axis=abs.indexOf(Math.max(...abs));
        const contour=vertices.map(v=>new THREE.Vector2(v.getComponent((axis+1)%3),v.getComponent((axis+2)%3)));
        const triangles=THREE.ShapeUtils.triangulateShape(contour,[]);
        if(triangles.length!==face.length-2)throw Error('OBJ 多边形未能完整三角化，请先导出三角网格。');
        for(const [a,b,c] of triangles){
          if(normal.getComponent(axis)>0)indices.push(face[a],face[b],face[c]);
          else indices.push(face[a],face[c],face[b]);
        }
      }
    }
    return {positions:new Float32Array(positions),indices:new Uint32Array(indices)};
  }
  function stl(buffer){
    const view=new DataView(buffer),count=view.byteLength>=84?view.getUint32(80,true):0;
    let positions;
    if(count&&view.byteLength===84+50*count){
      checkSize(count);
      positions=new Float32Array(9*count);
      for(let i=0;i<count;i++)for(let j=0;j<9;j++)positions[i*9+j]=view.getFloat32(96+50*i+4*j,true);
    }else{
      const text=new TextDecoder().decode(buffer);
      if(!/^\s*solid\b/i.test(text)||!/^\s*endsolid\b/im.test(text))throw Error('STL 文件不完整，或二进制面数与文件长度不符。');
      const vertices=[];
      let inFacet=false,start=0;
      for(const line of text.split(/\r?\n/)){
        const [kind,x,y,z]=line.trim().split(/\s+/);
        if(kind.toLowerCase()==='facet'){
          if(inFacet)throw Error('STL 三角面缺少结束标记。');
          inFacet=true;start=vertices.length;
        }else if(kind.toLowerCase()==='vertex'){
          if(!inFacet)throw Error('STL 顶点不在三角面中。');
          vertices.push(Number(x),Number(y),Number(z));checkSize(vertices.length/9);
        }else if(kind.toLowerCase()==='endfacet'){
          if(!inFacet||vertices.length-start!==9)throw Error('STL 每个三角面须包含三个顶点。');
          inFacet=false;
        }
      }
      if(inFacet)throw Error('STL 未完整读取。');
      positions=new Float32Array(vertices);
    }
    return {positions,indices:Uint32Array.from({length:positions.length/3},(_,i)=>i)};
  }
  function mount(panel,run,invalidate){
    panel.innerHTML=`<label>本地文件<input type="file" id="lab-file" accept=".stl,.obj,.nii,.nii.gz"></label>
      <label id="lab-unit-label">坐标单位<select id="lab-unit"><option>模型单位</option><option>mm</option><option>cm</option><option>m</option><option>µm</option></select></label>
      <label hidden id="lab-label-field">组织标签<select id="lab-label"></select></label>
      <span class="work-help">支持 OBJ、STL 与 NIfTI-1 整数标注。单个网格上限 50 万面，文件仅在本机处理。</span>`;
    const file=panel.querySelector('#lab-file'),unit=panel.querySelector('#lab-unit'),label=panel.querySelector('#lab-label');
    let current,token=0;
    if(window.DIGIMOUSE_EXAMPLE){
      const demo=document.createElement('button');
      demo.type='button';demo.id='lab-example';demo.textContent='试用小鼠分割示例';
      demo.onclick=()=>{
        file.value='';
        const bytes=Uint8Array.from(atob(window.DIGIMOUSE_EXAMPLE),c=>c.charCodeAt(0));
        readFile(new File([bytes],'digimouse-labels.nii.gz'),true);
      };
      panel.append(demo);
    }
    function analyze(){
      if(!current)return;
      const {name,volume,raw,example}=current;
      const selected=Number(label.value);
      const title=example?'实验小鼠 · '+(selected===19?'双肾':'脾脏')+'（体素边界）':name+(volume?' · 标签 '+selected:'');
      const details=volume?volume.reference(selected)+volume.description:'按所选坐标单位读取几何，忽略材质。';
      run({title,description:(example?title:name)+' · '+details,voxel:!!volume,
        labelVolume:volume?.volume(selected),
        origin:example?'Digimouse · USC，CC BY-SA 4.0':'本地导入',
        url:example?'https://neuroimage.usc.edu/neuro/Digimouse_Download':null,
        unit:volume?.unit||unit.value,load:async()=>checkMesh(volume?await volume.mesh(selected):raw)});
    }
    file.onchange=()=>readFile(file.files[0],false);
    async function readFile(input,example){
      const version=++token;
      current=null;label.parentElement.hidden=true;unit.parentElement.hidden=true;
      invalidate(input?'正在解析本地文件…':'请选择文件。');
      if(!input)return;
      try{
        const name=input.name;
        if(/\.nii(\.gz)?$/i.test(name)){
          const volume=await LabVolume.read(input);
          if(version!==token||!panel.isConnected)return;
          label.replaceChildren(...volume.labels.map(n=>new Option(example?n+(n===19?' · 双肾':' · 脾脏'):String(n),String(n))));
          if(example)label.value='19';
          label.parentElement.hidden=false;
          current={volume,name,example};
        }else{
          if(!/\.(stl|obj)$/i.test(name))throw Error('请使用 OBJ、STL 或 NIfTI-1 文件。');
          if(!input.size||input.size>48*1024*1024)throw Error('请选择非空且不超过 48 MiB 的网格文件。');
          const buffer=await input.arrayBuffer();
          if(version!==token||!panel.isConnected)return;
          const raw=/\.obj$/i.test(name)?obj(new TextDecoder().decode(buffer)):stl(buffer);
          current={raw:checkMesh(raw),name};
          unit.parentElement.hidden=false;
        }
        analyze();
      }catch(e){
        if(version===token&&panel.isConnected){invalidate(e.message);file.value='';}
      }
    };
    label.onchange=unit.onchange=analyze;
  }
  return {mount};
})();
