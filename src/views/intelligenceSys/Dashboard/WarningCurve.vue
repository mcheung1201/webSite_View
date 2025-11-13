<template>
    <div class="warning-curve">
      <h3>各区域温度变化</h3>
      <div ref="chart" class="chart-container"></div>
    </div>
  </template>
  
  <script>
import * as echarts from 'echarts'
  
  export default {
    name: 'WarningCurve',
    data() {
      return {
        chart: null
      }
    },
    mounted() {
      this.initChart()
    },
    methods: {
      initChart() {
        this.chart = echarts.init(this.$refs.chart)
        this.chart.setOption({
          title: { text: '', show: false },
          tooltip: { trigger: 'axis' },
          legend: {
            data: ['5m', '10m', '20m'],
            textStyle: { color: '#fff' }
          },
          grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['0时', '4时', '8时', '12时', '16时', '20时'],
            axisLine: { lineStyle: { color: '#ccc' } }
          },
          yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#ccc' } }
          },
          series: [
            {
              name: '5m',
              type: 'line',
              data: [22, 21, 23, 25, 24, 22],
              smooth: true
            },
            {
              name: '10m',
              type: 'line',
              data: [20, 19, 21, 23, 22, 21],
              smooth: true
            },
            {
              name: '20m',
              type: 'line',
              data: [18, 17, 18, 20, 19, 18],
              smooth: true
            }
          ]
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .warning-curve {
    background: #0a223f;
    padding: 10px;
    border-radius: 8px;
    color: #fff;
  }
  .chart-container {
    width: 100%;
    height: 240px;
  }
  </style>
  