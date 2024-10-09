import axios from 'axios'

const location = {
  state: {
    // 无人机、农机经纬度和轨迹数组
    agMachineLongitude: 0,
    agMachineLatitude: 0,
    agMachineLongitudePath: [],
    agMachineLatitudePath: [],
    agMachinePath: [],
    uavLongitude: 0,
    uavLatitude: 0,
    uavLongitudePath: [],
    uavLatitudePath: [],
    uavMachinePath: [],
    // 农机是否运行状态数组
    isWork: [
      { work: true },
      { work: false }
    ]
  },

  mutations: {},
  actions: {}
}

export default location
