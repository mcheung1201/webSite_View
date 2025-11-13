<template>
  <div class="container" >
    <div id="map" ref="map" @click="mapClickHandler"></div>
    <!-- <el-button v-if="coordinateMode" @click="confirmCoordinates" 
    style="size: small;z-index: 99;">确定</el-button> -->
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
// [23.2111957583,113.7081611992],[23.2112921959,113.7082957848],[23.2113769114,113.7084528964]
// [23.2111957583,113.7082611992],[23.2112921959,113.7083057848]，[23.2113769114,113.7084578964]
export default {
  name: 'lowerLeft',
  data() {
    return {
      map: null,
      markers: [],
      coordinateMode: false,  
      startCoordinate:null,
      endCoordinte:null,
      polyline: null,
      existedPolyline:null,
      flag:false,
      cnt:0
    }
  },
  mounted() {
    this.initMap()
    this.$bus.$on('routefiledeliver', this.setMachineRoute)
    this.$bus.$on('routefiledeliver', this.showRoute)
    this.$bus.$on('startCoordinateSelection',()=>{
      this.coordinateMode = true,
      this.startCoordinate=null,
      this.endCoordinte=null
      this.addConfirmButton();
    })
    // this.$bus.$on('cancelCoordinateSelection', () => {
    //   this.coordinateMode = false;
    //   this.startCoordinate = null;
    //   this.endCoordinate = null;
    //   this.removeConfirmButton();
    // }) ;
   
  },
  removeConfirmButton() {
      if (this.confirmButton) {
        this.map.removeControl(this.confirmButton);  // 移除按钮控件
        this.confirmButton = null;
      }
    },
  beforeDestroy(){
    this.$bus.$off('routefiledeliver', this.showRoute)
    this.$bus.$off('startCoordinateSelection');
    this.$bus.$off('cancelCoordinateSelection');
  },
  methods: {
    addConfirmButton() {
      if (this.confirmButton) return;  // 如果已经有按钮，不重复添加

      // 自定义按钮控件
      const ConfirmControl = L.Control.extend({
        onAdd: (map) => {
          const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
          div.innerHTML = '<button style="background-color: #409EFF; color: white; padding: 5px 10px; border: none; cursor: pointer;">确定</button>';
          div.onclick = () => {
            this.confirmCoordinates();
          };
          return div;
        }
      });

      // 添加按钮控件到地图右上角
      this.confirmButton = new ConfirmControl({ position: 'topright' });
      this.map.addControl(this.confirmButton);
    },
    mapClickHandler(e){
      if(!this.coordinateMode) return;

      // if(this.coordinateMode){
      //   if(!this.startCoordinate){
      //   this.map.off('click');
      //   this.map.on('click',(e)=>{
      //     this.startCoordinate = e.latlng; 
      //     console.log(this.startCoordinate)
      //     alert('起点已选择');
      // })
        
      // } else if (!this.endCoordinate) {
      //   this.map.off('click');
      //   this.map.on('click',(e)=>{
      //     this.endCoordinate = e.latlng;  
      //     console.log("这是起点",this.startCoordinate)
      //     console.log("这是终点",this.endCoordinate)
      //     alert('终点已选择，请按确定');
          
      // })
      // }
      // // else{
      // //   alert('请按确定按钮')
      // // }

      // }

      if(this.coordinateMode){
        // console.log("标志位this.coordinateMode的值是",this.coordinateMode)
        if(!this.startCoordinate){
        this.map.off('click');
        this.map.on('click',(e)=>{
          this.startCoordinate = e.latlng; 
          // console.log(this.startCoordinate)
          alert('起点已选择');
      })
        
      } else if (!this.endCoordinate) {
        this.map.off('click');
        this.map.on('click',(e)=>{
          this.endCoordinate = e.latlng;  
          console.log("这是起点",this.startCoordinate)
          console.log("这是终点",this.endCoordinate)
          this.coordinateMode = false
          // console.log("标志位this.coordinateMode的值是",this.coordinateMode)
          this.$bus.$emit('cancelCoordinateSelection');
          this.map.off('click');
          alert('终点已选择，请按确定');
          
      })
      }
      // else{
      //   alert('请按确定按钮')
      // }

      }



      
    },
    confirmCoordinates(){
        if(this.startCoordinate&&this.endCoordinate){
          //传输起点终点
          this.$bus.$emit('CoordinateDeliever', [this.startCoordinate, this.endCoordinate]);
          this.startCoordinate = null
          this.endCoordinate = null
          // this.coordinateMode = false
          this.removeConfirmButton();
        }else {
          alert('请先选择起点和终点');
    }},
    printlatlng(){
      this.map.off('click');
      this.map.on('click',(e)=>{
        console.log(e.latlng)
        let temp = e.latlng
        this.$bus.$emit('CoordinateDeliever',temp)
      })

    },
    showRoute(routeFile){
      // let temp = eval(routeFile)
      this.existedPolyline = L.polyline(JSON.parse(routeFile), {
            color: '#FFFFFFFF',
            weight: 3
          }).addTo(this.map)
          // 更新地图中心点
          const bounds = this.polyline.getBounds() // 获取轨迹范围的边界
          this.map.fitBounds(bounds) // 将地图视图缩放到适合边界的级别
    },
    initMap() {
      let h = document.body.clientHeight//获取页面可见高度
      document.getElementById('map').style.height = 0.48 * h + 'px'
      // 初始化地图
      this.map = L.map(this.$refs.map).setView([27.1391865887, 114.8616314627], 22)
      //茂名坐标  setView([21.776712492752018, 110.99920698761229], 24)
      //阳江百荔园坐标 setView([21.649342000000015, 111.47602500000002], 24)
      //增城坐标 setView([23.2131753549, 113.7073998251], 22)
      //梅花园坐标 setView([23.1610855305, 113.3399899588], 22)
      //井冈山地图坐标setView([27.1391865887, 114.8616314627], 22)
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
        }),
            'jinggangshan': L.tileLayer.wms('http://120.77.28.253:8091/iserver/services/map-mbtiles-jinggangshan1/wms130/jinggangshan1_hd_transparent_mosaic_group1', {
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
      baseMaps['guidao'].addTo(this.map)
      baseMaps['ag'].addTo(this.map)
      baseMaps['yuanyi'].addTo(this.map)
      baseMaps['meihuayuan'].addTo(this.map)
      // baseMaps['jinggangshan'].addTo(this.map)
      baseMaps['bailiyuan'].addTo(this.map)
      baseMaps['maoming'].addTo(this.map)
      baseMaps['miyouyuan'].addTo(this.map)
      // L.control.layers(baseMaps).addTo(this.map)------------------------

      // 添加全屏控件
      L.control.fullscreen({
        position: 'topright',
        title: '全屏'
      }).addTo(this.map)

    },
    // setExistedRoute(routeFile) {
    //   let temp = eval(routeFile)
    //   let RouteObject = temp.map(item=>({
    //             latitude : item[0],
    //             longitude : item[1]
    //         }));
    //   this.updateMarkerPosition(trajectory[trajectory.length - 1].latitude, trajectory[trajectory.length - 1].longitude)
    //   this.updatePolyline(trajectory)
    // },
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
