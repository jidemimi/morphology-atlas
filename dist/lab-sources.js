// Read the exact posed geometry in specimen space, independently of the observation camera.
const LabSources=(()=>{
  const original=window.ATLAS_MOUSE_ORIGINAL=Object.create(null);
  const loading=new Map();
  function mouseOrgan(key){
    if(original[key])return Promise.resolve(original[key]);
    if(!loading.has(key)){
      const request=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='assets/mouse-original/'+key+'.js';
        script.onload=()=>original[key]?resolve(original[key]):script.onerror();
        script.onerror=()=>reject(Error('未能读取原始器官网格，请检查离线包。'));
        document.head.append(script);
      }).finally(()=>loading.delete(key));
      loading.set(key,request);
    }
    return loading.get(key);
  }
  function extract(model,item,scale,open){
    const T=THREE,built=model.build(T);
    built.setGape?.(open);
    const parts=item.members||[item.id],entries=[],resources=new Set();
    const native=new Set();
    for(const parent of [built.outer,built.inner]){
      parent.updateMatrixWorld(true);
      parent.traverse(mesh=>{
        if(!mesh.isMesh)return;
        resources.add(mesh.geometry);
        if(mesh.isInstancedMesh)resources.add(mesh);
        for(const material of [].concat(mesh.material)){
          resources.add(material);
          for(const value of Object.values(material))if(value?.isTexture)resources.add(value);
        }
        let key,gapeOnly=false,closedOnly=false;
        for(let o=mesh;o;o=o.parent){
          key=key||o.userData.part;
          gapeOnly||=o.userData.gapeOnly;
          closedOnly||=o.userData.closedOnly;
        }
        if(!parts.includes(key))return;
        if(!gapeOnly)native.add(key);
        entries.push({mesh,key,gapeOnly,closedOnly,outer:parent===built.outer});
      });
    }
    let visible=entries.filter(e=>open?!e.closedOnly:!e.gapeOnly||!native.has(e.key));
    if(open&&visible.some(e=>e.outer))visible=visible.filter(e=>e.outer);
    let points=0,triangles=0;
    for(const entry of visible){
      const mesh=entry.mesh,geo=mesh.geometry;
      const range=geo.drawRange,limit=geo.index?.count??geo.attributes.position.count;
      entry.count=mesh.isInstancedMesh?mesh.count:1;
      entry.end=Math.min(limit,range.start+range.count);
      points+=entry.count*geo.attributes.position.count;
      triangles+=entry.count*Math.floor((entry.end-range.start)/3);
    }
    const positions=new Float32Array(points*3),indices=new Uint32Array(triangles*3);
    const transform=new T.Matrix4(),instance=new T.Matrix4(),v=new T.Vector3();
    let point=0,offset=0;
    for(const {mesh,count,end} of visible){
      const geo=mesh.geometry;
      for(let copy=0;copy<count;copy++){
        transform.copy(mesh.matrixWorld);
        if(mesh.isInstancedMesh){mesh.getMatrixAt(copy,instance);transform.multiply(instance);}
        const start=point;
        for(let i=0;i<geo.attributes.position.count;i++){
          mesh.getVertexPosition(i,v);
          v.applyMatrix4(transform).multiplyScalar(scale).toArray(positions,point++*3);
        }
        const flip=transform.determinant()<0;
        for(let i=geo.drawRange.start;i+2<end;i+=3){
          indices[offset++]=start+(geo.index?geo.index.getX(i):i);
          const b=start+(geo.index?geo.index.getX(i+1):i+1);
          const c=start+(geo.index?geo.index.getX(i+2):i+2);
          indices[offset++]=flip?c:b;
          indices[offset++]=flip?b:c;
        }
      }
    }
    for(const resource of resources)resource.dispose();
    if(!indices.length)throw Error('此姿态下没有可用的三角面。');
    return {positions,indices};
  }
  function catalog(id,key,open,loadData){
    const model=BIO_MODELS[id],items=model.parts.concat(model.partGroups||[]);
    const preferred={mouse:'kidneys',cow:'rumen',seaturtle:'lungs',perch:'bladder',lily:'tepals',pea:'seeds',mushroom:'gills',monarch:'fore',
      flytrap:'traps',penguin:'wings',crayfish:'gills',cornsnake:'kidney'};
    const item=items.find(p=>p.id===key)||items.find(p=>p.id===(preferred[id]||'heart'))||items[0];
    const oral=model.oralParts?.includes(item.id);
    const posed=!!(oral&&open),mouse=id==='mouse',human=id==='human';
    const origin=mouse?'Digimouse · USC，CC BY-SA 4.0':human?'BodyParts3D · DBCLS，CC BY-SA 2.1 Japan':'教学建模';
    const description=mouse?(item.id==='surface'?'采用展厅扫描体表的显示网格。':'从 0.2 mm 组织标注重建，起点为平滑后、减面前的网格。'):
      human?'以图谱展厅网格为起点，恢复毫米坐标。':'采用展厅的教学模型坐标，适合比较同一结构的简化效果。';
    return {id,item,items,oral,posed,origin,description,unit:mouse||human?'mm':'模型单位',
      title:model.name+' · '+item.name+(oral?(posed?'（张嘴）':'（合嘴）'):''),
      link:'#lab/'+id+'/'+item.id+(posed?'/open':''),
      url:mouse?'https://neuroimage.usc.edu/neuro/Digimouse_Download':human?'https://doi.org/10.18908/lsdba.nbdc00837-000':null,
      async load(){
        if(mouse&&item.id!=='surface'){
          const data=await mouseOrgan(item.id);
          const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
          return {positions:new Float32Array(bytes(data.p)),indices:new Uint32Array(bytes(data.i))};
        }
        await loadData(id);
        return extract(model,item,human?1/.0027:mouse?.2/.0102:1,posed);
      }};
  }
  return {catalog};
})();
