<template>
  <div class="container">
    <el-row>
      <el-col :span="12">
        <upper-left ref="upperleft"></upper-left>
      </el-col>
      <el-col :span="12">
        <upper-right ref="upperright" :videoSrc="this.videoSrc"></upper-right>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <lower-left ref="lowerleft"></lower-left>
      </el-col>
      <el-col :span="12">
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

//以 ws 或 wss 开头的网址是 WebSocket 协议的连接服务器的 URL
const webSocketManager = new WebSocketManager('ws://120.77.28.253:8869/websocket')

export default {
  name: 'machineTaskDisplay',
  components: { LowerRight, UpperRight, UpperLeft, LowerLeft },
  data() {
    return {
      selectedMachineId: null,
      videoSrc: '',
      trajectory: [],
      dashboardInfo: {}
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
          console.log(this.trajectory)

          // 更新lowerleft和upperleft组件的轨迹数据
          this.$refs.lowerleft.setMachineRoute(this.trajectory)
          this.$refs.upperleft.setMachineRoute(this.trajectory)
          this.$refs.lowerright.dashboardInfo(this.dashboardInfo)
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
}
</style>
