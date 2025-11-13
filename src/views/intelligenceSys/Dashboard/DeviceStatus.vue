<template>
    <div class="device-status">
      <h3>设备运行状态</h3>
      <div class="device-grid">
        <div class="device-card" v-for="device in devices" :key="device.name">
          <div class="device-header">
            <span class="device-name">{{ device.name }}</span>
            <span :class="['status', device.status === '运行' ? 'on' : 'off']">{{ device.status }}</span>
          </div>
          <div class="device-value">
            {{ device.value }} {{ device.unit }}
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'DeviceStatus',
    data() {
      return {
        devices: [
          { name: '滴灌装置', status: '运行', value: 2.5, unit: 'MPa' },
          { name: '施肥系统', status: '停止', value: 0.0, unit: 'kg' },
          { name: '通风设备', status: '运行', value: 1.2, unit: 'm³/s' },
          { name: '温控系统', status: '运行', value: 25, unit: '℃' }
        ]
      }
    }
  }
  </script>
  
  <style scoped>
  .device-status {
    background: #0a223f;
    padding: 10px;
    border-radius: 8px;
    color: #fff;
  }
  .device-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .device-card {
    flex: 1 1 45%;
    background: rgba(255, 255, 255, 0.05);
    padding: 12px;
    border-radius: 6px;
  }
  .device-header {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    margin-bottom: 6px;
  }
  .device-name {
    color: #fff;
  }
  .status {
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 12px;
  }
  .status.on {
    background-color: #00e676;
    color: #000;
  }
  .status.off {
    background-color: #ff1744;
    color: #fff;
  }
  .device-value {
    font-size: 18px;
    font-weight: bold;
    color: #00eaff;
  }
  </style>
  