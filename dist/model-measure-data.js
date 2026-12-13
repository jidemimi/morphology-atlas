/* Individually load data scripts so the exhibit works from a file:// folder. */
const AtlasModelMeasurements=(()=>{
  const records=new Map(),pending=new Map();
  function register(id,data){records.set(id,data);}
  function load(id){
    if(records.has(id))return Promise.resolve(records.get(id));
    if(pending.has(id))return pending.get(id);
    if(!window.BIO_MODELS[id])return Promise.reject(Error('Unknown specimen '+id));
    const p=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src='assets/model-measures/'+id+'.js';
      s.onload=()=>{pending.delete(id);s.remove();if(records.has(id))resolve(records.get(id));else reject(Error('Missing model measurements'));};
      s.onerror=()=>{pending.delete(id);s.remove();reject(Error('Could not load model measurements'));};
      document.head.append(s);
    });
    pending.set(id,p);return p;
  }
  function decode(encoded,size){
    const bytes=atob(encoded),pixels=new Uint8Array(size);
    let offset=0,i=0;
    while(i<bytes.length){
      let value=0,shift=0,b;
      do{
        if(i>=bytes.length||shift>21)throw Error('Invalid section run');
        b=bytes.charCodeAt(i++);value+=(b&127)*2**shift;shift+=7;
      }while(b&128);
      const n=value>>>2;
      if(!n||offset+n>size)throw Error('Invalid section length');
      pixels.fill(value&3,offset,offset+n);offset+=n;
    }
    if(offset!==size)throw Error('Incomplete model section');
    return pixels;
  }
  function readSlice(r,index,stage='before'){
    if(!Number.isInteger(index)||index<0||index>=r.sliceCount)throw RangeError('Model slice index');
    if(!['before','after'].includes(stage))throw RangeError('Model mesh stage');
    const after=stage==='after'&&r.after[index];
    if(after&&after[0]!=='~')return decode(after,r.width*r.height);
    const original=decode(r.before[index],r.width*r.height);
    if(after){
      const delta=decode(after.slice(1),original.length);
      for(let i=0;i<delta.length;i++)original[i]^=delta[i];
    }
    return original;
  }
  return {register,load,readSlice};
})();
