import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  // 获取所有的地块
  getAllPlotInfo() {
    return request({
      url: baseURL + `/machine/plot/findAll`,
      method: 'get'
    })
  },
  getPlotByOrchardId(orchardId) {
    return request({
      url: baseURL + `/machine/plot/plotByOrchardId/${orchardId}`,
      method: 'get'
    })
  }
}
