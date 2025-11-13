<template>
  <div class="dashboard-container">
    <dv-decoration-6 class="top-decoration" />
    <div class="top-container">
      <LeftBar @screenshot="handleScreenshot" />
      <RightBar :images="capturedImages" />
    </div>
    <BottomBar />
  </div>
</template>

<script>
import LeftBar from "./LeftBar.vue";
import RightBar from "./RightBar.vue";
import BottomBar from "./BottomBar.vue";

export default {
  name: "Dashboard",
  components: {
    LeftBar,
    RightBar,
    BottomBar,
  },
  data() {
    return {
      capturedImages: [], // 存储截图
    };
  },
  methods: {
    handleScreenshot(imageData) {
      this.capturedImages.unshift(imageData); // 最新截图显示在最前面
    },
  },
};
</script>


<style scoped>
.dashboard-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* background: url('/bg.jpg') no-repeat center center; */
  background-size: cover;
  color: #fff;
}

/* 顶部装饰条 */
.top-decoration {
  width: 100%;
  height: 5px;
}

/* 上方部分（左右两栏） */
.top-container {
  display: flex;
  width: 100%;
  height: 50vh;
}

/* 下方部分（表格） */
.bottom-bar {
  width: 100%;
  height: 70vh;
}
</style>


















<!-- <template>
  <div class="dashboard-container">
    <dv-border-box-8 class="dashboard-border">
      <h1 class="title">荔枝生长监测系统</h1>
      
      <div class="button-group">
        <button @click="activeTab = 'monitoring'" 
                :class="{'active': activeTab === 'monitoring'}">
          实时监控
        </button>
        <button @click="activeTab = 'analysis'" 
                :class="{'active': activeTab === 'analysis'}">
          数据分析
        </button>
      </div>
      
      <div class="video-container">
        <video src="" controls></video>
      </div>
      
      <el-container>
        <el-header class="header">
          <el-dropdown>
            <i class="el-icon-setting"></i>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>查看</el-dropdown-item>
              <el-dropdown-item>新增</el-dropdown-item>
              <el-dropdown-item>删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <span>ZZK</span>
        </el-header>
        
        <el-main>
          <el-button type="primary" @click="fetchTableData" class="fresh">刷新数据</el-button>
          <dv-border-box-11 class="custom-border-box" title="荔枝生长监测数据">
            <el-table :data="tableData" border stripe>
              <el-table-column prop="id" label="序号" width="80"></el-table-column>
              <el-table-column prop="timestamp" label="日期" width="180"></el-table-column>
              <el-table-column prop="location" label="地点" width="140"></el-table-column>
              <el-table-column prop="cameraId" label="相机编号" width="120"></el-table-column>
              <el-table-column prop="leafNum" label="叶片数量" width="120"></el-table-column>
              <el-table-column prop="flowerNum" label="花穗数量" width="120"></el-table-column>
              <el-table-column prop="color" label="颜色" width="100"></el-table-column>
              <el-table-column prop="spectrumData" label="光谱数据" width="250">
                <template slot-scope="scope">
                  <span>{{ formatSpectrum(scope.row.spectrumData) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </dv-border-box-11>
          
          <el-pagination
            :current-page="currentPage"
            :page-size="pageSize"
            :total="total"
            :page-sizes="[5, 10, 15, 20]"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="handlePageChange"
            @size-change="handleSizeChange"
          />
        </el-main>
      </el-container>
    </dv-border-box-8>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      activeTab: "monitoring",
      tableData: [],
      total: 0,
      currentPage: 1,
      pageSize: 10,
    };
  },
  methods: {
    fetchTableData() {
      axios.get(`http://localhost:8869/Litchi/pageLitchi/${this.currentPage}/${this.pageSize}`)
        .then(response => {
          const res = response.data;
          this.tableData = res.data.map(item => ({
            id: item.id,
            timestamp: item.timestamp,
            location: item.location,
            cameraId: item.cameraId,
            leafNum: item.leafCount,
            flowerNum: item.flowerCount,
            color: item.color,
            spectrumData: this.parseSpectrumData(item.spectrumData),
          }));
          this.total = res.total;
        })
        .catch(error => {
          console.error("数据获取失败:", error);
        });
    },
    handlePageChange(newPage) {
      this.currentPage = newPage;
      this.fetchTableData();
    },
    handleSizeChange(newSize) {
      this.pageSize = newSize;
      this.fetchTableData();
    },
    parseSpectrumData(data) {
      try {
        return JSON.parse(data);
      } catch (e) {
        console.error("光谱数据解析失败:", data);
        return {};
      }
    },
    formatSpectrum(data) {
      if (data && typeof data === "object") {
        return `R: ${data.R}, G: ${data.G}, B: ${data.B}`;
      }
      return "无效数据";
    }
  },
  mounted() {
    this.fetchTableData();
  }
};
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #000;
  /* background: url('./images/background2.jpg') no-repeat center center; */
  color: #fff;
}
.dashboard-border {
  padding: 20px;
  width: 90%;
  max-width: 1200px;
  border-radius: 10px;
}
.title {
  font-size: 24px;
  text-align: center;
  margin-bottom: 20px;
}
.button-group {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}
.button-group button {
  padding: 10px 20px;
  margin: 0 10px;
  border: none;
  cursor: pointer;
  background: #222;
  color: #0ff;
  border-radius: 5px;
  transition: 0.3s;
}
.button-group .active {
  background: #0ff;
  color: #000;
}
.fresh {
  background: #0ff;
  color: #000;
}
.video-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}
video {
  width: 800px;
  height: 450px;
  border: 2px solid #0ff;
}
.header {
  text-align: right;
  font-size: 14px;
}
.custom-border-box {
  margin-top: 20px;
  border: 2px solid #0ff;
}
</style> -->
