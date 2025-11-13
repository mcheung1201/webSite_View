<template>
    <div class="dashboard">
      <div class="left-column">
        <CameraMonitor />
        <SensorData />
        <WarningCurve />
      </div>
  
      <div class="center-column">
        <MainVideo />
        <PressureChart />
      </div>
  
      <div class="right-column">
        <EnvStats />
        <YieldStats />
        <DeviceStatus />
      </div>
    </div>
  </template>
  
  <script>
  import CameraMonitor from './CameraMonitor.vue'
  import SensorData from './SensorData.vue'
  import WarningCurve from './WarningCurve.vue'
  import MainVideo from './MainVideo.vue'
  import PressureChart from './PressureChart.vue'
  import EnvStats from './EnvStatss.vue'
  import YieldStats from './YieldStats.vue'
  import DeviceStatus from './DeviceStatus.vue'
  
  export default {
    components: {
      CameraMonitor,
      SensorData,
      WarningCurve,
      MainVideo,
      PressureChart,
      EnvStats,
      YieldStats,
      DeviceStatus
    }
  }
  </script>
  
  <style scoped>
  .dashboard {
    display: flex;
    height: 100vh;
    background: #001d3d;
    color: #fff;
  }
  
  .left-column,
  .right-column {
    width: 25%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
  }
  
  .center-column {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
  }
  </style>
  