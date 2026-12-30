<template>
  <div class="about-container">
    <h3>About组件</h3>
    <router-link to="/about/message">消息</router-link>
    <router-link to="/about/news">新闻</router-link>
    <hr>
    <router-view></router-view>
  </div>
</template>

<script setup>
import { watch } from 'vue';
import { useRoute } from 'vue-router';

//路由实例
  const route=useRoute();

  watch(()=>route.path,(newPath,oldPath)=>{
    console.log('新的值',newPath);
    console.log('旧的值',oldPath);
  })
</script>

<style scoped>
  .about-container{
    text-align: center;
    min-height: 15px;
    background-color:rgb(100,100,100);
    padding: 15px;
  }
  .about-container a{
    border: 1px solid #ccc;/* 框（border），设置元素的边框样式 宽度：1 像素  样式：实线（solid）  颜色：浅灰色（#ccc） */
    border-radius: 5px;/* 边框圆角（border-radius），使元素的边角呈圆形，所有四个角的圆角半径为 5 像素，使边框看起来更柔和 */
    padding: 5px 10px;/* 内边距（padding），设置元素内容与边框之间的空间，垂直方向（上和下）：5 像素，水平方向（左和右）：10 像素 */
    color: #000;
    margin: 0 5px;/* 外边距（margin），设置元素与其他元素之间的空间，垂直方向（上和下）：0 像素（没有外边距），水平方向（左和右）：5 像素*/
  }
  .about-container a.router-link-active {
    color: #000;
    background-color: #deebf6;
  }
</style>