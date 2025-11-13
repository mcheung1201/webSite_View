// src/utils/loadMapGL.js
export function loadBMapGL(ak) {
  return new Promise((resolve, reject) => {
    if (typeof BMapGL !== 'undefined') {
      resolve(BMapGL);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://api.map.baidu.com/api?v=1.0&type=webgl&ak=${ak}`;
    script.onload = () => {
      if (typeof BMapGL !== 'undefined') {
        resolve(BMapGL);
      } else {
        reject(new Error('BMapGL 加载失败'));
      }
    };
    script.onerror = () => reject(new Error('百度地图脚本加载失败'));
    document.head.appendChild(script);
  });
}
