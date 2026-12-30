<template>
  <h4>登陆界面</h4>
  <input type="text" placeholder="请输入账号" v-model.number="id">
  <br>
  <input type="password" placeholder="请输入密码" v-model.number="password" @keyup.enter="onLogin">
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const id=ref('');
const password=ref('');

const idAndPassword=ref([
  {id:2020,password:2020},
  {id:2021,password:2021},
  {id:2022,password:2022},
  {id:2023,password:2023},
])

//拿到路由器实列
const router =useRouter();

//登录
function onLogin(){
  let isLoginIn=false;
  idAndPassword.value.forEach((item)=>{
    // console.log(item.password);
    // console.log(password.value);
    if(item.id === id.value && item.password === password.value){
      // console.log('onLogin')
      isLoginIn=true;
      localStorage.setItem('isLogin','true');
      //完整路径
      router.push('/about/message')
      id.value='';
      password.value='';
    }
  })
  if(!isLoginIn){
    alert('账号或密码不正确！');
  }
}
</script>

<style>

</style>