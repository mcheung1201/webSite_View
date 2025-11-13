<template>
    <dv-border-box-11 class="table-panel">
      <h2 class="title">病虫害数据统计</h2>
      <el-table :data="tableData" border stripe class="table">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="location" label="位置" width="150" />
        <el-table-column prop="feature" label="特征描述" />
      </el-table>
    </dv-border-box-11>
  </template>
  
  <script>
  export default {
    data() {
      return {
        tableData: [
          { id: 1, time: "2025-04-15", type: "病害", location: "叶片1", feature: "叶绿变黄、边缘缺损" },
          { id: 2, time: "2025-04-15", type: "虫害", location: "枝条A", feature: "夜蛾聚集" },
          { id: 3, time: "2025-04-14", type: "虫害", location: "叶片3", feature: "蚜虫密集分布" },
        ],
      };
    },
  };
  </script>
  
  <style scoped>
  .table-panel {
    width: 100%;
    margin: 0 auto;
    padding: 20px;
    background: rgba(10, 10, 20, 0.85);
  }
  
  .title {
    font-size: 18px;
    color: #0ff;
    margin-bottom: 10px;
    text-shadow: 0 0 6px #0ff;
  }

.table >>> .el-table,
.table >>> .el-table__header-wrapper,
.table >>> .el-table__body-wrapper,
.table >>> .el-table__header,
.table >>> .el-table__body {
  background-color: skyblue !important;
  color: #ccc;
}

/* 表头背景和字体 */
.table >>> .el-table__header th {
  background-color:rgba(10, 10, 20, 0.85) !important;
  color: #0ff;
  text-shadow: 0 0 4px #0ff;
}

/* 表格行字体颜色 */
.table >>> .el-table__row td {
  color:black;
}

/* hover 行背景 */
.table >>> .el-table__body tr:hover > td {
  background-color: skyblue !important;
}
  </style>
  