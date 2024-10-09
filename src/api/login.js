import request from '@/utils/request'

const baseURL = process.env.BASE_API

// const baseURL = 'http://120.77.28.253:8008'

/**
 * 登录
 * @param {*} data
 */
export function login(data) {
  return request({
    url: baseURL + '/user/login',
    method: 'post',
    data
  })
}

/**
 * 获取用户信息
 * @param {*} token
 */
export function getInfo(token) {
  return request({
    url: baseURL + '/user/article',
    method: 'get'/* ,
    params: { token } */
  })
}

/**
 * 退出
 */
export function logout() {
  return request({
    url: baseURL + '/user/article',
    method: 'get'
  })
}
