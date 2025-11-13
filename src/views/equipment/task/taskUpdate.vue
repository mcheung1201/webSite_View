<template>
  <div class="app-container">
    <div class="container" >
      <div id="map" ref="map" @click="pringlatlng"></div>
      <div class="info el-border-radius">
        <el-form ref="taskForm" :model="taskForm" label-position="top" label-width="250px" size="mini" :rules="rules">
          <el-form-item label="所属农场" prop="taskOrchardId">
            <el-select v-model="taskForm.taskOrchardId" placeholder="请选择农场" @change="searchPlot">
              <!--<el-option label="增城仙村农场" :value="1"></el-option>-->
              <!--<el-option label="增城其它农场" :value="2"></el-option>-->
              <el-option v-for="item in orchard" :key="item.orchardId"
                         :label="item.orchardName" :value="item.orchardId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="任务地块" prop="taskPlotId">
            <el-select v-model="taskForm.taskPlotId" placeholder="请选择地块" @change="searchRoute">
              <el-option v-for="item in plot" :key="item.plotId" :label="item.plotName"
                         :value="item.plotId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="任务类型" prop="taskType">
            <el-select v-model="taskForm.taskType" placeholder="请选择类型" @change="setTypeName">
              <el-option v-for="item in taskTypeList" :key="item.taskTypeId" :label="item.taskTypeName"
                         :value="item.taskTypeId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="选择农机" prop="taskMachineId">
            <el-select v-model="taskForm.taskMachineId" placeholder="请选择农机">
              <el-option v-for="item in machine" :key="item.id" :label="item.name+item.type"
                         :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="选择路径" prop="taskRouteId">
            <el-select v-model="taskForm.taskRouteId" placeholder="请选择路径" @change="showRoute">
              <el-option v-for="item in route" :key="item.routeId" :label="item.routeName"
                         :value="item.routeId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button v-if="toUpdate.buttonType===1" type="primary" @click="addTask('taskForm')">保存</el-button>
            <el-button v-if="toUpdate.buttonType===2" type="primary" @click="updateTask('taskForm')">修改</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>   

<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster/dist/leaflet.markercluster.js'
import orchardApi from '@/api/machine/orchard'
import taskApi from '@/api/machine/task'
import taskType from '@/api/machine/task_type'
import plotApi from '@/api/machine/plot'
import machineApi from '@/api/machine/machine'
import routeApi from '@/api/machine/route'

