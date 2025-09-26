<script>
	import update from './common/update.js'
	import base from './common/base.js'
export default {
		data: function() {
			return {
				uploadShow:false
			}
		},
		onLaunch: function() {
			// // #ifdef APP-PLUS
			// 	  // 签名证书指纹检验
			// 	  var sha1 = '21bbebe16cfd8a4e27618aec6ec8d4a9774b2201';  //修改为自己应用签名证书SHA-1值，是全小写并且中间不包含“:”符号
			// 	  if(sha1!=plus.navigator.getSignature()){
			// 		  plus.runtime.quit();
			// 	  }
			// // #endif
			update.AndroidCheckUpdate();
		},
		methods: {},
		onShow: function() {
			console.log('App show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/* #ifndef APP-PLUS-NVUE */
	/*每个页面公共css */
	.upload-content{
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		z-index: 99;
	}
</style>
