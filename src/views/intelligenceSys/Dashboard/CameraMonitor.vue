<template>
    <div class="camera-monitor">
      <h3>摄像头监测设备</h3>
      <div class="camera-grid">
        <div v-for="(cam, i) in cameras" :key="i" class="cam">
          <img :src="cam.img" />
          <p>{{ cam.name }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        cameras: [
          { name: '摄像头001', img: 'camera1.jpg' },
          { name: '摄像头002', img: 'camera2.jpg' },
          { name: '摄像头005', img: 'camera3.jpg' },
          { name: '摄像头004', img: 'camera4.jpg' }
        ]
      }
    }
  }
  </script>
  
  <style scoped>
  .camera-monitor {
    background: #0a223f;
    padding: 10px;
    border-radius: 8px;
  }
  
  .camera-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;
  }
  
  .cam img {
    width: 100%;
    height: auto;
    border-radius: 4px;
  }
  </style>
  