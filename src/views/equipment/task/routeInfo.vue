<template>
  <div class="app-container">
    <!--首行-->
    <el-form :inline="true" class="demo-form-inline">
      <el-form-item>
        <el-input v-model="routeQuery.routeName" placeholder="路线名称"/>
      </el-form-item>

      <el-form-item>
        <el-select v-model="routeQuery.routeType" clearable placeholder="路线类型">
          <el-option :value="1" label="割草"/>
          <el-option :value="2" label="采摘"/>
        </el-select>
      </el-form-item>
      <el-form-item label="添加时间">
        <el-date-picker
          v-model="routeQuery.timeRange"
          type="daterange"
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>

      <el-button type="primary" icon="el-icon-search" @click="queryList">查询</el-button>
      <el-button type="success" icon="el-icon-search" @click="addRoute">添加</el-button>
      <el-button type="default" @click="clearRouteQuery">清空</el-button>
    </el-form>

    <!-- 表格 -->
    <el-table
      :data="routeList"
      border
      fit
      max-height="720"
      highlight-current-row>

      <el-table-column
        label="序号"
        width="80"
        align="center">
        <template slot-scope="scope">
          {{ (page - 1) * limit + scope.$index + 1 }}
        </template>
      </el-table-column>

      <el-table-column prop="routeName" label="路线名称"/>
      <el-table-column prop="routePlotName" label="路线地块" width="240"/>
      <el-table-column prop="routeType" label="作业类型" width="150">
        <template slot-scope="scope">
          <el-tag :type="getRouteType(scope.row.routeType)">
            {{ scope.row.routeType === 1 ? '割草' : '采摘' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="gmtCreate" label="创建时间" width="250"/>

      <el-table-column label="操作" width="400" align="center">
        <template slot-scope="scope">

          <el-button type="success" size="mini" icon="el-icon-share">查看</el-button>
          <el-button type="primary" size="mini" icon="el-icon-edit" @click="updateRoute(scope.row.routeId)">修改
          </el-button>
          <el-button type="danger" size="mini" icon="el-icon-delete" @click="deleteRoute(scope.row.routeId)">删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      :current-page="page"
      :page-size="limit"
      :total="total"
      :page-sizes="[5, 10, 15, 20]"
      style="padding: 30px 0; text-align: center;"
      layout="total,sizes, prev, pager, next, jumper"
      @current-change="getRouteList"
      @size-change="handleSizeChange"
    />
  </div>
</template>

<script>
import route from '@/api/machine/route'

export default {
  name: 'routeInfo',
  data() {
    return {
      routeList: null,
      page: 1, // 当前页
      limit: 10, // 每页记录数
      total: 0, // 总记录数
      routeQuery: {}
    }
  },
  created() {
    this.getRouteList()
  },
  methods: {
    getRouteList(page = 1) {
      this.page = page
      let myRouteQuery = {
        routeName: null,
        routeType: null,
        begin: null,
        end: null
      }
      myRouteQuery.routeName = this.routeQuery.routeName
      myRouteQuery.routeType = this.routeQuery.routeType
      if (this.routeQuery.timeRange != null) {
        myRouteQuery.begin = this.routeQuery.timeRange[0]
        myRouteQuery.end = this.routeQuery.timeRange[1]
      }
      route.pageRouteConditionCount(myRouteQuery).then(res => {
        this.total = res.data
      })
      route.pageRouteCondition(this.page, this.limit, myRouteQuery)
        .then(response => {
          this.routeList = response.data
        })
    },
    addRoute() {

    },
    updateRoute() {

    },
    queryList(page = 1) {
      this.routeList = null
      let myRouteQuery = {
        routeName: null,
        routeType: null,
        begin: null,
        end: null
      }
      myRouteQuery.routeName = this.routeQuery.routeName
      myRouteQuery.routeType = this.routeQuery.routeType
      if (this.routeQuery.timeRange != null) {
        myRouteQuery.begin = this.routeQuery.timeRange[0]
        myRouteQuery.end = this.routeQuery.timeRange[1]
      }
      route.pageRouteConditionCount(myRouteQuery).then(res => {
        this.total = res.data
      })
      route.pageRouteCondition(this.page, this.limit, myRouteQuery).then(res => {
        this.routeList = res.data
      })
    },
    deleteRoute(routeId) {

    },
    clearRouteQuery() {
      this.routeQuery = {}
    },
    handleSizeChange(val) {
      this.limit = val
      this.getRouteList()
    },
    getRouteType(state) {
      switch (state) {
        case 1:
          return 'warning'
        case 2:
          return 'primary'
        default:
          return 'success'
      }
    }
  }
}
</script>

<style scoped>

</style>
