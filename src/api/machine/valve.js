import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  // 1 阀门列表（条件查询分页）
  // current当前页 limit每页记录数 teacherQuery条件对象
  getValveListPage(current, limit, valveQuery) {
    return request({
      url: baseURL + `/machine/valve/pageValveCondition/${current}/${limit}`,
      method: 'post',
      // teacherQuery条件对象，后端使用RequestBody获取数据
      // data表示把对象转换json进行传递到接口里面
      data: valveQuery
    })
  },
  // 删除
  deleteValveId(id) {
    return request({
      url: baseURL + `/machine/valve/${id}`,
      method: 'delete'
    })
  },
  // 添加
  addValve(valve) {
    return request({
      url: baseURL + `/machine/valve/addValve`,
      method: 'post',
      data: valve
    })
  },
  // 根据id查询阀门
  getValveInfo(id) {
    return request({
      url: baseURL + `/machine/valve/getValve/${id}`,
      method: 'get'
    })
  },
  // 修改
  updateValveInfo(valve) {
    return request({
      url: baseURL + `/machine/valve/updateValve`,
      method: 'post',
      data: valve
    })
  },
  // 获取所有的阀门
  getAllValve() {
    return request({
      url: baseURL + `/machine/valve/findAll`,
      method: 'get'
    })
  },
  // 获取所有的喷头
  getAllNozzle() {
    return request({
      url: baseURL + `/machine/nozzle/getAllNozzle`,
      method: 'get'
    })
  },
  // 开启阀门
  openDevice(valve) {
    return request({
      url: baseURL + `/valve/open`,
      method: 'post',
      data: valve
    })
  },
  // 关闭阀门
  closeDevice(valve) {
    return request({
      url: baseURL + `/valve/close`,
      method: 'post',
      data: valve
    })
  }
}