export default {
  name: 'taskUpdate',
  props: {
    toUpdate: {
      type: Object,
      require: true
    }
  },
  data() {
    return {
      map: null,
      markers: [],
      taskTypeList: null,
      cluster: null,
      buttonType: this.toUpdate.buttonType,
      taskForm: this.toUpdate.taskForm,
      rules: {
        taskOrchardId: [
          { required: true, message: '请选择果园', trigger: 'change' }
        ],
        // taskPlotId: [
        //   { required: true, message: '请选择地块', trigger: 'change' }
        // ],
        taskType: [
          { required: true, message: '请选择作业类型', trigger: 'change' }
        ],
        taskMachineId: [
          { required: true, message: '请选择机器', trigger: 'change' }
        ],
        // taskRouteId: [
        //   { required: true, message: '请选择路线', trigger: 'change' }
        // ]
      },
      orchard: [],
      allPlot: [],
      plot: [],
      machine: [],
      route: [],
      polyline: null
    }
  },
  created() {
    this.getInfo()
    this.getTaskTypeList()
  },
  mounted() {
    this.pringlatlng();
  },
  methods: {
    pringlatlng(){
      this.map.off('click');
      this.map.on('click', function(e){
        var latlng = e.latlng
        console.log(latlng);
      })
    },
    addTask(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          taskApi.addTask(this.taskForm).then(res => {
            this.$message({
              message: '创建任务成功！',
              type: 'success'
            })
            this.$refs[formName].resetFields()
            this.$emit('flashPage', 'refreshPage')
          })
        } else {
          return false
        }
      })
    },
    updateTask(formName) {
      this.setTypeName(this.taskForm.taskType)

      this.$refs[formName].validate((valid) => {
        console.log(valid)
        if (valid) {
          taskApi.updateTask(this.taskForm).then(res => {
            this.$message({
              message: '修改任务成功！',
              type: 'success'
            })
            this.$refs[formName].resetFields()
            this.$emit('flashPage', 'refreshPage')
          })
        } else {
          return false
        }
      })
    },
    searchPlot(orchardId) {
      // 设置地图中心位置
      let selectedOrchard = this.orchard.find(item => item.orchardId === orchardId)
      this.map.setView(JSON.parse(selectedOrchard.orchardLocation))

      this.taskForm.taskPlotId = null
      this.taskForm.taskRouteId = null
      plotApi.getPlotByOrchardId(orchardId).then(res => {
        this.plot = res.data
      })
    },
    searchRoute(plotId) {
      for (let i = 0; i < this.plot.length; i++) {
        if (this.plot[i].plotId === plotId) {
          this.taskForm.taskPlotName = this.plot[i].plotName
        }
      }
      this.taskForm.taskRouteId = null
      routeApi.getRouteByPlotId(plotId).then(res => {
        this.route = res.data
      })
    },
    setTypeName(taskTypeId) {
      const type = this.taskTypeList.find(type => type.taskTypeId === taskTypeId)
      this.taskForm.taskTypeName = type ? type.taskTypeName : '未知类型' // 如果没有找到匹配项，返回默认值
    },
    showRoute(routeId) {
      console.log(routeId)
      for (let i = 0; i < this.route.length; i++) {
        if (this.route[i].routeId === routeId) {

          if (this.polyline) {
            this.polyline.remove()
          }
          // 创建新的轨迹
          this.polyline = L.polyline(JSON.parse(this.route[i].routeFile), {
            // color: '#FFFFFF90',
            color: '#FF9999',
            weight: 3
          }).addTo(this.map)
          // 更新地图中心点
          const bounds = this.polyline.getBounds() // 获取轨迹范围的边界
          this.map.fitBounds(bounds) // 将地图视图缩放到适合边界的级别
        }
      }

    },
    initMap() {
      // 初始化地图
      this.map = L.map(this.$refs.map).setView([23.2127800180, 113.7076649131], 22)

      let baseMaps = {
        'tianditu': L.tileLayer('http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=d356d410767ba6904272f2d9a44d7bc2', {
          maxZoom: 22,
          attribution: '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a>'
        }),
        // TODO 恢复注解
        'sanzhen': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-sanzhen/wms130/%E4%B8%89%E9%95%87%E6%9E%9C%E5%9B%AD_transparent_mosaic_group1', {
          maxZoom: 22,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'xiancun': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-xiancun/wms130/%E4%BB%99%E6%9D%91%E5%9C%B0%E5%9B%BE_transparent_mosaic_group1%281%29', {
          maxZoom: 22,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'yuanyi': L.tileLayer.wms('http://api.smartorchardsystem.site/iserver/services/map-mbtiles-mangtransparent_mosaic_group12/wms111/%E5%9B%AD%E8%89%BA%E5%AD%A6%E9%99%A2_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'yuanyi': L.tileLayer.wms('http://api.smartorchardsystem.site/iserver/services/map-mbtiles-mangtransparent_mosaic_group12/wms111/%E5%9B%AD%E8%89%BA%E5%AD%A6%E9%99%A2_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'meihuayuan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-meihuayuan2/wms130/%E6%A2%85%E8%8A%B1%E5%9B%AD2_transparent_mosaic_group1', {
          maxZoom: 23,
          minZoom:18,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'ag': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-agricultural/wms130/%E5%86%9C%E4%B8%9A%E5%B7%A5%E7%A8%8B%E6%A5%BC_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'bailiyuan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-bailiyuan/wms130/bailiyuan_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'maoming': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-maoming2/wms130/13_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'miyouyuan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-jiangximiyouyuan/wms130/%E5%BA%B71', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
      }
      baseMaps['tianditu'].addTo(this.map)
      baseMaps['sanzhen'].addTo(this.map)
      baseMaps['xiancun'].addTo(this.map)
      baseMaps['yuanyi'].addTo(this.map)
      baseMaps['meihuayuan'].addTo(this.map)
      baseMaps['ag'].addTo(this.map)
      baseMaps['bailiyuan'].addTo(this.map)
      baseMaps['maoming'].addTo(this.map)
      baseMaps['miyouyuan'].addTo(this.map)
      L.control.layers(baseMaps).addTo(this.map)

      // 定义颜色数组
      const colors = ['#2ecc71', '#e74c3c', '#eccc68']

      // 添加地块范围到地图并使用颜色区分
      for (let i = 0; i < this.allPlot.length; i++) {
        const coordinates = JSON.parse(this.allPlot[i].plotArea)
        const color = colors[i % colors.length] // 循环使用颜色数组的颜色
        const polygon = L.polygon(coordinates, { color: color, weight: 2 })
        polygon.addTo(this.map)

        // 添加多边形名称
        const center = polygon.getBounds().getCenter() // 获取多边形的中心点坐标
        const label = L.marker(center, { // 创建带有文字的图标
          icon: L.divIcon({
            className: '',
            html: `<div style="color: rgba(255, 255, 255, 0.7); border-radius: 2px;">${this.allPlot[i].plotName}</div>` // 替换为实际的多边形名称
          })
        })
        label.addTo(this.map)

        // 定义一个空的Polyline对象
        this.polyline = L.polyline([], { color: '#FFFFFF80' }).addTo(this.map)


      }

      
    },
    getInfo() {
      plotApi.getAllPlotInfo().then(res => {
        this.allPlot = res.data
        this.initMap()
      })
      orchardApi.getAllOrchardInfo().then(res => {
        this.orchard = res.data
        this.searchPlot(this.orchard[0].orchardId)

      })
      machineApi.getAllMachine()
        .then(response => {
          this.machine = response.data
        })
    },
    // 获取任务类型列表
    getTaskTypeList() {
      taskType.getTaskTypeList().then(res => {
        this.taskTypeList = res.data
      })
    },
    chooseOrchard() {

    }
  }
}
</script>

<style scoped>
#map {
  width: 1200px;
  height: 700px;
}

.container {
  flex: 1;
  display: flex;
  justify-content: space-between;

  font-size: 14px;
  padding-right: 8px;

}

.info {
  width: 250px;
  padding: 8px;
  margin-left: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .20), 0 0 6px rgba(0, 0, 0, .04)
}

.el-border-radius {
  border-radius: 4px
}
</style>
