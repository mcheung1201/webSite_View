import request from '@/utils/request'

const baseURL = process.env.BASE_API

// const baseURL = 'http://127.0.0.1:8008'

export function lastWeatherData(deviceID) {
  return request({
    url: baseURL + '/weather/lastWeatherData/' + deviceID,
    method: 'post'
  })
}

export function weatherData(data) {
  return request({
    url: baseURL + '/weather/weatherData/' + data.parameter + '/' + data.deviceID,
    method: 'post'
  })
}

export function weatherCondition(WeatherQuery) {
  return request({
    url: baseURL + '/weather/weatherCondition',
    method: 'post',
    data: WeatherQuery
  })
}

