<template>
  <div class="container">
    <el-row class="row">
      <el-col :span="12" >
        <!-- <upper-left ref="upperleft"></upper-left> -->
        <grid class="row" ref="grid"></grid >
      </el-col>
      <el-col :span="12" >
        <upper-right ref="upperright" :videoSrc="this.videoSrc" class="box"></upper-right>
      </el-col>
    </el-row>
    <el-row class="row">
      <el-col :span="12" class="box">
        <lower-left ref="lowerleft"></lower-left>
      </el-col>
      <el-col :span="12" class="box">
        <lower-right ref="lowerright"></lower-right>
      </el-col>
    </el-row>
  </div>
</template>

<script>

import LowerLeft from './component/lowerLeft'
import UpperLeft from './component/upperLeft'
import UpperRight from './component/upperRight'
import LowerRight from './component/lowerRight'
import WebSocketManager from '@/utils/WebSocketManager'
import Grid from './component/grid.vue'

const webSocketManager = new WebSocketManager('ws://120.77.28.253:8869/websocket')
// const webSocketManager = new WebSocketManager('ws://localhost:8869/websocket')
export default {
  name: 'machineTaskDisplay',
  components: { LowerRight, UpperRight, UpperLeft, LowerLeft,Grid },
  props:['RouteFile'],
  
  data() {
    return {
      selectedMachineId: null,
      videoSrc: '',
      trajectory: [],
      dashboardInfo: {}
    }
  },
  watch: {
    routeFile(newRouteFile) {
      if (newRouteFile) {
       // this.showRoute(newRouteFile);  // 当 routeFile 发生变化时，调用 showRoute 方法
       console.log("Display获取到了新的路径",newRouteFile)
      }
    }
  },
  mounted() {

  },
  methods: {

    getMachineRoute(code) {
      this.videoSrc = code
      this.initWebSocket(code + '/upload')
      // this.$refs.upperright.initPlayer('J03807958')
      // 每隔一段时间重新获取数据（示例中为10秒）
      // setTimeout(() => {
      //   this.getMachineRoute(this.selectedTaskId)
      // }, 4000)
    },
    initWebSocket(code) {
      // 创建 WebSocketManager 实例
      // 连接 WebSocket 服务器
      webSocketManager.connect()
      // 注册接收机器信息的回调函数
      webSocketManager.subscribe(code, data => {
        // 处理接收到的机器信息
        const currentTimestamp = new Date().toISOString().replace('T', ' ').split('.')[0]
        if (data != null) {
          // 构造新的经纬度对象, 0是割草机
          const newLocation = {
            timestamp: currentTimestamp,
            latitude: data.latitude,
            longitude: data.longitude
          }
          this.dashboardInfo = {
            speed: data.status.speed,
            oil: data.status.oil
          }
          console.log('这位置是: ')
          console.log(newLocation)
          // 将新的经纬度对象添加到trajectory数组的末尾
          this.trajectory.push(newLocation)
          // console.log(this.trajectory)

          // 更新lowerleft和upperleft组件的轨迹数据
            this.$refs.lowerleft.setMachineRoute(this.trajectory)  //演示完开启
          // this.$refs.upperleft.setMachineRoute(this.trajectory)
          this.$refs.lowerright.dashboardInfo(this.dashboardInfo)
           this.$refs.grid.addRealTimeData(newLocation)     //演示完开启
        }
      })
    }
  },
  beforeDestroy() {
    // 取消订阅
    webSocketManager.unsubscribe(`${this.code}`)
    // 断开 WebSocket 连接
    webSocketManager.disconnect()
  }
}
</script>

<style scoped>
.container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh; /* 让容器占满视窗高度 */
}

.row {
  width: 100%; /* 每行占满容器宽度 */
}

.box {
  height: 50vh; /* 每个组件占容器高度的 50% */
  border: 1px solid #ddd; /* 可以添加边框方便查看布局 */
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>