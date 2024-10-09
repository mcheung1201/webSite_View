<template>
  <div>
    <el-row :gutter="15" class="panel-group" v-for="(info,index) in meteorologicalData" :key="index">
      <el-col :xs="12" :sm="12" :lg="4" class="card-panel-col" v-for="(item, index) in info" :key="index">
        <div class="card-panel" @click="handleSetLineChartData(item.dataType)">
          <div :class="item.class">
            <svg-icon :icon-class="item.icon" class-name="card-panel-icon"/>
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">
              {{ item.title }}
            </div>
            <count-to :start-val="0" :end-val="item.total" :decimals="1" :duration="2600" class="card-panel-num"/>
            <br>
            <span>{{ item.unit }}</span>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>

</template>

<script>
import CountTo from 'vue-count-to'

export default {
  components: {
    CountTo
  },
  props: {
    deviceID: {
      type: String,
      default: '40185590'
    }
  },
  watch: {
    deviceID: {
      handler(val) {
        this.lastWeatherData(val)
      }
    }
  },
  mounted() {
    this.lastWeatherData('40185590')
  },
  methods: {
    handleSetLineChartData(type) {
      this.$emit('handleSetLineChartData', type)
    },
    lastWeatherData(deviceID) {
      this.$store.dispatch('LastWeatherData', deviceID).then(res => {
        this.setLastWeatherData(res.data)
      })
    },
    setLastWeatherData(weatherData) {
      for (let i = 0; i < weatherData.length; i++) {

        if (weatherData[i].field === 'airTemperature') this.meteorologicalData[0][0].total = weatherData[i].value
        if (weatherData[i].field === 'airHumidity') this.meteorologicalData[0][1].total = weatherData[i].value
        if (weatherData[i].field === 'soilTemperature') this.meteorologicalData[0][2].total = weatherData[i].value
        if (weatherData[i].field === 'soilMoisture') this.meteorologicalData[0][3].total = weatherData[i].value
        if (weatherData[i].field === 'soilConductivity') this.meteorologicalData[0][4].total = weatherData[i].value
        if (weatherData[i].field === 'evaporation') this.meteorologicalData[0][5].total = weatherData[i].value

        if (weatherData[i].field === 'lightIntensity') this.meteorologicalData[1][0].total = weatherData[i].value
        if (weatherData[i].field === 'totalSolarRadiation') this.meteorologicalData[1][1].total = weatherData[i].value
        if (weatherData[i].field === 'photosyntheticallyActiveRadiation') this.meteorologicalData[1][2].total = weatherData[i].value
        if (weatherData[i].field === 'UVIntensity') this.meteorologicalData[1][3].total = weatherData[i].value
        if (weatherData[i].field === 'carbonDioxide') this.meteorologicalData[1][4].total = weatherData[i].value
        if (weatherData[i].field === 'atmosphericPressure') this.meteorologicalData[1][5].total = weatherData[i].value

        if (weatherData[i].field === 'todayRainfall') this.meteorologicalData[2][0].total = weatherData[i].value
        if (weatherData[i].field === 'yesterdayRainfall') this.meteorologicalData[2][1].total = weatherData[i].value
        if (weatherData[i].field === 'instantRainfall') this.meteorologicalData[2][2].total = weatherData[i].value
        if (weatherData[i].field === 'cumulativeRainfall') this.meteorologicalData[2][3].total = weatherData[i].value
        if (weatherData[i].field === 'windPower') this.meteorologicalData[2][4].total = weatherData[i].value
        if (weatherData[i].field === 'windSpeed') this.meteorologicalData[2][5].total = weatherData[i].value
      }
    }
  },
  data() {
    return {
      meteorologicalData: [
        [{
          class: 'card-panel-icon-wrapper icon-color1',
          icon: 'air-temperature',
          title: '空气温度',
          total: 0.0,
          unit: '( °C )',
          dataType: 'airTemperature'
        },
          {
            class: 'card-panel-icon-wrapper icon-color1',
            icon: 'air-humidity',
            title: '空气湿度',
            total: 16,
            unit: '( % )',
            dataType: 'airHumidity'
          },
          {
            class: 'card-panel-icon-wrapper icon-color1',
            icon: 'soil-temperature',
            title: '土壤温度',
            total: 0,
            unit: '( °C )',
            dataType: 'soilTemperature'
          },
          {
            class: 'card-panel-icon-wrapper icon-color1',
            icon: 'soil-moisture',
            title: '土壤水分',
            total: 0,
            unit: '( % )',
            dataType: 'soilMoisture'
          },
          {
            class: 'card-panel-icon-wrapper icon-color1',
            icon: 'soil-conductivity',
            title: '土壤电导',
            total: 0,
            unit: '( us/cm )',
            dataType: 'soilConductivity'
          },
          {
            class: 'card-panel-icon-wrapper icon-color1',
            icon: 'evaporation',
            title: '蒸发量',
            total: 0,
            unit: '( us/cm )',
            dataType: 'evaporation'
          }
        ],
        [
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'light-intensity',
            title: '光照强度',
            unit: '(Lux)',
            total: 1111,
            dataType: 'lightIntensity'
          },
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'total-solar-radiation',
            title: '光总辐射',
            unit: '(W/㎡)',
            total: 0,
            dataType: 'totalSolarRadiation'

          },
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'light-effective-radiation',
            title: '有效辐射',
            total: 0,
            unit: '(μmol/m²·s)',
            dataType: 'photosyntheticallyActiveRadiation'
          },
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'ultraviolet',
            title: '紫外强度',
            total: 0.0,
            unit: '(mW/cm²)',
            dataType: 'UVIntensity'

          },
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'co2',
            title: '二氧化碳',
            total: 0,
            unit: '(ppm)',
            dataType: 'carbonDioxide'

          },
          {
            class: 'card-panel-icon-wrapper icon-color5',
            icon: 'atmospheric-pressure',
            title: '大气压力',
            total: 0,
            unit: '(Kpa)',
            dataType: 'atmosphericPressure'
          }
        ],
        [
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'rain1',
            title: '今日雨量',
            total: 0,
            unit: '(mm)',
            dataType: 'todayRainfall'

          },
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'rain2',
            title: '昨日雨量',
            total: 0,
            unit: '(mm)',
            dataType: 'yesterdayRainfall'

          },
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'rain3',
            title: '瞬时雨量',
            total: 0,
            unit: '(mm)',
            dataType: 'instantRainfall'

          },
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'rain4',
            title: '累计雨量',
            total: 0,
            unit: '(mm)',
            dataType: 'cumulativeRainfall'

          },
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'wind',
            title: '今日风力',
            total: 0,
            unit: '(级)',
            dataType: 'windPower'

          },
          {
            class: 'card-panel-icon-wrapper icon-color2',
            icon: 'wind-speed',
            title: '今日风速',
            total: 0,
            unit: '(m/s)',
            dataType: 'windSpeed'
          }
        ]
      ]
    }
  }
}
</script>

