<template>
  <div class="env-stats bordered-glow">
    <div class="header-line">
      <h3 class="">环境数值</h3>
      <button class="exit-button " @click="handleExit">退出</button>
    </div>
    <div class="env-stats-container">
    <div class="title-bar">
      <h2>请选择进入的页面</h2>
      <el-select
        v-model="selectedRoute"
        placeholder="点击选择页面"
        @change="navigate"
        class="custom-select"
        clearable
      >
        <el-option
          v-for="item in routeOptions"
          :key="item.path"
          :label="item.label"
          :value="item.path"
        />
      </el-select>
    </div>
    </div>
    <div class="env-grid">
      <div class="env-card" v-for="item in envData" :key="item.label">
        <div class="label">{{ item.label }}</div>
        <div class="value">{{ item.value }}</div>
        <div class="unit">{{ item.unit }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EnvStats',
  data() {
    return {
      envData: [
        { label: '环境温度', value: '23', unit: '℃' },
        { label: '环境湿度', value: '45%', unit: '' },
        { label: '土壤PH', value: '6.8', unit: '' },
        { label: '土壤盐度', value: '35000', unit: 'us/cm' },
        { label: '叶面温度', value: '21', unit: '℃' },
        { label: '叶面湿度', value: '57%', unit: '' },
        { label: '土壤含水率', value: '24000', unit: 'us/cm' },
        { label: '土壤温度', value: '6.2', unit: '℃' }
      ],
      selectedRoute: '',
      routeOptions: [
        { label: '荔枝系统主界面', path: '/intelligenceSys/SysDashBoard' },
        { label: '荔枝管控系统', path: '/intelligenceSys/Litchi_monitor' },
        { label: '病虫害检测系统', path: '/intelligenceSys/pest_detection' },
        { label: '荔枝芒果园登录页', path: '/intelligenceSys/LoginPage' },
        { label: '用户列表', path: '/user/list' },
        { label: '在线用户', path: '/user/online' },
        { label: '农机列表', path: '/equipment/agricultural-machinery/agricultural-machinery-info' },
        { label: '阀门列表', path: '/equipment/valve/valve-info' },
        { label: '气象数据', path: '/data-center/historical-data' },
        { label: '果园监控', path: '/monitor/orchard-monitor' },
        { label: '芒果园监控', path: '/yuanyi_monitor/yuanyi_monitor' }
      ],
    }
  },
  methods: {
    handleExit() {
      this.$router.push('/intelligenceSys/LoginPage') // 👉 替换为你实际想跳转的路径
    }
  }
}
</script>

<style scoped>
.env-stats {
  background: radial-gradient(circle at center, #0d2b4d, #081d35);
  padding: 20px;
  border-radius: 16px;
  color: #e0f7ff;
  min-height: vh;
  box-sizing: border-box;
  font-family: 'Arial', sans-serif;
  display: flex;
  flex-direction: column;
}

/* 顶部标题 + 退出 */
.header-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.header-line h3 {
  font-size: 22px;
  color: #00ffe7;
  text-shadow: 0 0 6px #00f0ff;
}

/* 退出按钮 */
.exit-button {
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid #00ffe7;
  color: #00ffe7;
  padding: 6px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;
  font-weight: bold;
}
.exit-button:hover {
  background: rgba(0, 255, 255, 0.25);
  box-shadow: 0 0 10px #00ffe7;
}

/* 下拉选择区域 */
.title-bar {
  margin-bottom: 5px;
  text-align: center;
}
.title-bar h2 {
  font-size: 24px;
  margin-bottom: 10px;
  color: #00ffe7;
  text-shadow: 0 0 8px #00f0ff;
}
.custom-select ::v-deep(.el-input__inner) {
  background-color: rgba(255, 255, 255, 0.05) !important;
  color: #00eaff !important;
  border: 1px solid #00eaff;
  box-shadow: 0 0 6px #00eaff;
}
.custom-select {
  width: 320px;
}

/* 环境数据网格 */
.env-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

/* 环境卡片 */
.env-card {
  background: linear-gradient(145deg, rgba(0, 255, 255, 0.06), rgba(0, 150, 200, 0.03));
  border: 1px solid #00eaff66;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 0 10px rgba(0, 234, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.env-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 15px #00eaff;
}

.label {
  font-size: 15px;
  color: #ccc;
  margin-bottom: 6px;
}
.value {
  font-size: 26px;
  font-weight: bold;
  color: #00ffe7;
  text-shadow: 0 0 6px #00f0ff;
}
.unit {
  font-size: 12px;
  color: #aaa;
}

/* 边框发光效果容器 */
.bordered-glow {
  border: 2px solid #00eaff;
  box-shadow: 0 0 15px #00eaff;
  border-radius: 16px;
  padding: 20px;
}



</style>
