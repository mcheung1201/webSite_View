<template>
  <div class="conter">
    <dv-border-box-11 title="驾驶舱">
      <div class="dvCenter">
        <dv-border-box-2>
          <dv-charts :option="speedOption"/>
        </dv-border-box-2>
        <dv-border-box-2>
          <div class="centered">
            <dv-decoration-12 style="width:200px;height:200px;"/>
          </div>
          <div class="dvButton">
            <el-row>
              <el-button type="warning" icon="el-icon-video-pause" size="mini"
                          style="margin-left: 30px;" 
                          @click="stopCar"
                          :disabled="disableButtons"
                          :class="{'dimmed': coordinateMode}"
                          >紧急停车</el-button>
                          <el-button type="primary" icon="el-icon-video-pause" size="mini"
                          style="margin-top: 5px;"
                          @click="Moving"
                          :disabled="disableButtons"
                          :class="{'dimmed': coordinateMode}">开始出库</el-button>
              <el-button type="danger" icon="el-icon-video-pause" size="mini"
                          style="margin-left: 10px;"
                          @click="stopWorking"
                          :disabled="disableButtons"
                          :class="{'dimmed': coordinateMode}">停止作业</el-button>
              <el-button type="primary" icon="el-icon-video-pause" size="mini"
                          style="margin-top: 5px;"
                          @click="doWorking"
                          :disabled="disableButtons"
                          :class="{'dimmed': coordinateMode}">开始作业</el-button>
              <!-- <el-button type="primary" icon="el-icon-circle-plus" size="mini"
                          style="margin-top: 5px;"
                          @click="toggleCoordinateMode"
                          :class="{'highlighted': coordinateMode}"
                          >{{ coordinateMode ? '取消' : '自定义起点终点' }}</el-button> -->
            </el-row>
            <el-row>
           
            </el-row>
          </div>
        </dv-border-box-2>

        <dv-border-box-2>
          <dv-charts :option="oilOption"/>
        </dv-border-box-2>
      </div>
    </dv-border-box-11>

  </div>
