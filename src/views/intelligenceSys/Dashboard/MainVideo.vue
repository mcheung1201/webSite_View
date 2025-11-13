<template>
  <div class="main-video bordered-glow">
    <!-- 居中标题 -->
    <div class="header">
      <div class="main-title glow-text">荔枝生长全过程智慧化管控系统</div>
    </div>

    <!-- 地图容器 -->
    <div id="map-container"></div>

    <!-- 新增标记表单（ElementUI） -->
    <el-dialog title="新增标记" :visible.sync="formVisible" width="400px" center>
      <el-form :model="formData" label-width="80px">
        <el-form-item label="ID">
          <el-input v-model="formData.id" disabled />
        </el-form-item>
        <el-form-item label="名称">
          <el-input v-model="formData.name" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAddMarkerForm">确认</el-button>
      </span>
    </el-dialog>

    <!-- 控制按钮 -->
    <div class="map-controls">
      <button @click="startAddMarker">新增标记</button>
      <button @click="deleteSelectedMarker" :disabled="!selectedMarkerId">删除标记</button>
    </div>
  </div>
</template>


<script>
import { loadBMapGL } from '@/views/intelligenceSys/Dashboard/src/utils/loadMapGL.js';
import axios from 'axios';

export default {
  name: 'MainVideo',
  data() {
    return {
      formVisible: false,
      isAddMode: false,
      waitingForMapClick: false,
      nextId: 1,
      formData: {
        id: null,
        name: '',
      },
      pendingMarkerData: null,
      markerMap: {},
      selectedMarkerId: null
    };
  },
  mounted() {
    loadBMapGL('jsPKFNrdkAtGM1BcWGFk40KheLe2XHGF')
      .then(() => this.initBaiduMap())
      .catch(err => console.error('百度地图加载失败:', err));
  },
  methods: {
    initBaiduMap() {
      this.map = new BMapGL.Map("map-container");
      const point = new BMapGL.Point(113.32, 23.12);
      this.map.centerAndZoom(point, 15);
      this.map.enableScrollWheelZoom(true);

      const marker = new BMapGL.Marker(point);
      this.map.addOverlay(marker);

      const label = new BMapGL.Label("荔枝种植区", {
        position: point,
        offset: new BMapGL.Size(30, -20)
      });
      label.setStyle({
        color: '#00eaff',
        backgroundColor: '#000000aa',
        border: '1px solid #00eaff',
        padding: '4px',
        borderRadius: '4px',
        fontSize: '12px'
      });
      this.map.addOverlay(label);

      // 监听地图点击
      this.map.addEventListener('click', (e) => {
        if (!this.isAddMode || !this.waitingForMapClick || !this.pendingMarkerData) return;

        const lat = e.latlng.lat;
        const lng = e.latlng.lng;
        const { id, name } = this.pendingMarkerData;

        const point = new BMapGL.Point(lng, lat);
        const marker = new BMapGL.Marker(point);

        const label = new BMapGL.Label(`${id}: ${name}`, {
          position: point,
          offset: new BMapGL.Size(30, -20)
        });
        label.setStyle({
          color: '#00eaff',
          backgroundColor: '#000000aa',
          border: '1px solid #00eaff',
          padding: '4px',
          borderRadius: '4px',
          fontSize: '12px'
        });

        marker.setLabel(label);
        this.map.addOverlay(marker);
        this.markerMap[id] = marker;

        marker.addEventListener('click', () => {
          this.selectedMarkerId = id;
          console.log(`选中标记点 ID: ${id}`);
        });

        // 发给后端
        axios.post('http://localhost:8869/Litchi/add', {
          id, name, latitude: lat, longitude: lng
        }).then(res => {
          console.log('标记已发送到后端:', res.data);
        }).catch(err => {
          console.error('发送标记失败:', err);
        });

        this.isAddMode = false;
        this.waitingForMapClick = false;
        this.pendingMarkerData = null;
        document.body.style.cursor = 'default';
        this.nextId++; // ❗确认后才自增 ID
      });
    },

    startAddMarker() {
      // 打开表单，输入 ID 和名称
      this.formData = {
        id: this.nextId,
        name: ''
      };
      this.formVisible = true;
    },

    confirmAddMarkerForm() {
      this.formVisible = false;
      this.isAddMode = true;
      this.waitingForMapClick = true;
      this.pendingMarkerData = {
        id: this.formData.id,
        name: this.formData.name
      };
      document.body.style.cursor = 'crosshair';
    },

    deleteSelectedMarker() {
      const id = this.selectedMarkerId;
      if (id && this.markerMap[id]) {
        const marker = this.markerMap[id];
        this.map.removeOverlay(marker);
        delete this.markerMap[id];
        this.selectedMarkerId = null;
      }
    }
  }
};
</script>

<style scoped>
.main-video {
  position: relative; /* 关键！确保 absolute 能基于它定位 */
  padding: 16px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #0d1b2a;
}

.header {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}
.main-title {
  font-size: 28px;
  font-weight: bold;
  text-align: center;
}

/* 地图容器 */
#map-container {
  flex: 1;
  width: 100%;
  min-height: 500px;
  border: 2px solid #00eaff;
  border-radius: 10px;
  box-shadow: 0 0 10px #00eaff55;
  background-color: #001e3c;
}

/* 发光边框 */
.bordered-glow {
  border: 2px solid #00f0ff;
  box-shadow: 0 0 8px #00f0ff;
  border-radius: 12px;
}

/* 发光文字 */
.glow-text {
  color: #00eaff;
  text-shadow: 0 0 1px #00f0ff, 0 0 10px #00f0ff;
}

.map-controls {
  position: absolute;
  bottom: 30px;
  right: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999; /* 👈 关键！提高按钮层级，覆盖地图 */
}

.map-controls button {
  background-color: #00eaff;
  border: none;
  color: #001e3c;
  font-weight: bold;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  box-shadow: 0 0 5px #00f0ff;
}

.map-controls button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

</style>
