<template>
  <div id="bottom-button">
    <el-row id="el-row">
      <el-col>
        <el-button icon="my-icon-amplification" circle @click="controlCamera(8)"></el-button>
      </el-col>
    </el-row>
    <el-row id="el-row">
      <el-col>
        <el-button icon="my-icon-left-up" circle @click="controlCamera(4)"></el-button>
        <el-button icon="my-icon-up" circle @click="controlCamera(0)"></el-button>
        <el-button icon="my-icon-right-up" circle @click="controlCamera(6)"></el-button>
      </el-col>
    </el-row>
    <el-row id="el-row">
      <el-button icon="my-icon-close-focus" circle @click="controlCamera(10)"></el-button>
      <el-button icon="my-icon-left" circle @click="controlCamera(2)"></el-button>
      <el-button icon="my-icon-stop" circle @click="controlCamera(12)"></el-button>
      <el-button icon="my-icon-right" circle @click="controlCamera(3)"></el-button>
      <el-button icon="my-icon-distant-focus" circle @click="controlCamera(11)"></el-button>
    </el-row>
    <el-row id="el-row">
      <el-col>
        <el-button icon="my-icon-left-down" circle @click="controlCamera(5)"></el-button>
        <el-button icon="my-icon-down" circle @click="controlCamera(1)"></el-button>
        <el-button icon="my-icon-right-down" circle @click="controlCamera(7)"></el-button>
      </el-col>
    </el-row>
    <el-row id="el-row">
      <el-col>
        <el-button icon="my-icon-scales" circle @click="controlCamera(9)"></el-button>
       
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'bottom',
  data() {
    return {}
  },
  methods: {
    controlCamera(command) {
      this.$emit('controlCamera', command)
    }
  }
}
</script>

<style lang="scss" scoped>
@import "./src/styles/myIcon";

#el-row {
  line-height: 50px;
}
</style>
