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
  name: 'lowerLeft',
  data() {
    return {
      map: null,
      markers: [],
      polyline: null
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
      this.map = L.map(this.$refs.map).setView([23.1610855305, 113.3399899588], 22)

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
        'yuanyi': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-mang/wms130/mang_transparent_mosaic_group1', {
          maxZoom: 23,
          layers: '0',
          format: 'image/png',
          transparent: true
        }),
        'meihuayuan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-meihuayuan2/wms130/%E6%A2%85%E8%8A%B1%E5%9B%AD2_transparent_mosaic_group1', {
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
      baseMaps['yuanyi'].addTo(this.map)
      baseMaps['meihuayuan'].addTo(this.map)
      // L.control.layers(baseMaps).addTo(this.map)

      // 添加全屏控件
      L.control.fullscreen({
        position: 'topright',
        title: '全屏'
      }).addTo(this.map)

    },
    setMachineRoute(trajectory) {
      this.updateMarkerPosition(trajectory[trajectory.length - 1].latitude, trajectory[trajectory.length - 1].longitude)
      this.updatePolyline(trajectory)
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
    updatePolyline(trackPoints) {
      // 清除旧的轨迹
      if (this.polyline) {
        this.polyline.remove()
      }

      // 创建新的轨迹
      // const latlngs = trackPoints.map(point => [Number(point.latitude.toFixed(7)), Number(point.longitude.toFixed(7))], { color: '#ecd452' })

      // this.polyline = L.polyline(latlngs).addTo(this.map)

      this.polyline = L.polyline(trackPoints.map(point => [Number(point.latitude.toFixed(7)), Number(point.longitude.toFixed(7))]), { color: '#e74c3c' || '#ecd452' }).addTo(this.map)
      // 缩放地图以适应标记和轨迹
      // const bounds = new L.LatLngBounds(latlngs)
      // this.map.fitBounds(bounds)
    }

  }
}
</script>

<style scoped>
#map {
  width: 1500px;
  height: 400px;
}

.container {
  flex: 1;
  display: flex;
  justify-content: space-between;
}
</style>
