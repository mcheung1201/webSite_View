<template>
  <div id="app">
    <div>
      <top-bar ref="topBar" @chooseCamera="chooseCamera"></top-bar>
    </div>
    <div id="video-container"></div>
    <div id="bottom" style="margin-top: 10px">
      <bottom @controlCamera="controlCamera"></bottom>
    </div>
  </div>
</template>

<script>
import EZUIKit from 'ezuikit-js'
import TopBar from './components/top-bar'
import Bottom from './components/bottom'

export default {
  name: 'orchard-monitor',
  components: {
    TopBar,
    Bottom
  },
  data() {
    return {
      player: null,
      accessToken: '',
      deviceSerial: 'J03807940',
      play: false
    }
  },
  mounted() {
    this.getAccessToken()
  },
  beforeDestroy() {
    // let stopPromise = this.player.stop();
    // stopPromise.then((data) => {
    //   console.log("promise 获取数据", data);
    // });
    document.getElementById('video-container').innerHTML = ''
  },
  methods: {
    initPlayer() {
      if (this.player === null) {
        this.player = new EZUIKit.EZUIKitPlayer({
          id: 'video-container', // 视频容器ID
          autoplay: true,
          accessToken: this.accessToken,
          url: 'ezopen://open.ys7.com/J03807940/1.hd.live',
          template: 'security',
          splitBasis: 4,
          plugin: ['talk'],
          width: 960, // 宽度高度为容器规格，将按照窗口数均分
          height: 540
        })
      }
    },
    getAccessToken() {
      this.$store.dispatch('AccessToken').then((res) => {
        this.accessToken = res.data.data.accessToken
      }).then(() => {
        this.initPlayer()
      })
    },
    chooseCamera(deviceSerial) {
      this.deviceSerial = deviceSerial
      this.player.stop()
        .then(() => {
          this.player.play('ezopen://open.ys7.com/' + deviceSerial + '/1.hd.live')
        })
    },
    controlCamera(command) {
      let info = {
        accessToken: this.accessToken,
        deviceSerial: this.deviceSerial,
        channelNo: 1,
        speed: 1,
        direction: command
      }
      this.$store.dispatch('StopCamera', info)
    }
  }
}
</script>

<style scoped>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
