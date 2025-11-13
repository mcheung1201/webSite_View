import Vue from 'vue'
import Router from 'vue-router'

// in development-env not use lazy-loading, because lazy-loading too many pages will cause webpack hot update too slow. so only in production use lazy-loading;
// detail: https://panjiachen.github.io/vue-element-admin-site/#/lazy-loading

Vue.use(Router)

/* Layout */
import Layout from '../views/layout/Layout'

/**
 * hidden: true                   if `hidden:true` will not show in the sidebar(default is false)
 * alwaysShow: true               if set true, will always show the root menu, whatever its child routes length
 *                                if not set alwaysShow, only more than one route under the children
 *                                it will becomes nested mode, otherwise not show the root menu
 * redirect: noredirect           if `redirect:noredirect` will no redirect in the breadcrumb
 * name:'router-name'             the name is used by <keep-alive> (must set!!!)
 * meta : {
    title: 'title'               the name show in subMenu and breadcrumb (recommend set)
    icon: 'svg-name'             the icon show in the sidebar
    breadcrumb: false            if false, the item will hidden in breadcrumb(default is true)
  }
 **/
export const constantRouterMap = [
  { path: '/login', component: () => import('@/views/login/index'), hidden: true },
  { path: '/404', component: () => import('@/views/404'), hidden: true },

  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    name: '主页',
    hidden: true,
    meta: { title: '主页', icon: 'example' },
    children: [{
      path: 'dashboard',
      component: () => import('@/views/dashboard/index')
    }]
  },

  {
    path: '/user',
    component: Layout,
    redirect: '/user/list',
    name: '用户管理',
    meta: { title: '用户管理', icon: 'user' },
    children: [
      {
        path: 'list',
        name: 'List',
        component: () => import('@/views/user/list'),
        meta: { title: '用户列表', icon: 'table' }
      },
      {
        path: 'online',
        name: 'Online',
        component: () => import('@/views/user/online'),
        meta: { title: '在线用户', icon: 'tree' }
      }
    ]
  },
  {
    path: '/equipment',
    component: Layout,
    redirect: '/equipment/agricultural-machinery/agricultural-machinery-info',
    name: '设备管理',
    meta: { title: '设备管理', icon: 'gear' },
    children: [
      {
        path: 'agricultural-machinery',
        name: 'agricultural-machinery',
        redirect: '/equipment/agricultural-machinery/agricultural-machinery-info',
        component: () => import('@/views/equipment/index'),
        meta: { title: '农机管理', icon: 'agricultural-machinery' },
        children: [
          {
            path: 'agricultural-machinery-info',
            name: 'AgriculturalList',
            component: () => import('@/views/equipment/ag-machine/agricultural-machinery-info'),
            meta: { title: '农机列表', icon: 'agricultural-machinery' }
          },
          {
            path: 'agricultural-machinery-add',
            name: 'AddAgriculturalMachinery',
            component: () => import('@/views/equipment/ag-machine/agricultural-machinery-add'),

            meta: { title: '添加农机', icon: 'agricultural-machinery' }
          },
          {
            path: 'edit/:id',
            name: 'EditMachine',
            component: () => import('@/views/equipment/ag-machine/agricultural-machinery-add'),
            meta: { title: '修改农机', icon: 'agricultural-machinery' },
            hidden: true
          },
          {
            path: 'agricultural-machinery-location',
            name: 'AgriculturalMachineryLocation',
            component: () => import('@/views/equipment/ag-machine/agricultural-machinery-location'),
            meta: { title: '农机位置', icon: 'location' }
          }
        ]
      },
      {
        path: 'taskInfo',
        name: 'taskInfo',
        redirect: '/equipment/taskInfo/taskInfo',
        component: () => import('@/views/equipment/index'),
        meta: { title: '任务管理', icon: 'task' },
        children: [
          {
            path: 'taskInfo',
            name: 'taskInfo',
            component: () => import('@/views/equipment/task/taskInfo'),
            meta: { title: '任务列表', icon: 'task' }
          },
          {
            path: 'lowerRight',
            name: 'lowerRight',
            component: () => import('@/views/equipment/task/component/upperRight'),
            meta: { title: '测试', icon: 'task' }
          },
          {
            path: 'routeInfo',
            name: 'routeInfo',
            component: () => import('@/views/equipment/task/routeInfo'),
            meta: { title: '路径管理', icon: 'route' }
          }
        ]
      },
      {
        path: 'valve',
        name: 'valve',
        redirect: '/equipment/valve/valve-info',
        component: () => import('@/views/equipment/index'),
        meta: { title: '阀门管理', icon: 'valve' },
        children: [
          {
            path: 'valve-info',
            name: 'ValveInfo',
            component: () => import('@/views/equipment/valve/valve-info'),
            meta: { title: '阀门列表', icon: 'valve' }
          },
          {
            path: 'valve-add',
            name: 'ValveAdd',
            component: () => import('@/views/equipment/valve/valve-add'),
            meta: { title: '添加阀门', icon: 'valve' }
          },
          {
            path: 'editValve/:id',
            name: 'EditValve',
            component: () => import('@/views/equipment/valve/valve-add'),
            meta: { title: '修改阀门', icon: 'valve' },
            hidden: true
          },
          {
            path: 'valve-location',
            name: 'ValveLocation',
            component: () => import('@/views/equipment/valve/valve-location'),
            meta: { title: '阀门位置', icon: 'location' }
          }
        ]
      }
    ]
  },
  {
    path: '/data-center',
    component: Layout,
    redirect: '/data-center/historical-data',
    name: '数据中心',
    meta: { title: '数据中心', icon: 'chart' },
    children: [
      {
        path: 'historical-data',
        name: 'HistoricalData',
        component: () => import('@/views/data-center/historical-data'),
        meta: { title: '气象数据', icon: 'historical-data' }
      },
      {
        path: 'other-data',
        name: 'OtherData',
        component: () => import('@/views/data-center/other-data'),
        meta: { title: '其它数据', icon: 'other-data' }
      },
      {
        path: 'threeDimension-Map',
        name: 'threeDimension-Map',
        component: () => import('@/views/data-center/geographical-map'),
        meta: { title: '3D地图', icon: 'other-data' }
      }
    ]
  },
  {
    path: '/monitor',
    component: Layout,
    redirect: '/monitor/orchard-monitor',
    name: '果园监控',
    meta: { title: '果园监控', icon: 'chart' },
    children: [
      {
        path: 'orchard-monitor',
        name: 'OrchardMonitor',
        component: () => import('@/views/monitor/orchard-monitor'),
        meta: { title: '果园监控', icon: 'monitor' }
      }
    ]
  },
  {
    path: '/yuanyi_monitor',
    component: Layout,
    redirect: '/monitor/yuanyi',
    name: '荔枝芒果园监控',
    meta: { title: '荔枝芒果园监控', icon: 'chart' },
    children: [
      {
        path: 'yuanyi_monitor',
        name: 'yuanyi_monitor',
        component: () => import('@/views/monitor/yuanyi'),
        meta: { title: '荔枝芒果园监控', icon: 'monitor' }
      },
      
    ]
  }, 
   {
    path: '/intelligenceSys',
    component: Layout,
    redirect:  '/intelligenceSys/Litchi_monitor',
    name: '全过程管控系统',
    meta: { title: '全过程管控系统', icon: 'chart' },
    children: [
      {
        path: 'Litchi_monitor',
        name: 'Litchi_monitor',
        component: () => import('@/views/intelligenceSys/index.vue'),
        meta: { title: '荔枝管控系统', icon: 'monitor' }
      },
      {
        path: '/pest_detection',
        name: 'pest_detection',
        component: () => import('@/views/intelligenceSys/pestDisease/index.vue'),
        meta: { title: '病虫害检测', icon: 'monitor' }
      },
      {
        path: 'LoginPage',
        name: 'LoginPage',
        component: () => import('@/views/intelligenceSys/LoginMapTest/LoginMap.vue'),
        meta: { title: '登录界面', icon: 'monitor' }
      },
      {
        path: 'SysDashBoard',
        name: 'SysDashBoard',
       
        component: () => import('@/views/intelligenceSys/Dashboard/index.vue'),
        meta: { title: '荔枝系统主界面', icon: 'monitor' }
      },
      
    ]
  },

  { path: '*', redirect: '/404', hidden: true }
]

export default new Router({
  // mode: 'history', // 后端支持可开
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRouterMap
})
