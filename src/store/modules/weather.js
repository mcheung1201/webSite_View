import { lastWeatherData, weatherData } from '@/api/weather'
import { getToken } from '@/utils/auth'

const weather = {
  state: {
    token: getToken(),
    deviceID: '40185590',
    indexLineData: { field: '', value: [], time: [] }
  },

  mutations: {
    // SET_IndexLineData: (state, singleWeatherData) => {
    //   state.indexLineData = { field: '', value: [], time: [] }
    //
    //   if (singleWeatherData != null) {
    //     state.indexLineData.field = singleWeatherData[0].name
    //     state.indexLineData.value = singleWeatherData[0].value
    //     state.indexLineData.time = singleWeatherData[0].time
    //   }
    // }
  },

  actions: {
    // 获取最新气象数据
    LastWeatherData({ commit, state },deviceID) {
      return new Promise((resolve, reject) => {
        lastWeatherData(deviceID).then(response => {
          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 首页单个气象数据
    weatherData({ commit, state }, data) {

      return new Promise((resolve, reject) => {
        weatherData(data).then(response => {
          // commit('SET_IndexLineData', response.data)
          resolve(response.data[0])
        }).catch(error => {
          reject(error)
        })
      })
    }
  }
}
export default weather
