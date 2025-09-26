<script>
	import update from './common/update.js'
export default {
		data: function() {
			return {
				uploadShow:false
			}
		},
		onLaunch: function() {
			plus.navigator.closeSplashscreen();
			update.AndroidCheckUpdate();
		},
		onLoad() {},
		methods: {},
		onShow: function() {
			//app进入前台
		},
		onHide: function() {
			//app进入后台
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
