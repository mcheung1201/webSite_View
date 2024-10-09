import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  // 获取所有的任务
  getRouteByPlotId(plotId) {
    return request({
      url: baseURL + `/machine/route/routeByPlotId/${plotId}`,
      method: 'get'
    })
  },
  pageRouteCondition(current, limit, routeQuery) {
    return request({
      url: baseURL + `/machine/route/pageRouteCondition/${current}/${limit}`,
      method: 'post',
      data: routeQuery
    })
  },
  // 条件查询路线的数量
  pageRouteConditionCount(routeQuery) {
    return request({
      url: baseURL + `/machine/route/pageRouteConditionCount`,
      method: 'post',
      data: routeQuery
    })
  },

}
