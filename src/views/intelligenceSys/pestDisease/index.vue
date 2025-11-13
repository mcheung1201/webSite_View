<template>
    <div class="dashboard-container">
      <dv-decoration-8 class="top-decoration" />
  
      <div class="top-content">
        <DiseaseObservation />
        <PestObservation />
      </div>
  
      <DiseaseDataTable />
    </div>
  </template>
  
  <script>
  
  import DiseaseObservation from "./DiseaseObservation.vue";
  import PestObservation from "./PestObservation.vue";
  import DiseaseDataTable from "./DiseaseDataTable.vue";
  
  export default {
    components: {
      DiseaseObservation,
      PestObservation,
      DiseaseDataTable,
    },
  };
  </script>
  
  <style scoped>
  .dashboard-container {
    width: 100%;
    height: 100vh;
    background: url('/tech-bg.jpg') no-repeat center center;
    background-size: cover;
    color: #fff;
    display: flex;
    flex-direction: column;
  }
  
  .top-decoration {
    width: 100%;
    height: 5px;
  }
  
  .top-content {
    display: flex;
    justify-content: space-between;
    /* padding: 10px; */
  }
  </style>
  