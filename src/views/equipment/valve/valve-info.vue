<template>
  <div class="app-container">
    <!--查询表单-->
    <el-form :inline="true" class="demo-form-inline">
      <el-form-item>
        <el-input v-model="valveQuery.name" placeholder="阀门名称"/>
      </el-form-item>

      <el-form-item>
        <el-input v-model="valveQuery.area" placeholder="阀门区域"/>
      </el-form-item>

      <el-form-item label="开启时间">
        <el-date-picker
          v-model="valveQuery.begin"
          type="datetime"
          placeholder="选择开始时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          default-time="00:00:00"
        />
      </el-form-item>
      <el-form-item>
        <el-date-picker
          v-model="valveQuery.end"
          type="datetime"
          placeholder="选择截止时间"
          value-format="yyyy-MM-dd HH:mm:ss"
          default-time="00:00:00"
        />
      </el-form-item>

      <el-button type="primary" icon="el-icon-search" @click="getList()">查询</el-button>
      <el-button type="default" @click="resetData()">清空</el-button>
    </el-form>

    <!-- 表格 -->
    <el-table
      :data="list"
      border
      fit
      highlight-current-row>

      <el-table-column
        label="序号"
        width="80"
        align="center">
        <template slot-scope="scope">
          {{ (page - 1) * limit + scope.$index + 1 }}
        </template>
      </el-table-column>

      <el-table-column prop="name" label="名称"/>
      <el-table-column prop="area" label="区域" width="200"/>

      <el-table-column label="状态" width="120">
        <template slot-scope="scope">
          <el-tag :type="getStateType(scope.row.state)">
            <el-tag :type="getStateType(scope.row.state)">
              {{ getStateText(scope.row.state) }}
            </el-tag>
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="照片" width="120">
        <template slot-scope="scope">
          <el-image
            style="width: 100px; height: 100px"
            :src="scope.row.picture"
            :preview-src-list="[scope.row.picture]">
          </el-image>
        </template>
      </el-table-column>

      <el-table-column prop="lastOpenTime" label="上次开启时间" width="180"/>
      <el-table-column prop="lastCloseTime" label="上次关闭时间" width="180"/>
      <el-table-column label="审核状态" width="130">
        <template slot-scope="scope">
          <p>未审核</p>
          <el-link type="primary">审核详情</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="sort" label="排序" width="60"/>

      <el-table-column label="操作" width="200" align="center">
        <template slot-scope="scope">
          <router-link :to="'/equipment/valve/editValve/'+scope.row.id">
            <el-button type="primary" size="mini" icon="el-icon-edit">修改</el-button>
          </router-link>
          <el-button type="danger" size="mini" icon="el-icon-delete" @click="removeDataById(scope.row.id)">删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      :current-page="page"
      :page-size="limit"
      :total="total"
      style="padding: 30px 0; text-align: center;"
      layout="total, prev, pager, next, jumper"
      @current-change="getList"
    />

  </div>
</template>

<script>
import valve from '@/api/machine/valve'

export default {
  name: 'valve-info',
  data() {
    return {
      list: null, // 查询之后接口返回集合
      page: 1, // 当前页
      limit: 10, // 每页记录数
      total: 0, // 总记录数
      valveQuery: {} // 条件封装对象}
    }
  },
  created() { // 页面渲染之前执行，一般调用methods定义的方法
    this.getList()
  },
  methods: {
    // 讲师列表的方法
    getList(page = 1) {
      this.page = page
      valve.getValveListPage(this.page, this.limit, this.valveQuery)
        .then(response => { // 请求成功
          // response接口返回的数据
          // console.log(response)
          this.list = response.data
          this.total = response.data.length
          console.log(this.list)
          console.log(this.total)
        })
    },
    resetData() { // 清空的方法
      // 表单输入项数据清空
      this.valveQuery = {}
      // 查询所有讲师数据
      this.getList()
    },
    // 删除讲师的方法
    removeDataById(id) {
      this.$confirm('此操作将永久删除机器记录, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => { // 点击确定，执行then方法
        // 调用删除的方法
        valve.deleteValveId(id)
          .then(response => { // 删除成功
            // 提示信息
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            // 回到列表页面
            this.getList()
          })
      }) // 点击取消，执行catch方法
    },
    getStateType(state) {
      switch (state) {
        case 0:
          return 'warning'
        default:
          return 'success'
      }
    },
    getStateText(state) {
      switch (state) {
        case 0:
          return '关闭'
        default:
          return '开启'
      }
    }

  }
}
</script>

<style scoped>

</style>
