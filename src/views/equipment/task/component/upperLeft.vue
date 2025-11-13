<template>
  <div class="container">
    <div id="map" ref="map"></div>
  </div>
</template>

<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster/dist/leaflet.markercluster.js'
import 'leaflet-fullscreen/dist/leaflet.fullscreen.css'
import 'leaflet-fullscreen/dist/Leaflet.fullscreen.js'

export default {
  name: 'upperLeft',
  data() {
    return {
      map: null,
      markers: [],
      feature1Enabled: false,
      feature2Enabled: false,
      curSpeed: 0.5,
      feature1Text: '功能1',
      feature2Text: '功能2'
    }
  },
  mounted() {
    this.initMap()
  },
  methods: {
    initMap() {
      let h = document.body.clientHeight//获取页面可见高度
      document.getElementById('map').style.height = 0.48 * h + 'px'
      // 初始化地图
      this.map = L.map(this.$refs.map, {
        zoomControl: false // 不显示默认的放大缩小控件
      }).setView([27.1391865887, 114.8616314627], 22)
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
        }),
        'yuanyi': L.tileLayer.wms('https://api.smartorchardsystem.site/iserver/services/map-mbtiles-mangtransparent_mosaic_group12/wms111/%E5%9B%AD%E8%89%BA%E5%AD%A6%E9%99%A2_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }) ,
        'jinggangshan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-jinggangshan1/wms130/jinggangshan1_hd_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
      }
      baseMaps['tianditu'].addTo(this.map)
      baseMaps['sanzhen'].addTo(this.map)
      baseMaps['xiancun'].addTo(this.map)
      baseMaps['guidao'].addTo(this.map)
      baseMaps['ag'].addTo(this.map)
      baseMaps['yuanyi'].addTo(this.map)
      baseMaps['jinggangshan'].addTo(this.map)
      // 地图选择控件
      // L.control.layers(baseMaps).addTo(this.map)

      // 添加全屏控件
      L.control.fullscreen({
        position: 'topright',
        title: '全屏'
      }).addTo(this.map)

      // 添加自定义按钮和图标
      this.addCustomControl()

    },
    setMachineRoute(trajectory) {
      this.updateMarkerPosition(trajectory[trajectory.length - 1].latitude, trajectory[trajectory.length - 1].longitude)
    },
    updateMarkerPosition(latitude, longitude) {
      // 清除旧的标记
      this.markers.forEach(marker => marker.remove())
      this.markers = []

      // 创建新的标记
      const icon = L.icon({
        iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/location.png',
        shadowUrl: 'http://cdn.leafletjs.com/leaflet-0.7/images/marker-shadow.png',
        iconSize: [32, 32]
      })
      const marker = L.marker([latitude, longitude], { icon }).addTo(this.map)
      this.markers.push(marker)
      // 设置地图中心
      this.map.setView([latitude, longitude], 21)
    },
    addCustomControl() {
      let that = this
      const customControl1 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/setting.png',
            iconSize: [40, 40] // 设置图标尺寸
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">系统设置<br><span style="color:rgba(255, 255, 255, 0.01);">.</span></span>`

          container.appendChild(img)
          container.appendChild(caption)

          img.addEventListener('click', () => {
            that.toggleFeature1()
            console.log('图标1被点击')
          })
          return container
        }
      })
      const customControl2 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/speed.png',
            iconSize: [40, 40]
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">速度<br>${that.curSpeed} m/s</span>`

          container.appendChild(img)
          container.appendChild(caption)

          img.addEventListener('click', () => {
            that.toggleFeature2()
            console.log('图标2被点击')
          })
          return container
        }
      })
      const customControl3 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/repair.png',
            iconSize: [40, 40]
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">诊断维护<br><span style="color:rgba(255, 255, 255, 0.01);">.</span></span>`

          container.appendChild(img)
          container.appendChild(caption)

          img.addEventListener('click', () => {
            that.toggleFeature2()
            console.log('图标3被点击')
          })
          return container
        }
      })
      const customControl4 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/route.png',
            iconSize: [40, 40]
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">路径信息<br>0</span>`

          container.appendChild(img)
          container.appendChild(caption)

          img.addEventListener('click', () => {
            // 点击修改路径信息
            caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">路径信息<br>1</span>`
            that.toggleFeature2()
            console.log('图标4被点击')
          })
          return container
        }
      })
      const customControl5 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/SteeringWheel.png',
            iconSize: [50, 50]
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: block;margin-right: 10px; text-align: center;">作业面积: 0亩</span>`
          container.appendChild(img)
          container.appendChild(caption)

          img.addEventListener('click', () => {
            that.toggleFeature2()
            console.log('图标5被点击')
          })
          return container
        }
      })
      const customControl6 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const icon = L.icon({
            iconUrl: 'https://smart-orchard-image.oss-cn-shenzhen.aliyuncs.com/AirborneTerminal/satellite.png',
            iconSize: [15, 15]
          })

          const img = document.createElement('img')
          img.src = icon.options.iconUrl
          img.style.width = `${icon.options.iconSize[0]}px`
          img.style.height = `${icon.options.iconSize[1]}px`

          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-right: 10px; text-align: center;">卫星 06</span>`
          container.appendChild(img)
          container.appendChild(caption)

          return container
        }
      })
      const customControl7 = L.Control.extend({
        onAdd: function(map) {
          const container = L.DomUtil.create('div', 'custom-control')
          const caption = document.createElement('span')
          caption.className = 'caption'
          // 更新描述文字
          caption.innerHTML = `<span class="caption-text" style="color: white;display: inline-block;margin-left: 10px; text-align: center;">RTK</span>
                                <span class="caption-text" style="color: green;font-weight: bold;display: inline-block;margin-left: 10px; text-align: center;">正常</span>`
          container.appendChild(caption)

          return container
        }
      })
      L.control.customControl1 = function(opts) {
        return new customControl1(opts)
      }
      L.control.customControl2 = function(opts) {
        return new customControl2(opts)
      }
      L.control.customControl3 = function(opts) {
        return new customControl3(opts)
      }
      L.control.customControl4 = function(opts) {
        return new customControl4(opts)
      }
      L.control.customControl5 = function(opts) {
        return new customControl5(opts)
      }
      L.control.customControl6 = function(opts) {
        return new customControl6(opts)
      }
      L.control.customControl7 = function(opts) {
        return new customControl7(opts)
      }
      L.control.customControl1({ position: 'bottomleft' }).addTo(this.map)
      L.control.customControl2({ position: 'bottomleft' }).addTo(this.map)
      L.control.customControl3({ position: 'bottomleft' }).addTo(this.map)
      L.control.customControl4({ position: 'bottomleft' }).addTo(this.map)
      L.control.customControl5({ position: 'bottomright' }).addTo(this.map)
      L.control.customControl6({ position: 'topleft' }).addTo(this.map)
      L.control.customControl7({ position: 'topleft' }).addTo(this.map)
    },
    toggleFeature1() {
      console.log(this.feature1Text)
      this.feature1Enabled = !this.feature1Enabled
      this.feature1Text = this.feature1Enabled ? '功能1已启用' : '功能1'
      // 执行功能1的相应操作
    },
    toggleFeature2() {
      console.log(this.feature1Text)
      this.feature2Enabled = !this.feature2Enabled
      this.feature2Text = this.feature2Enabled ? '功能2已启用' : '功能2'
      // 执行功能2的相应操作
    }
  }
}
</script>

<style scoped>

#map {
  width: 1500px;

}

.container {
  flex: 1;
  display: flex;
  justify-content: space-between;
}
</style>

