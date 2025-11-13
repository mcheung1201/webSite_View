import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  // 获取所有的任务
  getAllTaskInfo() {
    return request({
      url: baseURL + `/machine/task/findAll`,
      method: 'get'
    })
  },
  pageListTask(current, limit) {
    return request({
      url: baseURL + `/machine/task/pageTask/${current}/${limit}`,
      method: 'get'
    })
  },
  pageTaskCondition(current, limit, taskQuery) {
    return request({
      url: baseURL + `/machine/task/pageTaskCondition/${current}/${limit}`,
      method: 'post',
      data: taskQuery
    })
  },
  pageLitchiList(current, limit){
    return request({
      url: baseURL + `/Litchi/pageLitchi/${current}/${limit}`,
      method: 'get'
    })
  },
  // 条件查询任务的数量
  pageTaskConditionCount(taskQuery) {
    return request({
      url: baseURL + `/machine/task/pageTaskConditionCount`,
      method: 'post',
      data: taskQuery
    })
  },
  getTaskCount() {
    return request({
      url: baseURL + `/machine/task/taskCount`,
      method: 'get'
    })
  },
  // 添加
  addTask(task) {
    return request({
      url: baseURL + `/machine/task/addTask`,
      method: 'post',
      data: task
    })
  },
  getRouteFileByTaskId(taskId) {
    return request({
      url: baseURL + `/machine/task/getRouteFileByTaskId/${taskId}`,
      method: 'get'
    })
  },
  deliverTask(taskInfo) {
    return request({
      url: baseURL + `/mqtt/deliverTask`,
      method: 'post',
      data: taskInfo
    })
  },
  deliverCustomCoordinate(taskInfo) {
    return request({
      url: baseURL + `/mqtt/deliverCustomCoordinate`,
      method: 'post',
      data: taskInfo
    })
  },
  getTaskUpdate(taskId) {
    return request({
      url: baseURL + `/machine/task/getTaskUpdate/${taskId}`,
      method: 'get'
    })
  },
  updateTask(task) {
    return request({
      url: baseURL + `/machine/task/updateTask`,
      method: 'post',
      data: task
    })
  },
  deleteTask(taskId) {
    return request({
      url: baseURL + `/machine/task/${taskId}`,
      method: 'delete'
    })
  }
  
}
