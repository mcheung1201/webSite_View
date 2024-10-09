import Vue from 'vue'
import Vuex from 'vuex'
import app from './modules/app'
import user from './modules/user'
import weather from './modules/weather'
import monitor from './modules/monitor'
import location from './modules/location'
import getters from './getters'


Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    app,
    user,
    weather,
    monitor,
    location
  },
  getters
})

export default store
