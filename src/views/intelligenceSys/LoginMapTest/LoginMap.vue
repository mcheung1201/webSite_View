<template>
    <div class="login-map-container">
      <div class="sidebar">
        <project-list @select-project="flyToProject" @enter-project="enterProject"/>
      </div>
      <div class="map-container">
        <china-map ref="chinaMap" />
      </div>
    </div>
  </template>
  
  <script>
  import ProjectList from './ProjectList.vue'
  import ChinaMap from './ChinaMap.vue'
  import { mapActions } from 'vuex'
  
  export default {
    components: { ProjectList, ChinaMap },
    methods: {
      ...mapActions(['setCurrentProject']),
      
      flyToProject(project) {
        this.$refs.chinaMap.flyTo(project.longitude, project.latitude);
      },
      
      enterProject(project) {
        this.setCurrentProject(project);
        this.$router.push('/intelligenceSys/SysDashBoard');

      }
    }
  }
  </script>
  
  <style scoped>
  .login-map-container {
    display: flex;
    height: 100vh;
  }
  .sidebar {
    width: 300px;
    background-color: #1a1a1a;
    color: #fff;
    overflow-y: auto;
  }
  .map-container {
    flex: 1;
    position: relative;
  }
  </style>
  