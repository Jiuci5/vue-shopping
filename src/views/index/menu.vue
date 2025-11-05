<template>
    <div class="menu">
        <ul>
            <li v-for="(v,i) in menulist" :key="i">
                <router-link :to="v.path">
               <svg class="menu-icon">
                <use :xlink:href="v.icon"></use>
               </svg>
                <span>{{v.title }}</span>
            </router-link>
            </li>
        </ul>
    </div>
  </template>
  <script>

  
  
  
  export default{
    data(){
        return{
            menulist:[
            {title:'看过的电影',icon:"#icon--dianyingpiao-",path:'/film'},
            {title:'去过的地方',icon:"#icon-lvyou",path:'/tour'},
            {title:'卡面展示',icon:"#icon-kapai",path:'/card'},
            {title:'周边购买',icon:"#icon-gouwushangchang",path:'/order'},
            ]
        }
    }
  }
  </script>