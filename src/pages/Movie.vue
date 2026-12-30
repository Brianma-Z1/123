<template>
  <div class="movie-container">
    movie组件
    <br>
    <!--params必须的参数-->
    <router-link to="/movie/芭比公主/英国">电影1</router-link>
    <router-link to="/movie/蜡笔小新/日本">电影2</router-link>
    <router-link to="/movie/熊出没/中国">电影3</router-link>

    <!--qurey非必须的参数-->
    <router-link to="/movie/movieDetail?movieName=熊出没&country=中国">电影4</router-link>

    <router-link :to="{name:'movieDetail',params:{movieName:'芭比',country:'英国'}}">电影5</router-link>



    <!--空一行-->
    <br>
    <router-view></router-view>
  </div>
</template>

<script setup>

</script>

<style>
.movie-container{
    text-align: center;
    min-height: 150px;
    background-color: #f2f2f2;
  }
  .movie-container a{
    padding: 0 5px;
    font-size: 18px;
    border: 1px solid #ccc;
    border-radius: 5px;
    color: #000;
    margin: 0 5px;
  }
  .movie-container a.router-link-active{
    background-color: #6d1212;
  }
</style>