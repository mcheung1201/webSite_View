<template>
    <vc-viewer @ready="onViewerReady">
      <vc-primitive-tileset :url="'E:/mm/terra_b3dms/tileset.json'"></vc-primitive-tileset>
    </vc-viewer>
  </template>
  
  <script>
  export default {
    name: "Cesium3DTiles",
    methods: {
      onViewerReady({ Cesium, viewer }) {
        // 移除 InfoBox 的沙箱限制
        if (viewer.infoBox.frame) {
          viewer.infoBox.frame.removeAttribute("sandbox");
          // 或者设置允许脚本执行
          viewer.infoBox.frame.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups allow-forms");
          viewer.infoBox.frame.src = "about:blank";
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .cesium-container {
    width: 100%;
    height: 100vh;
  }
  </style>