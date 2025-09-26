<template>
	<view class="content">
		<view style="background-color: #efefef; color: #FF5722;width: 100%; display: flex;">
			<img :src="tzIcon" style="width: 26px;height: 26px;"/><marquee>{{taxText}}</marquee>
		</view>
		<img :src="banner" class="banner"/>
		<view class="cont">
			<view class="cont-list">
				<view class="cont-item" v-for="(fruite,index) in pagedata" :key="index" @click="gotoList(fruite.fname,fruite.id,fruite.fhref)">
					<img :src="(api+'img/'+fruite.fIcon+'.png')" class="banner"/>
					<p>{{fruite.fname}}</p>
				</view>
				<view class="cont-item" @click="removeLogin">
					<img src="static/tcdl.png" class="banner"/>
					<p>退出登录</p>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	//<web-view :src="furl" @message="getMessge"></web-view>
	export default {
		data() {
			return {
				taxText:'按照“谁使用，谁负责”的原则，平台使用者务必对平台数据进行保密，未经主管部门同意不得泄露数据或将账号给他人使用，平台使用记录采取留痕管理，违反使用保密原则的用户视情节严重进行处理！！',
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
			that.getdata(that.api+"findCacheMenu",function(res){
				that.pagedata = res.data.childer;
			},{
				pid: 1
			})
		},
		methods: {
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
