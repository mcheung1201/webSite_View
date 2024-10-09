import request from '@/utils/request'

const baseURL = process.env.BASE_API
// const baseURL = 'http://127.0.0.1:8008'

export default {
  getEquipmentLocation() {
    return request({
      url: baseURL + '/location/equipmentLocation',
      method: 'get'
    })
  }
}
