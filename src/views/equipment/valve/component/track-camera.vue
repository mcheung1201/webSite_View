<template>
  <div id="container" style="display: flex;">

    <div id="bottom-button">
      <div>
        <el-form :inline="true" class="demo-form-inline">
          <!--设备选择器-->
          <el-form-item label="设备">
            <el-select size="mini" placeholder="选择监控设备设备">
              <el-option label="灌溉双轨"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="在线状态">
            <el-tag type="">
              在线
            </el-tag>
          </el-form-item>
          <el-form-item label="设备版本号">
            <el-tag>DS-2DE4223IW-D/XM(J03807958)</el-tag>
          </el-form-item>
          <el-form-item label="风险等级">
            <el-tag type="">
              安全
            </el-tag>
          </el-form-item>
          <el-form-item label="IP地址">
            <el-tag>203.168.21.105</el-tag>
          </el-form-item>
        </el-form>
      </div>
      <div>
        <el-row id="el-row">
          <el-col :offset="8">
            <el-button type="info" plain @click="controlTrack('上行')">上行</el-button>
          </el-col>
        </el-row>
        <el-row id="el-row">
          <el-col>
            <el-button type="info" plain @click="controlTrack('灌溉')">喷雾</el-button>
            <el-button type="info" plain @click="controlTrack('停止')">停止</el-button>
            <el-button type="info" plain @click="controlTrack('喷雾')">灌溉</el-button>
          </el-col>
        </el-row>
        <el-row id="el-row">
          <el-col :offset="8">
            <el-button type="info" plain @click="controlTrack('下行')">下行</el-button>
          </el-col>
        </el-row>
      </div>
    </div>

    <div id="track-camera">
      <video id="jswebrtc"
             ref="jswebrtc"
             controls
             style="width: 100%;height: 100%;object-fit: fill">
      </video>
    </div>
  </div>
</template>

<script>
export default {
  name: 'trackCamera',
  data() {
    return {
      player: null
    }
  },
  mounted() {
    this.initVideo(`webrtc://183.60.220.70:1240/gecaoji/gecao`)
  },
  methods: {
    controlTrack(command) {
      this.$emit('controlTrack', command)
    },
    /**
     * 初始化播放器并播放
     * 两种调用方式
     *  一种通过 watch监听 props 传过来的 src 进行播放
     *  一种通过 引用组件上的 ref 直接调用 initVideo 如 this.$refs.webrtc.initVideo('src')
     * */

    initVideo(url) {
      // 播放器存在 清空重置
      if (this.player) {
        this.player.destroy()
        this.player = null
      }

      // 获取承载元素dom
      let videoDom = document.getElementById('jswebrtc')

      // 初始化播放器
      // eslint-disable-next-line no-undef
      this.player = new JSWebrtc.Player(url,
        {
          video: videoDom,
          autoplay: true,
          onPlay: (obj) => {
            // 监听video元素状态，可播放时进行播放 。 某些情况下  autoplay 会失效
            // mdn https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement/canplay_event
            // 菜鸟 https://www.runoob.com/tags/av-event-canplay.html
            videoDom.addEventListener('canplay', function(e) {
              videoDom.play()
              console.log(e)
            })
            console.log(obj, '播放器开始播放！')
          }
        })
    }
  },
  beforeDestroy() {
    // 播放器存在清除播放器
    if (this.player) {
      this.player.destroy()
    }
  }
}
</script>

<style lang="scss" scoped>

#el-row {
  line-height: 100px;
}

#bottom-button {
  width: 300px;
  justify-content: center;
}

#track-camera {
  height: 700px;
}
</style>
