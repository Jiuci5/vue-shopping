<template>
  <div class="film">
    <div class="top-header">
      <span>全部订单</span>
     </div>
     <div class="film-seat">
     <div class="film-list">
     <ul>
      <li v-for="(v,i) in filmlist" :key="v.path">
        <router-link :to="v.path">
          <span>{{v.title }}</span>
        </router-link>
      </li>
       </ul>
    </div>
   </div>
   <div class="all-order">
    <div class="all-box">
      <div class="all-list">
    <div class="all-img"><img src="@/assets/images/logo.jpg" alt=""></div>
        <div class="img-box">
        <span>商品名字（示例数据）</span>
        <b>仅供展示</b>
        <a href="">0.01￥</a>
        <router-link to="/goos"><button >提交</button></router-link>
      </div>
    </div>
    </div>
   </div>
  </div>
   
</template>
<script>
export default{
data(){
  return{
    filmlist:[
      {title:'待支付',path:'/pending'},
      {title:'已支付',path:'/paid'},
      {title:'已发货',path:'/dispatch'},
      {title:'待签收',path:'/sign'},
      {title:'售后',path:'/after'},

    ]
  }
}
}
</script>