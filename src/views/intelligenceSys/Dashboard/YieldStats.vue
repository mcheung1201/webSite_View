<template>
    <div class="yield-stats">
      <h3>历年产量统计</h3>
      <div ref="chart" class="chart-container"></div>
    </div>
  </template>
  
  <script>
 import * as echarts from 'echarts'
  
  export default {
    name: 'YieldStats',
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
          xAxis: {
            type: 'category',
            data: ['2018', '2019', '2020', '2021', '2022', '2023'],
            axisLine: { lineStyle: { color: '#ccc' } }
          },
          yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#ccc' } },
            splitLine: { show: false }
          },
          series: [
            {
              name: '产量',
              type: 'bar',
              data: [3.5, 4.2, 4.8, 5.0, 5.6, 6.1],
              itemStyle: {
                color: '#00c0ff'
              },
              barWidth: '40%'
            }
          ]
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .yield-stats {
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
  