import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/assets/css/common.css'
import '@/assets/css/index.css'
import '@/assets/font/iconfont.css'
import '@/assets/font/iconfont.js'
import axios from 'axios'




Vue.config.productionTip = false
axios.defaults.baseURL="http://localhost:8080/#/order"
Vue.prototype.$http=axios;

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