<style lang="scss" scoped>

.panel-group {
  //margin-top: 18px;
  margin-top: 0px;

  .card-panel-col {
    margin-bottom: 32px;
  }

  .card-panel {
    height: 108px;
    cursor: pointer;
    font-size: 12px;
    position: relative;
    overflow: hidden;
    color: #666;
    background: #fff;
    box-shadow: 4px 4px 40px rgba(0, 0, 0, .05);
    border-color: rgba(0, 0, 0, .05);

    &:hover {
      .card-panel-icon-wrapper {
        color: #fff;
      }

      .icon-color1 {
        background: #40c9c6;
      }

      .icon-color2 {
        background: #36a3f7;
      }

      .icon-color3 {
        background: #f4516c;
      }

      .icon-color4 {
        background: #a88787
      }

      .icon-color5 {
        background: #ecd452
      }

      .icon-color6 {
        background: #a67eb7
      }
    }

    .icon-color1 {
      color: #40c9c6;
    }

    .icon-color2 {
      color: #36a3f7;
    }

    .icon-color3 {
      color: #f4516c;
    }

    .icon-color4 {
      color: #a88787
    }

    .icon-color5 {
      color: #ecd452
    }

    .icon-color6 {
      color: #a67eb7
    }


    .card-panel-icon-wrapper {
      float: left;
      margin: 14px 0 0 14px;
      padding: 16px;
      transition: all 0.38s ease-out;
      border-radius: 6px;
    }

    .card-panel-icon {
      float: left;
      font-size: 45px;
    }

    .card-panel-description {
      float: right;
      font-weight: bold;
      margin: 26px;
      margin-left: 0px;

      .card-panel-text {
        line-height: 18px;
        color: rgba(0, 0, 0, 0.45);
        font-size: 16px;
        margin-bottom: 12px;
      }

      .card-panel-num {
        font-size: 20px;
      }
    }
  }
}

@media (max-width: 550px) {
  .card-panel-description {
    display: none;
  }

  .card-panel-icon-wrapper {
    float: none !important;
    width: 100%;
    height: 100%;
    margin: 0 !important;

    .svg-icon {
      display: block;
      margin: 14px auto !important;
      float: none !important;
    }
  }
}
</style>
