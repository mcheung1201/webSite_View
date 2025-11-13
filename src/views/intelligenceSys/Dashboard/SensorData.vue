<template>
  <div class="device-status-container bordered-glow">
    <!-- 标题 -->
    <div class="header glow-text">设备状态</div>

    <!-- 上方：在线与离线 -->
    <div class="status-overview">
      <div class="status-item">
        <span class="status-label online">设备在线</span>
        <span class="status-value">{{ deviceOnline }}</span>
      </div>
      <div class="status-item">
        <span class="status-label offline">设备离线</span>
        <span class="status-value">{{ deviceOffline }}</span>
      </div>
    </div>

    <!-- 中间：环形仪表盘 -->
    <div ref="gaugeChart" class="gauge-chart"></div>

    <!-- 底部：详细信息 -->
    <div class="detail-list">
      <div class="detail-item">设备总数：<span>{{ totalDevices }}</span></div>
      <div class="detail-item">设备种类：<span>{{ deviceTypes }}</span></div>
      <div class="detail-item">设备使用中：<span>{{ deviceInUse }}</span></div>
      <div class="detail-item">设备故障率：<span>{{ faultRate }}%</span></div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'SensorData',
  data() {
    return {
      deviceOnline: 61,
      deviceOffline: 37,
      totalDevices: 98,
      deviceTypes: 3,
      deviceInUse: 61,
      faultRate: 0.9,
      chart: null
    }
  },
  computed: {
    onlineRate() {
      return ((this.deviceOnline / this.totalDevices) * 100).toFixed(2)
    }
  },
  mounted() {
    this.initChart()
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.gaugeChart)
      this.chart.setOption({
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            progress: {
              show: true,
              width: 16,
              itemStyle: {
                color: '#00f0ff'
              }
            },
            axisLine: {
              lineStyle: {
                width: 16,
                color: [[1, '#003344']]
              }
            },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            pointer: { show: false },
            title: {
              show: true,
              offsetCenter: [0, '40%'],
              fontSize: 14,
              color: '#aaa',
              text: '设备在线率'
            },
            detail: {
              valueAnimation: true,
              fontSize: 24,
              offsetCenter: [0, '-10%'],
              formatter: '{value}%',
              color: '#00f0ff'
            },
            data: [
              {
                value: this.onlineRate
              }
            ]
          }
        ]
      })
    }
  },
  watch: {
    onlineRate(newVal) {
      if (this.chart) {
        this.chart.setOption({
          series: [{ data: [{ value: newVal }] }]
        })
      }
    }
  }
}
</script>

<style scoped>
.device-status-container {
  background-color: #0a1c2c;
  padding: 10px;
  border-radius: 20px;
  width: 100%;
 
  max-width: 300px;
  margin: 0 auto;
}

.header {
  font-size: 20px;
  text-align: center;
  margin-bottom: 12px;
}

.status-overview {
  display: flex;
  justify-content: space-around;
  margin-bottom: 12px;
}

.status-item {
  text-align: center;
}
.status-label {
  display: block;
  font-size: 14px;
  margin-bottom: 4px;
}
.status-value {
  font-size: 18px;
  font-weight: bold;
}
.online {
  color: #00ff99;
}
.offline {
  color: #ff5555;
}

.gauge-chart {
  width: 220px;
  height: 220px;
  margin: 0 auto;
}

.detail-list {
  margin-top: 12px;
  font-size: 14px;
  color: #e0f7ff;
}
.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  padding: 0 12px;
}

/* 炫酷边框与文字光效 */
.bordered-glow {
  border: 2px solid #00f0ff;
  box-shadow: 0 0 8px #00f0ff;
}

.glow-text {
  color: #00eaff;
  text-shadow: 0 0 1px #00f0ff, 0 0 10px #00f0ff;
}
</style>
