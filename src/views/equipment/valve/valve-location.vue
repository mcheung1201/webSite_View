<template>
  <div class="app-container">
    <el-input v-model="filterText" placeholder="输入关键字进行过滤" style="margin-bottom:30px;"/>
    <div class="container">
      <div class="tree el-border-radius">
        <el-tree
          ref="tree"
          show-checkbox
          :data="data"
          :props="defaultProps"
          @check="selectValve"
          :filter-node-method="filterNode"
          :expand-on-click-node="false"
          highlight-current
          class="filter-tree"
          default-expand-all>
          <span slot-scope="{node, data}" @click="setMapCenter(data)">
            {{ node.label }}
            <i
              class="el-icon-turn-off"
              v-show="node.level === 1">
            </i>
          </span>
        </el-tree>
        <div class="control-button">
          <div class="buttons-row">
            <el-button type="success" plain round size="small" @click="openValve">开启</el-button>
            <el-button type="success" plain round size="small" @click="closeValve">关闭</el-button>
          </div>
          <div class="buttons-row">
            <el-popover
              placement="right"
              width="400"
              trigger="click">
              <el-time-picker
                is-range
                v-model="timingRange"
                :clearable="false"
                value-format="HH:mm:ss"
                range-separator="至"
                start-placeholder="开启时间"
                end-placeholder="关闭时间"
                placeholder="选择时间范围"
                @change="timingValve">
              </el-time-picker>
              <el-button slot="reference" type="success" style="width: 120px;" plain round size="small">定时
              </el-button>
            </el-popover>
          </div>
        </div>
      </div>

      <div id="map" ref="map"></div>

      <div class="info el-border-radius">
        <el-descriptions title="果园信息" :colon="false" :column="1">
          <el-descriptions-item label="">
            <el-select v-model="selectedOrchardID" placeholder="选择设备" @change="chooseOrchard"
                       size="mini" style="width: 120px">
              <el-option v-for="item in allOrchardInfo" :key="item.orchardId" :label="item.orchardName"
                         :value="item.orchardId">
              </el-option>
            </el-select>
          </el-descriptions-item>
          <el-descriptions-item label="设备数量">
            <span class="orchard-nums">16</span>个
          </el-descriptions-item>
          <el-descriptions-item label="阀门数量">
            <span class="orchard-nums">4</span>个
          </el-descriptions-item>
          <el-descriptions-item label="喷头数量">
            <span class="orchard-nums">7</span>个
          </el-descriptions-item>
          <el-descriptions-item label="工作数量">
            <span class="orchard-nums">4</span>个
          </el-descriptions-item>
          <el-descriptions-item label="异常数量">
            <span class="orchard-nums">0</span>个
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>
    <div>
      <el-dialog title="阀门运行状态" :visible.sync="dialogValveVisible" width="85vw" top="2vh">
        <template v-if="dialogValveVisible">
          <valve-camera></valve-camera>
        </template>
      </el-dialog>
      <el-dialog title="轨道运行状态" :visible.sync="dialogTrackVisible" width="85vw" top="2vh">
        <template v-if="dialogTrackVisible">
          <track-camera @controlTrack="controlTrack"></track-camera>
        </template>
      </el-dialog>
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
import valve from '@/api/machine/valve'
import MachineTaskDisplay from '../task/machineTaskDisplay.vue'
import ValveCamera from './component/valve-camera.vue'
import TrackCamera from './component/track-camera.vue'

