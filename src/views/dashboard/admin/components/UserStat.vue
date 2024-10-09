<template>
  <div>
    <!--用户卡片-->
    <div class="stat-user">
      <div class="stat-user__title">
        智慧果园
      </div>
      <div class="stat-user__detail">
        <p>欢迎您，{{ username }}</p>
        <p>当前时间：{{ nowTime }}</p>
        <p>当前设备：
          <template>
            <el-select v-model="deviceID" placeholder="选择设备" @change="chooseDevice"
                       size="mini" style="width: 120px">
              <el-option v-for="item in options" :key="item.value" :label="item.name"
                         :value="item.value">
              </el-option>
            </el-select>
          </template>
        </p>


        <p>报警开关：{{ }}</p>
      </div>
    </div>
    <!--地图卡片-->
    <!--<div class="stat-device">-->
    <!--  <el-amap vid="amapDemo" :amap-manager="amapManager" :zoom="zoom" :center="center">-->
    <!--    <el-amap-marker :position="center"></el-amap-marker>-->
    <!--  </el-amap>-->
    <!--</div>-->
  </div>
</template>

<script>
import Utils from '@/utils/index'
import { formatTime, parseTime } from '../../../../utils'
import { weatherData, deviceInfo } from '@/entity/weatherData'

export default {
  name: 'UserStat',
  data() {
    return {
      username: 'bryce',
      nowTime: '',
      options: deviceInfo,
      deviceID: '40185590'
    }
  },
  watch: {},
  mounted() {
    this.chooseDevice()
    this.setNowTime()
  },
  methods: {
    chooseDevice() {
      this.$emit('setDeviceID', this.deviceID)
    },
    setNowTime() {
      setInterval(() => {
        this.nowTime = formatTime(new Date().getTime())
      }, 1000)
    }
  }

}
</script>

<style scoped>
.stat-user {
  position: relative;
  width: 100%;
  height: 230px;
  background-color: #f5f5f5;
  box-shadow: 2px 2px 5px #ccc;
}

.stat-user__title {
  height: 100px;
  background-color: #459f75;
  color: white;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  line-height: 70px;
}

.stat-user__detail {
  padding-top: 1px;
  color: #666;
  font-size: 13px;
  font-weight: bold;
  text-align: center;
}


</style>
