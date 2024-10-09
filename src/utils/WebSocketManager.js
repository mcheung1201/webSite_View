class WebSocketManager {
  constructor(url) {
    this.url = url
    this.socket = null
    this.callbacks = {} // 存储不同事件类型的回调函数
  }

  connect() {
    this.socket = new WebSocket(this.url)

    this.socket.onopen = () => {
      console.log('WebSocket 连接已建立')
    }
    this.socket.onmessage = (event) => {
      const data = JSON.parse(JSON.parse(event.data))
      const topic = data.topic
      const payload = data
      console.log('数据是')
      console.log(data)
      // 根据不同的事件类型触发相应的回调函数
      if (this.callbacks[topic]) {
        this.callbacks[topic].forEach(callback => {
          callback(payload)
        })
      }
    }

    this.socket.onclose = () => {
      console.log('WebSocket 连接已关闭')
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
    this.callbacks = {} // 清空回调函数
  }

  subscribe(topic, callback) {
    console.log('WebSocket 主题订阅: ' + topic)
    console.log(callback)
    if (!this.callbacks[topic]) {
      this.callbacks[topic] = []
    }
    this.callbacks[topic].push(callback)
  }

  unsubscribe(topic, callback) {
    if (this.callbacks[topic]) {
      this.callbacks[topic] = this.callbacks[topic].filter(cb => cb !== callback)
      console.log('WebSocket 主题取消订阅: ' + topic)
    }
  }

  send(topic, payload) {
    const data = JSON.stringify({ topic, payload })
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(data)
    } else {
      console.log('WebSocket 连接未建立或已关闭')
    }
  }
}

export default WebSocketManager
