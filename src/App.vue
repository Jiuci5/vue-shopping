<template>
  <div id="app">
    <router-view/>
    <navbottom/>
  </div>
  
</template>

<script>
import navbottom from './views/navbottom.vue';
export default{
    components:{
      navbottom
    }
  }
</script>
<style scoped>

</style>
