import Vue from 'vue'
import VueRouter from 'vue-router'


Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect:'/index'
   
  },
  {
    path: '/index',//首页
    name: 'index',
    component: () => import('../views/index/index.vue')
  },
  {
    path: '/member',//角色介绍
    name: 'member',
    component: () => import('../views/member/index.vue')
  },
  {
    path: '/my',//我的
    name: 'my',
    component: () => import('../views/my/index.vue')
  },
  {
    path: '/order',//购物车
    name: 'order',
    component: () => import('../views/order/index.vue')
  },
  {
    path: '/card',//卡面
    name: 'card',
    component: () => import('../views/index/card.vue')
  },
  {
    path: '/film',//电影
    name: 'film',
    component: () => import('../views/index/film.vue')
  },
  {
    path: '/tour',//旅行
    name: 'tour',
    component: () => import('../views/index/tour.vue')
  },
  {
    path: '/goos',//周边
    name: 'goos',
    component: () => import('../views/order/goos.vue')
  } , 
  
  {
    path: '/pending',//未支付
    name: 'pending',
    component: () => import('../views/my/pending.vue')
  },
  {
    path: '/paid',//已支付
    name: 'paid',
    component: () => import('../views/my/paid.vue')
  } , 
  {
    path: '/dispatch',//已发货
    name: 'dispatch',
    component: () => import('../views/my/dispatch.vue')
  } , 
  {
    path: '/sign',//代签收
    name: 'sign',
    component: () => import('../views/my/sign.vue')
  }  ,
  {
    path: '/after',//售后
    name: 'after',
    component: () => import('../views/my/after.vue')
  }
]

const router = new VueRouter({
  routes,
  linkActiveClass:'select'
})

export default router
