<template>
  <div class="bottom">
    <div class="bottom-seat">
    <div class="bottom-list">
      <ul>
        <li v-for="(v,i) in bottomlist" :key="v.path">
          <router-link :to="v.path">
            <i class="iconfont ":class="v.icon"></i>
            <span>{{v.title }}</span>
          </router-link>
        </li>
      </ul>
    </div>
  </div>
  </div>
</template>
<script>
export default{
  data(){
    return{
      bottomlist:[
        {title:'首页',icon:'icon-icon-shouye-tianchong',path:'/index'},
        {title:'角色介绍',icon:'icon-gerenjieshao1',path:'/member'},
        {title:'购物车',icon:'icon-gouwuche',path:'/order'},
        {title:'我的',icon:'icon-wode',path:'/my'}
      ]
    }
  }
}
</script>