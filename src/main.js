import Vue from 'vue'

import 'normalize.css/normalize.css' // A modern alternative to CSS resets

import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
// import locale from 'element-ui/lib/locale/lang/en' // lang i18n

import dataV from '@jiaminghi/data-view'

import '@/styles/index.scss' // global css

import App from './App'
import store from './store'
import router from './router'

import VueAMap from 'vue-amap'

import '@/icons' // icon
import '@/permission' // permission control

import VueCesium from "vue-cesium";



/**
 * This project originally used easy-mock to simulate data,
 * but its official service is very unstable,
 * and you can build your own service if you need it.
 * So here I use Mock.js for local emulation,
 * it will intercept your request, so you won't see the request in the network.
 * If you remove `../mock` it will automatically request easy-mock data.
 */
// import '../mock' // simulation data

// Vue.use(ElementUI, { locale })
Vue.use(ElementUI)
Vue.use(VueAMap)
Vue.use(dataV)
Vue.use(VueCesium);
// 初始化vue-amap
VueAMap.initAMapApiLoader({
  // 高德的key
  key: '7a712135f2e1198149129fbabe6afdb7',
  // 插件集合
  plugin: ['AMap.Autocomplete', 'AMap.PlaceSearch', 'AMap.Scale', 'AMap.OverView', 'AMap.ToolBar', 'AMap.MapType', 'AMap.PolyEditor', 'AMap.CircleEditor', 'AMap.Geolocation'],
  // 高德 sdk 版本，默认为 1.4.4
  v: '1.4.4'
})

Vue.config.productionTip = false

new Vue({
  el: '#app',
  router,
  store,
  beforeCreate(){
    Vue.prototype.$bus = this
  },
  render: h => h(App)
})
