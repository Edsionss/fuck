import App from './App'
import base from './common/base.js'
import common from './common/common.js'

// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false
Vue.prototype.appDeviceId = base.appBaseInfo.deviceId
Vue.prototype.api = base.appBaseInfo.api
Vue.prototype.appTitle = base.appBaseInfo.ftitle
Vue.prototype.removeLogin = base.removeLogin
Vue.prototype.getdata = base.getdata
Vue.prototype.islogin = base.islogin
Vue.prototype.fxmmc = base.appBaseInfo.fxmmc
Vue.prototype.versionMc = base.appBaseInfo.versionMc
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