export default {
  name: 'Valve',
  components: { TrackCamera, ValveCamera, MachineTaskDisplay },
  data() {
    return {
      map: null,
      markers: [],
      cluster: null,
      filterText: '',
      dialogValveVisible: false,
      dialogTrackVisible: false,
      plot: [
        [[23.21259256, 113.7078426], [23.21212398, 113.7080942], [23.21207678, 113.708645], [23.21151044, 113.7086413], [23.21129806, 113.7081964], [23.21143291, 113.7074304], [23.21203296, 113.7068542], [23.21281167, 113.7064493], [23.21303753, 113.7061831], [23.21330385, 113.706442], [23.21292966, 113.7066682], [23.21302068, 113.7069344], [23.21236332, 113.7074779], [23.21259256, 113.7078426]],
        [[23.21427951, 113.7061636], [23.21411129, 113.7067591], [23.21332619, 113.7069452], [23.21300999, 113.707265], [23.2129599, 113.7074979], [23.21275024, 113.7075656], [23.21253625, 113.7077318], [23.21238397, 113.7074948], [23.21302831, 113.7069446], [23.21294043, 113.7066927], [23.2133561, 113.7064581], [23.21307358, 113.7061931], [23.21385154, 113.7061033], [23.21427951, 113.7061636]]
      ],
      data: [], // 设备列表数据
      selectedNozzle: {},
      valveList: [], // 所有阀门列表
      selectedValves: [], // 选中要操作的阀门
      singleValve: {},  //
      timingRange: new Date(), // 定时范围
      allOrchardInfo: null,
      selectedOrchardID: '增城仙村果园',
      selectedOrchard: null,
      defaultProps: {
        children: 'children',
        label: 'name',
        level: 'id',
        disabled: (node, nodeDepth) => nodeDepth > 0
      }
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val)
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    controlTrack(command) {
      let msg = '灌溉双轨即将执行' + command + '?'
      this.$confirm(msg, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {

        }
      ).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消!'
        })
      })
    },
    initMap() {
      // 初始化地图
      this.map = L.map(this.$refs.map).setView([23.2127800180, 113.7076649131], 18)

      let baseMaps = {
        'tianditu': L.tileLayer('http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=d356d410767ba6904272f2d9a44d7bc2', {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a>'
        }),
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
        'shuanggui': L.tileLayer('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-guidao/wms130/%E8%BD%A8%E9%81%93%E5%9C%B0%E5%9B%BE_transparent_mosaic_group1', {
          maxZoom: 22,
          layers: '0',
          format: 'image/png',
          transparent: true
        })
      }
      baseMaps['tianditu'].addTo(this.map)
      baseMaps['sanzhen'].addTo(this.map)
      baseMaps['xiancun'].addTo(this.map)
      baseMaps['shuanggui'].addTo(this.map)
      L.control.layers(baseMaps).addTo(this.map)

      // 定义颜色数组
      const colors = ['#2ecc71', '#e74c3c', '#eccc68']

      // 添加地块范围到地图并使用颜色区分
      for (let i = 0; i < this.plot.length; i++) {
        const coordinates = this.plot[i]
        const color = colors[i % colors.length] // 循环使用颜色数组的颜色
        const polygon = L.polygon(coordinates, { color: color, weight: 2 })
        polygon.addTo(this.map)
      }

      // 移除当前所有标记和轨迹
      if (this.cluster != null) {
        this.cluster.clearLayers()
      }
      this.markers = []

      // 添加新的标记和轨迹
      for (let i = 0; i < this.data.length; i++) {
        const group = this.data[i]
        const valveIcon = L.icon({
          iconUrl: group.icon,
          iconSize: [38, 38],
          iconAnchor: [16, 16]
        })
        let popupContent = `
            <strong>${group.name}</strong><br>
            状态：${group.state === 1 ? '开启' : '关闭'}<br>
            <button id="button-${group.id}" class="machine-btn" data-id="${group.id}" data-name="${group.name}" data-status="${group.state}">${group.state === 1 ? '关闭设备' : '开启设备'}</button>`

        const marker = L.marker([group.latitude, group.longitude], { icon: valveIcon }).bindPopup(popupContent)

        marker.options.valveId = group.id
        marker.options.valveName = group.name
        marker.options.valveState = group.state

        marker.on('click', (event) => {
          const id = event.target.options.valveId
          const name = event.target.options.valveName
          const state = event.target.options.valveState

          // 根据id和state发送不同指令
          L.DomEvent.on(document.getElementById(`button-${id}`), 'click', () => {
            let selectedValve = {
              id: '',
              name: ''
            }
            selectedValve.id = id
            selectedValve.name = name
            this.selectedValves = []
            this.selectedValves.push(selectedValve)
            if (state === 1) {
              this.closeValve()
            } else {
              this.openValve()
            }
          })
        })

        // 将标记添加到群组中
        this.markers.push(marker)
        for (let j = 0; j < group.children.length; j++) {
          const child = group.children[j]
          // 创建图标标记
          const markerIcon = L.icon({
            iconUrl: child.picture,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })
          let popupContent = `
            <strong>${child.name}</strong><br>
            状态：${child.state === 1 ? '正常' : '异常'}<br>`

          const marker = L.marker([child.latitude, child.longitude], { icon: markerIcon }).bindPopup(popupContent)

          // 将标记添加到群组中
          this.markers.push(marker)
        }
      }

      // 固定气象站图标数据
      let wsPopupContent = `
            <strong>三镇气象站</strong><br>
            状态：运行中<br>`
      // 创建气象站图标标记
      const wsMarkerIcon = L.icon({
        iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/weather_station.png',
        iconSize: [40, 40],
        iconAnchor: [16, 16]
      })
      const wsMarker = L.marker([23.2340234805, 113.7390526432], { icon: wsMarkerIcon }).bindPopup(wsPopupContent)
      this.markers.push(wsMarker)

      // 固定气象站图标数据
      let wsPopupContent2 = `
            <strong>仙村气象站</strong><br>
            状态：运行中<br>`
      // 创建气象站图标标记
      const wsMarkerIcon2 = L.icon({
        iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/weather_station.png',
        iconSize: [40, 40],
        iconAnchor: [16, 16]
      })
      const wsMarker2 = L.marker([23.2126875600, 113.7076991538], { icon: wsMarkerIcon2 }).bindPopup(wsPopupContent2)
      this.markers.push(wsMarker2)

      // 创建标记聚合群组
      this.cluster = L.markerClusterGroup()
      // 将所有标记添加到聚合群组中
      this.cluster.addLayers(this.markers)
      // 将聚合群组添加到地图中
      this.map.addLayer(this.cluster)

    },
    init() {
      // this.data = this.orchardData[0].equipment
      this.getAllNozzle()
      this.getAllValve()
      this.getAllOrchard()
    },
    openValve() {
      let msg = '确定开启设备: '
      this.selectedValves.forEach(valve => {
        msg += `${valve.name}、`
      })
      msg = msg.slice(0, -1) // 删除最后一个逗号
      this.$confirm(msg, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
          if (this.selectedValves.length === 0) {
            this.$message({
              type: 'warning',
              message: '请先选择阀门!'
            })
          } else {
            // 写死: 是 5 就显示轨道的
            if (this.selectedValves[0].id === 5) {
              this.dialogTrackVisible = true
            } else {
              this.dialogValveVisible = true
            }
            let valveControl = {
              deviceIdList: [],
              command: 1,
              openTime: '',
              closeTime: ''
            }
            for (let i = 0; i < this.selectedValves.length; i++) {
              valveControl.deviceIdList.push(this.selectedValves[i].id)
            }
            valve.openDevice(valveControl)

            this.$message({
              type: 'success',
              message: '开启成功!'
            })
          }
        }
      ).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消!'
        })
      })
    },
    closeValve() {
      let msg = '确定关闭阀门: '
      this.selectedValves.forEach(valve => {
        msg += `${valve.name}、`
      })
      msg = msg.slice(0, -1) // 删除最后一个逗号
      this.$confirm(msg, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
          if (this.selectedValves.length === 0) {
            this.$message({
              type: 'warning',
              message: '请先选择阀门!'
            })
          } else {
            // 写死: 是 5 就显示轨道的
            if (this.selectedValves[0].id === 5) {
              this.dialogTrackVisible = true
            } else {
              this.dialogValveVisible = true
            }
            let valveControl = {
              deviceIdList: [],
              command: 1,
              openTime: '',
              closeTime: ''
            }
            for (let i = 0; i < this.selectedValves.length; i++) {
              valveControl.deviceIdList.push(this.selectedValves[i].id)
            }
            valve.closeDevice(valveControl)

            this.$message({
              type: 'success',
              message: '关闭成功!'
            })
          }
        }
      ).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消!'
        })
      })
    },
    timingValve() {
      let msg = '阀门: '
      this.selectedValves.forEach(valve => {
        msg += `${valve.name}、`
      })
      msg = msg.slice(0, -1) // 删除最后一个逗号
      msg += ', 开启时间为:'

      this.$confirm(msg + `${this.timingRange[0]} - ${this.timingRange[1]}`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
          if (this.selectedValves.length === 0) {
            this.$message({
              type: 'warning',
              message: '请先选择阀门!'
            })
          } else {
            let valveControl = {
              deviceIdList: [],
              command: 1,
              openTime: this.timingRange[0],
              closeTime: this.timingRange[1]
            }
            for (let i = 0; i < this.selectedValves.length; i++) {
              valveControl.deviceIdList.push(this.selectedValves[i].id)
            }
            valve.openDevice(valveControl)

            this.$message({
              type: 'success',
              message: '定时成功!'
            })
          }
        }
      ).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消定时'
        })
      })
    },
    chooseOrchard(orchardId) {
      this.selectedOrchard = this.allOrchardInfo.find(item => item.orchardId === orchardId)
      this.map.setView(JSON.parse(this.selectedOrchard.orchardLocation))
    },
    setMapCenter(data) {
      this.map.setView([data.latitude, data.longitude])
    },
    selectValve() {
      const checkedNodes = this.$refs.tree.getCheckedNodes()
      this.selectedValves = []
      let selectedValve = {
        id: '',
        name: ''
      }
      // 循环检查每个节点
      checkedNodes.forEach(node => {
        if (node.children != null) {
          selectedValve.id = node.id
          selectedValve.name = node.name
          this.selectedValves.push(selectedValve)
          selectedValve = {
            id: '',
            name: ''
          }
        }
      })
    },
    getAllOrchard() {
      orchardApi.getAllOrchardInfo().then(res => {
        this.allOrchardInfo = res.data
      })
    },
    getAllValve() {
      valve.getAllValve()
        .then(response => {
          // response接口返回的数据
          this.valveList = response.data
          console.log('data is :' + this.data)
        })
    },
    getAllNozzle() {
      valve.getAllNozzle()
        .then(response => {
          // response接口返回的数据
          this.data = response.data
          this.initMap()
        })
    },
    filterNode(value, data) {
      if (!value) return true
      return data.title.toLowerCase().indexOf(value.toLowerCase()) !== -1
    }
  }
}
</script>

<style scoped>
#map {
  width: 1160px;
  height: 750px;
}

.status-1 .blink {
  animation-play-state: running;
}

.status-0 .blink {
  animation-play-state: paused;
}

.blink {
  animation: blink-animation 2s infinite;
}

@keyframes blink-animation {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 8px;
}

.container {
  flex: 1;
  display: flex;
  justify-content: space-between;

  font-size: 14px;
  padding-right: 8px;

}

.background {
  position: relative;
}

.tree {
  width: 10%;
  padding: 5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .20), 0 0 6px rgba(0, 0, 0, .04)
}

.control-button {
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin-top: 10px;
}

.buttons-row {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.info {
  width: 10%;
  padding: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .20), 0 0 6px rgba(0, 0, 0, .04)
}

.el-border-radius {
  border-radius: 4px
}

.orchard-nums {
  font-weight: bold;
  color: #4ec9c6;
  font-size: 16px;
}
</style>
