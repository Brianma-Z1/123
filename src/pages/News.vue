<template>
  <div>news组件</div>
  <button @click="gotoHeadline_Push">gotoHeadline_Push</button>
  <button @click="gotoHeadline_Replace">gotoHeadline_Replace</button>
  <br>
  <!--占位，路由组件放置的地方-->
  <router-view></router-view>
</template>

<script setup>
import { useRouter } from 'vue-router';


//拿到路由器实列
const router=useRouter();
//编程式导航
function gotoHeadline_Push(){
  //字符串路径
  router.push('/about/news/headline');
  //带路径的对象
  // router.push({path:'/about/news/headline'})
  //命名路由带params
  // router.push({name:'headline',params:{id:1}})
  //命名路由带query
  // router.push({path:'headline',query:{id:1}})
  //如果对象里面提供了path，params会失效
}

function gotoHeadline_Replace(){
  //replace会覆盖前一个历史记录
  router.replace('/about/news/headline')
}
</script>

<style scoped>
div{
text-align: center;
background-color: rgb(0, 255, 8);
}
</style>