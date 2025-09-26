<template>
	<view class="content">
		<view class="nav-list" v-show="isNavView">
			<uni-list>
				<uni-list-item title="修改密码" clickable @click="gotoxgmm"></uni-list-item>
				<uni-list-item title="退出登录" clickable @click="tc"></uni-list-item>
			</uni-list>
		</view>
		<view style="background-color: #efefef; color: #FF5722;position: absolute;top: 0;width: 100%; display: flex;" v-show="istz">
			<img :src="tzIcon" style="width: 26px;height: 26px;"/><marquee>{{taxText}}</marquee>
		</view>
		<img :src="banner" class="banner"/>
		<view class="cont">
			<view class="cont-list">
				<view class="cont-item" v-for="(fruite,index) in pagedata" :key="index" @click="gotoList(fruite.fname,fruite.id,fruite.fhref)">
					<img :src="(api+'img/'+fruite.fIcon+'.png')" class="icon"/>
					<p>{{fruite.fname}}</p>
				</view>
			</view>
		</view>
		<view class="ts" v-show="istz">
			<view class="title">使用须知：</view>
			<p>1.本软件使用记录全过程留痕</p>
			<p>2.账号仅限本人使用并对数据安全负责;</p>
			<p>3.严禁将数据用于财税工作以外用途!</p>
		</view>
	</view>
</template>

<script>
	//<web-view :src="furl" @message="getMessge"></web-view>
	export default {
		data() {
			return {
				isNavView:false,
				istz:false,
				taxText:'正在查询中...',
				banner:"",
				pagedata:[],
				ftitle:'',
				furl:'',
				fxmmc:'',
				tzIcon:''
				
			}
		},
		onReady() {
			plus.navigator.closeSplashscreen();
		},
		onLoad() {
			var that = this;
			that.banner = that.api + "img/banner.jpg";
			that.tzIcon = "static/speaker.png";
			that.getdata("findCacheMenu",function(res){
				that.pagedata = res.data.childer;
			},{
				pid: 1
			})
			
			// that.getdata("getMaxswsj",function(res){
			// 	console.log(res)
			// 	if(res.code == 0){
			// 		that.istz = true;
			// 		that.taxText = '平台税务数据已更新至'+ res.data[0];
			// 	}
			// },{
			// 	pid: 1
			// })
		},
		methods: {
			onNavigationBarButtonTap(e) {
				/* if(e.text == "退出登录"){
					this.tc();
				} */
				if(e.type == "menu" && this.isNavView == false){
					this.isNavView= true;
				}else{
					this.isNavView = false;
				}
			},
			gotoxgmm(){
				uni.navigateTo({
					url:'../password/xgmm'
				})
			},
			tc(){
				this.javaScriptFn.outLogin();
				this.isNavView= false;
			},
			gotoList(name,id,furl){
				if(furl.indexOf("listNav") != -1){
					uni.navigateTo({
						url:'../list/index?fname='+name+'&fid='+id
					})
				}else{
					uni.navigateTo({
						url:'../temp/index?furl='+furl
					})
				}
			},
			 getMessge(evt) {
				 if(evt.detail.data[0].action == "outLogin"){
					 
					 this.base.removeLogin()
					 uni.reLaunch({
					 	url: '../login/login'
					 });
				 }
				 if(evt.detail.data[0].action == "openFile"){
					 uni.showLoading({
					 	title: '正在打开文件'
					 });
					 uni.downloadFile({
					   url: evt.detail.data[0].furl,
					   success: function (res) {
					     var filePath = res.tempFilePath;
					     uni.openDocument({
					       filePath: filePath,
					       showMenu: true,
					       success: function (res) {
							   uni.hideLoading()
					       }
					     });
					   }
					 });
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
	.nav-list{
		position: fixed;
		top: 0;
		right: 0;
		width: 120px;
	}
	.ts{
		position: relative;
		display: block;
		width: 76%;
		border: 1px solid #ccc;
		border-radius: 20px;
		padding: 15px;
		margin: 0 auto;
		margin-top: 80px;
		line-height: 24px;
		color: #999;
		font-size: 12px;
	}
	.ts .title{
		position: absolute;
		top: -14px;
		height: 28px;
		line-height: 28px;
		width: 140px;
		background: #f5f5f5;
		text-align: center;
		
	}
	.ts p{
		padding-left: 15%;
	}
	.cont{
		display: inline-block;
		width:100%;
		background-color: #fff;
		padding-bottom: 15px;
		margin-top: -15px;
	}
	.cont-list{
		display: flex;
		justify-content: left;
		flex-wrap: wrap;
		clear: both;
		padding: 10px;
	}
	.cont-list .cont-item{
		display: block;
		width:calc(33.33% - 32px);
		text-align: center;
		padding: 15px;
		border: 1px solid #f5f5f5;
	}
	.cont-list .cont-item img{
		width: 120rpx;
		height: 120rpx;
	}
	 .cont-list .cont-item p{
		 color: #666;
		 font-size: 14px;
	 }
	.content {
		height: 100vh;
		background-color: #f5f5f5;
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
	.icon{
		width: 100%;
		height: 180px;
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
