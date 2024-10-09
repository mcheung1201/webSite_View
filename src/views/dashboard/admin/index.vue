<template>
  <div class="dashboard-editor-container">
    <el-row :gutter="10">
      <!-- 左边用户数据-->
      <el-col :span="4">
        <user-stat @setDeviceID="setDeviceID"></user-stat>
      </el-col>
      <!-- 右边气象参数-->
      <el-col :span="20">
        <panel-group :deviceID="deviceID" @handleSetLineChartData="handleSetLineChartData"></panel-group>
      </el-col>
    </el-row>
    <!-- 折线图-->
    <el-row class="line-chart-wrapper" style="background:#fff;padding:16px 16px 0;margin-bottom:32px;">
      <line-chart :chart-data="lineChartData"/>
    </el-row>

  </div>

</template>

<script>
import UserStat from './components/UserStat'
import PanelGroup from './components/PanelGroup'
import LineChart from './components/LineChart'

export default {
  name: 'DashboardAdmin',
  components: {
    PanelGroup,
    UserStat,
    LineChart
  },
  data() {
    return {
      lineChartData: {},
      parameter: 'airTemperature',
      deviceID: '40185590'
    }
  },
  methods: {
    handleSetLineChartData(type) {
      this.parameter = type
      let data = {
        parameter: this.parameter,
        deviceID: this.deviceID
      }

      this.$store.dispatch('weatherData', data).then(res => {
        this.lineChartData = res
      })
    },
    setDeviceID(deviceID) {
      this.deviceID = deviceID
      this.handleSetLineChartData(this.parameter)

    }
  },
  mounted() {
    this.handleSetLineChartData('airTemperature')
  }
}
</script>

<style lang="scss" scoped>
.dashboard-editor-container {
  padding: 30px;
  background-color: rgb(240, 242, 245);
  position: relative;

  .chart-wrapper {
    background: #fff;
    padding: 16px 16px 0;
    margin-bottom: 32px;
  }

  .line-chart-wrapper {
    height: 44vh;
  }
}

@media (max-width: 1024px) {
  .chart-wrapper {
    padding: 8px;
  }
}
</style>
