<template>
    <dv-border-box-8 class="panel">
      <h2 class="title">病害观测</h2>
      <ul class="info-list">
        <li>叶片颜色：<span class="highlight">泛黄</span></li>
        <li>形貌特征：<span class="highlight">啃食边缘</span></li>
        <li>发现时间：2025-04-15 09:32</li>
      </ul>
      <dv-decoration-3 style="width: 100%; height: 2px;" />
    </dv-border-box-8>
  </template>
  
  <script>
  export default {
    name: "DiseaseObservation",
  };
  </script>
  
  <style scoped>
  .panel {
    width: 50%;
    padding: 20px;
    background: rgba(15, 20, 40, 0.9);
  }
  
  .title {
    font-size: 20px;
    color: #0ff;
    text-shadow: 0 0 6px #0ff;
  }
  
  .info-list {
    margin-top: 10px;
    font-size: 16px;
  }
  
  .highlight {
    color: #ff6;
  }
  </style>
  