<template>
    <div class="project-list">
      <el-button type="primary" icon="el-icon-plus" @click="dialogVisible = true" class="add-btn">
        新增项目
      </el-button>
  
      <el-dialog title="新增项目" :visible.sync="dialogVisible">
        <el-form :model="newProject">
          <el-form-item label="项目名称">
            <el-input v-model="newProject.name"></el-input>
          </el-form-item>
          <el-form-item label="经度">
            <el-input v-model.number="newProject.longitude"></el-input>
          </el-form-item>
          <el-form-item label="纬度">
            <el-input v-model.number="newProject.latitude"></el-input>
          </el-form-item>
          <el-form-item label="描述">
            <el-input type="textarea" v-model="newProject.description"></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="addProject">确认</el-button>
        </div>
      </el-dialog>
  
      <el-collapse v-model="activeName" accordion>
        <el-collapse-item
          v-for="(project, index) in projects"
          :key="index"
          :title="project.name"
          :name="index.toString()"
        >
          <div class="project-info">
            <p>描述：{{ project.description }}</p>
            <p>经纬度：{{ project.longitude }} , {{ project.latitude }}</p>
            <el-button size="mini" @click="$emit('select-project', project)">跳转地图</el-button>
            <el-button type="success" size="mini" @click="$emit('enter-project', project)">进入项目</el-button>
            <el-button type="danger" size="mini" @click="deleteProject(index)">删除</el-button>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        dialogVisible: false,
        activeName: '0',
        newProject: {
          name: '',
          longitude: 105,
          latitude: 35,
          description: ''
        },
        projects: [
          {
            name: '果蔬种植监测',
            longitude: 116.3915,
            latitude: 39.9078,
            description: '果蔬基地'
          },
          {
            name: '示例项目',
            longitude: 104.06,
            latitude: 30.67,
            description: '成都示例园区'
          }
        ]
      }
    },
    methods: {
      addProject() {
        if (!this.newProject.name || !this.newProject.longitude || !this.newProject.latitude) {
          this.$message.warning('请填写完整信息');
          return;
        }
        this.projects.push({ ...this.newProject });
        this.dialogVisible = false;
        this.newProject = { name: '', longitude: 105, latitude: 35, description: '' };
      },
      deleteProject(index) {
        this.$confirm('确认删除此项目？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.projects.splice(index, 1);
          this.$message.success('删除成功');
        }).catch(() => {});
      }
    }
  }
  </script>
  
  <style scoped>
  .project-list {
    padding: 10px;
  }
  .project-info {
    margin-top: 5px;
    padding-left: 10px;
  }
  .add-btn {
    margin-bottom: 10px;
    width: 100%;
  }
  </style>
  