<template>
  <dv-border-box-11 class="bottom-bar">
    <h2 class="title">荔枝生长监测数据</h2>
    
    <el-table :data="tableData" border stripe class="table" >
      <el-table-column prop="id" label="序号" width="200" align="center"></el-table-column>
      <el-table-column prop="timestamp" label="日期" width="350" align="center"></el-table-column>
      <el-table-column prop="location" label="地点" width="350" align="center"></el-table-column>
      <el-table-column prop="cameraId" label="相机编号" width="350" align="center"></el-table-column>
      <el-table-column prop="leafNum" label="叶片数量" width="350" align="center"></el-table-column>
      <el-table-column prop="flowerNum" label="花穗数量" width="350" align="center"></el-table-column>
      <el-table-column prop="color" label="颜色" width="355" align="center"></el-table-column>
    </el-table>
    
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-sizes="[10, 20, 50, 100]"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      class="pagination"
    ></el-pagination>
  </dv-border-box-11>
</template>

<script>
import axios from "axios";

export default {
  name: "BottomBar",
  data() {
    return {
      tableData: [], // 当前页的数据
      currentPage: 1, // 当前页码
      pageSize: 10, // 每页显示的数据条数
      total: 0, // 总数据条数
    };
  },
  mounted() {
    this.fetchTableData();
  },
  methods: {
    fetchTableData() {
      axios
        .get(`http://localhost:8869/Litchi/pageLitchi/${this.currentPage}/${this.pageSize}`)
        .then((response) => {
          this.tableData = response.data.data.records; // 假设返回的数据结构中 records 是当前页的数据
          this.total = response.data.data.total; // 假设返回的数据结构中 total 是总数据条数
        })
        .catch((error) => {
          console.error("数据获取失败:", error);
        });
    },
    handleSizeChange(newSize) {
      this.pageSize = newSize;
      this.fetchTableData();
    },
    handleCurrentChange(newPage) {
      this.currentPage = newPage;
      this.fetchTableData();
    },
  },
};
</script>

<style scoped>
.bottom-bar {
  width: 100%;
  padding: 20px;
  background: rgba(30, 30, 40, 0.9);
}

.title {
  color: #0ff;
  text-shadow: 0 0 5px #0ff, 0 0 10px #00f;
  
}

.table {
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #0ff;
  box-shadow: 0 0 10px #0ff;
  width: 100%;
  margin: 0 auto; /* 添加这行代码 */
  
  
}
.pagination {
  
  margin-top: 20px;
  text-align: center;
  text: 0 0 5px #0ff, 0 0 10px #00f;
  
}
</style>