</template>
<script>
import task from '@/api/machine/task'
import taskType from '@/api/machine/task_type'
export default {
  
  name: 'lowerRight',
  data() {
    return {
      taskTypeList: null,
      selectedMachineId: null,
      speed: 0.00, // 初始速度
      oil: 100,     // 初始油量
      formattedSpeed: '1.10',
      RowInfo:null,
      taskInfo:null,
      customCoordinate:null,
      disableButtons: false,
      coordinateMode: false 
    }
  },
  
  created(){
    this.getTaskTypeList()
  },
  mounted(){
    this.$bus.$on('RowInfo',this.saveData)
    this.$bus.$on('CoordinateDeliever', (coordinate)=>{
      
      console.log("coordinate的值为",coordinate)
      const tempCoordinate = coordinate.map(coord => [coord.lat,coord.lng])
      console.log("tempCoordinate的值为",tempCoordinate)
      // console.log("loweRight收到起点终点为",coordinate)
      this.coordinateMode = false
      this.customCoordinate = tempCoordinate
      this.sendCustomCoordinate()
    })
    this.$bus.$on('cancelCoordinateSelection',()=>{
      // this.coordinateMode = false
      console.log("已取消坐标选择监听")

    })
  },
  beforeDestroy(){
    this.$bus.$off('RowInfo', this.saveData)
    this.$bus.$off('CoordinateDeliever');
  },
  computed: {
    speedOption() {
  return {
    series: [
      {
        type: 'gauge',
        data: [{ name: 'speed', value:this.speed}],
        // data: [{ name: 'speed' }],
        center: ['50%', '45%'],
        axisLabel: {
          distance: 0.4,
          formatter: '{value}',
          style: {
            fill: '#fff'
          }
        },
        details: {
          show: true,
          offset: [0, 80],
          valueAnimation: true,
          // 保证格式化为两位小数并附加单位 m/s
          formatter: '当前速度 {value} m/s' // 这里确保没有多余的字符
        },
        axisTick: {
          splitNumber: 10,
          style: {
            stroke: '#fff'
          }
        },
        splitLine: {
          length: 8,
          lineStyle: {
            color: '#fff'
          }
        },
        animationCurve: 'easeInOutBack',
        max: 5.0
      }
    ]
  };
}
,
    oilOption() {
      return {
        series: [
          {
            type: 'gauge',
            data: [{ name: 'oil', value: this.oil }], // 通过计算属性动态更新
            center: ['50%', '45%'],
            axisLabel: {
              formatter: '{value}%',
              style: {
                fill: '#fff'
              }
            },
            details: {
              show: true,
              offset: [0, 80],
              formatter: '剩余电量 {value}%',
              fontSize: 13
            },
            axisTick: {
              style: {
                stroke: '#fff'
              }
            },
            animationCurve: 'easeInOutBack'
          }
        ]
      };
    }
  },
  methods: {
    sendCustomCoordinate(){
      let tempTask = this.taskInfo
      
      this.$set(tempTask,'customCoordinate',this.customCoordinate)
      console.log('tempTask的值为',typeof(tempTask))
      task.deliverTask(tempTask).then(res => {
        console.log('发送自定义起点终点', tempTask)
      })
    },
    toggleCoordinateMode(){
      this.coordinateMode = !this.coordinateMode
      if(this.coordinateMode){
        this.$bus.$emit('startCoordinateSelection');
        console.log("已开启坐标选择监听")

        
      }else{
        // this.$bus.$emit('cancelCoordinateSelection');
        // console.log("已取消坐标选择监听")
      }
    },
    saveCoordinate(Coordinate){
      this.customCoordinate.push(Coordinate)
      // console.log("--------",this.customCoordinate)
      
    },
  //   selectCoordinate(Coordinate){
  //       // 更改鼠标手势为"crosshair"（十字线）
  //     document.body.style.cursor = 'crosshair';

  //     // 禁用其他按钮
  //     this.disableButtons = true;
  //     this.coordinateMode = !this.coordinateMode
  //     // 这里可以触发坐标选择的逻辑
  //     // 模拟坐标选择后恢复鼠标手势和按钮状态
  //     setTimeout(() => {
  //       this.coordinateSelected(); // 假设选完坐标调用该方法
  //       }, 3000); // 模拟坐标选择的耗时（3秒）
  //     },
  //   coordinateSelected() {
  //     // 恢复鼠标手势
  //     document.body.style.cursor = 'default';

  //     // 恢复按钮可用状态
  //     this.disableButtons = false;
  //     this.coordinateMode = !this.coordinateMode
  //     console.log('坐标选择完成');
  //     // 继续处理坐标选择后的逻辑
  // },
    saveData(data){
      this.RowInfo = data
      console.log("saveData内容如下", this.RowInfo)
      this.getTaskInfo(this.RowInfo)
      // setTimeout(() => {
      //   this.getTaskInfo(this.RowInfo)
      // }, 2000);

    },
    printInfo(Info){
      console.log("takInfo内容如下", Info)
    },
    getTaskInfo(RowInfo){
      console.log('RowInfo的taskId是',RowInfo.taskId)
      task.getRouteFileByTaskId(RowInfo.taskId).then(res => {
          this.selectedMachineId = res.data.machineId
          const type = this.taskTypeList.find(type => type.taskTypeId === this.selectedMachineId)
          // task_type的 code 设计时 也是topic
          const topic = type.code + '/distribute'   //这里的type.code ="割草"
          let taskInfo = {
            topic: topic,
            taskType: RowInfo.taskType,
            machineId: res.data.machineId,
            // routeFile: res.data.routeFile
          }
          this.taskInfo = taskInfo
    //      this.RouteFile = taskInfo.routeFile
          // console.log("------------",this.taskInfo)
          // task.deliverTask(taskInfo).then(res => {
          //   console.log('开始进行作业')
                // })
        })
    },
    getTaskTypeList() {
      taskType.getTaskTypeList().then(res => {
        this.taskTypeList = res.data
        // console.log("this.taskTypeList的内容是",this.taskTypeList)
      })
    },
    // Moving(){
    //   this.taskInfo.taskType = "01"
      
    //   task.deliverTask(this.taskInfo).then(res => {
    //     console.log('开始出库')
    //   })
    // },
    // stopCar(){
    //   this.taskInfo.taskType = '00' 
    //   task.deliverTask(this.taskInfo).then(res => {
    //     console.log('紧急停车')
    //   })
    // },
    // stopWorking(){
    //   this.taskInfo.taskType = 10 
    //   task.deliverTask(this.taskInfo).then(res => {
    //     console.log('停止作业')
    //   })
    // },
    // doWorking(){
    //   this.taskInfo.taskType = 11 
    //   task.deliverTask(this.taskInfo).then(res => {
    //     console.log('开始进行作业')
    //   })
    //   // console.log("收到的RowInfo是",RowInfo)
    // },
     // ---------- 开始出库 -------------
  Moving () {
    const baseTask = { ...this.taskInfo, taskType: '01' };

    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const payload = { ...baseTask, reqId: `${Date.now()}-${i}` };

        task.deliverTask(payload)
          .then(() => console.log(`开始出库，第 ${i + 1} 次发送成功`))
          .catch(err => console.error(`开始出库，第 ${i + 1} 次失败`, err));
      }, i * 100);
    }
  },

  // ---------- 紧急停车 -------------
  stopCar () {
    const baseTask = { ...this.taskInfo, taskType: '00' };

    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const payload = { ...baseTask, reqId: `${Date.now()}-${i}` };

        task.deliverTask(payload)
          .then(() => console.log(`紧急停车，第 ${i + 1} 次发送成功`))
          .catch(err => console.error(`紧急停车，第 ${i + 1} 次失败`, err));
      }, i * 100);
    }
  },

  // ---------- 停止作业 -------------
  stopWorking () {
    const baseTask = { ...this.taskInfo, taskType: 10 };

    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const payload = { ...baseTask, reqId: `${Date.now()}-${i}` };

        task.deliverTask(payload)
          .then(() => console.log(`停止作业，第 ${i + 1} 次发送成功`))
          .catch(err => console.error(`停止作业，第 ${i + 1} 次失败`, err));
      }, i * 100);
    }
  },
    doWorking() {
      const baseTask = { ...this.taskInfo, taskType: 11 };

      for (let i = 0; i < 100; i++) {
        setTimeout(() => {
          const payload = JSON.parse(JSON.stringify(baseTask));
          payload.reqId = Date.now() + '-' + i;

          task.deliverTask(payload).then(res => {
            console.log(`第 ${i + 1} 次发送成功`);
          }).catch(err => {
            console.error(`第 ${i + 1} 次失败`, err);
          });
        }, i * 100); // 每次延迟 100ms
      }
  }
  ,
    dashboardInfo(dashboardInfo) {
      console.log('dashboardInfo是', dashboardInfo);
      this.speed = dashboardInfo.speed; // 更新speed数据
      this.oil = dashboardInfo.oil;     // 更新oil数据
    }
  }
}
</script>
<style lang="scss" scoped>
body.crosshair {
  cursor: crosshair;
}
.highlighted {
  background-color: #409EFF !important;  /* 自定义颜色 */
  border-color: #409EFF !important;
  color: white !important;
}
.dimmed {
  background-color: #E0E0E0 !important; /* 变暗颜色 */
  border-color: #E0E0E0 !important;
  color: #A0A0A0 !important;
}
.conter {
  background-color: rgb(9, 18, 32);
  width: 100%;
  height: 50vh;
  // box-sizing: border-box;
  // 最大边框的样式


  .dvCenter {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;

    .centered {
      margin-top: 10%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .dvButton {
      margin-top: 8%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    ::v-deep .dv-border-box-11 {
      // background-color: skyblue;
      width: 100%;
      height: 500px;
      padding: 62px 9px 10px;
      overflow: hidden;
      border-radius: 55px;
      position: relative;

    }

    ::v-deep .dv-border-box-2 {
      // background-color: skyblue;
      width: 30%;
      height: 400px;
      padding: 62px 9px 10px;
      overflow: hidden;
      border-radius: 55px;
      position: relative;

    }

  }

}
</style>
