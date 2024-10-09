<template>
  <div class="conter">
    <dv-border-box-11 title="驾驶舱">
      <div class="dvCenter">
        <dv-border-box-2>
          <dv-charts :option="speedOption"/>
        </dv-border-box-2>
        <dv-border-box-2>
          <div class="centered">
            <dv-decoration-12 style="width:200px;height:200px;"/>
          </div>
          <div class="dvButton">
            <el-row>
              <el-button type="warning" icon="el-icon-video-pause" size="mini">紧急停车</el-button>
              <el-button type="danger" icon="el-icon-video-pause" size="mini">停止作业</el-button>
            </el-row>
          </div>
        </dv-border-box-2>

        <dv-border-box-2>
          <dv-charts :option="oilOption"/>
        </dv-border-box-2>
      </div>
    </dv-border-box-11>

  </div>
</template>
<script>

export default {
  name: 'lowerRight',
  data() {
    return {
      speedOption: {
        series: [
          {
            type: 'gauge',
            data: [{ name: 'speed', value: 1.1 }],
            center: ['50%', '45%'],
            axisLabel: {
              distance: 0.4,
              formatter: '{value}',
              style: {
                fill: '#fff'
              }
            },
            details: {
              show: true,
              offset: [0, 80],
              valueAnimation: true,
              formatter: '当前速度{value}m/s'
            },
            axisTick: {
              splitNumber: 10, // 设置划分数
              style: {
                stroke: '#fff'
              }
            },
            splitLine: {
              length: 8, // 细小间隔长度
              lineStyle: {
                color: '#fff'
              }
            },
            animationCurve: 'easeInOutBack',
            max: 5.0
          }
        ]
      },
      oilOption: {
        series: [
          {
            type: 'gauge',
            data: [{ name: 'oil', value: 89 }],
            center: ['50%', '45%'],
            axisLabel: {
              formatter: '{value}%',
              style: {
                fill: '#fff'
              }
            },
            details: {
              show: true,
              offset: [0, 80],
              formatter: '剩余能耗{value}%',
              fontSize: 13
            },
            axisTick: {
              style: {
                stroke: '#fff'
              }
            },
            animationCurve: 'easeInOutBack'
          }
        ]
      }
    }
  },
  mounted() {

  },
  // 销毁定时器
  beforeDestroy() {

  },
  methods: {
    dashboardInfo(dashboardInfo) {
      console.log('dashboardInfo是')
      console.log(dashboardInfo)
      this.speedOption.series[0].data[0].value = dashboardInfo.speed
      this.oilOption.series[0].data[0].value = dashboardInfo.oil
    }
  }
}
</script>
<style lang="scss" scoped>
.conter {
  background-color: rgb(9, 18, 32);
  width: 100%;
  height: 43vh;
  // box-sizing: border-box;
  // 最大边框的样式


  .dvCenter {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;

    .centered {
      margin-top: 10%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .dvButton {
      margin-top: 8%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    ::v-deep .dv-border-box-11 {
      // background-color: skyblue;
      width: 100%;
      height: 500px;
      padding: 62px 9px 10px;
      overflow: hidden;
      border-radius: 55px;
      position: relative;

    }

    ::v-deep .dv-border-box-2 {
      // background-color: skyblue;
      width: 30%;
      height: 400px;
      padding: 62px 9px 10px;
      overflow: hidden;
      border-radius: 55px;
      position: relative;

    }

  }

}
</style>
