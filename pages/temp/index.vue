<template>
	<view class="content">
		<web-view :src="furl" @message="getMessge"></web-view>
	</view>
</template>

<script>
	import common from '../../common/common.js'
	import base from '../../common/base.js'
	//<web-view :src="furl" @message="getMessge"></web-view>
	export default {
		data() {
			return {
				ftitle:'',
				furl:'',
				fxmmc:''
			}
		},
		onReady() {
			plus.navigator.closeSplashscreen();
			var currentWebview = this.$scope.$getAppWebview().children()[0];
			//监听注入的js
			currentWebview.addEventListener("loaded", function() {
				console.log(currentWebview)
				currentWebview.evalJS(
				  "mui.init({keyEventBind: {backbutton: false }});"
				);
				currentWebview.evalJS(`
				  var fheader = $("header");
				  var title = fheader.find(".mui-title").text();
				  $("title").text(title);
				  fheader.find(".mui-icon-arrowleft").remove();
				  fheader.find(".mui-pull-right").each(function(){
					 if( $(this).find("img").length > 0 )$(this).remove();
				  })
				  `);
			});
		},
		onLoad(option) {
			var ftimes = Date.now()
			var that = this;
			that.furl= base.api+option.furl
			for (var i in option) {
				if(i != "furl"){
					if(that.furl.indexOf("?") != -1){
						that.furl+= '&'+i+"="+option[i]
					}else{
						that.furl+= '?'+i+"="+option[i]
					}
				}
			}
			if(that.furl.indexOf("?") != -1){
				that.furl+= '&userId='+base.getUserInfo().userId+'&token='+base.getUserInfo().token+'&t='+ftimes
			}else{
				that.furl+= '?userId='+base.getUserInfo().userId+'&token='+base.getUserInfo().token+'&t='+ftimes
			}
		},
		methods: {
			 getMessge(evt) {
				 var taht = this
				 switch (evt.detail.data[0].action){
				 	case "outLogin":
						common.javaScriptFn.outLogin();
				 		break;
				 	case "console":
						common.javaScriptFn.console(evt.detail.data[0].msg)
				 		break;
				 	case "openFile":
						common.javaScriptFn.openFile({
							furl:evt.detail.data[0].furl
						})
				 		break;
				 	default:
				 		break;
				 }
			 }
		}
	}
</script>

<style>
	/* 自定义状态栏 */
	.status_bar {
	  height: 50px;
	  width: 100%;
	}
	 
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.app-list{
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.app-list-item{
		width: 30%;
		height: 60px;
	}
	.index-cont{
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		background-color: #f5f5f5;
	}
	.banner{
		width: 100%;
		height: auto;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
