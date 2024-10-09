import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  // 获取所有的果园
  getAllOrchardInfo() {
    return request({
      url: baseURL + `/machine/orchard/findAll`,
      method: 'get'
    })
  }

}
