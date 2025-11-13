<template>
  <dv-border-box-12 class="right-bar">
    <h2 class="title">历史图片数据</h2>
    <div class="images">
      <img v-for="url in imageUrls" :key="url" :src="url" class="history-img" />
    </div>
  </dv-border-box-12>
</template>

<script>
export default {
  data() {
    return {
      imageUrls: []
    };
  },
  methods: {
    addImage(url) {
      this.imageUrls.unshift(url);
    }
  }
};
</script>


<style scoped>
.right-bar {
  width: 50%;
  padding: 20px;
  background: rgba(20, 20, 30, 0.8);
}
.title {
  color: #0ff;
  text-shadow: 0 0 5px #0ff, 0 0 10px #00f;
}
.image-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 90%;
  overflow-y: auto;
}
.snapshot {
  width: 100%;
  border: 1px solid #0ff;
  box-shadow: 0 0 5px #0ff;
}
</style>
