<template>
  <div>message组件</div>
</template>

<script setup>
//组件内导航守卫
defineOptions({
  //通过规则进入组件之前调用
  beforeRouteEnter(to,fromo,next){
    if(to.name === 'message'){
      if(localStorage.getItem('schoolName')==='德阳科贸职业学院'){
        if(localStorage.getItem('isLogin')==='true'){
          next();
        }else{
          next('/login');
        }
      }else{
        alert('学校名字不正确！')
      }
    }else{
      next();
    }
  },
  //路由更新之后调用
  beforeRouteUpdate(to,from,next){

  },
  //通过路由规则离开该组件时调用
  beforeRouteLeave(to,from,next){
    const isLeave=window.confirm('确定您要离开吗？')
    if(isLeave){
      next();
    }
  }
})
</script>

<style scoped>
div{
text-align: center;
background-color: rgb(179, 0, 255);
}
</style>