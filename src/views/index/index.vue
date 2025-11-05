<template>
  <div>
    <Top/>
    <Img/>
    <Menu></Menu>
    <Main></Main>
  </div>
</template>


<script>
import Top from './top.vue';
import Img from './img.vue';
import Menu from './menu.vue';
import Main from './main.vue';



export default{
  components:{
    Top,
    Img,
    Menu,
    Main
  }
}
</script>