<template>
  <dv-border-box-8 class="left-bar">
    <h2 class="title">实时监控</h2>
    <video
      id="jswebrtc"
      ref="jswebrtc"
      controls
      autoplay
      muted
      style="width: 100%; height: 80%; object-fit: fill; border: 2px solid #0ff; box-shadow: 0 0 10px #0ff"
    ></video>
    <button class="capture-btn" @click="captureImage">截图上传到OSS</button>

    <!-- 消息提示框 -->
    <div v-if="showMessage" class="message-box">{{ messageText }}</div>
  </dv-border-box-8>
</template>

<script>
import request from '@/utils/request';

export default {
  data() {
    return {
      player: null,
      showMessage: false,
      messageText: ''
    };
  },
  mounted() {
    this.initVideo("webrtc://111.31.59.210:1240/yuanyi_xueyuan/penwu2");
  },
  methods: {
    initVideo(url) {
      if (this.player) {
        this.player.destroy();
        this.player = null;
      }
      let videoDom = this.$refs.jswebrtc;
      // eslint-disable-next-line no-undef
      this.player = new JSWebrtc.Player(url, {
        video: videoDom,
        autoplay: true,
        onPlay: () => {
          videoDom.addEventListener("canplay", () => {
            videoDom.play();
          });
          console.log("播放器开始播放！");
        }
      });
    },

    captureImage() {
      const video = this.$refs.jswebrtc;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) => {
        if (!blob) {
          console.error("截图失败，生成的 blob 无效！");
          return;
        }

        const formData = new FormData();
        formData.append("file", blob, `snapshot-${Date.now()}.png`);

        request({
          url: "http://localhost:8008/Litchi/imageFile",
          method: "post",
          data: formData,
          // headers: {
          //   'Content-Type': 'multipart/form-data'
          // },
          withCredentials: true
        })
        .then((response) => {
          console.log('response.data =', response.data);
          // 假设后端返回是 { code, msg, data } 结构
          const ossUrl = response.data.data || response.data;

          if (typeof ossUrl === 'string' && ossUrl.startsWith("http")) {
            console.log("上传成功，OSS地址为:", ossUrl);
            this.$emit("image-uploaded", ossUrl);

            this.messageText = "截图成功";
            this.showMessage = true;
            setTimeout(() => {
              this.showMessage = false;
            }, 1000);
          } else {
            console.error("上传失败，地址格式不正确:", ossUrl);
          }
        })
        .catch((err) => {
          console.error("上传出错:", err);
          if (err.response) {
            console.error("错误响应数据:", err.response.data);
          }
          else if (err.request) {
            console.error("请求已发出，但无响应，err.request:", err.request);
        } else {
          console.error("请求设置时出错:", err.message);
        }
        });

      }, "image/png");
    }
  },
  beforeDestroy() {
    if (this.player) {
      this.player.destroy();
    }
  }
};
</script>

<style scoped>
.left-bar {
  width: 50%;
  padding: 20px;
  background: rgba(10, 10, 20, 0.7);
}
.title {
  color: #0ff;
  text-shadow: 0 0 5px #0ff, 0 0 10px #00f;
}
.capture-btn {
  margin-top: 10px;
  padding: 8px 12px;
  background: #0ff;
  color: #000;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* 新增：截图成功提示样式 */
.message-box {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 255, 255, 0.9);
  color: #000;
  padding: 8px 16px;
  border-radius: 8px;
  box-shadow: 0 0 10px #0ff;
  font-weight: bold;
  z-index: 999;
}
</style>
