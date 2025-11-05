<template>
  <div class="my">
    <div class="top-header">
      <span>我的</span>
    </div>
    <div class="my-body">
      <div class="my-denglu">
        <i class="iconfont icon-wode"></i>
      <span>请登录</span>
      </div>
      <div class="my-all">
        <div class="all"><p>所有订单</p></div>
        <ul>
          <li class="all-li" v-for="(v,i) in alllist" :key="v.path">
            <router-link :to="v.path">
            <i class="iconfont ":class="v.icon"></i>
            <span>{{v.title }}</span>
          </router-link>
          </li>
        </ul>
      </div>
      <div class="my-list">
        <ul>
          <li>联系我们</li>
          <li>电话号码</li>
          <li>1478588842</li>
          <li>地址</li>
          <li>5456</li>
        </ul>
      </div>
      <div class="my-exit">
        <span>退出登陆</span>
      </div>
    </div>
  </div>
</template>
<script>
export default{
  data(){
    return{
      alllist:[
        {title:'待支付',icon:'icon-daizhifu',path:'/pending'},
        {title:'已支付',icon:'icon-yizhifu',path:'/paid'},
        {title:'已发货',icon:'icon-fahuo',path:'/dispatch'},
        {title:'待签收',icon:'icon-daiqianshou',path:'/sign'},
        {title:'售后',icon:'icon-daiban',path:'/after'}

      ]
    }
  }
}
</script>