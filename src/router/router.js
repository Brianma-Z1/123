/**
 * 此文件用于创建路由以及管理路由模块
 */

import Home from "../pages/Home.vue";
import About from "../pages/About.vue";
import { createRouter, createWebHashHistory } from "vue-router";

//创建一个路由器
const router=createRouter({
  //历史模式
  history:createWebHashHistory(),
  //配置路由
  routes:[
    //路由重定向
    // {path:'/',redirect:'/home'},
    // {path:'/home',redirect:'/about'},
    // {path:'/about',redirect:'/home'},
    //{path:'/home',component:Home},
    //
    {path:'/login',component:()=>import('../pages/Login.vue')},
    {path:'/home',meta:{title:'首页'},component:()=>import('../pages/Home.vue')},
    // {path:'/about',component:About},
    {
      path:'/about',
      name:'about',
      meta:{title:'关于'},
      component:()=>import('../pages/About.vue'),
      children:[
        //二级路由不用加/
        {path:'message',name:'message',mata:{title:'消息'},component:()=>import('../pages/Message.vue')},
        {
          path:'news',
          name:'news',
          //独享导航守卫，相当于只有news路由可用
          // beforeEnter:(to,from,next)=>{
          //   if(to.name === 'news' ||to.name === 'message'){
          //     if(localStorage.getItem('schoolName')==='德阳科贸职业学院'){
          //       // document.title=to.meta.title;
          //       next();
          //       //加上路由地址，除了一级路由，其他路由路径要完整
          //       //next('/home)
          //     }
          //   }
          //   //放行
          //   //如果到的那个路由不是news，进行放行
          //   else{
          //     // document.title=to.meta.title;
          //     next();
          //   }
          // },
          meta:{title:'新闻'},
          component:()=>import('../pages/News.vue'),
          children:[
            {path:'headline',meta:{title:'头条'},component:()=>import('../pages/Headline.vue')}
          ]
        },
      ]
    },//懒加载，只会在需要的时候加载
    {
      path:'/movie',
      component:()=>import('../pages/Movie.vue'),
      meta:{isAuth:true,title:'电影'},
      children:[
        //params参数接受
        {path:':movieName/:country',name:'movieDetail',meta:{title:'电影播放'},props:true,component:()=>import('../pages/MovieDetail.vue')},
        //query参数接受
       // {path:'movieDetail',name:'movieDetail',props:true,component:()=>import('../pages/MovieDetail.vue')}
      ]
    },
  ]
})

//全局导航守卫
//前置导航守卫,函数执行的时机：1、整个项目初始化2、通过路由规则进入某个组件之前调用
// router.beforeEach((to,from,next)=>{
// //参数1：要到哪个路由，参数2：从哪个路由来，参数3：是否放行
// console.log('到哪儿',to);
// console.log('从哪儿来',from);
// //如果是news，判断schoolName是否等于，等于才放行
// if(to.name === 'news' ||to.name === 'message'){
//   if(localStorage.getItem('schoolName')==='德阳科贸职业学院'){
//     // document.title=to.meta.title;
//     next();
//   }
// }
// //放行
// //如果到的那个路由不是news，进行放行
// else{
//   // document.title=to.meta.title;
//   next();
// }
// })

//后置导航守卫，函数执行的时机：1、通过路由规定进入某个组件之后调用
router.afterEach((to,from)=>{
  document.title=to.meta.title;
  //判断根路径吗，如果来自获取的路径为根路径，手动改标题
  if(to.path==='/'||from.path==='/'){
    document.title='路由'
  }
})

//导出路由模块
export default router;