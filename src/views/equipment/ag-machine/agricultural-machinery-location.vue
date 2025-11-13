<template>
  <div class="app-container">
    <el-input v-model="filterText" placeholder="输入关键字进行过滤" style="margin-bottom:30px;"/>
    <div class="container">
      <div class="tree">
        <el-tree
          ref="tree"
          :data="treeData"
          :props="defaultProps"
          :filter-node-method="filterNode"
          class="filter-tree"
          default-expand-all>
          <span slot-scope="{node, data}" @click="setMapCenter(data)">
            <span>{{ node.label }}</span>
            <el-tag v-if="data.tagType" size="small" :type="data.tagType">{{ data.value }}</el-tag>
          </span>
        </el-tree>
      </div>
      <div id="map" ref="map"></div>
    </div>
  </div>
</template>

<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster/dist/leaflet.markercluster.js'
import machineApi from '@/api/machine/machine'
//import locationApi from '@/api/machine/location'
import WebSocketManager from '@/utils/WebSocketManager'
const webSocketManager = new WebSocketManager('ws://120.77.28.253:8869/websocket')
// const webSocketManager = new WebSocketManager('ws://localhost:8869/websocket')

export default {
  name: 'MachineryLocation',
  data() {
    return {
      timer: null,
      map: null,
      markers: [],
      cluster: null,
      machineInfo: [{
        id: 8,
        name: '双轨AH-8',
        longitude: 113.20928362492097,
        latitude: 23.0942003724247,
        trajectory: [],           //轨道
        status: {
          code: 2,
          message: '待机',
          speed: 0.0
        }
      }],
      paths: [],
      filterText: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label'
      }
    }
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val)
    }
  },
  created() {
    // this.startTimer()
    this.getLocation()
  },
  mounted() {
    this.initMap()
    this.getLocation()
    this.initWebSocket()
  },
  methods: {
    initMap() {
      // 初始化地图
      this.map = L.map(this.$refs.map).setView([23.2127800180, 113.7076649131], 18)

      let baseMaps = {
        'tianditu': L.tileLayer('http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=d356d410767ba6904272f2d9a44d7bc2', {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.tianditu.gov.cn/">天地图</a>'
        }),
        // 'OpenStreetMap': L.tileLayer('http://localhost:3000/tiles/{z}/{x}/{y}.png', {
        'sanzhen': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-sanzhen/wms130/%E4%B8%89%E9%95%87%E6%9E%9C%E5%9B%AD_transparent_mosaic_group1', {
          maxZoom: 21,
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
        'guidao': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-guidao/wms130/%E8%BD%A8%E9%81%93%E5%9C%B0%E5%9B%BE_transparent_mosaic_group1', {
          maxZoom: 22,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'ag': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-agricultural/wms130/%E5%86%9C%E4%B8%9A%E5%B7%A5%E7%A8%8B%E6%A5%BC_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        })
      }
      baseMaps['tianditu'].addTo(this.map)
      baseMaps['sanzhen'].addTo(this.map)
      baseMaps['xiancun'].addTo(this.map)
      baseMaps['guidao'].addTo(this.map)
      baseMaps['ag'].addTo(this.map)
      L.control.layers(baseMaps).addTo(this.map)
    },
    startTimer() {
      // 每16秒调用一次getLocation方法
      this.timer = setInterval(() => {
        this.getLocation()
      }, 16000)
    },
    stopTimer() {
      // 删除定时器
      clearInterval(this.timer)
    },
    getLocation() {
      machineApi.getMachineLocation().then(res => {
        if (res.data != null) {
          this.machineInfo = res.data
          this.initTreeData(res.data)
        }

        // 移除当前所有标记和轨迹
        if (this.cluster != null) {
          this.cluster.clearLayers()
        }
        this.markers = []

        let colors = { '001': '#2ecc71', '002': '#ed6d3d', '003': '#c8161d' }
        // 添加新的标记和轨迹
        for (let i = 0; i < this.machineInfo.length; i++) {
          let machine = this.machineInfo[i]
          let popupContent = `
              <strong>${machine.name}</strong><br>
              状态：${machine.status.message}<br>
              速度：${machine.status.speed}<br>`

          if (machine.status.code === 1 || machine.status.code === 2) {
            popupContent += `<button id="button-${machine.id}" class="machine-btn" data-id="${machine.id}" data-name="${machine.name}" data-status="${machine.status.code}">${this.getButtonLabel(machine.status.code)}</button>`
          }

          let marker = L.marker([machine.latitude, machine.longitude], { icon: this.getMarkerIcon(machine.status) })
            .bindPopup(popupContent)

          if (machine.status.code === 1 || machine.status.code === 2) {
            marker.on('click', function(event) {
              const id = event.target.options.machineId
              const name = event.target.options.machineName
              const code = event.target.options.machineCode
              let command = code === 1 ? 0 : 1
              // 根据id和status发送不同指令
              L.DomEvent.on(document.getElementById(`button-${id}`), 'click', function() {
                let data = {
                  topic: 'machines',
                  content: {
                    id: id,
                    name: name,
                    command: command
                  }
                }
                machineApi.controlMachine(data)
                  .then(response => {
                    console.log(response)
                  })
              })
            })
            marker.options.machineId = machine.id
            marker.options.machineName = machine.name
            marker.options.machineCode = machine.status.code
          }

          this.markers[machine.id] = marker
          if (machine.trajectory) {
            let path = L.polyline(machine.trajectory.map(point => [Number(point.latitude.toFixed(7)), Number(point.longitude.toFixed(7))]), { color: colors[machine.id] || '#ecd452' }).addTo(this.map)
            this.markers[machine.id + '-path'] = path
          }
        }

        // 添加聚合标记
        this.cluster = L.markerClusterGroup().addLayers(Object.values(this.markers))
        this.map.addLayer(this.cluster)
      })
    },
    initTreeData(machines) {
      // 将机器信息转换为树形结构
      let treeData = machines.map((machine) => {
        let node = {
          id: machine.id,
          label: machine.name,
          children: [
            {
              label: '状态:',
              value: machine.status.message, // 将状态值存储在 value 属性中
              id: `${machine.id}_status`,
              tagType: this.getTagType(machine.status.code) // 根据状态值获取对应的标签类型
            },
            {
              label: '速度:',
              value: machine.status.speed, // 将速度值存储在 value 属性中
              id: `${machine.id}_speed`,
              tagType: 'default' // 速度信息显示为默认类型的标签
            }
          ]
        }
        return node
      })
      this.treeData = treeData
    },
    initWebSocket() {
      // TODO 这里可能不好做, 不同主题 不会一次发送所有封装好的数据直接使用
      // 创建 WebSocketManager 实例
      // 连接 WebSocket 服务器
      webSocketManager.connect()
      // 注册接收机器信息的回调函数
      webSocketManager.subscribe('machines', data => {
        //处理接收到的机器信息
        if (data != null) {
          this.machineInfo = data
          this.initTreeData(data)
        }

        // 移除当前所有标记和轨迹
        if (this.cluster != null) {
          this.cluster.clearLayers()
        }
        this.markers = []

        let colors = { '001': '#2ecc71', '002': '#ed6d3d', '003': '#c8161d' }
        // 添加新的标记和轨迹
        for (let i = 0; i < this.machineInfo.length; i++) {
          let machine = this.machineInfo[i]
          let popupContent = `
              <strong>${machine.name}</strong><br>
              状态：${machine.status.message}<br>
              速度：${machine.status.speed}<br>`

          if (machine.status.code === 1 || machine.status.code === 2) {
            popupContent += `<button id="button-${machine.id}" class="machine-btn" data-id="${machine.id}" data-name="${machine.name}" data-status="${machine.status.code}">${this.getButtonLabel(machine.status.code)}</button>`
          }

          let marker = L.marker([machine.latitude, machine.longitude], { icon: this.getMarkerIcon(machine.status) })
            .bindPopup(popupContent)

          if (machine.status.code === 1 || machine.status.code === 2) {
            marker.on('click', function(event) {
              const id = event.target.options.machineId
              const name = event.target.options.machineName
              const code = event.target.options.machineCode
              let command = code === 1 ? 0 : 1
              // 根据id和status发送不同指令
              L.DomEvent.on(document.getElementById(`button-${id}`), 'click', function() {
                let data = {
                  topic: 'machines',
                  content: {
                    id: id,
                    name: name,
                    command: command
                  }
                }
                machineApi.controlMachine(data)
                  .then(response => {
                    console.log(response)
                  })
              })
            })
            marker.options.machineId = machine.id
            marker.options.machineName = machine.name
            marker.options.machineCode = machine.status.code
          }

          this.markers[machine.id] = marker
          if (machine.trajectory) {
            let path = L.polyline(machine.trajectory.map(point => [Number(point.latitude.toFixed(7)), Number(point.longitude.toFixed(7))]), { color: colors[machine.id] || '#ecd452' }).addTo(this.map)
            this.markers[machine.id + '-path'] = path
          }
        }

        // 添加聚合标记
        this.cluster = L.markerClusterGroup().addLayers(Object.values(this.markers))
        this.map.addLayer(this.cluster)

      })
    }
    ,
    getTagType(status) {
      // 根据不同的状态值获取对应的标签类型
      switch (status) {
        case 0:
          return 'info'
        case 1:
          return 'warning'
        case 2:
          return 'success'
        case 3:
          return 'danger'
        default:
          return '' // 如果没有匹配到任何状态，返回空字符串
      }
    }
    ,
    getMarkerIcon(status) {
      let fillColor
      switch (status.code) {
        case 1:
          fillColor = 'green'
          break
        case 2:
          fillColor = 'yellow'
          break
        case 3:
          fillColor = 'red'
          break
        default:
          fillColor = 'gray'
      }
      return L.icon({
        iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/agMachineIcon.png',
        shadowUrl: 'http://cdn.leafletjs.com/leaflet-0.7/images/marker-shadow.png',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      })
    }
    ,
    getButtonLabel(code) {
      if (code === 1) {
        return '停止机器'
      } else if (code === 2) {
        return '启动机器'
      }

    },
    setMapCenter(data) {
      // 获取当前节点所属的机器 ID
      // let machineId = data.id.split('_')[0]
      let machineId = data.id
      // 获取当前机器的经纬度信息
      let machineLocation = this.getMachineLocation(machineId)
      // 将机器的经纬度信息传递到父组件中
      this.$emit('node-click', machineLocation)
    }
    ,
    getMachineLocation(machineId) {
      // 根据机器 ID，从 machines 数组中查找对应的机器信息
      let machine = this.machineInfo.find((item) => item.id === machineId)
      // 设置地图中心
      this.map.setView([machine.latitude, machine.longitude])
    }
    ,
    filterNode(value, data) {
      if (!value) return true
      return data.label.toLowerCase().indexOf(value.toLowerCase()) !== -1
    }
  },
  beforeDestroy() {
    this.stopTimer()
    // 取消订阅
    webSocketManager.unsubscribe('machines')
    // 断开 WebSocket 连接
    webSocketManager.disconnect()
  }
}
</script>

<style>
#map {
  height: 80vh;
  width: 85%;
}

.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.tree {
  width: 10%;
}
</style>
