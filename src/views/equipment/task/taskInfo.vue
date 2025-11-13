<template>
  <div class="app-container" v-loading.fullscreen.lock="dialogLoading" element-loading-text="拼命加载中"
       element-loading-spinner="el-icon-loading"
       element-loading-background="rgba(0, 0, 0, 0.8)">
    <!--首行-->
    <el-form :inline="true" class="demo-form-inline">
      <el-form-item>
        <el-input v-model="taskQuery.taskName" placeholder="任务名称"/>
      </el-form-item>

      <el-form-item>
        <el-select v-model="taskQuery.taskType" clearable placeholder="任务类型">
          <el-option v-for="item in taskTypeList" :key="item.taskTypeId" :label="item.taskTypeName"
                     :value="item.taskTypeId"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-select v-model="taskQuery.taskState" clearable placeholder="任务状态">
          <el-option :value="1" label="未开始"/>
          <el-option :value="2" label="进行中"/>
          <el-option :value="3" label="已完成"/>
        </el-select>
      </el-form-item>
      <el-form-item label="添加时间">
        <el-date-picker
          v-model="taskQuery.timeRange"
          type="daterange"
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>

      <el-button type="primary" icon="el-icon-search" @click="queryList">查询</el-button>
      <el-button type="success" icon="el-icon-search" @click="addTask">添加</el-button>
      <el-button type="default" @click="clearTaskQuery">清空</el-button>
    </el-form>

    <!-- 表格 -->
    <el-table
      :data="taskList"
      border
      fit
      :row-class-name="tableRowClassName"
      max-height="7210"
      highlight-current-row>

      <el-table-column
        label="序号"
        width="80"
        align="center">
        <template slot-scope="scope">
          {{ (page - 1) * limit + scope.$index + 1 }}
        </template>
      </el-table-column>

      <el-table-column prop="taskName" label="任务名称"/>
      <el-table-column label="任务农机" width="240">
        <template slot-scope="scope">
          {{ scope.row.taskMachineName + scope.row.taskMachineType }}
        </template>
      </el-table-column>
      <el-table-column prop="taskPlotName" label="任务地块" width="100"/>
      <el-table-column prop="gmtCreate" label="创建时间" width="220"/>

      <el-table-column label="任务类型" width="100">
        <template slot-scope="scope">
          <el-tag :type="getTaskType(scope.row.taskState)">
            {{ getTaskTypeName(scope.row.taskType) }}
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="任务状态" width="100">
        <template slot-scope="scope">
          <el-tag :type="getTaskType(scope.row.taskState)">
            {{ getStateText(scope.row.taskState) }}
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="350" align="center">
        <template slot-scope="scope">
          <el-button v-show="scope.row.taskState===1" type="warning" size="mini" icon="el-icon-check"
                     @click="deliverTask(scope.row)">任务下发
          </el-button>
          <el-button v-show="scope.row.taskState===3" type="success" size="mini" icon="el-icon-share">作业查看
          </el-button>
          <el-button v-show="scope.row.taskState===1" type="primary" size="mini" icon="el-icon-edit"
                     @click="updateTask(scope.row.taskId)">修改
          </el-button>
          <el-button type="danger" size="mini" icon="el-icon-delete" @click="deleteTask(scope.row.taskId)">删除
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
      @current-change="getTaskList"
      @size-change="handleSizeChange"
    />

    <el-dialog title="新建任务" :visible.sync="dialogTaskVisible" width="1420px" top="3vh">
      <template v-if="dialogTaskVisible">
        <task-update :to-update="toUpdate" v-on:flashPage="refreshPage"></task-update>
      </template>
    </el-dialog>
    <!--<task-update v-show="false" ref="taskUpdate" v-on:flashPage="refreshPage"></task-update>-->
    <el-dialog :visible.sync="dialogMachineVisible" width="90vw" top="2vh" @opened="openTaskDisplay"
               @close="closeTaskDisplay">
      <template v-if="dialogMachineVisible">
        <machine-task-display ref="taskdisplay" ></machine-task-display>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import task from '@/api/machine/task'
import taskType from '@/api/machine/task_type'
import taskUpdate from './taskUpdate'
import MachineTaskDisplay from './machineTaskDisplay'

