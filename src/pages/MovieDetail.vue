<template>
  <!--接受参数，用p-->
  <!-- <p>电影{{ $route.params.id }}</p> -->
  <!-- <p>正在播放电影{{ $route.params.movieName }},来自{{ $route.params.country }}</p> -->
  <!-- <p>正在播放电影{{ movieName }},来自{{ country }}</p>
  <p>正在播放电影{{ $route.query.movieName }},来自{{ $route.query.country }}</p> -->
  <p>正在播放电影{{ $route.params.movieName }},来自{{ $route.params.country }}</p>
</template>

<script setup>
  //props的接受
  const props=defineProps({
    movieName:String,
    country:String,
  })

  defineOptions({
    //当通过路由规则更新组件时调用，组件是同一个组件，但是传入的参数不一样
  beforeRouteUpdate(to,from,next){
    console.log('beforeRouteUpdate')
  }
})
</script>

<style>

</style>