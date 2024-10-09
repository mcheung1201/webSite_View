import request from '@/utils/request'

const baseURL = process.env.BASE_API

// const baseURL = 'http://127.0.0.1:8008'
export default {
  // 1 机器列表（条件查询分页）
  // current当前页 limit每页记录数 teacherQuery条件对象
  getMachineListPage(current, limit, machineQuery) {
    console.log(baseURL)
    return request({
      url: baseURL + `/machine/pageMachineCondition/${current}/${limit}`,
      method: 'post',
      // teacherQuery条件对象，后端使用RequestBody获取数据
      // data表示把对象转换json进行传递到接口里面
      data: machineQuery
    })
  },
  getAllMachine() {
    return request({
      url: baseURL + `/machine/findAll`,
      method: 'get'
    })
  },
  // 删除
  deleteMachineId(id) {
    return request({
      url: baseURL + `/machine/${id}`,
      method: 'delete'
    })
  },
  // 添加
  addMachine(teacher) {
    return request({
      url: baseURL + `/machine/addMachine`,
      method: 'post',
      data: teacher
    })
  },
  // 根据id查询机器
  getMachineInfo(id) {
    return request({
      url: baseURL + `/machine/getMachine/${id}`,
      method: 'get'
    })
  },
  // 修改
  updateMachineInfo(machine) {
    return request({
      url: baseURL + `/machine/updateMachine`,
      method: 'post',
      data: machine
    })
  },
  // 移植自influxDB服务，一图查询机器位置
  getMachineLocation() {
    return request({
      url: baseURL + `/machine/location`,
      method: 'get'
    })
  },
  // 控制机器
  controlMachine(commandData) {
    return request({
      url: baseURL + `/mqtt/controlMachine`,
      method: 'post',
      data: commandData
    })
  }
}
