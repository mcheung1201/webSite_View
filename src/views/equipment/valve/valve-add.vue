<template>
  <div class="app-container">
    <el-form label-width="120px">
      <el-form-item label="阀门名称">
        <el-input v-model="valve.name"/>
      </el-form-item>
      <el-form-item label="阀门状态">
        <el-select v-model="valve.state" clearable placeholder="请选择">
          <el-option :value="0" label="关闭"/>
          <el-option :value="1" label="开启"/>
        </el-select>
      </el-form-item>
      <el-form-item label="阀门区域">
        <el-input v-model="valve.area"/>
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="valve.sort" controls-position="right" :min="0"/>
      </el-form-item>

      <el-form-item label="阀门照片">
        <el-upload
          :headers="headers"
          :show-file-list="false"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
          :action="BASE_API+'/fileOss'"
          class="avatar-uploader">
          <img v-if="valve.picture" :src="valve.picture" class="avatar">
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
import valve from '@/api/machine/valve'
import { getToken } from '@/utils/auth'
import PanThumb from '@/components/PanThumb'

export default {
  name: 'valve-add',
  components: { PanThumb },
  data() {
    return {
      valve: {
        name: '',
        area: '',
        sort: 0,
        state: 1,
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
        this.valve = {}
      }
    },
    // 根据讲师id查询的方法
    getInfo(id) {
      valve.getValveInfo(id)
        .then(response => {
          this.valve = response.data
        })
    },
    // 上传封面成功调用的方法
    handleAvatarSuccess(res, file) {
      this.valve.picture = res.data.url
    },
    // 上传之前调用的方法
    beforeAvatarUpload(file) {
      const token = getToken()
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
      if (!this.valve.id) {
        // 添加
        this.saveValve()
      } else {
        // 更新
        this.updateValve()
      }
    },
    // 修改阀门的方法
    updateValve() {
      valve.updateValveInfo(this.valve)
        .then(response => {
          // 提示信息
          this.$message({
            type: 'success',
            message: '修改成功!'
          })
          // 回到列表页面 路由跳转
          this.$router.push({ path: '/equipment/valve/valve-info' })
        })
    },
    // 添加阀门的方法
    saveValve() {
      if (this.valve.name === undefined || this.valve.area === undefined || this.valve.state === undefined || this.valve.sort === undefined) {
        this.$message({
          message: '请选择数据再查询 !!!',
          type: 'warning'
        })
      } else {
        console.log(this.valve.name === '')
        valve.addValve(this.valve)
          .then(response => { // 添加成功
            // 提示信息
            this.$message({
              type: 'success',
              message: '添加成功!'
            })
            // 回到列表页面 路由跳转
            this.$router.push({ path: '/equipment/valve/valve-info' })
          })
      }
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
