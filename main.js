import App from './App'
import base from './common/base.js'
import common from './common/common.js'

// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false
Vue.prototype.api = base.api
Vue.prototype.removeLogin = base.removeLogin
Vue.prototype.getdata = base.getdata
Vue.prototype.islogin = base.islogin
Vue.prototype.baseAjax = base.baseAjax
Vue.prototype.fxmmc = base.fxmmc
Vue.prototype.getUserInfo = base.getUserInfo
Vue.prototype.javaScriptFn = common.javaScriptFn
App.mpType = 'app'
const app = new Vue({
    ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif