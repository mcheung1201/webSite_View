<template>
  <div class="app-container">
    <el-form label-width="120px">
      <el-form-item label="农机名称">
        <el-input v-model="machine.name"/>
      </el-form-item>
      <el-form-item label="农机型号">
        <el-input v-model="machine.type"/>
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="machine.sort" controls-position="right" :min="0"/>
      </el-form-item>
      <el-form-item label="发动机类型">
        <el-select v-model="machine.engineType" clearable placeholder="请选择">
          <el-option :value="1" label="内燃机"/>
          <el-option :value="2" label="电动机"/>
        </el-select>
      </el-form-item>
      <el-form-item label="农机状态">
        <el-select v-model="machine.state" clearable placeholder="请选择">
          <el-option :value="0" label="离线"/>
          <el-option :value="1" label="运行"/>
          <el-option :value="2" label="待机"/>
          <el-option :value="3" label="警报"/>
        </el-select>
      </el-form-item>
      <el-form-item label="购买价格">
        <el-input type="number" v-model="machine.price"/>
      </el-form-item>
      <el-form-item label="农机简介">
        <el-input v-model="machine.intro" :rows="8" type="textarea"/>
      </el-form-item>

      <el-form-item label="农机照片">
        <el-upload
          :headers="headers"
          :show-file-list="false"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
          :action="BASE_API+'/fileOss'"
          class="avatar-uploader">
          <img v-if="machine.picture" :src="machine.picture" class="avatar">
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item>

      <el-form-item>
        <el-button :disabled="saveBtnDisabled" type="primary" @click="saveOrUpdate">保存</el-button>
      </el-form-item>
    </el-form>

  </div>
</template>

<script>
import machine from '@/api/machine/machine'
import { getToken } from '@/utils/auth'
import PanThumb from '@/components/PanThumb'

export default {
  name: 'SaveMachine',
  components: { PanThumb },
  data() {
    return {
      machine: {
        name: '',
        type: '',
        sort: 0,
        engineType: 1,
        state: 1,
        price: 0,
        intro: '',
        picture: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/2023/05/19/a43e38ecaed642cdbb246b75fbf535bcQQ%E5%9B%BE%E7%89%8720220405175810.jpg'
      },
      headers: {
        'Authorization': getToken()
      },
      // 上传弹框组件是否显示
      BASE_API: process.env.BASE_API, // 获取dev.env.js里面地址
      imagecropperShow: false,
      imagecropperKey: 0, // 上传组件key值
      saveBtnDisabled: false // 保存按钮是否禁用,
    }
  },
  watch: { // 监听
    $route(to, from) { // 路由变化方式，路由发生变化，方法就会执行
      this.init()
    }
  },
  created() { // 页面渲染之前执行
    this.init()
  },
  methods: {
    init() {
      // 判断路径有id值,做修改
      if (this.$route.params && this.$route.params.id) {
        // 从路径获取id值
        const id = this.$route.params.id
        // 调用根据id查询的方法
        this.getInfo(id)
      } else { // 路径没有id值，做添加
        // 清空表单
        this.machine = {}
      }
    },
    // 根据讲师id查询的方法
    getInfo(id) {
      machine.getMachineInfo(id)
        .then(response => {
          this.machine = response.data
        })
    },
    // 上传封面成功调用的方法
    handleAvatarSuccess(res, file) {
      this.machine.picture = res.data.url
    },
    // 上传之前调用的方法
    beforeAvatarUpload(file) {
      const token = getToken()
      console.log('token是' + token)
      this.headers = {
        'Authorization': token
      }
      const isImage = file.type.startsWith('image/')
      const isLt2M = file.size / 1024 / 1024 < 10

      if (!isImage) {
        this.$message.error('上传头像图片只能是 JPG/PNG 格式!')
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 10MB!')
      }
      return isImage && isLt2M
    },
    saveOrUpdate() {
      // 判断添加还是修改
      if (!this.machine.id) {
        // 添加
        this.saveMachine()
      } else {
        // 更新
        this.updateMachine()
      }
    },
    // 修改机器的方法
    updateMachine() {
      machine.updateMachineInfo(this.machine)
        .then(response => {
          // 提示信息
          this.$message({
            type: 'success',
            message: '修改成功!'
          })
          // 回到列表页面 路由跳转
          this.$router.push({ path: '/equipment/agricultural-machinery/agricultural-machinery-info' })
        })
    },
    // 添加机器的方法
    saveMachine() {
      machine.addMachine(this.machine)
        .then(response => { // 添加成功
          // 提示信息
          this.$message({
            type: 'success',
            message: '添加成功!'
          })
          // 回到列表页面 路由跳转
          this.$router.push({ path: '/equipment/agricultural-machinery/agricultural-machinery-info' })
        })
    }
  }
}
</script>

<style scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
