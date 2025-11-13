<template>
    <div class="pressure-chart">
      <h3>常规压力波动</h3>
      <div ref="chart" class="chart-container"></div>
    </div>
  </template>
  
  <script>
import * as echarts from 'echarts'
  
  export default {
    name: 'PressureChart',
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
          tooltip: { trigger: 'axis' },
          legend: {
            data: ['25MPa', '22MPa', '20MPa'],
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
            axisLine: { lineStyle: { color: '#ccc' } },
            splitLine: { show: false }
          },
          series: [
            {
              name: '25MPa',
              type: 'line',
              data: [23, 24, 25, 24.5, 24, 23.5],
              smooth: true
            },
            {
              name: '22MPa',
              type: 'line',
              data: [21.5, 22, 22.5, 22, 21.8, 21.6],
              smooth: true
            },
            {
              name: '20MPa',
              type: 'line',
              data: [19, 19.5, 20, 20, 19.8, 19.6],
              smooth: true
            }
          ]
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .pressure-chart {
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
  