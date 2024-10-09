import request from '@/utils/request'

const baseURL = process.env.BASE_API

export default {
  getTaskTypeList() {
    return request({
      url: baseURL + `/machine/task/taskType`,
      method: 'get'
    })
  }
}
