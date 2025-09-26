<template>
	<view class="content">
		<view class="sbh-content">
			<view class="sj">淮阳区财税综合信息平台</view>
			<view class="login-tsk">
				<view class="login-sbm-title">您的设备码</view>
				<input type="text" :value="uuid" disabled="disabled" class="login-input sbh"/>
				<button @click="copyUid" class="login-btns">复制</button>
				<view class="login-ts">
					<view class="login-tips-title"><b>访问提示</b></view>
					<view class="login-tips">暂无权限访问！</view>
					<view class="login-tips">请联系管理员，添加访问权限！</view>
				</view>
				<view class="fgx"></view>
				<!-- <view class="jsq">
					<view class="jsq-icon" @click="gotojsq()">
						<img src="static/calculator.png" class="jsq-icon-img">
					</view>
					<view class="jsq-title">税收计算器</view>
				</view> -->
			</view>
		</view>
	</view>
</template>

<script>
	import auth from '../../common/auth.js'
	export default {
		data() {
			return {
				uuid:""
			}
			
		},
		onLoad() {
		},
		onReady() {
			uni.showLoading({
				title: '检查访问权限中...'
			});
			const that = this;
			uni.getStorage({
				key: that.fxmmc+'_deviceId',
				success: function (res) {
					if(!res.data){
						auth.requestAndroidPermission(that)
					}else{
						that.islogin(function(){
							uni.reLaunch({
								url: '../index/index'
							});
						})
					}
				},
				fail:function(res){
					auth.requestAndroidPermission(that)
				}
			});
		},
		methods: {
			gotojsq(){
				uni.navigateTo({
					url: '../index/calculator',
					success(){
						console.log("成功")
					},
					fail(e){
						console.log(JSON.stringify(e))
					}
				});
			},
			copyUid(id){
				uni.setClipboardData({
					data: this.uuid,
					success: function () {
						uni.showToast({
							icon:'none',
							title: '设备id复制成功！'
						});
					}, 
					fail: function () {
						uni.showToast({
							icon: 'none',
							title: '复制失败'
						})
					}
				})
			}
		}
	}
</script>

<style>
	.sbh-content{
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		width: calc(100% - 40px);
		height: calc(100% - 180px);
		overflow: hidden;
		padding: 20px;
		padding-top: 160px;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.sj{
		position: absolute;
		top: 60px;
		left: 0;
		width: 100%;
		color: #fff;
		font-size: 26px;
		text-align: center;
	}
	.login-tsk{
		position: absolute;
		top: 160px;
		left: 20px;
		right: 20px;
		bottom: 20px;
		background: #fff;
		border-radius: 16px;
	}
	.fgx{
		position: relative;
		width: 100%;
		height: 1px;
		background-color: #ebebeb;
	}
	.fgx:before{
		content: "";
		position: absolute;
		width: 16px;
		height: 16px;
		border-radius: 8px;
		background-color: #4facfe;
		/*background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);*/
		left: -8px;
		top: -8px;
	}
	.fgx::after{
		content: "";
		position: absolute;
		width: 16px;
		height: 16px;
		border-radius: 8px;
		background-color: #00f2fe;
		/*background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);*/
		right: -8px;
		top: -8px;
	}
	.login-tips-title{
		position: relative;
		color: #333;
		text-align: center;
		line-height: 36px;
		margin-bottom: 10px;
	}
	.login-tips-title:before{
		content: "";
		position: absolute;
		bottom: -2px;
		width: 26px;
		height: 2px;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.sbh{
		text-align: center !important;
		font-size: 26px;
		margin-bottom: 10px !important;
		border: none;
		color: #02a3fe;
		
	}
	.login-sbm-title{
		text-align: center;
		line-height: 86px;
		color: #02a3fe;
	}
	.jsq{
		margin-top: 60px;
	}
	.jsq-title{
		position: relative;
		line-height: 36px;
		color: #999;
		text-align: center;
	}
	.jsq-icon{
		width: 88px;
		height: 88px;
		text-align: center;
		line-height: 88px;
		border-radius: 88px;
		margin: 0 auto;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.login-ts,
	.login-tips{
		text-align: center !important;
		color: #333;
	}
	.login-ts{
		width: 90%;
		margin: 0 5%;
		margin-bottom:20px;
	}
	.login-tips{
		text-align: left;
		padding: 0 15px;
	}
	.jsq-icon-img{
		width: 56px;
		height: 56px;
		margin-top: 16px;
	}
	.login-cont{
		background-color: #fff;
		text-align: center;
		padding-top: 40rpx;
	}
	.login-logo{
		width: 260rpx;
		height: auto;
		margin-bottom: 40rpx;
	}
	.login-logos{
		width: 82%;
		height: auto;
	}
	.login-form-item{
		padding: 40rpx;
	}
	.login-input{
		display: block;
		height: 46px;
		line-height: 46px;
		text-align: left;
		padding: 0 15rpx;
		border-bottom: 1px solid #f5f5f5;
		margin-bottom: 20px;
		
	}
	.login-btns,
	.login-btn{
		background-color: #02a3fe;
		color: #fff;
		border: none !important;
	}
	.login-btns{
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
		width: 80px;
		margin-bottom: 20px;
		font-size: 14px;
	}
</style>