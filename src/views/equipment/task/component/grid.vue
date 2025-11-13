<template>
<div>
    <!-- <el-button @click="addData" >添加一组数据</el-button> -->
     
  <div ref="myChart" id="myChart" ></div>
    <!-- <div  image="./images/backgroundImage.jpg" style="width: 100px;height: 100px;"></div> -->
    
  
</div>
</template>

<script>
import * as echarts from 'echarts'
export default {

    data(){
        return{

            // existedData:this.getRandomData(),
            // existedData:this.setExistedData(),
            existedData:[],
            realTimeData:[],
            myEcharts: null
        }
    },
    mounted(){
        this.myEcharts = echarts.init(this.$refs.myChart);
        
        this.$bus.$on('routefiledeliver', this.setExistedData)
        // this.data =this.getRandomData();
    
        this.myEcharts.setOption(this.option);
        // var i = 5;
        // var time = setInterval(() => {
        //     i --; 
       
        //     this.data =this.getRandomData();
        //     myEcharts.setOption(this.option)
        // }, 1000);
        // if(i < 0){   
        // clearInterval(timer);
        //     }   
        
    },
    created(){


    },
//[[23.2111957583,113.7081611992],[23.2112921959,113.7082957848],[23.2113769114,113.7084528964],[23.2114507883,113.7085729862],[23.2115208818,113.7086357014],[23.2115258880,113.7086068023],[23.2114812483,113.7085720646],[23.2114190727,113.7084650748],[23.2113656485,113.7083558063],[23.2113426854,113.7082866976],[23.2113259821,113.7082519117],[23.2112119183,113.7081280529]]
computed: {
  option() {
    if (this.existedData.length === 0) return {};

    const origin = this.existedData[0];
    const existedLocal = this.toLocalCoordinates(this.existedData, origin);
    const realTimeLocal = this.toLocalCoordinates(this.realTimeData, origin);

    return {
      title: {
        text: '路径对比（单位：米）',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 16, color: 'white' }
      },
      legend: {
        data: ['既有路径', '实时路径'],
        textStyle: { color: 'yellow' },
        left: '10%', top: '10%'
      },
      tooltip: {
        trigger: 'item',
        formatter: p => `${p.seriesName}<br>东向: ${p.value[0].toFixed(2)} m<br>北向: ${p.value[1].toFixed(2)} m`
      },
      xAxis: {
        type: "value",
        name: '东向位移 (m)',
        axisLabel: { color: '#ccc' }
      },
      yAxis: {
        type: "value",
        name: '北向位移 (m)',
        axisLabel: { color: '#ccc' }
      },
      series: [
        {
          name: '既有路径',
          type: 'line',
          smooth: true,
          data: existedLocal,
          lineStyle: {
            width: 2,
            type: 'dashed',
            color: 'red'
          }
        },
        {
          name: '实时路径',
          type: 'line',
          smooth: true,
          data: realTimeLocal,
          lineStyle: {
            width: 2,
            type: 'solid',
            color: '#00FF7F'
          }
        }
      ]
    };
  }
}
,
    methods:{
        toLocalCoordinates(data, origin) {
            const R = 6371000; // 地球半径，单位：米
            const toRad = deg => deg * Math.PI / 180;

            const lat0 = origin.latitude;
            const lon0 = origin.longitude;

            return data.map(d => {
                const dx = (toRad(d.longitude - lon0)) * R * Math.cos(toRad(lat0)); // 经度差转东向距离
                const dy = (toRad(d.latitude  - lat0)) * R;                         // 纬度差转北向距离
                return [dx, dy];
            });
        },
        setExistedData(trajectory) {
            console.log(typeof(trajectory))    //string
            let temp = eval(trajectory)  //将传来的路径二维数组字符串转化为二维数组
            console.log(typeof(temp))
            this.existedData = temp.map(item=>({
                latitude : item[0],
                longitude : item[1]
            }));
            console.log("这是setExistedData的路径",this.existedData)
            this.myEcharts.setOption(this.option);
            },                  
        addRealTimeData(newData){
            // this.existedData.push(newData); 
            this.realTimeData.push(newData); // 往data里添加新的数据
            console.log("实时路径数组的路径为", this.realTimeData)
            this.myEcharts.setOption(this.option); // 更新图表
        },
        addData(){
            const newData = {
                latitude: (Math.random() * (24 - 23)*0.001 + 21.6487203).toFixed(7),
                longitude: (Math.random() * (114 - 113)*0.001 + 111.475126).toFixed(7),
            };
            console.log(newData.latitude,newData.longitude);
            // this.existedData.push(newData); 
            this.realTimeData.push(newData); // 往data里添加新的数据
            this.myEcharts.setOption(this.option); // 更新图表
        },
    }

}
</script>

<style lang="css" scoped>
#myChart{
    /* width: 500px; */
    height: 50vh;
    
    background-image: url('./images/Darkbackground.jpg'); /* 设置背景图片 */
    background-size: cover; /* 确保图片覆盖整个容器 */
    background-position: center; /* 图片居中 */
    background-repeat: no-repeat; /* 不重复背景图片 */
}
</style>    