export default {
  name: 'taskInfo',
  components: {
    MachineTaskDisplay,
    taskUpdate
  },
  data() {
    return {
      taskList: null,
      taskTypeList: null,
      dialogTaskVisible: false,
      dialogMachineVisible: false,
      page: 1, // 当前页
      limit: 15, // 每页记录数
      total: 0, // 总记录数
      taskQuery: {},
      dialogLoading: false,
      RowInfo:'',

      toUpdate: {
        taskForm: {
          taskId: null,
          taskOrchardId: null,
          taskPlotId: null,
          taskPlotName: null,
          taskType: null,
          taskTypeName: null,
          taskMachineId: null,
          taskRouteId: null
        },
        buttonType: 1
      },
      selectedMachineId: null
    }
  },
  created() {
    this.getTaskList()
    this.getTaskTypeList()
  },
  mounted() {
  },
  methods: {

    addTask() {
      this.dialogTaskVisible = true
      this.toUpdate.buttonType = 1
    },
    queryList(page = 1) {
      this.taskList = null
      let myTaskQuery = {
        taskName: null,
        taskType: null,
        taskState: null,
        begin: null,
        end: null
      }
      myTaskQuery.taskName = this.taskQuery.taskName
      myTaskQuery.taskType = this.taskQuery.taskType
      myTaskQuery.taskState = this.taskQuery.taskState
      if (this.taskQuery.timeRange != null) {
        myTaskQuery.begin = this.taskQuery.timeRange[0]
        myTaskQuery.end = this.taskQuery.timeRange[1]
      }
      task.pageTaskConditionCount(myTaskQuery).then(res => {
        this.total = res.data
      })
      task.pageTaskCondition(this.page, this.limit, myTaskQuery).then(res => {
        this.taskList = res.data

      })
    },
    handleSizeChange(val) {
      this.limit = val
      this.getTaskList()
    },
    clearTaskQuery() {
      this.taskQuery = {}
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.taskState === 1) {
        return 'warning-row'
      } else if (row.taskState === 2) {
        return 'default-row'
      } else {
        return 'success-row'
      }
      return ''
    },
    getTaskList(page = 1) {
      this.page = page
      let myTaskQuery = {
        taskName: null,
        taskType: null,
        taskState: null,
        begin: null,
        end: null
      }
      myTaskQuery.taskName = this.taskQuery.taskName
      myTaskQuery.taskType = this.taskQuery.taskType
      myTaskQuery.taskState = this.taskQuery.taskState
      if (this.taskQuery.timeRange != null) {
        myTaskQuery.begin = this.taskQuery.timeRange[0]
        myTaskQuery.end = this.taskQuery.timeRange[1]
      }
      task.pageTaskConditionCount(myTaskQuery).then(res => {
        this.total = res.data
      })
      task.pageTaskCondition(this.page, this.limit, myTaskQuery)
        .then(response => {
          this.taskList = response.data
        })
    },
    // 获取任务类型列表
    getTaskTypeList() {
      taskType.getTaskTypeList().then(res => {
        this.taskTypeList = res.data
      })
    },
    // 获取任务类型对应名字
    getTaskTypeName(taskTypeId) {
      const type = this.taskTypeList.find(type => type.taskTypeId === taskTypeId)
      return type ? type.taskTypeName : '未知类型' // 如果没有找到匹配项，返回默认值
    },
    openTaskDisplay() {
      const type = this.taskTypeList.find(type => type.taskTypeId === this.selectedMachineId)
      this.$refs.taskdisplay.getMachineRoute(type ? type.code : 'gecao')
    },
    closeTaskDisplay() {
      this.dialogMachineVisible = false
    },
    deliverTask(data) {
      // this.taskInfo = data
      this.RowInfo = data
      // console.log('RowInfo的值是',this.RowInfo)
      this.$confirm(`确定下发 ${data.taskName} 任务, 是否继续?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 点击确定后 显示加载
        this.dialogLoading = true
        this.dialogLoading = false
        this.dialogMachineVisible = true
        
        
        // setTimeout(() => {
        //   // 2 秒加载完成后的逻辑
        //   this.dialogLoading = false
        //   this.dialogMachineVisible = true
        // }, 2000)
        // 任务下发逻辑
        // 注册接收机器信息的回调函数
        task.getRouteFileByTaskId(data.taskId).then(res => {
          this.selectedMachineId = res.data.machineId
          const type = this.taskTypeList.find(type => type.taskTypeId === this.selectedMachineId)
          // task_type的 code 设计时 也是topic
          const topic = type.code + '/distribute'
          let taskInfo = {
            machineId: res.data.machineId,
            topic: topic,
            taskType: data.taskType,
            routeFile: res.data.routeFile
          }
    //      this.RouteFile = taskInfo.routeFile                                                                                                                 
           
          task.deliverTask(taskInfo).then(res => {
            console.log('下发成功')
            let temp = taskInfo.routeFile
            this.$bus.$emit('routefiledeliver', temp)
            this.$bus.$emit('RowInfo', this.RowInfo)
            this.$bus.$emit('videoName', taskInfo.topic)
          })
        }).catch(error => {
        console.error('下发任务失败:', error);
        this.$message.error('下发任务失败');
        
      });
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消下发任务'
        })
      })
    },
    updateTask(taskId) {
      this.toUpdate.buttonType = 2
      task.getTaskUpdate(taskId).then(res => {
        this.toUpdate.taskForm = res.data
        this.dialogTaskVisible = true
      })
    },
    deleteTask(taskId) {
      this.$confirm('此操作将删除该任务, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        task.deleteTask(taskId).then(res => {
          this.getTaskList()
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    refreshPage() {
      this.dialogTaskVisible = false
      this.getTaskList()
    },
    getTaskType(state) {
      switch (state) {
        case 1:
          return 'warning'
        case 2:
          return 'primary'
        default:
          return 'success'
      }
    },
    getStateText(state) {
      switch (state) {
        case 1:
          return '未开始'
        case 2:
          return '进行中'
        default:
          return '已完成'
      }
    }
  }
}
</script>

<style>
.el-table .warning-row {
  background: oldlace;
}

.el-table .success-row {
  background: #f0f9eb;
}

.el-table .default-row {
  background: #edf5ff
}
</style>
