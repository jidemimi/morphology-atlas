/* Museum scans are packaged as classic scripts so the viewer can open them over file://. */
(() => {
  'use strict';
  const base = new URL('.', document.currentScript.src);
  const data = window.ATLAS_SCAN_DATA = Object.create(null);
  const loading = new Map();

  function readData(id) {
    if (loading.has(id)) return loading.get(id);
    const ready = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(id + '.js', base).href;
      const finish = () => {
        script.remove();
        if (data[id]?.mesh && data[id]?.vertices) resolve(data[id]);
        else reject(new Error('扫描文件载入失败，请检查 assets/scans 文件夹。'));
      };
      script.onload = script.onerror = finish;
      document.head.append(script);
    }).catch(error => {
      loading.delete(id);
      throw error;
    });
    loading.set(id, ready);
    return ready;
  }

  async function decode(id) {
    const { vertices, mesh } = await readData(id);
    const bytes = atob(mesh);
    const faceBytes = bytes.length - vertices * 12;
    if (faceBytes <= 0 || faceBytes % 6) throw new Error('扫描数据大小异常。');
    const buffer = new DataView(new ArrayBuffer(bytes.length));
    for (let i = 0; i < bytes.length; i++) buffer.setUint8(i, bytes.charCodeAt(i));
    const positions = new Float32Array(vertices * 3);
    const indices = new Uint32Array(faceBytes / 2);
    for (let i = 0; i < positions.length; i++) positions[i] = buffer.getFloat32(4 * i, true);
    for (let i = 0; i < indices.length; i++) {
      indices[i] = buffer.getUint16(vertices * 12 + i * 2, true);
      if (indices[i] >= vertices) throw new Error('扫描文件中的面索引超出范围。');
    }
    return { positions, indices };
  }

  const records = [
    {
      id: 'pigeon', name: '原鸽颅骨', latin: 'Columba livia',
      source: '比萨大学自然史博物馆 AV 6664 · SimoneFarina77',
      url: 'https://commons.wikimedia.org/wiki/File:Columba_livia_3d_scan_Natural_History_Museum_University_of_Pisa_AV_6664.stl',
      description: '从侧面观察眼眶、上喙和细长的下颌。已裁去底座和支杆，支杆接触处留有裁切边缘。'
    },
    {
      id: 'loggerhead', name: '蠵龟颅骨', latin: 'Caretta caretta',
      source: '比萨大学自然史博物馆 B 32 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Caretta_caretta_skull_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl',
      description: '观察宽阔的颅顶和上颌前缘的弧度。可切换至同一馆号的蠵龟下颌骨。馆藏观察室中的绿海龟属于不同物种。'
    },
    {
      id: 'crocodile', name: '尼罗鳄颅骨', latin: 'Crocodylus niloticus',
      source: '比萨大学自然史博物馆 B 2163 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Crocodylus_niloticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl',
      description: '转到腹面，观察两列牙齿之间的距离怎样随吻部宽度改变。可切换至同一馆号的尼罗鳄下颌骨。'
    },
    {
      id: 'elephant', name: '亚洲象下颌骨', latin: 'Elephas maximus',
      source: '比萨大学自然史博物馆 C 1449 · SimoneFarina77',
      url: 'https://commons.wikimedia.org/wiki/File:Elephas_maximus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_1449.stl',
      description: '将下颌向前翻，观察左右两侧臼齿的嵴纹。降低面数，比较咬合面的细节。边缘开放，仅比较表面积和形状。'
    },
    {
      id: 'dolphin', name: '灰海豚右前肢骨骼', latin: 'Grampus griseus',
      source: '比萨大学自然史博物馆 C 3257 · SimoneFarina77',
      url: 'https://commons.wikimedia.org/wiki/File:Grampus_griseus_%28right_forelimb%29_3d_scan_Natural_History_Museum_University_of_Pisa_C_3257.stl',
      description: '沿近端的肱骨找到并排的前臂骨，再向远端追踪各列指骨。扫描中的骨间空隙和局部缺损保留，仅比较表面积和形状。'
    },
    {
      id: 'alligator', name: '密西西比短吻鳄颅骨', latin: 'Alligator mississippiensis',
      source: '比萨大学自然史博物馆 B 2160 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Alligator_mississippiensis_3d_scan_Natural_History_Museum_University_of_Pisa_B_2160.stl',
      description: '从上方观察宽圆的吻端，再与尼罗鳄、恒河鳄比较。标本不含下颌，翻至腹面可见两侧的齿槽。'
    },
    {
      id: 'gharial', name: '恒河鳄颅骨与下颌', latin: 'Gavialis gangeticus',
      source: '比萨大学自然史博物馆 B 57 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Gavialis_gangeticus_3d_scan_Natural_History_Museum_University_of_Pisa_B_57.stl',
      description: '从上方沿细长的吻部看向眼眶，侧面可辨上下两排细齿。此件包含张开的下颌，和另两种鳄类颅骨的扫描范围不同。'
    },
    {
      id: 'loggerhead-jaw', name: '蠵龟下颌骨', latin: 'Caretta caretta',
      source: '比萨大学自然史博物馆 B 32 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Caretta_caretta_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_32.stl',
      description: '从上方看两侧如何在前端连成一片宽阔的咬合面。与同一馆号的蠵龟颅骨对照，分别观察两件前缘的弧度。'
    },
    {
      id: 'crocodile-jaw', name: '尼罗鳄下颌骨', latin: 'Crocodylus niloticus',
      source: '比萨大学自然史博物馆 B 2163 · Patrizia17',
      url: 'https://commons.wikimedia.org/wiki/File:Crocodylus_niloticus_%28mandible%29_3d_scan_Natural_History_Museum_University_of_Pisa_B_2163.stl',
      description: '沿一侧下颌从前向后观察牙齿和空齿槽，再与同一馆号的尼罗鳄颅骨对照。不要把标本上的空齿槽当作正常牙数的依据。'
    }
  ];
  window.ATLAS_SCANS = records.map(record => ({
    ...record,
    unit: '原文件单位',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    description: record.description + '扫描网格已减面，原文件缺少长度标定。',
    load: () => decode(record.id)
  }));
})();
