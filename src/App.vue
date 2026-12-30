<template>
  <div class="app-container">
    <button @click="back">back</button>
    <button @click="forword">forword</button>
    <button @click="go">go</button>
    <br>
    <h1>App根组件</h1>
    <router-link to="/about" active-class="router-active">关于</router-link>
    <router-link to="/home" active-class="router-active">主页面</router-link>
    <router-link to="/movie" active-class="router-active">电影</router-link>
    <!--换行--><hr>
    <!--组件显示的地方-->
    <router-view></router-view>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

  const router=useRouter();

  function back(){
    //back表示后退一个历史记录
  router.back();
  }

  function forword(){
    //forword表示前进一格历史记录
    router.forward();
  }

  function go(){
    //后退或前进n个历史记录，n表示参数，如果正表示前进,为负表示后退
    //router.go(2)
    router.go(2);
  }
</script>

<style>
.app-container {
    text-align: center;
    font-size: 16px;
  }
  .app-container a {
    padding: 10px;
    color: #000;
  }
  /* .app-container a.router-link-active {
    color: #fff;
    background-color: #000;
  } */

  .app-container a.router-active{
    color: #fff;
    background-color: #000;
  }
</style>
