<template>
    <dv-border-box-12 class="panel">
      <h2 class="title">虫害观测</h2>
      <el-carousel height="200px" indicator-position="outside">
        <el-carousel-item v-for="(img, index) in pestImages" :key="index">
          <img :src="img" class="pest-img" />
        </el-carousel-item>
      </el-carousel>
      <p>观测记录：夜蛾、蚜虫活动高峰时间段为19:00-22:00</p>
    </dv-border-box-12>
  </template>
  
  <script>
  export default {
    name: "PestObservation",
    data() {
      return {
        pestImages: [
          "/images/pest1.jpg",
          "/images/pest2.jpg",
          "/images/pest3.jpg",
        ],
      };
    },
  };
  </script>
  
  <style scoped>
  .panel {
    width: 55%;
    padding: 20px;
    background: rgba(20, 25, 45, 0.85);
  }
  
  .title {
    font-size: 20px;
    color: #0ff;
    text-shadow: 0 0 6px #0ff;
  }
  
  .pest-img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border: 2px solid #0ff;
    box-shadow: 0 0 10px #0ff;
  }
  </style>
  