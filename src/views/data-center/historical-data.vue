<template>
  <div class="app-container">
    <el-form :inline="true" class="demo-form-inline">
      <el-form-item label="气象参数">
        <el-select v-model="WeatherQuery.parameters" multiple style="width: 300px !important;"
                   placeholder="请选择">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.name"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="设备">
        <el-select v-model="WeatherQuery.deviceID" placeholder="请选择">
          <el-option
            v-for="item in options2"
            :key="item.value"
            :label="item.name"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="日期">
        <el-date-picker
          v-model="selectTime"
          type="datetimerange"
          value-format="yyyy-MM-dd HH:mm:ss"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button
          :disabled="btnDisabled"
          type="primary"
          icon="el-icon-search"
          @click="showChart()">查询
        </el-button>
      </el-form-item>
    </el-form>

    <div class="chart-container">
      <div id="chart" class="chart" style="height:500px;width:100%"/>
    </div>
  </div>

</template>

<script>
import * as echarts from 'echarts'
import { weatherCondition } from '@/api/weather'
import { weatherData, deviceInfo } from '@/entity/weatherData'
import resize from '@/utils/resize'

export default {
  name: 'historical-data',
  mixins: [resize],
  props: {
    autoResize: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      chart: null,
      options: weatherData,
      options2: deviceInfo,
      btnDisabled: false,
      selectTime: '',
      WeatherQuery: {
        deviceID: '',
        parameters: [],
        beginTime: '',
        endTime: ''
      },
      charData: weatherData,
      xData: []
    }
  },
  created() {
    // 基于准备好的dom，初始化echarts实例

  },
  mounted() {
  },
  beforeDestroy() {
    if (!this.chart) {
      return
    }
    this.chart.dispose()
    this.chart = null
  },
  methods: {
    showChart() {
      if (this.WeatherQuery.deviceID === '' || this.WeatherQuery.parameters.length === 0 || this.selectTime === '') {
        this.$message({
          message: '请选择数据再查询 !!!',
          type: 'warning'
        })
      } else {
        for (let item of this.charData) {
          item.data = []
        }
        this.WeatherQuery.beginTime = this.selectTime.toString().slice(0, 19)
        this.WeatherQuery.endTime = this.selectTime.toString().slice(20, 39)
        weatherCondition(this.WeatherQuery)
          .then(response => {
            this.xData = response.data[0].time
            for (let line of response.data) {
              let index = this.charData.findIndex(item => item.value === line.name)
              if (index >= 0) {
                this.charData[index].data = line.value
              } else {
                this.$message.error(`未找到名为 ${line.name} 的折线数据！`)
              }
              this.setChart()
            }

          })
      }
    },
    setChart() {
      if (this.chart) {
        this.chart.dispose()
        this.chart = null
      }
      this.chart = echarts.init(document.getElementById('chart'))
      // 过滤出非空数据，并生成 legend 数据

      let dataFilter = this.charData.filter(item => item.data.length > 0)
      // 指定图表的配置项和数据
      let option = {
        title: {
          left: 'center',
          text: '气象数据',
          textStyle: {
            color: '#333', // 标题颜色
            fontSize: 24, // 标题字体大小
            fontWeight: 'bold' // 标题字体加粗
          }
        },
        grid: {
          top: 60,
          left: 60,
          right: 80,
          bottom: 20,
          containLabel: true
        },
        legend: {
          data: dataFilter.map(item => item.name),
          top: 'bottom', // 将图例放在底部
          textStyle: { // 修改图例文字样式
            color: '#666',
            fontSize: 14
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            lineStyle: {
              color: '#ddd'
            }
          },
          backgroundColor: 'rgba(255,255,255,1)',
          padding: [5, 10],
          textStyle: {
            color: '#999'
          },
          extraCssText: 'box-shadow: 0 0 5px rgba(0,0,0,0.3)'
        },
        dataZoom: [{
          show: true,
          height: 30,
          xAxisIndex: [
            0
          ],
          bottom: 30,
          start: 10,
          end: 80,
          handleIcon: 'path://M306.1,413c0,2.2-1.8,4-4,4h-59.8c-2.2,0-4-1.8-4-4V200.8c0-2.2,1.8-4,4-4h59.8c2.2,0,4,1.8,4,4V413z',
          handleSize: '110%',
          handleStyle: {
            color: '#d3dee5'

          },
          textStyle: {
            color: '#fff'
          },
          borderColor: '#90979c'
        }, {
          type: 'inside',
          show: true,
          height: 15,
          start: 1,
          d: 35
        }],
        // x轴是类目轴（离散数据）,必须通过data设置类目数据
        xAxis: {
          type: 'category',
          data: this.xData,
          axisLine: { // 修改轴线颜色和宽度
            lineStyle: {
              color: '#999',
              width: 1
            }
          },
          axisTick: { // 修改刻度线长度
            length: 6
          },
          axisLabel: { // 修改刻度标签字体大小
            fontSize: 12
          }
        },
        // y轴是数据轴（连续数据）
        yAxis: {
          type: 'value'
        },
        // 系列列表。每个系列通过 type 决定自己的图表类型
        series: this.charData.map(item => ({
          name: item.name,
          type: 'line',
          data: item.data
        }))
      }

      this.chart.setOption(option)
    }
  }
}
</script>

<style scoped>

</style>
