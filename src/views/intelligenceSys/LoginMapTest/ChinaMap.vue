<template>
    <div id="map" style="width: 100%; height: 100%"></div>
  </template>
  
  <script>
  export default {
    mounted() {
      this.map = new AMap.Map("map", {
        zoom: 4,
        center: [105.397428, 37.90923], // 中国中心
      });
    },
    methods: {
      flyTo(lng, lat) {
        this.map.setZoomAndCenter(12, [lng, lat]);
      }
    }
  }
  </script>
  